// GOAP 决策冒烟测试：构造最小战场，验证 decideEnemy / decideAlly 不抛错且产出合理
import { decideEnemy, decideAlly, classifyRole } from '../src/game/goap'
import type { HexCombatState, Unit, HexCell } from '../src/game/types'

function mk(partial: Partial<Unit> & Pick<Unit, 'id' | 'faction' | 'q' | 'r'>): Unit {
  return {
    name: partial.id,
    hp: 100,
    maxHp: 100,
    atk: 10,
    def: 5,
    move: 3,
    abilities: ['strike', 'rifle', 'guard', 'medkit'],
    emotion: 'combat',
    ...partial
  } as Unit
}

const cells: HexCell[] = []
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 7; col++) {
    const q = col - (row - (row & 1)) / 2
    cells.push({ q, r: row })
  }
}

const player = mk({ id: 'player', faction: 'player', q: 0, r: 5, bloodline: 'neigong' })
const healer = mk({
  id: 'ally_doc',
  faction: 'ally',
  q: 0,
  r: 4,
  traits: ['医生', '治疗'],
  archetype: '战地医生',
  bloodline: 'neigong'
})
// 受伤的近战队友（触发治疗者优先奶）
const bruiser = mk({ id: 'ally_b', faction: 'ally', q: 1, r: 5, hp: 20, maxHp: 100, bloodline: 'vampire' })
const enemy = mk({ id: 'e1', faction: 'enemy', q: 5, r: 0, hp: 120, atk: 18, def: 8, move: 2, abilities: ['strike'] })

const G: HexCombatState = {
  cells,
  units: [player, healer, bruiser, enemy],
  turn: 1,
  phase: 'plan',
  log: [],
  over: false,
  kind: '副本',
  autoAlly: true,
  width: 7,
  height: 6
}

console.log('classifyRole(healer) =', classifyRole(healer))
console.log('enemy intent      =', JSON.stringify(decideEnemy(G, enemy)))
console.log('healer plan       =', JSON.stringify(decideAlly(G, healer)))
console.log('low-hp bruiser    =', JSON.stringify(decideAlly(G, bruiser)))

// 残血敌人贴脸：验证集火/击杀路径不抛错
const lowEnemy = mk({ id: 'e2', faction: 'enemy', q: 1, r: 4, hp: 10, atk: 5, def: 2, move: 2, abilities: ['strike'] })
const G2: HexCombatState = { ...G, units: [player, healer, lowEnemy] }
console.log('low enemy intent  =', JSON.stringify(decideEnemy(G2, lowEnemy)))
console.log('OK: GOAP 决策执行无异常')
