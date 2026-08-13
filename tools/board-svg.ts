// 用真实引擎状态导出战场 SVG，用于肉眼验证六边形排布 / 地形 / 单位 / 敌人意图
// 运行：npx vite build --config tools/vite.smoke.config.ts --outDir dist_svg（改 build.ssr 后）
import { writeFileSync } from 'node:fs'
import { Client } from 'boardgame.io/client'
import { createHexGame, enemyDefForBoss, reachableFor, intentCells } from '../src/game/combatGame'
import { createNewPlayer } from '../src/game/coreLoop'
import { hexPixel, HEX_SIZE, key } from '../src/game/hex'
import type { HexCombatState } from '../src/game/types'

const p = createNewPlayer('郑吒')
p.attributes.str = 60
p.attributes.vit = 55
p.geneLock = 2
p.hp = p.maxHp

const client = Client({
  game: createHexGame({
    player: p,
    enemyUnits: [enemyDefForBoss('tyrant')],
    kind: '副本',
    allies: [
      { name: '楚轩', attributes: { ...p.attributes } },
      { name: '赵樱空', attributes: { ...p.attributes } }
    ]
  }),
  numPlayers: 1,
  debug: false
})
client.start()
client.moves.selectUnit('player')
const G = client.getState()!.G as HexCombatState

const HEX_POINTS = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 180) * (60 * i - 30)
  return `${(HEX_SIZE * Math.cos(a)).toFixed(2)},${(HEX_SIZE * Math.sin(a)).toFixed(2)}`
}).join(' ')

const W = HEX_SIZE * Math.sqrt(3)
const H = HEX_SIZE * 2
const pts = G.cells.map((c) => hexPixel(c.q, c.r))
const minX = Math.min(...pts.map((v) => v.x)) - W / 2 - 6
const maxX = Math.max(...pts.map((v) => v.x)) + W / 2 + 6
const minY = Math.min(...pts.map((v) => v.y)) - H / 2 - 6
const maxY = Math.max(...pts.map((v) => v.y)) + H / 2 + 6

// 重叠自检：任意两格中心距应 ≈ √3·size 的整数倍，且不得 < 0.95·√3·size
let minDist = Infinity
for (let i = 0; i < pts.length; i++)
  for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
    if (d < minDist) minDist = d
  }
console.log('格数', G.cells.length, '最小中心距', minDist.toFixed(2), '应≈', W.toFixed(2))
console.log('画布', (maxX - minX).toFixed(0), 'x', (maxY - minY).toFixed(0))

const reach = new Set(reachableFor(G, 'player').map((c) => key(c.q, c.r)))
const intents = new Map(intentCells(G).map((c) => [key(c.q, c.r), c.attack]))

const HAZ: Record<string, [string, string]> = {
  fire: ['#7f1d1d', '火'],
  acid: ['#365314', '酸'],
  barrel: ['#78350f', '桶'],
  cover: ['#334155', '掩']
}

const out: string[] = []
out.push(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX} ${minY} ${maxX - minX} ${maxY - minY}" width="${(maxX - minX).toFixed(0)}" height="${(maxY - minY).toFixed(0)}">`
)
out.push(`<rect x="${minX}" y="${minY}" width="${maxX - minX}" height="${maxY - minY}" fill="#0b0b0d"/>`)
for (const c of G.cells) {
  const { x, y } = hexPixel(c.q, c.r)
  const k = key(c.q, c.r)
  let fill = '#17171b'
  if (intents.has(k)) fill = intents.get(k) ? '#7f1d1d' : '#3f1d1d'
  else if (reach.has(k)) fill = '#0e2f3f'
  else if (c.hazard) fill = HAZ[c.hazard][0]
  out.push(
    `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)})"><polygon points="${HEX_POINTS}" fill="${fill}" stroke="#3f3f46" stroke-width="1.5"/>` +
      (c.hazard
        ? `<text y="6" text-anchor="middle" font-size="18" fill="#fca5a5">${HAZ[c.hazard][1]}</text>`
        : `<text y="4" text-anchor="middle" font-size="10" fill="#52525b">${c.q},${c.r}</text>`) +
      `</g>`
  )
}
for (const u of G.units) {
  const { x, y } = hexPixel(u.q, u.r)
  const col = u.faction === 'enemy' ? '#dc2626' : u.faction === 'player' ? '#22d3ee' : '#a3e635'
  out.push(
    `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)})">` +
      `<circle r="24" fill="#09090b" stroke="${col}" stroke-width="3"/>` +
      `<text y="5" text-anchor="middle" font-size="13" fill="${col}">${u.name.slice(0, 3)}</text>` +
      `<rect x="-24" y="27" width="48" height="5" rx="2" fill="#00000099"/>` +
      `<rect x="-24" y="27" width="${((48 * u.hp) / u.maxHp).toFixed(1)}" height="5" rx="2" fill="${col}"/>` +
      `</g>`
  )
}
out.push('</svg>')
writeFileSync('board.svg', out.join('\n'), 'utf8')
console.log('已写出 board.svg')
