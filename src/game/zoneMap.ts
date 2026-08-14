/**
 * 副本地图（ZoneMap）—— 把 `Scenario.encounters` 的有向图求解成可渲染的空间拓扑。
 *
 * 为什么需要它：副本此前只有「一屏文字 + 选项」，玩家看不见自己走在什么形状的空间里，
 * 于是整个副本体感退化成"读完文字→打小棋盘"。而 encounters 本身早已是一张图
 * （`choices[].next` / `next` / `combatNext` 构成边，`zone` 标注空间归属，
 * `requires` / `closes` 决定通断）——地图不需要新增任何内容数据，只需把这张图解出来。
 *
 * 迷雾规则：只有走过的、当前的、以及一步可达的节点显示真名；其余显示 `???`，
 * 让地图提供空间感而不剧透分支。
 */
import type { Scenario, Encounter, PlayerState } from './types'

export type NodeKind = 'entry' | 'combat' | 'team' | 'story' | 'threat' | 'exit' | 'plain'
/** current 当前所在 · visited 已踏足 · ahead 一步可达 · locked 前置未满足 · closed 已被抉择封闭 · fog 未知 */
export type NodeState = 'current' | 'visited' | 'ahead' | 'locked' | 'closed' | 'fog'

export interface MapNode {
  id: string
  title: string
  zone?: string
  kind: NodeKind
  state: NodeState
  depth: number
  lane: number
  x: number
  y: number
  /** 迷雾下是否允许显示真实标题 */
  revealed: boolean
}

export interface MapEdge {
  from: string
  to: string
  kind: 'choice' | 'auto' | 'combat'
  /** 两端都已踏足 = 玩家真正走过的路径，高亮 */
  walked: boolean
  x1: number
  y1: number
  x2: number
  y2: number
}

export interface ZoneMapModel {
  nodes: MapNode[]
  edges: MapEdge[]
  width: number
  height: number
  /** 已探明节点数 / 总节点数 —— 用于"空间探明度"读数 */
  explored: number
  total: number
  zones: string[]
}

const COL_W = 168
const ROW_H = 92
const PAD_X = 56
/** 上下留白不对称：节点下方还要放标题(+15)与 zone(+28) 两行标签，否则末行文字被画布裁掉 */
const PAD_TOP = 40
const PAD_BOTTOM = 58

/** 一个遭遇的全部出边（去重）。这是副本空间的"门" */
export function outEdges(enc: Encounter): { to: string; kind: MapEdge['kind'] }[] {
  const out: { to: string; kind: MapEdge['kind'] }[] = []
  const seen = new Set<string>()
  const push = (to: string | undefined, kind: MapEdge['kind']) => {
    if (!to || seen.has(to)) return
    seen.add(to)
    out.push({ to, kind })
  }
  enc.choices?.forEach((c) => push(c.next, 'choice'))
  push(enc.next, 'auto')
  push(enc.combatNext, 'combat')
  return out
}

function kindOf(sc: Scenario, enc: Encounter, isEntry: boolean): NodeKind {
  if (isEntry) return 'entry'
  if (enc.teamBattleVs) return 'team'
  if (enc.combat) return 'combat'
  if (enc.story) return 'story'
  if (enc.npcRef) {
    const n = sc.natives.find((x) => x.id === enc.npcRef)
    if (n?.kind === 'threat') return 'threat'
  }
  if (outEdges(enc).length === 0) return 'exit'
  return 'plain'
}

/** 按 BFS 最短距离分层；图外孤点用前驱迭代收敛，收敛不了的挂到末层（绝不丢节点） */
function assignDepth(sc: Scenario): Map<string, number> {
  const byId = new Map(sc.encounters.map((e) => [e.id, e]))
  const depth = new Map<string, number>()
  const entry = sc.encounters[0]?.id
  if (!entry) return depth

  depth.set(entry, 0)
  const queue: string[] = [entry]
  while (queue.length) {
    const cur = queue.shift()!
    const enc = byId.get(cur)
    if (!enc) continue
    const d = depth.get(cur)!
    for (const e of outEdges(enc)) {
      if (!byId.has(e.to)) continue // 指向副本外/不存在的 id：不入图
      if (!depth.has(e.to)) {
        depth.set(e.to, d + 1)
        queue.push(e.to)
      }
    }
  }

  // 入口不可达的节点（被 requires 门控的隐藏支线等）：用前驱推
  for (let pass = 0; pass < 4; pass++) {
    let changed = false
    for (const enc of sc.encounters) {
      if (depth.has(enc.id)) continue
      let best = -1
      for (const p of sc.encounters) {
        if (!outEdges(p).some((e) => e.to === enc.id)) continue
        const pd = depth.get(p.id)
        if (pd !== undefined) best = Math.max(best, pd)
      }
      if (best >= 0) {
        depth.set(enc.id, best + 1)
        changed = true
      }
    }
    if (!changed) break
  }
  const max = Math.max(0, ...[...depth.values()])
  sc.encounters.forEach((e) => {
    if (!depth.has(e.id)) depth.set(e.id, max + 1)
  })
  return depth
}

