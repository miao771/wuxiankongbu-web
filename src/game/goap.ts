// GOAP 决策内核（Goal-Oriented Action Planning）
// 零依赖：只依赖 hex 数学、rot-js 寻路、abilities 数据、types —— 不引 combatGame，避免循环依赖。
// 设计：把「敌人 / 队友该干什么」建模成 world-state 图上的 A* 规划，
//   每个 action 有 preconditions / effects（抽象 world-state）/ cost / exec（对真实棋盘落地）。
//   规划只取「代价最低方案的第一步」执行（回合制每回合重规划一次 → 涌现集火/撤退/治疗优先级）。
// 对外输出完全兼容旧引擎：敌人返回 EngineIntent，队友返回 AllyPlan，执行/UI 层零改动。

import type { HexCombatState, Unit, HexCoord, Ability } from './types'
import { ABILITIES } from '../data/abilities'
import {
  distance,
  key,
  inBoard,
  reachable,
  axialToDoubled,
  doubledToAxial
} from './hex'
import { Path as RotPath } from 'rot-js'

// 与 combatGame 中 Unit.intent / AllyPlan 同构（结构兼容，引擎无感切换）
export interface EngineIntent {
  path: HexCoord[]
  attackTarget?: string
  abilityId?: string
  targetCoord?: HexCoord
}
export interface AllyPlan {
  moveTo?: HexCoord
  abilityId?: string
  target?: HexCoord
}

// ===== 局部查询辅助（自包含，不与 combatGame 共享，避免循环）=====
function playerUnits(G: HexCombatState): Unit[] {
  return G.units.filter((u) => u.hp > 0 && (u.faction === 'player' || u.faction === 'ally'))
}
function enemyUnits(G: HexCombatState): Unit[] {
  return G.units.filter((u) => u.hp > 0 && u.faction === 'enemy')
}
function occupiedSet(G: HexCombatState, exceptId?: string): Set<string> {
  const s = new Set<string>()
  for (const u of G.units) if (u.hp > 0 && u.id !== exceptId) s.add(key(u.q, u.r))
  return s
}
function cellAt(G: HexCombatState, q: number, r: number) {
  return G.cells.find((c) => c.q === q && c.r === r)
}

// ===== GOAP 规划内核 =====
export interface WS {
  [k: string]: number | boolean
}
export interface GAction {
  name: string
  cost: number
  pre: (ws: WS) => boolean
  eff: (ws: WS) => WS
  exec: (G: HexCombatState, actor: Unit) => EngineIntent | AllyPlan
}

function wsKey(ws: WS): string {
  return Object.keys(ws)
    .sort()
    .map((k) => `${k}=${ws[k]}`)
    .join('|')
}

// 统一代价搜索（启发式 = 0 → 等价于 Dijkstra，保证最优 plan）
function plan(start: WS, actions: GAction[], goal: (ws: WS) => boolean, maxDepth = 5): GAction[] | null {
  if (goal(start)) return []
  const open: Array<{ ws: WS; cost: number; path: GAction[] }> = [{ ws: start, cost: 0, path: [] }]
  const best = new Map<string, number>()
  best.set(wsKey(start), 0)
  let guard = 0
  while (open.length && guard++ < 4000) {
    let bi = 0
    for (let i = 1; i < open.length; i++) if (open[i].cost < open[bi].cost) bi = i
    const cur = open.splice(bi, 1)[0]
    if (cur.path.length >= maxDepth) continue
    for (const a of actions) {
      if (!a.pre(cur.ws)) continue
      const nws = { ...cur.ws, ...a.eff(cur.ws) }
      const nk = wsKey(nws)
      const ng = cur.cost + a.cost
      if ((best.get(nk) ?? Infinity) > ng) {
        if (goal(nws)) return [...cur.path, a]
        best.set(nk, ng)
        open.push({ ws: nws, cost: ng, path: [...cur.path, a] })
      }
    }
  }
  return null
}

// 多目标：为每个 goal 规划，取总代价最低方案的第一步
function chooseAction(start: WS, actions: GAction[], goals: Array<(ws: WS) => boolean>): GAction | null {
  let best: { action: GAction; cost: number } | null = null
  for (const g of goals) {
    const p = plan(start, actions, g)
    if (!p || p.length === 0) continue
    const total = p.reduce((s, a) => s + a.cost, 0)
    if (!best || total < best.cost) best = { action: p[0], cost: total }
  }
  return best?.action ?? null
}

