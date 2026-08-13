// 六边形网格数学：axial 坐标 <-> 像素（用 honeycomb-grid 的 hexToPoint 渲染）+ 邻居/距离/范围
import { defineHex, Orientation, hexToPoint, type Hex as HexType } from 'honeycomb-grid'

export const HEX_SIZE = 38 // 中心到角的距离（点尖朝上）
export const BOARD_W = 7
export const BOARD_H = 6

// honeycomb-grid Hex 构造器（pointy-top）
export const Hex = defineHex({
  orientation: Orientation.POINTY,
  dimensions: HEX_SIZE,
  origin: { x: 0, y: 0 }
})

// offset(odd-r，pointy-top：奇数行右移半格) -> axial
export function offsetToAxial(col: number, row: number): { q: number; r: number } {
  const q = col - (row - (row & 1)) / 2
  return { q, r: row }
}
// axial -> offset(odd-r)
export function axialToOffset(q: number, r: number): { col: number; row: number } {
  const col = q + (r - (r & 1)) / 2
  return { col, row: r }
}

// axial <-> rot-js 六方向拓扑（doubled-width：x = 2q + r, y = r）
// rot-js DIRS[6] = [[-1,-1],[1,-1],[2,0],[1,1],[-1,1],[-2,0]]，与该坐标系严格一致
export function axialToDoubled(q: number, r: number): { x: number; y: number } {
  return { x: 2 * q + r, y: r }
}
export function doubledToAxial(x: number, y: number): { q: number; r: number } {
  return { q: (x - y) / 2, r: y }
}

export function inBoard(q: number, r: number): boolean {
  const { col, row } = axialToOffset(q, r)
  return col >= 0 && col < BOARD_W && row >= 0 && row < BOARD_H
}

export function key(q: number, r: number): string {
  return `${q},${r}`
}

// 用 honeycomb-grid 计算像素中心（渲染依据）
export function hexPixel(q: number, r: number): { x: number; y: number } {
  const h: HexType = new Hex({ q, r })
  return hexToPoint(h)
}

const DIRS: Array<[number, number]> = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1]
]

export function neighbors(q: number, r: number): Array<{ q: number; r: number }> {
  return DIRS.map(([dq, dr]) => ({ q: q + dq, r: r + dr })).filter((c) => inBoard(c.q, c.r))
}

export function distance(a: { q: number; r: number }, b: { q: number; r: number }): number {
  const aq = a.q
  const ar = a.r
  const as = -aq - ar
  const bq = b.q
  const br = b.r
  const bs = -bq - br
  return (Math.abs(aq - bq) + Math.abs(ar - br) + Math.abs(as - bs)) / 2
}

// 在 moveRange 内、从 start 可达且未被占据的 hex（BFS）
// 设计约定（有意为之，勿"优化"）：occupied 由 combatGame.occupiedSet 生成，包含**所有存活单位**
// （敌人与友军/玩家一视同仁）。被占据格既不能停留、也不能穿过——BFS 先 seen.add 再判 occupied，
// 使占据格成为永久障碍，不会被后续步数绕开重新展开。
// 理由：Into the Breach 式战棋要求站位本身构成战术压力，允许穿友军会让阵型封锁失去意义。
export function reachable(
  start: { q: number; r: number },
  moveRange: number,
  occupied: Set<string>
): Array<{ q: number; r: number }> {
  const result: Array<{ q: number; r: number }> = []
  const seen = new Set<string>([key(start.q, start.r)])
  let frontier: Array<{ q: number; r: number }> = [start]
  for (let step = 0; step < moveRange; step++) {
    const next: Array<{ q: number; r: number }> = []
    for (const cur of frontier) {
      for (const nb of neighbors(cur.q, cur.r)) {
        const k = key(nb.q, nb.r)
        if (seen.has(k)) continue
        seen.add(k)
        if (occupied.has(k)) continue // 不能穿过/停在占据格
        result.push(nb)
        next.push(nb)
      }
    }
    frontier = next
  }
  return result
}

// 战场所有 hex 坐标（odd-r 矩形 7x6）
export function boardCoords(): Array<{ q: number; r: number }> {
  const out: Array<{ q: number; r: number }> = []
  for (let row = 0; row < BOARD_H; row++) {
    for (let col = 0; col < BOARD_W; col++) {
      out.push(offsetToAxial(col, row))
    }
  }
  return out
}

// 六边形直线：cube 线性插值 + 立方取整（redblobgames 算法）。
// 用于线状技能（轨道炮击）的危险区预览与命中判定。
function axialToCube(q: number, r: number) {
  return { x: q, z: r, y: -q - r }
}
function cubeRound(x: number, y: number, z: number) {
  let rx = Math.round(x)
  let ry = Math.round(y)
  let rz = Math.round(z)
  const dx = Math.abs(rx - x)
  const dy = Math.abs(ry - y)
  const dz = Math.abs(rz - z)
  if (dx > dy && dx > dz) rx = -ry - rz
  else if (dy > dz) ry = -rx - rz
  else rz = -rx - ry
  return { q: rx, r: rz }
}
export function lineCells(
  from: { q: number; r: number },
  to: { q: number; r: number },
  maxLen: number
): Array<{ q: number; r: number }> {
  const n = Math.min(maxLen, distance(from, to))
  if (n <= 0) return []
  const a = axialToCube(from.q, from.r)
  const b = axialToCube(to.q, to.r)
  const out: Array<{ q: number; r: number }> = []
  for (let i = 1; i <= n; i++) {
    const t = i / n
    out.push(cubeRound(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t))
  }
  return out
}
