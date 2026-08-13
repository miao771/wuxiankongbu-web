// 冒烟测试：在 node 中跑通 六边形战棋引擎 + boardgame.io 客户端 + ink 叙事
// 运行：npx vite build --ssr tools/smoke.ts --outDir dist_smoke && node dist_smoke/smoke.js
import { Client } from 'boardgame.io/client'
import { createHexGame, enemyDefForBoss, reachableFor, validTargets, intentCells } from '../src/game/combatGame'
import { createNewPlayer } from '../src/game/coreLoop'
import { InkRunner, inkSource } from '../src/game/inkBridge'
import { createTeamBattle } from '../src/game/teamBattle'
import type { HexCombatState } from '../src/game/types'

function head(t: string) {
  console.log('\n===== ' + t + ' =====')
}

// ---------- 1. 六边形战棋 ----------
head('1. 六边形战棋 · 副本 Boss 战')
const p = createNewPlayer('郑吒')
p.attributes.str = 60
p.attributes.vit = 55
p.geneLock = 2
p.hp = p.maxHp

const setup = {
  player: p,
  enemyUnits: [enemyDefForBoss('tyrant')],
  kind: '副本' as const,
  allies: [
    { name: '楚轩', attributes: { ...p.attributes } },
    { name: '赵樱空', attributes: { ...p.attributes } }
  ]
}

const client = Client({ game: createHexGame(setup), numPlayers: 1, debug: false })
client.start()
let G = client.getState()!.G as HexCombatState
console.log('棋盘格数:', G.cells.length, '（应为 42）')
console.log('地形:', G.cells.filter((c) => c.hazard).map((c) => `${c.hazard}@${c.q},${c.r}`).join(' '))
console.log('单位:', G.units.map((u) => `${u.name}[${u.faction}](${u.q},${u.r}) hp${u.hp}`).join(' | '))
console.log('敌人意图格:', JSON.stringify(intentCells(G)))

// 选中玩家 → 查可达 → 移动 → 用技能
client.moves.selectUnit('player')
G = client.getState()!.G as HexCombatState
const reach = reachableFor(G, 'player')
console.log('玩家可达格数:', reach.length, '（move=3 应 >10）')
client.moves.moveUnit('player', reach[0])
G = client.getState()!.G as HexCombatState
const pu = G.units.find((u) => u.id === 'player')!
console.log('移动后位置:', pu.q, pu.r, 'movedThisTurn=', pu.movedThisTurn)

const tg = validTargets(G, 'player', 'rifle')
console.log('高斯点射合法目标:', JSON.stringify(tg))
if (tg.length) {
  client.moves.useAbility('player', 'rifle', tg[0])
  G = client.getState()!.G as HexCombatState
  console.log('开火后敌人 HP:', G.units.filter((u) => u.faction === 'enemy').map((u) => `${u.name}:${u.hp}`).join(','))
}

// 悔棋
client.undo()
G = client.getState()!.G as HexCombatState
console.log('悔棋后敌人 HP:', G.units.filter((u) => u.faction === 'enemy').map((u) => `${u.name}:${u.hp}`).join(','))

// 跑 12 回合看 AI 是否能贴身、战斗是否能收敛
let turns = 0
while (!G.over && turns < 40) {
  const g = client.getState()!.G as HexCombatState
  for (const u of g.units.filter((x) => x.hp > 0 && x.faction !== 'enemy')) {
    const targets = validTargets(g, u.id, u.abilities.find((a) => a !== 'guard' && a !== 'medkit') ?? 'strike')
    if (targets.length) {
      client.moves.useAbility(u.id, u.abilities.find((a) => a !== 'guard' && a !== 'medkit') ?? 'strike', targets[0])
    } else {
      const rc = reachableFor(client.getState()!.G as HexCombatState, u.id)
      const enemy = (client.getState()!.G as HexCombatState).units.find((x) => x.faction === 'enemy' && x.hp > 0)
      if (rc.length && enemy) {
        rc.sort(
          (a, b) =>
            Math.abs(a.q - enemy.q) + Math.abs(a.r - enemy.r) - (Math.abs(b.q - enemy.q) + Math.abs(b.r - enemy.r))
        )
        client.moves.moveUnit(u.id, rc[0])
      }
    }
  }
  client.moves.endTurn()
  G = client.getState()!.G as HexCombatState
  turns++
}
console.log(`战斗在第 ${G.turn} 回合结束 over=${G.over} outcome=${G.outcome}`)
console.log('日志尾部:')
console.log(G.log.slice(-8).map((l) => '  ' + l).join('\n'))

// ---------- 2. 团战 ----------
head('2. 团战 · 恶魔队镜像')
const squad = [
  { id: 'chu', name: '楚轩', attributes: { ...p.attributes }, alive: true },
  { id: 'zhao', name: '赵樱空', attributes: { ...p.attributes }, alive: true },
  { id: 'zhang', name: '张恒', attributes: { ...p.attributes }, alive: true }
] as never
const tSetup = createTeamBattle(p, squad)
console.log('恶魔单位:', tSetup.enemyUnits.map((e) => `${e.name} hp${e.hp} atk${e.atk} def${e.def}`).join(' | '))
console.log('上场队友:', (tSetup.allies ?? []).map((a) => a.name).join(', '))
const tc = Client({ game: createHexGame(tSetup), numPlayers: 1, debug: false })
tc.start()
const TG = tc.getState()!.G as HexCombatState
console.log('团战开局单位数:', TG.units.length, '首条日志:', TG.log[0])

// ---------- 3. ink 叙事 ----------
head('3. ink 叙事运行时')
for (const id of ['start', 're_lab', 'juon_curse', 'death_omens', 'jurassic_island', 'mummy_tomb']) {
  const src = inkSource(id)
  if (!src) {
    console.log(`  ${id}: ✗ 未找到 .ink`)
    continue
  }
  try {
    const runner = new InkRunner(src, {
      player: p,
      onAward: () => {},
      onFlag: () => {},
      onDamage: () => {},
      onAttr: () => {},
      onLog: () => {}
    })
    console.log(`  ${id}: ✓ 编译通过，首段 ${runner.lines.length} 句，${runner.choices.length} 个选项`)
    console.log(`      首句: [${runner.lines[0]?.speaker}] ${runner.lines[0]?.text.slice(0, 30)}…`)
    // 走完第一条分支
    if (runner.choices.length) {
      runner.choose(runner.choices.length - 1)
      console.log(
        `      选「${runner.choices.length ? '末项' : ''}」后：ended=${runner.ended} outcome=${runner.outcome} 句数=${runner.lines.length}`
      )
    }
  } catch (e) {
    console.log(`  ${id}: ✗ 编译失败 ${e}`)
  }
}

// 基因锁隐藏线
head('4. ink 条件分支（基因锁≥3 隐藏线）')
const hi = createNewPlayer('高阶者')
hi.geneLock = 4
const r2 = new InkRunner(inkSource('start')!, { player: hi })
r2.choose(0)
console.log('  基因锁 4 时 face 节点选项:', r2.choices.map((c) => c.label).join(' / '))
const lo = createNewPlayer('新人')
const r3 = new InkRunner(inkSource('start')!, { player: lo })
r3.choose(0)
console.log('  基因锁 0 时 face 节点选项:', r3.choices.map((c) => c.label).join(' / '))

console.log('\n全部冒烟测试结束。')