// rot-js doubled-width 寻路朝目标推进（规避伤害地形 / 终点可达）。返回 ≤ steps 的路径。
function pathToward(
  G: HexCombatState,
  from: { q: number; r: number },
  goal: HexCoord,
  steps: number,
  avoidHazards = true,
  goalPassable = true
): HexCoord[] {
  const startD = axialToDoubled(from.q, from.r)
  const goalD = axialToDoubled(goal.q, goal.r)
  const occupied = occupiedSet(G, (from as Unit).id)
  const passable = (x: number, y: number) => {
    const ax = doubledToAxial(x, y)
    if (!Number.isInteger(ax.q)) return false
    if (!inBoard(ax.q, ax.r)) return false
    const k = key(ax.q, ax.r)
    if (goalPassable && k === key(goal.q, goal.r)) return true
    if (occupied.has(k)) return false
    const cell = cellAt(G, ax.q, ax.r)
    if (avoidHazards && (cell?.hazard === 'fire' || cell?.hazard === 'acid')) return false
    return true
  }
  const dijkstra = new RotPath.Dijkstra(goalD.x, goalD.y, passable, { topology: 6 })
  const raw: Array<[number, number]> = []
  dijkstra.compute(startD.x, startD.y, (x: number, y: number) => {
    raw.push([x, y])
  })
  return raw
    .map(([x, y]) => doubledToAxial(x, y))
    .filter((c) => !(c.q === from.q && c.r === from.r) && !(c.q === goal.q && c.r === goal.r))
    .slice(0, steps)
}

// 向目标推进到「攻击射程内」的最远可达格；已在射程内则返回原位
function advanceTo(G: HexCombatState, u: Unit, target: HexCoord, range: number): HexCoord {
  if (distance(u, target) <= range) return { q: u.q, r: u.r }
  const occupied = occupiedSet(G, u.id)
  const raw = pathToward(G, u, target, u.move, true, true)
  let dest: HexCoord = { q: u.q, r: u.r }
  for (const c of raw) {
    if (occupied.has(key(c.q, c.r))) continue
    dest = c
    if (distance(c, target) <= range) break
  }
  return dest
}

function retreatCell(G: HexCombatState, u: Unit, foes: Unit[]): HexCoord {
  const occupied = occupiedSet(G, u.id)
  const opts: HexCoord[] = [{ q: u.q, r: u.r }, ...reachable(u, u.move, occupied)]
  let best: HexCoord = { q: u.q, r: u.r }
  let bestScore = -Infinity
  for (const c of opts) {
    const cell = cellAt(G, c.q, c.r)
    if (cell?.hazard === 'fire' || cell?.hazard === 'acid') continue
    const dmin = foes.length ? Math.min(...foes.map((e) => distance(c, e))) : 99
    if (dmin > bestScore) {
      bestScore = dmin
      best = c
    }
  }
  return best
}

function pickOffensive(u: Unit, from: HexCoord, target: HexCoord): Ability | undefined {
  for (const id of u.abilities) {
    const a = ABILITIES[id]
    if (a && (a.kind === 'attack' || a.kind === 'ranged' || a.kind === 'aoe') && distance(from, target) <= a.range) {
      return a
    }
  }
  return undefined
}

// 由人设 / 血统判定队友作战风格（从 combatGame 迁来，驱动 GOAP 成本权重）
export function classifyRole(u: Unit): 'healer' | 'ranged' | 'assassin' | 'tactician' | 'bruiser' {
  const sig = ((u.traits ?? []).join(',') + ' ' + (u.archetype ?? '') + ' ' + (u.bloodline ?? '')).toLowerCase()
  if (u.abilities.includes('medkit') && /医生|治疗|heal|医/i.test(sig)) return 'healer'
  if (/精灵|远程|风之箭|sniper|弓|rifle/i.test(sig) || u.bloodline === 'elf') return 'ranged'
  if (/刺杀|恶魔|assassin|刺客|高敏|念动/i.test(sig) || u.bloodline === 'demon' || u.bloodline === 'telekinesis')
    return 'assassin'
  if (/战术|零情绪|理性|tactician|冷静/i.test(sig)) return 'tactician'
  return 'bruiser'
}

