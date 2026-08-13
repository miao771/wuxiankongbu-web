// 团战系统：恶魔队（心魔镜像）+ 复制体，接入六边形战术战棋
import type { Companion, PlayerState, Attributes } from './types'
import type { CombatSetup, EnemyUnitDef, AllyLike } from './combatGame'
import type { TeamLedger } from './worldSim'
import { kitForBloodline } from '../data/abilities'
import { DEMON_TEAM_NAME } from '../data/balance'
import { portrait as portraitOf } from '../data/portraits'

function totalAttr(a: Attributes): number {
  return a.str + a.int + a.agi + a.vit + a.spi + a.mag
}

// 立绘查询统一走注册表（含 fallback 链），避免散落硬编码
function portraitFor(id: string, hurt = false): string {
  return portraitOf(id, hurt ? 'hurt' : 'combat')
}

// 由属性集生成一名恶魔镜像单位（黑暗化、略强、带红染视觉）
// 数值沿用 balance-sim 定稿：hp=70+total*0.18, atk=8+str*0.13, def=3+vit*0.04
function makeDemonDef(idKey: string, name: string, a: Attributes, portrait: string, bloodline?: string): EnemyUnitDef {
  const total = totalAttr(a)
  const hp = Math.round(70 + total * 0.18)
  return {
    id: 'demon_' + idKey,
    name,
    hp,
    atk: 8 + Math.round(a.str * 0.13),
    def: 3 + Math.round(a.vit * 0.04),
    move: 3,
    abilities: kitForBloodline(bloodline).filter((x) => x !== 'medkit'),
    portrait,
    demon: true
  }
}

// 基于玩家与当前存活队友，生成恶魔队镜像小队（你内心黑暗面的集合）
export function buildDemonEnemies(p: PlayerState, squad: Companion[]): EnemyUnitDef[] {
  const list: EnemyUnitDef[] = [
    makeDemonDef('player', `恶魔·${p.name}`, p.attributes, '/assets/avatars/player_combat.png', p.bloodline)
  ]
  squad
    .filter((m) => m.alive)
    .sort((a, b) => totalAttr(b.attributes) - totalAttr(a.attributes))
    .slice(0, 2) // 玩家 + 最强 2 名队友 = 3 名恶魔，还原原著"镜像小队"压迫感
    .forEach((m) => {
      list.push(makeDemonDef(m.id, `恶魔·${m.name}`, m.attributes, portraitFor(m.id)))
    })
  return list
}

// 玩家侧上场队友（最多 3 名存活者）；透传人设以驱动 AI 行为
export function alliesForBattle(squad: Companion[]): AllyLike[] {
  return squad
    .filter((m) => m.alive)
    .slice(0, 3)
    .map((m) => ({
      id: m.id,
      name: m.name,
      attributes: m.attributes,
      portrait: portraitFor(m.id),
      traits: m.traits,
      loyalty: m.loyalty,
      trust: m.trust,
      personality: m.personality,
      archetype: m.archetype,
      bloodline: m.bloodline
    }))
}

// 创建团战（恶魔队镜像；失败 = 抹杀）
export function createTeamBattle(p: PlayerState, squad: Companion[]): CombatSetup {
  return {
    player: p,
    enemyUnits: buildDemonEnemies(p, squad),
    kind: '团战',
    allies: alliesForBattle(squad)
  }
}

// 复制体战：某名队友的"完美复制体"（单敌，镜像宿敌）
export function createCloneBattle(p: PlayerState, ally: Companion): CombatSetup {
  const a = ally.attributes
  const total = totalAttr(a)
  const clone: EnemyUnitDef = {
    id: 'clone_' + ally.id,
    name: ally.name + '（复制体）',
    hp: Math.round(90 + total * 0.22),
    atk: 12 + Math.round(a.str * 0.15),
    def: 4 + Math.round(a.vit * 0.05),
    move: 3,
    abilities: ['strike', 'rifle', 'guard'],
    portrait: portraitFor(ally.id),
    clone: true
  }
  return {
    player: p,
    enemyUnits: [clone],
    kind: '复制体',
    allies: []
  }
}

// 团战专用复制体：克隆某名队友（用于更后期玩法 / 镜像宿敌）
export function spawnClone(ally: Companion): Companion {
  return {
    ...ally,
    id: ally.id + '-clone',
    name: ally.name + '（复制体）',
    loyalty: 0,
    trust: 0,
    alive: true,
    personality: '没有自我、只执行命令的完美复制品。'
  }
}

// 估算敌方小队强度（公告板展示 / balance-sim 参考）
export function estimateTeamPower(enemies: EnemyUnitDef[]): number {
  return enemies.reduce((sum, e) => sum + e.atk + e.def + Math.round(e.hp / 5), 0)
}

// —— 真实对手队伍（读 worldSim 账本生成，互不与玩家耦合）——
// 数值沿用恶魔镜像的同尺度公式（hp=70+total*0.18 等），但输入来自账本 attrTotal/geneLock/bloodline，
// 并标 team=true（红染视觉）。3 名敌人构成"小队对决"。
function makeTeamEnemyDef(ledger: TeamLedger, idKey: string, name: string): EnemyUnitDef {
  const total = ledger.attrTotal
  // 用 total 估算等效 str/vit（六维均摊），与恶魔公式同尺度
  const eqStr = total / 6
  const eqVit = total / 6
  const hp = Math.round(70 + total * 0.18) + ledger.geneLock * 8
  return {
    id: 'team_' + idKey,
    name,
    hp,
    atk: 8 + Math.round(eqStr * 0.13),
    def: 3 + Math.round(eqVit * 0.04),
    move: 3,
    abilities: ['strike', 'rifle', 'guard', ...kitForBloodline(ledger.bloodlines[ledger.bloodlines.length - 1]).filter((x) => x !== 'medkit')],
    portrait: '/assets/avatars/player_combat.png',
    team: true
  }
}

// 由某真实队伍的账本生成团战敌方小队（玩家 + 存活队友对阵该队 3 名精锐）
export function buildTeamBattleEnemies(ledger: TeamLedger): EnemyUnitDef[] {
  return [
    makeTeamEnemyDef(ledger, ledger.id + '_lead', `对手·${ledger.name}队长`),
    makeTeamEnemyDef(ledger, ledger.id + '_a', `对手·${ledger.name}精锐甲`),
    makeTeamEnemyDef(ledger, ledger.id + '_b', `对手·${ledger.name}精锐乙`)
  ]
}

// 创建与某真实队伍的团战（失败 = 抹杀；胜利则对方被抹杀）
export function createTeamBattleVs(p: PlayerState, squad: Companion[], ledger: TeamLedger): CombatSetup {
  return {
    player: p,
    enemyUnits: buildTeamBattleEnemies(ledger),
    kind: 'realteam',
    allies: alliesForBattle(squad)
  }
}

export { DEMON_TEAM_NAME }