function requiresMet(enc: Encounter, player: PlayerState): boolean {
  if (!enc.requires?.length) return true
  return enc.requires.every((f) => player.flags[f] === true)
}

export interface ZoneMapInput {
  scenario: Scenario
  player: PlayerState
  currentId: string | null
  visited: string[]
}

export function buildZoneMap({ scenario: sc, player, currentId, visited }: ZoneMapInput): ZoneMapModel {
  const depth = assignDepth(sc)
  const entry = sc.encounters[0]?.id
  const visitedSet = new Set(visited)

  // 当前节点一步可达集合 —— 地图上的"前方的门"
  const cur = currentId ? sc.encounters.find((e) => e.id === currentId) : undefined
  const aheadSet = new Set(cur ? outEdges(cur).map((e) => e.to) : [])

  // 层内序号：同 depth 按原始 encounters 顺序（内容作者的书写顺序即叙事顺序）
  const lanes = new Map<number, string[]>()
  sc.encounters.forEach((e) => {
    const d = depth.get(e.id) ?? 0
    if (!lanes.has(d)) lanes.set(d, [])
    lanes.get(d)!.push(e.id)
  })

  const maxDepth = Math.max(0, ...[...lanes.keys()])
  const maxLane = Math.max(1, ...[...lanes.values()].map((a) => a.length))
  const width = PAD_X * 2 + maxDepth * COL_W
  const spanY = (maxLane - 1) * ROW_H
  const height = PAD_TOP + spanY + PAD_BOTTOM

  const nodes: MapNode[] = sc.encounters.map((enc) => {
    const d = depth.get(enc.id) ?? 0
    const laneArr = lanes.get(d)!
    const lane = laneArr.indexOf(enc.id)
    const closedKey = `closed_${sc.id}_${enc.id}`

    let state: NodeState
    if (enc.id === currentId) state = 'current'
    else if (player.flags[closedKey] === true) state = 'closed'
    else if (visitedSet.has(enc.id)) state = 'visited'
    else if (!requiresMet(enc, player)) state = 'locked'
    else if (aheadSet.has(enc.id)) state = 'ahead'
    else state = 'fog'

    const revealed = state === 'current' || state === 'visited' || state === 'ahead' || state === 'closed'

    return {
      id: enc.id,
      title: enc.title,
      zone: enc.zone,
      kind: kindOf(sc, enc, enc.id === entry),
      state,
      depth: d,
      lane,
      x: PAD_X + d * COL_W,
      // 层内垂直居中：以整图纵向跨度中线为轴，让分叉左右对称展开
      y: PAD_TOP + spanY / 2 + (lane - (laneArr.length - 1) / 2) * ROW_H,
      revealed
    }
  })

  const pos = new Map(nodes.map((n) => [n.id, n]))
  const edges: MapEdge[] = []
  for (const enc of sc.encounters) {
    const a = pos.get(enc.id)
    if (!a) continue
    for (const e of outEdges(enc)) {
      const b = pos.get(e.to)
      if (!b) continue
      edges.push({
        from: enc.id,
        to: e.to,
        kind: e.kind,
        walked: visitedSet.has(enc.id) && (visitedSet.has(e.to) || e.to === currentId),
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y
      })
    }
  }

  const zones = [...new Set(nodes.filter((n) => n.revealed && n.zone).map((n) => n.zone!))]
  return {
    nodes,
    edges,
    width,
    height,
    explored: nodes.filter((n) => n.state !== 'fog' && n.state !== 'locked').length,
    total: nodes.length,
    zones
  }
}

export const NODE_GLYPH: Record<NodeKind, string> = {
  entry: '⌂',
  combat: '⚔',
  team: '⚔',
  story: '❖',
  threat: '☠',
  exit: '⏏',
  plain: '◈'
}

export const NODE_LABEL: Record<NodeKind, string> = {
  entry: '入口',
  combat: 'Boss 战',
  team: '团战',
  story: '剧情',
  threat: '威胁',
  exit: '出口',
  plain: '通路'
}