// ===== 敌人决策：GOAP 多目标选择 engage / retreat =====
function enemyEngage(G: HexCombatState, e: Unit, focus: Unit): EngineIntent {
  const path = pathToward(G, e, focus, e.move, true, true)
  const dest = path.length ? path[path.length - 1] : { q: e.q, r: e.r }
  const off = e.abilities
    .map((id) => ABILITIES[id])
    .filter((a) => a && (a.kind === 'attack' || a.kind === 'ranged' || a.kind === 'aoe' || a.kind === 'line'))
  const bestRange = off.length ? Math.max(...off.map((a) => a.range)) : 1
  const dd = distance(dest, focus)
  let abilityId: string | undefined
  if (dd <= bestRange) {
    const usable = off.filter((a) => a.range >= dd)
    // 差异化威胁（按 kind 泛化，所有 Boss 通用）：远→线状技能（可读射线，逼走位）；近→范围技能（逼散开）；否则平A
    const lineA = usable.find((a) => a.kind === 'line')
    const aoeA = usable.find((a) => a.kind === 'aoe')
    if (dd > 1 && lineA) abilityId = lineA.id
    else if (dd <= 2 && aoeA) abilityId = aoeA.id
    else abilityId = (usable.find((a) => a.id !== 'strike') ?? usable[0])?.id
  }
  const attacks = dd <= bestRange
  return {
    path,
    attackTarget: attacks ? focus.id : undefined,
    abilityId: attacks ? abilityId : undefined,
    targetCoord: attacks ? { q: focus.q, r: focus.r } : undefined
  }
}

function enemyRetreat(G: HexCombatState, e: Unit): EngineIntent {
  const dest = retreatCell(G, e, playerUnits(G))
  const path = dest.q === e.q && dest.r === e.r ? [] : [dest]
  return { path }
}

export function decideEnemy(G: HexCombatState, e: Unit): EngineIntent {
  const targets = playerUnits(G)
  if (targets.length === 0) return { path: [] }
  // 焦点目标：就近且偏重残血（威胁加权）
  let focus = targets[0]
  let fScore = Infinity
  for (const t of targets) {
    const s = distance(e, t) - (t.hp / t.maxHp) * 3
    if (s < fScore) {
      fScore = s
      focus = t
    }
  }
  const off = e.abilities
    .map((id) => ABILITIES[id])
    .filter((a) => a && (a.kind === 'attack' || a.kind === 'ranged' || a.kind === 'aoe' || a.kind === 'line'))
  const bestRange = off.length ? Math.max(...off.map((a) => a.range)) : 1
  const dist = distance(e, focus)
  const start: WS = {
    targetHp: focus.hp,
    dist,
    bestRange,
    inRange: dist <= bestRange,
    selfLow: e.hp < e.maxHp * 0.25,
    threatened: playerUnits(G).some((p) => distance(e, p) <= 1)
  }
  const engage: GAction = {
    name: 'engage',
    cost: 1,
    pre: (ws) => !(ws.selfLow && ws.threatened),
    eff: (ws) => ({ ...ws, targetHp: Math.max(0, (ws.targetHp as number) - 30), inRange: true }),
    exec: () => enemyEngage(G, e, focus)
  }
  const retreat: GAction = {
    name: 'retreat',
    cost: 1,
    pre: (ws) => !!(ws.selfLow as boolean) && !!(ws.threatened as boolean),
    eff: (ws) => ({ ...ws, selfLow: false, threatened: false }),
    exec: () => enemyRetreat(G, e)
  }
  const gKill = (ws: WS) => (ws.targetHp as number) <= 0
  const gFlee = (ws: WS) => !ws.threatened && !ws.selfLow
  const action = chooseAction(start, [engage, retreat], [gKill, gFlee])
  return action ? (action.exec(G, e) as EngineIntent) : { path: [] }
}

// ===== 队友决策：GOAP 多目标选择 strike / advance / heal / retreat / guard =====
function allyStrike(G: HexCombatState, u: Unit, role: string): AllyPlan {
  const enemies = enemyUnits(G)
  if (enemies.length === 0) return {}
  let target = enemies[0]
  let bScore = Infinity
  for (const e of enemies) {
    const s =
      role === 'tactician' || role === 'assassin' || role === 'ranged'
        ? distance(u, e) - (e.hp / e.maxHp) * 3
        : distance(u, e)
    if (s < bScore) {
      bScore = s
      target = e
    }
  }
  const off = u.abilities
    .map((id) => ABILITIES[id])
    .filter((a) => a && (a.kind === 'attack' || a.kind === 'ranged' || a.kind === 'aoe'))
  const range = off.length ? Math.max(...off.map((a) => a.range)) : 1
  const dest = distance(u, target) <= range ? { q: u.q, r: u.r } : advanceTo(G, u, target, range)
  const ab = pickOffensive(u, dest, target)
  if (ab) return { moveTo: dest, abilityId: ab.id, target: { q: target.q, r: target.r } }
  if (distance(dest, target) <= 1) return { moveTo: dest, abilityId: 'strike', target: { q: target.q, r: target.r } }
  return { moveTo: dest }
}

function allyHeal(G: HexCombatState, u: Unit, hurt: Unit): AllyPlan {
  const med = ABILITIES['medkit']
  if (distance(u, hurt) <= med.range) return { abilityId: 'medkit', target: { q: hurt.q, r: hurt.r } }
  const dest = advanceTo(G, u, hurt, med.range)
  return { moveTo: dest, abilityId: 'medkit', target: { q: hurt.q, r: hurt.r } }
}

function allyRetreat(G: HexCombatState, u: Unit): AllyPlan {
  return { moveTo: retreatCell(G, u, enemyUnits(G)) }
}

export function decideAlly(G: HexCombatState, u: Unit): AllyPlan {
  if (u.hp <= 0) return {}
  const enemies = enemyUnits(G)
  const allies = playerUnits(G)
  const role = classifyRole(u)
  const off = u.abilities
    .map((id) => ABILITIES[id])
    .filter((a) => a && (a.kind === 'attack' || a.kind === 'ranged' || a.kind === 'aoe'))
  const bestRange = off.length ? Math.max(...off.map((a) => a.range)) : 1
  const wounded = allies.filter((a) => a.id !== u.id && a.hp < a.maxHp * 0.7).sort((a, b) => a.hp - b.hp)
  const hurt = wounded[0]
  const ratio = u.hp / u.maxHp
  const distToEnemy = enemies.length ? Math.min(...enemies.map((e) => distance(u, e))) : 99
  const start: WS = {
    selfLow: ratio < 0.3,
    distToEnemy,
    bestRange,
    enemyInRange: distToEnemy <= bestRange,
    allyHurt: !!hurt,
    enemyCount: enemies.length,
    enemyHp: enemies.length ? Math.min(...enemies.map((e) => e.hp)) : 0
  }
  // 角色化成本权重：治疗者爱奶、刺客不逃、战术/近战爱刚
  const c = {
    strike: role === 'healer' ? 4 : role === 'tactician' || role === 'bruiser' ? 1 : 1.2,
    advance: 1,
    heal: role === 'healer' ? 0.5 : 6,
    retreat: role === 'assassin' ? 6 : 0.8,
    guard: 3
  }
  const aAttack: GAction = {
    name: 'attack',
    cost: c.strike,
    pre: (ws) => (ws.enemyCount as number) > 0 && (ws.enemyInRange as boolean),
    eff: (ws) => {
      let eh = (ws.enemyHp as number) - 40
      let ec = ws.enemyCount as number
      if (eh <= 0) {
        ec = ec - 1
        eh = 50
      }
      return { ...ws, enemyHp: eh, enemyCount: ec }
    },
    exec: () => allyStrike(G, u, role)
  }
  const aAdvance: GAction = {
    name: 'advance',
    cost: c.advance,
    pre: (ws) => (ws.enemyCount as number) > 0 && !(ws.enemyInRange as boolean),
    eff: (ws) => {
      const d = Math.max(0, (ws.distToEnemy as number) - u.move)
      return { ...ws, distToEnemy: d, enemyInRange: d <= (ws.bestRange as number) }
    },
    exec: () => allyStrike(G, u, role)
  }
  const aHeal: GAction = {
    name: 'heal',
    cost: c.heal,
    pre: (ws) => ws.allyHurt as boolean,
    eff: (ws) => ({ ...ws, allyHurt: false }),
    exec: () => (hurt ? allyHeal(G, u, hurt) : {})
  }
  const aRetreat: GAction = {
    name: 'retreat',
    cost: c.retreat,
    pre: (ws) => ws.selfLow as boolean,
    eff: (ws) => ({
      ...ws,
      selfLow: false,
      distToEnemy: (ws.distToEnemy as number) + u.move
    }),
    exec: () => allyRetreat(G, u)
  }
  const aGuard: GAction = {
    name: 'guard',
    cost: c.guard,
    pre: (ws) => !(ws.enemyInRange as boolean) && u.abilities.includes('guard'),
    eff: (ws) => ({ ...ws }),
    exec: () => ({ abilityId: 'guard', target: { q: u.q, r: u.r } })
  }
  const gKill = (ws: WS) => (ws.enemyCount as number) <= 0
  const gSurvive = (ws: WS) => !(ws.selfLow as boolean)
  const gHeal = (ws: WS) => !(ws.allyHurt as boolean)
  const action = chooseAction(start, [aAttack, aAdvance, aHeal, aRetreat, aGuard], [gKill, gSurvive, gHeal])
  return action ? (action.exec(G, u) as AllyPlan) : {}
}
