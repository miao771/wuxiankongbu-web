// 六边形战术战棋引擎（Into the Breach 式）
// OSS 栈：boardgame.io（回合/状态/悔棋）+ rot-js Path.Dijkstra（敌人 AI 寻路）+ honeycomb-grid（网格数学）
// 机制：敌人意图 telegraph（玩家阶段展示红格/攻击预告）→ 玩家移动+技能 → 结束回合同步结算（走位/推挤入陷阱/借地形反杀）
import type { Game } from 'boardgame.io'
import type {
  HexCombatState,
  HexCell,
  Unit,
  HazardKind,
  HexCoord,
  Ability,
  Outcome,
  CombatKind,
  PlayerState,
  CombatPrep,
  CombatFx,
  FxKind,
  Faction
} from './types'
import { ABILITIES, kitForBloodline } from '../data/abilities'
import { OUTPOST_BATTLE, XINMO } from '../data/balance'
import { HAZARDS, defaultHazards, SCENARIO_HAZARDS } from '../data/hazards'
import { isReplayRun } from './coreLoop'
import {
  boardCoords,
  neighbors,
  distance,
  key,
  inBoard,
  lineCells,
  reachable,
  offsetToAxial
} from './hex'
import { decideEnemy, decideAlly, type AllyPlan } from './goap'

// ===== 特效事件流（动画/粒子覆盖层 FxLayer 消费）=====
// combatGame 各伤害/治疗/爆炸/击退/技能分支 push 结构化事件，表现层据此播放演出。
let fxSeq = 0
function pushFx(G: HexCombatState, fx: Omit<CombatFx, 'id'>) {
  G.fx.push({ ...fx, id: fxSeq++ })
}

// ===== 敌人定义 =====
export interface EnemyUnitDef {
  id: string
  name: string
  hp: number
  atk: number
  def: number
  move?: number
  abilities?: string[]
  portrait?: string
  demon?: boolean
  clone?: boolean
  team?: boolean // 真实对手队伍（非恶魔镜像），红染视觉
}

// ===== 单位生成 =====
function makePlayerUnit(p: PlayerState, q: number, r: number): Unit {
  return {
    id: 'player',
    name: p.name,
    faction: 'player',
    q,
    r,
    hp: p.hp,
    maxHp: p.maxHp,
    atk: 10 + Math.floor(p.attributes.str / 4) + p.geneLock * 2,
    def: 6 + Math.floor(p.attributes.vit / 6) + Math.floor(p.geneLock / 2),
    move: 3,
    abilities: kitForBloodline(p.bloodline),
    portrait: '/assets/avatars/player_combat.png',
    emotion: 'combat',
    geneLock: p.geneLock,
    xinmo: p.xinmo,
    bloodline: p.bloodline
  }
}

export interface AllyLike {
  id: string // 稳定 id，用于在战斗结束后把阵亡单位映射回 squad 成员
  name: string
  attributes: PlayerState['attributes']
  bloodline?: string
  portrait?: string
  // 队友人设（驱动 AI 行为倾向）
  traits?: string[]
  loyalty?: number
  trust?: number
  personality?: string
  archetype?: string
}

function makeAllyUnit(m: AllyLike, q: number, r: number): Unit {
  const vit = m.attributes.vit
  return {
    id: m.id,
    name: m.name,
    faction: 'ally',
    q,
    r,
    hp: 70 + vit,
    maxHp: 70 + vit,
    atk: 8 + Math.floor(m.attributes.str / 5),
    def: 5 + Math.floor(vit / 7),
    move: 3,
    abilities: kitForBloodline(m.bloodline),
    portrait: m.portrait ?? '/assets/avatars/player_combat.png',
    emotion: 'combat',
    traits: m.traits,
    loyalty: m.loyalty,
    trust: m.trust,
    personality: m.personality,
    archetype: m.archetype,
    bloodline: m.bloodline
  }
}

function makeEnemyUnit(def: EnemyUnitDef, q: number, r: number): Unit {
  return {
    id: def.id,
    name: def.name,
    faction: 'enemy',
    q,
    r,
    hp: def.hp,
    maxHp: def.hp,
    atk: def.atk,
    def: def.def,
    move: def.move ?? 2,
    abilities: def.abilities ?? ['strike'],
    portrait: def.portrait,
    emotion: 'angry',
    demon: def.demon,
    clone: def.clone
  }
}

// 由副本 boss id 取敌人单位定义
export function enemyDefForBoss(enemyId: string): EnemyUnitDef {
  const MAP: Record<string, EnemyUnitDef> = {
    kayako: { id: 'kayako', name: '伽椰子 · 怨鬼形态', hp: 150, atk: 20, def: 8, move: 3, abilities: ['strike', 'wailBurst'], portrait: '/assets/npcs/kayako_combat.png' },
    tyrant: { id: 'tyrant', name: '暴君 · T-103', hp: 240, atk: 28, def: 15, move: 2, abilities: ['strike', 'lineCannon', 'chargeStomp'], portrait: '/assets/npcs/tyrant.png' },
    alien: { id: 'alien', name: '异形 · 女王护卫', hp: 185, atk: 25, def: 11, move: 3, abilities: ['strike', 'acid', 'acidLine'], portrait: '/assets/npcs/alien.png' },
    raptor: { id: 'raptor', name: '迅猛龙 · 阿尔法', hp: 135, atk: 23, def: 6, move: 4, abilities: ['strike', 'raptorLunge'], portrait: '/assets/npcs/raptor.png' },
    mummy: { id: 'mummy', name: '不朽祭司 · 伊莫顿', hp: 215, atk: 26, def: 13, move: 2, abilities: ['strike', 'sandBurst'], portrait: '/assets/npcs/mummy.png' },
    nemesis: { id: 'nemesis', name: '追踪者 · Nemesis', hp: 260, atk: 30, def: 16, move: 2, abilities: ['strike', 'rifle', 'railLine'], portrait: '/assets/npcs/tyrant.png' },
    queen: { id: 'queen', name: '异形女王 · 母巢之主', hp: 320, atk: 28, def: 14, move: 2, abilities: ['strike', 'acid', 'acidLine'], portrait: '/assets/npcs/alien.png' }
  }
  return MAP[enemyId] ?? MAP.kayako
}

// 战前布置失败 → 敌方增援：Boss 的弱化残体（复用其立绘，无需新素材）
const REINFORCE_NAME: Record<string, string> = {
  kayako: '怨念残影',
  tyrant: '舔食者 · Licker',
  nemesis: '追踪寄生体',
  queen: '异形战士',
  alien: '抱脸虫群体',
  raptor: '迅猛龙 · 幼体',
  mummy: '圣甲虫尸群'
}
export function reinforcementFor(bossId: string): EnemyUnitDef {
  const base = enemyDefForBoss(bossId)
  return {
    ...base,
    id: base.id + '_add',
    name: REINFORCE_NAME[bossId] ?? `${base.name} · 残体`,
    hp: Math.round(base.hp * 0.42),
    atk: Math.round(base.atk * 0.7),
    def: Math.max(2, Math.round(base.def * 0.5)),
    move: (base.move ?? 2) + 1,
    abilities: ['strike']
  }
}

// 危险度爆表时的强制遭遇：按副本主题生成一群弱化杂兵（无需新素材，复用 Boss 立绘）
const AMBUSH_FLAVOR: Record<string, { names: string[]; portrait: string }> = {
  juon: { names: ['怨灵', '咒怨残影', '惨白手臂'], portrait: '/assets/npcs/kayako_combat.png' },
  re: { names: ['丧尸', '舔食者', '丧尸犬'], portrait: '/assets/npcs/tyrant.png' },
  re2: { names: ['丧尸', '舔食者', '丧尸犬'], portrait: '/assets/npcs/tyrant.png' },
  death: { names: ['死兆', '命运丝线', '坠落阴影'], portrait: '/assets/npcs/mummy.png' },
  alien: { names: ['抱脸虫', '异形幼体', '工蜂异形'], portrait: '/assets/npcs/alien.png' },
  alien2: { names: ['抱脸虫', '异形护卫', '工蜂异形'], portrait: '/assets/npcs/alien.png' },
  jurassic: { names: ['迅猛龙', '幼龙', '翼龙'], portrait: '/assets/npcs/raptor.png' },
  mummy: { names: ['圣甲虫尸群', '木乃伊仆从', '咒法亡魂'], portrait: '/assets/npcs/mummy.png' },
  starship: { names: ['虫族冲锋兵', '虫族喷酸兵', '虫族工兵'], portrait: '/assets/npcs/alien.png' },
  lotr: { names: ['半兽人', '戒灵爪牙', '炎魔余烬'], portrait: '/assets/npcs/mummy.png' }
}

// 构建"危险爆发"强制遭遇：3 只按玩家属性小幅缩放的杂兵，kind 为副本（可撤退）
export function createAmbush(player: PlayerState, allies: AllyLike[], scenarioId?: string | null): CombatSetup {
  const fl = AMBUSH_FLAVOR[scenarioId ?? ''] ?? AMBUSH_FLAVOR.juon
  const count = 3
  const baseHp = 50 + Math.floor(player.attributes.vit * 0.6)
  const baseAtk = 11 + Math.floor(player.attributes.str * 0.18)
  const enemyUnits: EnemyUnitDef[] = []
  for (let i = 0; i < count; i++) {
    const name = i < fl.names.length ? fl.names[i] : `${fl.names[i % fl.names.length]}·${i}`
    enemyUnits.push({
      id: `ambush_${i}`,
      name,
      hp: baseHp,
      atk: baseAtk,
      def: 4,
      move: 2 + (i % 2),
      abilities: ['strike'],
      portrait: fl.portrait
    })
  }
  return {
    player,
    enemyUnits,
    kind: '副本',
    allies,
    scenarioId,
    prep: null
  }
}

// ===== 初始棋盘 =====
// 敌方出生点：按棋盘动态铺开（从右上角向外螺旋取 N 个空位），
// 避免固定 4 格导致 >4 敌人叠格的隐藏崩溃上限。
function enemySpawnCells(cells: HexCell[], n: number): HexCoord[] {
  // 优先序（offset 坐标，与旧版 4 个常用点一致，保证 ≤4 敌的观感不变）
  const preferredOffset: Array<[number, number]> = [
    [5, 0], [3, 1], [6, 1], [4, 0],
    [2, 0], [6, 2], [1, 1], [5, 2],
    [4, 2], [3, 0], [0, 1], [6, 0],
    [2, 1], [5, 1], [1, 0], [4, 1],
    [3, 2], [2, 2], [0, 0], [1, 2]
  ]
  const isHaz = (q: number, r: number) => cells.some((c) => c.q === q && c.r === r && c.hazard)
  const ordered: HexCoord[] = []
  for (const [col, row] of preferredOffset) {
    const ax = offsetToAxial(col, row)
    if (cells.some((c) => c.q === ax.q && c.r === ax.r) && !isHaz(ax.q, ax.r)) ordered.push(ax)
  }
  // 补足：若地形吃掉了太多候选，加入其余非地形的敌人半场格
  if (ordered.length < n) {
    for (const c of cells) {
      if (c.r <= 2 && !c.hazard && !ordered.some((o) => o.q === c.q && o.r === c.r)) ordered.push({ q: c.q, r: c.r })
      if (ordered.length >= n) break
    }
  }
  return ordered.slice(0, Math.max(n, 1))
}

export interface CombatSetup {
  player: PlayerState
  enemyUnits: EnemyUnitDef[]
  kind: CombatKind
  allies?: AllyLike[]
  scenarioId?: string | null
  prep?: CombatPrep | null // 战前布置（Boss 遭遇的检定结果折算成的战场修正）
}

function buildInitialState(opts: CombatSetup): HexCombatState {
  const prep = opts.prep ?? undefined
  const cells: HexCell[] = boardCoords().map((c) => ({ q: c.q, r: c.r }))
  // 地形布置：优先用副本签名布局，让战场呼应各自空间；无则回退默认
  const layout = (opts.scenarioId && SCENARIO_HAZARDS[opts.scenarioId]) || defaultHazards()
  for (const h of layout) {
    const ax = offsetToAxial(h.col, h.row)
    const cell = cells.find((x) => x.q === ax.q && x.r === ax.r)
    if (cell) {
      cell.hazard = h.kind
      cell.hazardPower = HAZARDS[h.kind].power
      // A-PROPSKIN：副本专属皮肤只随布局注入外观 id，机制仍取 HAZARDS[kind]
      const skin = (h as { skin?: string }).skin
      if (skin) cell.hazardSkin = skin
    }
  }
  // 战前布置·借地形：在敌方半场额外埋设爆炸桶
  if (prep?.barrels) {
    const spots = [
      { col: 4, row: 1 },
      { col: 5, row: 1 },
      { col: 6, row: 0 },
      { col: 3, row: 0 }
    ].slice(0, prep.barrels)
    for (const s of spots) {
      const ax = offsetToAxial(s.col, s.row)
      const cell = cells.find((x) => x.q === ax.q && x.r === ax.r)
      if (cell && !cell.hazard) {
        cell.hazard = 'barrel'
        cell.hazardPower = HAZARDS.barrel.power
      }
    }
  }

  const units: Unit[] = []
  // 玩家在左下，队友在其旁，敌人散布右上
  const pSpot = offsetToAxial(1, 5)
  const pUnit = makePlayerUnit(opts.player, pSpot.q, pSpot.r)
  if (prep?.playerShield) pUnit.shield = prep.playerShield
  units.push(pUnit)
  const allySpots = [offsetToAxial(0, 4), offsetToAxial(2, 5), offsetToAxial(0, 5)]
  ;(opts.allies ?? []).slice(0, 3).forEach((m, i) => {
    const s = allySpots[i]
    const au = makeAllyUnit(m, s.q, s.r)
    if (prep?.allyShield) au.shield = prep.allyShield
    units.push(au)
  })
  // 战前布置：削弱/激怒敌人 + 可能的增援
  const enemyDefs = opts.enemyUnits.map((d) => ({ ...d }))
  if (prep) {
    for (const d of enemyDefs) {
      if (prep.enemyHpMul) d.hp = Math.max(30, Math.round(d.hp * prep.enemyHpMul))
      if (prep.enemyAtkMul) d.atk = Math.max(4, Math.round(d.atk * prep.enemyAtkMul))
    }
    if (prep.reinforce && enemyDefs[0]) enemyDefs.push(reinforcementFor(enemyDefs[0].id))
  }
  // 敌人出生点按棋盘动态铺开（避免 >4 敌叠格）
  const enemySpots = enemySpawnCells(cells, enemyDefs.length)
  enemyDefs.forEach((def, i) => {
    const spot = enemySpots[Math.min(i, enemySpots.length - 1)]
    units.push(makeEnemyUnit(def, spot.q, spot.r))
  })

  const state: HexCombatState = {
    cells,
    units,
    turn: 1,
    phase: 'plan',
    log:
      opts.kind === '团战'
        ? ['【团战 · 恶魔队】你内心的黑暗面自虚空中浮现，冷笑着举起兵刃。']
        : opts.kind === '复制体'
          ? ['【复制体战】你的完美镜像自虚空中凝聚，毫无惧意地逼近。']
          : opts.kind === 'realteam'
            ? [`【团战 · 对手队伍】平行盒子宇宙的强敌自虚空中降临，杀意凝成了实质。`]
            : ['【战斗开始】敌人意图已显现——红格为其计划的移动与攻击。'],
    over: false,
    fx: [],
    kind: opts.kind,
    autoAlly: true,
    width: 7,
    height: 6
  }
  computeIntents(state)
  // 战前布置日志 + 抢占先手（敌人首回合无意图，不行动）
  if (prep) {
    state.log.push(`【战前布置：${prep.label}】${prep.note ?? ''}`.trim())
    const buffs: string[] = []
    if (prep.enemyHpMul && prep.enemyHpMul < 1) buffs.push(`敌方生命 -${Math.round((1 - prep.enemyHpMul) * 100)}%`)
    if (prep.enemyHpMul && prep.enemyHpMul > 1) buffs.push(`敌方生命 +${Math.round((prep.enemyHpMul - 1) * 100)}%`)
    if (prep.enemyAtkMul && prep.enemyAtkMul !== 1)
      buffs.push(`敌方攻击 ${prep.enemyAtkMul > 1 ? '+' : '-'}${Math.round(Math.abs(prep.enemyAtkMul - 1) * 100)}%`)
    if (prep.playerShield) buffs.push(`你获得 ${prep.playerShield} 点护盾`)
    if (prep.allyShield) buffs.push(`队友各获得 ${prep.allyShield} 点护盾`)
    if (prep.barrels) buffs.push(`敌方半场埋设 ${prep.barrels} 处爆炸桶`)
    if (prep.reinforce) buffs.push('敌方增援已抵达')
    if (prep.firstStrike) {
      for (const e of enemyUnits(state)) e.intent = undefined
      buffs.push('你抢占先手——敌人本回合来不及反应')
    }
    if (buffs.length) state.log.push('· ' + buffs.join('；'))
  }
  return state
}

// ===== 查询辅助 =====
function occupiedSet(G: HexCombatState, exceptId?: string): Set<string> {
  const s = new Set<string>()
  for (const u of G.units) if (u.hp > 0 && u.id !== exceptId) s.add(key(u.q, u.r))
  return s
}

function playerUnits(G: HexCombatState): Unit[] {
  return G.units.filter((u) => u.hp > 0 && (u.faction === 'player' || u.faction === 'ally'))
}
function enemyUnits(G: HexCombatState): Unit[] {
  return G.units.filter((u) => u.hp > 0 && u.faction === 'enemy')
}
function unitAt(G: HexCombatState, q: number, r: number): Unit | undefined {
  return G.units.find((u) => u.hp > 0 && u.q === q && u.r === r)
}
function cellAt(G: HexCombatState, q: number, r: number): HexCell | undefined {
  return G.cells.find((c) => c.q === q && c.r === r)
}

// ===== 敌人 AI（GOAP 决策：集火 / 撤退）=====
function computeIntents(G: HexCombatState) {
  for (const e of enemyUnits(G)) {
    e.intent = decideEnemy(G, e)
  }
}

// ===== 伤害与地形 =====
function applyDamage(
  G: HexCombatState,
  target: Unit,
  raw: number,
  ignoreDef = false,
  opts: { kind?: FxKind; faction?: Faction; by?: string } = {}
) {
  const onCell = cellAt(G, target.q, target.r)
  const cover = !!onCell?.hazard && !!HAZARDS[onCell.hazard]?.cover
  let dmg = Math.max(1, raw - (ignoreDef ? 0 : Math.floor(target.def / 3)))
  if (cover) dmg = Math.max(1, Math.floor(dmg * 0.65))
  if (target.shield && target.shield > 0) {
    const absorbed = Math.min(target.shield, dmg)
    target.shield -= absorbed
    dmg -= absorbed
    if (absorbed > 0) {
      G.log.push(`${target.name} 的护盾吸收了 ${absorbed} 点。`)
      pushFx(G, { kind: 'shield', q: target.q, r: target.r, faction: target.faction, to: target.id, amount: absorbed, t: fxSeq })
    }
  }
  if (dmg <= 0) return
  target.hp = Math.max(0, target.hp - dmg)
  target.emotion = 'hurt'
  G.log.push(`${target.name} 受到 ${dmg} 点伤害${cover ? '（掩体减伤）' : ''}（${target.hp}/${target.maxHp}）。`)
  pushFx(G, { kind: opts.kind ?? 'slash', q: target.q, r: target.r, faction: opts.faction ?? target.faction, by: opts.by, to: target.id, amount: dmg, t: fxSeq })
  pushFx(G, { kind: 'blood', q: target.q, r: target.r, faction: opts.faction ?? target.faction, by: opts.by, to: target.id, t: fxSeq })
  if (target.hp <= 0) {
    G.log.push(`【${target.name} 被击溃】`)
    pushFx(G, { kind: 'death', q: target.q, r: target.r, faction: target.faction, by: opts.by, to: target.id, t: fxSeq })
    triggerHazardOnDeath(G, target)
  }
}

// 单位死亡若紧邻爆炸物，引发连锁
function triggerHazardOnDeath(G: HexCombatState, dead: Unit) {
  for (const nb of neighbors(dead.q, dead.r)) {
    const cell = cellAt(G, nb.q, nb.r)
    if (isExplosive(cell?.hazard)) explodeHazard(G, cell)
  }
}

// 是否爆炸物（被命中或邻近死亡时引爆，如爆炸桶/燃料罐/圣甲虫瓮）
function isExplosive(kind?: HazardKind): boolean {
  const d = kind ? HAZARDS[kind] : undefined
  return !!d && d.trigger === 'adjacentHit' && d.consume === true
}

function explodeHazard(G: HexCombatState, cell: HexCell) {
  const def = HAZARDS[cell.hazard!]
  cell.hazard = undefined
  cell.hazardPower = undefined
  G.log.push('【爆炸桶】轰然炸开，火光吞没了周围一圈！')
  pushFx(G, { kind: 'explosion', q: cell.q, r: cell.r, t: fxSeq })
  for (const c of [{ q: cell.q, r: cell.r }, ...neighbors(cell.q, cell.r)]) {
    const u = unitAt(G, c.q, c.r)
    if (u) applyDamage(G, u, def.power, true)
  }
  // 爆炸后留下火场
  cell.hazard = 'fire'
  cell.hazardPower = HAZARDS.fire.power
}

// 单位进入/停留地形触发
function enterHazard(G: HexCombatState, u: Unit) {
  const cell = cellAt(G, u.q, u.r)
  if (!cell?.hazard || u.hp <= 0) return
  const def = HAZARDS[cell.hazard]
  if (isExplosive(def.kind)) {
    explodeHazard(G, cell)
    return
  }
  if (def.trigger !== 'enter') return
  if (def.power > 0) {
    G.log.push(`${u.name} 踏入${def.name}。`)
    applyDamage(G, u, def.power, def.kind === 'acid')
    if (def.kind === 'acid') u.def = Math.max(0, u.def - 2)
    if (def.consume) {
      cell.hazard = undefined
      cell.hazardPower = undefined
    }
  }
}

// ===== 技能执行 =====
function doAbility(G: HexCombatState, caster: Unit, ability: Ability, targetCoord: HexCoord, burst: boolean) {
  const mult = burst ? 1.5 : 1
  const pow = Math.round(ability.power * mult)
  if (ability.kind === 'attack' || ability.kind === 'ranged') {
    const t = unitAt(G, targetCoord.q, targetCoord.r)
    if (!t) return
    G.log.push(`${caster.name} 施展【${ability.name}】${burst ? '（基因锁爆发）' : ''}。`)
    applyDamage(G, t, pow + Math.floor(caster.atk * 0.4), ability.bloodline === 'alien', {
      kind: ability.kind === 'ranged' ? 'projectile' : 'slash',
      faction: caster.faction,
      by: caster.id
    })
    // 吸血
    if (ability.id === 'vampire') {
      const heal = Math.floor(pow * 0.5)
      caster.hp = Math.min(caster.maxHp, caster.hp + heal)
      G.log.push(`${caster.name} 汲取 ${heal} 点生命。`)
      pushFx(G, { kind: 'heal', q: caster.q, r: caster.r, faction: caster.faction, by: caster.id, to: caster.id, amount: heal, t: fxSeq })
    }
  } else if (ability.kind === 'push') {
    const t = unitAt(G, targetCoord.q, targetCoord.r)
    if (!t) return
    G.log.push(`${caster.name} 以念力将 ${t.name} 推开！`)
    pushUnit(G, caster, t, ability.power)
  } else if (ability.kind === 'aoe') {
    G.log.push(`${caster.name} 引爆【${ability.name}】！`)
    const zone = [targetCoord, ...neighbors(targetCoord.q, targetCoord.r)]
    for (const c of zone) {
      const t = unitAt(G, c.q, c.r)
      if (t && t.id !== caster.id) applyDamage(G, t, pow, true, { kind: 'explosion', faction: caster.faction, by: caster.id })
      const cell = cellAt(G, c.q, c.r)
      if (isExplosive(cell?.hazard)) explodeHazard(G, cell)
    }
  } else if (ability.kind === 'line') {
    G.log.push(`${caster.name} 射出【${ability.name}】！`)
    const zone = lineCells({ q: caster.q, r: caster.r }, targetCoord, ability.range)
    for (const c of zone) {
      const t = unitAt(G, c.q, c.r)
      if (t && t.id !== caster.id) applyDamage(G, t, pow, true, { kind: 'explosion', faction: caster.faction, by: caster.id })
      const cell = cellAt(G, c.q, c.r)
      if (isExplosive(cell?.hazard)) explodeHazard(G, cell)
    }
  } else if (ability.kind === 'heal') {
    const t = unitAt(G, targetCoord.q, targetCoord.r)
    if (t && (t.faction === 'player' || t.faction === 'ally')) {
      t.hp = Math.min(t.maxHp, t.hp + pow)
      t.emotion = 'combat'
      G.log.push(`${caster.name} 为 ${t.name} 恢复 ${pow} 点生命。`)
      pushFx(G, { kind: 'heal', q: t.q, r: t.r, faction: caster.faction, by: caster.id, to: t.id, amount: pow, t: fxSeq })
    }
  } else if (ability.kind === 'buff') {
    caster.shield = (caster.shield ?? 0) + pow
    G.log.push(`${caster.name} 架起防御，获得 ${pow} 点护盾。`)
    pushFx(G, { kind: 'shield', q: caster.q, r: caster.r, faction: caster.faction, by: caster.id, to: caster.id, amount: pow, t: fxSeq })
  }
}

// 沿远离施法者方向推动，撞墙/撞人受额外伤害，推入陷阱触发
function pushUnit(G: HexCombatState, from: HexCoord, t: Unit, steps: number) {
  const startQ = t.q
  const startR = t.r
  const dirQ = Math.sign(t.q - from.q)
  const dirR = Math.sign(t.r - from.r)
  const dq = dirQ === 0 && dirR === 0 ? 1 : dirQ
  const dr = dirR
  for (let i = 0; i < steps; i++) {
    const nq = t.q + dq
    const nr = t.r + dr
    if (!inBoard(nq, nr)) {
      applyDamage(G, t, 6, true)
      G.log.push(`${t.name} 重重撞在墙上。`)
      break
    }
    const blocker = unitAt(G, nq, nr)
    if (blocker) {
      applyDamage(G, t, 6, true)
      applyDamage(G, blocker, 6, true)
      G.log.push(`${t.name} 与 ${blocker.name} 撞作一团。`)
      break
    }
    t.q = nq
    t.r = nr
  }
  if (t.q !== startQ || t.r !== startR) {
    pushFx(G, { kind: 'knockback', q: startQ, r: startR, toQ: t.q, toR: t.r, faction: t.faction, to: t.id, t: fxSeq })
  }
  enterHazard(G, t)
}

// ===== 敌人回合结算 =====
function resolveEnemyTurn(G: HexCombatState) {
  for (const e of enemyUnits(G)) {
    const intent = e.intent
    if (!intent) continue
    for (const step of intent.path) {
      if (unitAt(G, step.q, step.r)) break // 被玩家走位挡住
      e.q = step.q
      e.r = step.r
    }
    enterHazard(G, e)
    if (e.hp <= 0) continue
    if (intent.attackTarget) {
      const t = G.units.find((u) => u.id === intent.attackTarget && u.hp > 0)
      const ab = intent.abilityId ? ABILITIES[intent.abilityId] : undefined
      if (t && ab && intent.targetCoord && distance(e, t) <= ab.range) {
        G.log.push(`${e.name} 施展【${ab.name}】！`)
        doAbility(G, e, ab, intent.targetCoord, false)
      } else if (t && distance(e, t) <= 1) {
        G.log.push(`${e.name} 扑向 ${t.name}！`)
        applyDamage(G, t, e.atk + Math.floor(Math.random() * 6), false, { kind: 'slash', faction: 'enemy', by: e.id })
      } else {
        G.log.push(`${e.name} 扑了个空——目标已经不在那里。`)
      }
    }
  }
}

// ===== 队友 AI（GOAP 决策：decideAlly 统一接管）=====
// 执行队友行动计划（移动 + 技能），与 boardgame.io move 解耦，供 endTurn 内同步调用
function executeAllyAction(G: HexCombatState, u: Unit, plan: AllyPlan) {
  let did = false
  if (plan.moveTo && !u.movedThisTurn && (plan.moveTo.q !== u.q || plan.moveTo.r !== u.r)) {
    const ok = reachable(u, u.move, occupiedSet(G, u.id)).some((c) => c.q === plan.moveTo!.q && c.r === plan.moveTo!.r)
    if (ok) {
      u.q = plan.moveTo.q
      u.r = plan.moveTo.r
      u.movedThisTurn = true
      enterHazard(G, u)
      checkOver(G)
      did = true
    }
  }
  if (plan.abilityId && !u.actedThisTurn) {
    const ab = ABILITIES[plan.abilityId]
    if (ab && u.abilities.includes(plan.abilityId) && plan.target) {
      const inRange = ab.targeting === 'self' || distance(u, plan.target) <= ab.range
      if (inRange) {
        if (plan.abilityId !== 'guard' && plan.abilityId !== 'medkit') G.log.push(`${u.name} 自动施展【${ab.name}】。`)
        doAbility(G, u, ab, plan.target, false)
        u.actedThisTurn = true
        checkOver(G)
        did = true
      }
    }
  }
  if (did) u.fought = true
}

// 队友自动作战阶段（endTurn 时调用；autoAlly 关闭则跳过）
function resolveAllies(G: HexCombatState) {
  if (!G.autoAlly) return
  for (const u of G.units) {
    if (u.faction !== 'ally' || u.hp <= 0) continue
    if (u.movedThisTurn && u.actedThisTurn) continue
    // 忠诚过低：可能迟疑未动（社会关系 → 战斗行为的轻量耦合）
    if (u.loyalty !== undefined && u.loyalty < 30 && Math.random() < 0.5) {
      u.hesitated = true
      G.log.push(`${u.name} 因疑虑而迟疑，未能果断行动。`)
      continue
    }
    const plan = decideAlly(G, u)
    executeAllyAction(G, u, plan)
  }
}

// 给 UI 的队友意图预告（青=计划移动，琥珀=计划出手目标）
export function allyIntentCells(G: HexCombatState): { move: Set<string>; target: Set<string> } {
  const move = new Set<string>()
  const target = new Set<string>()
  if (!G.autoAlly) return { move, target }
  for (const u of G.units) {
    if (u.faction !== 'ally' || u.hp <= 0 || (u.movedThisTurn && u.actedThisTurn)) continue
    const plan = decideAlly(G, u)
    if (plan.moveTo && (plan.moveTo.q !== u.q || plan.moveTo.r !== u.r)) move.add(key(plan.moveTo.q, plan.moveTo.r))
    if (plan.target && plan.abilityId) target.add(key(plan.target.q, plan.target.r))
  }
  return { move, target }
}

function checkOver(G: HexCombatState) {
  if (enemyUnits(G).length === 0) {
    G.over = true
    G.outcome = 'survive'
    G.log.push('【胜利】战场归于死寂，敌人全部倒下。')
  } else if (playerUnits(G).length === 0) {
    G.over = true
    G.outcome = G.kind === '副本' ? 'dead' : 'erased'
    G.log.push(G.kind === '副本' ? '【败北】你倒在了血泊之中。' : '【失败】你的意识被黑暗吞噬，就此抹杀。')
  }
}

// 心魔档位（WORLDBIBLE §2.6 第3节）：低 <34 / 中 34–67 / 高 ≥68
function xinmoTierOf(x: number): 'low' | 'mid' | 'high' {
  if (x >= XINMO.highMin) return 'high'
  if (x >= XINMO.fuelThreshold) return 'mid'
  return 'low'
}

// 心魔失控演出（WORLDBIBLE §2.6 第3节）：基因锁爆发瞬间，心魔未净化者反噬自身行动——
//   中档（34–67）失控风险初现：时停视觉扭曲 + 概率误伤友军；
//   高档（≥68）战棋失控：高频攻击友军 / AI 反噬。
// 仅在 useAbility 的爆发分支调用；不改写既有战斗逻辑，且不写回任何 player 状态（性能演出）。
function resolveBurstUnrest(G: HexCombatState, u: Unit) {
  const tier = xinmoTierOf(u.xinmo ?? 0)
  if (tier === 'low') return
  const intensity = tier === 'high' ? 2 : 1
  // 视觉扭曲事件（FxLayer / GridCombatView 消费，intensity 决定演出强度）
  pushFx(G, { kind: 'unrest', q: u.q, r: u.r, faction: 'player', t: fxSeq, intensity })
  const allies = G.units.filter((a) => a.hp > 0 && a.faction === 'ally')
  const hitAlly =
    allies.length > 0 && (tier === 'high' ? Math.random() < 0.8 : Math.random() < 0.35)
  if (hitAlly) {
    // 取最近队友为误伤目标
    let victim = allies[0]
    let bestD = Infinity
    for (const a of allies) {
      const d = distance(u, a)
      if (d < bestD) {
        bestD = d
        victim = a
      }
    }
    // A-52（老板裁定② death-save）：友军 HP 夹下限 ≥1，杜绝「玩家自身高心魔爆发永久失去队友」的偏苛后果；
    // 仍保留「高档攻击友军」正典演出（faithful），只是伤害不再致死。
    const dmg = Math.min(Math.round(u.atk * 0.8), victim.hp - 1)
    G.log.push(
      tier === 'high'
        ? `【心魔失控】眼底的黑暗彻底接管了你的手臂——这一击狠狠砸在 ${victim.name} 身上！`
        : `【心魔反噬】黑暗自眼底翻涌，你的兵刃偏了轨道，误伤了 ${victim.name}！`
    )
    applyDamage(G, victim, dmg, false, { kind: 'slash', faction: 'player', by: u.id })
  } else if (tier === 'high') {
    G.log.push('【心魔翻涌】你听见了不属于自己的低语，握住兵刃的手微微颤抖……')
  }
}

// 基因锁绝境爆发判定（每场限一次）
function geneBurstFlavor(tier: number): string {
  // 各阶层独白锚定 WORLDBIBLE §2.6 基因锁设定：一阶身体失控、二阶领域感知、
  // 三阶心魔显形、四阶圣人合一、五阶完全解放。 visceral 行是共通的力量感收束。
  const tierLine: Record<number, string> = {
    1: '【基因锁 · 第一阶】肌肉纤维在尖叫中重组——你的身体记起了它从未学过的杀意。',
    2: '【基因锁 · 第二阶】世界骤然慢下。飞溅的血珠悬在半空，你能看清每一颗的轨迹。',
    3: '【基因锁 · 第三阶】黑暗里有东西在笑。你伸手握住它，让心魔成为你的刀。',
    4: '【基因锁 · 第四阶】圣人垂眸，万籁俱寂。你与心魔对视——然后，合一。',
    5: '【基因锁 · 第五阶】基因链寸寸崩解又重组。这一刻你不再是人，代价，回头再算。'
  }
  const visceral = '时间在你眼中凝固，血液沸腾如岩浆——这一瞬，战场属于你。'
  return `${tierLine[tier] ?? '【基因锁解放】力量自血脉深处轰然涌出。'}\n${visceral}`
}
function tryGeneBurst(G: HexCombatState, u: Unit): boolean {
  if (u.id !== 'player') return false
  if ((u.geneLock ?? 0) <= 0) return false
  if (u.hp > u.maxHp * 0.35) return false
  if (G.geneFlash) return false // 本场已用过
  G.geneBurstTier = u.geneLock
  G.geneFlash = geneBurstFlavor(u.geneLock)
  G.log.push(G.geneFlash.replace(/\n/g, ' '))
  return true
}

// ===== boardgame.io Game 定义 =====
export function createHexGame(setup: CombatSetup): Game<HexCombatState> {
  return {
    setup: () => buildInitialState(setup),
    moves: {
      selectUnit: ({ G }, unitId: string) => {
        const u = G.units.find((x) => x.id === unitId)
        if (u && u.hp > 0 && (u.faction === 'player' || u.faction === 'ally')) G.selected = unitId
        else G.selected = undefined
      },
      moveUnit: ({ G }, unitId: string, to: HexCoord) => {
        if (G.over) return
        const u = G.units.find((x) => x.id === unitId)
        if (!u || u.hp <= 0 || u.movedThisTurn) return
        if (u.faction === 'enemy') return
        if (!inBoard(to.q, to.r)) return
        if (unitAt(G, to.q, to.r)) return
        const ok = reachable(u, u.move, occupiedSet(G, u.id)).some((c) => c.q === to.q && c.r === to.r)
        if (!ok) return
        u.q = to.q
        u.r = to.r
        u.movedThisTurn = true
        if (u.faction === 'ally') u.fought = true
        enterHazard(G, u)
        checkOver(G)
      },
      useAbility: ({ G }, unitId: string, abilityId: string, target: HexCoord) => {
        if (G.over) return
        const u = G.units.find((x) => x.id === unitId)
        const ab = ABILITIES[abilityId]
        if (!u || !ab || u.hp <= 0 || u.actedThisTurn) return
        if (u.faction === 'enemy') return
        if (!u.abilities.includes(abilityId)) return
        if (ab.targeting !== 'self' && distance(u, target) > ab.range) return
        const burst = tryGeneBurst(G, u)
        doAbility(G, u, ab, target, burst)
        if (burst) {
          u.bonusAction = true
          G.log.push('（基因锁解放 · 本回合额外获得一次出手）')
          // 心魔失控演出：爆发瞬间心魔未净化者可能反噬自身行动（WORLDBIBLE §2.6 第3节）
          resolveBurstUnrest(G, u)
          // 不锁 actedThisTurn：爆发当回合可再出手一次（真正的"额外行动"）
        } else {
          u.actedThisTurn = true
        }
        if (u.faction === 'ally') u.fought = true
        checkOver(G)
      },
      endTurn: ({ G }) => {
        if (G.over) return
        resolveAllies(G) // 队友自动作战（若开启）
        checkOver(G)
        if (G.over) return
        resolveEnemyTurn(G)
        checkOver(G)
        if (G.over) return
        for (const u of G.units) {
          u.movedThisTurn = false
          u.actedThisTurn = false
          u.bonusAction = false
          if (u.hp > 0 && u.emotion === 'hurt') u.emotion = 'combat'
        }
        G.turn += 1
        G.selected = undefined
        computeIntents(G)
      },
      setAutoAlly: ({ G }, v: boolean) => {
        G.autoAlly = v
      },
      // 战斗内使用消耗品（治疗类）：由 UI 先经 player.consumeItem 扣除纳戒物品，再调用此 move 治疗战场单位
      useCombatItem: ({ G }, unitId: string, heal: number) => {
        if (G.over) return
        const u = G.units.find((x) => x.id === unitId)
        if (!u || u.hp <= 0 || u.faction === 'enemy') return
        u.hp = Math.min(u.maxHp, u.hp + heal)
        G.log.push(`${u.name} 使用道具，恢复 ${heal} 点生命`)
      }
    },
    turn: { minMoves: 0 }
  }
}

// ===== 给 UI 用的查询辅助 =====
export function reachableFor(G: HexCombatState, unitId: string): HexCoord[] {
  const u = G.units.find((x) => x.id === unitId)
  if (!u || u.hp <= 0 || u.movedThisTurn) return []
  return reachable(u, u.move, occupiedSet(G, u.id))
}

export function validTargets(G: HexCombatState, unitId: string, abilityId: string): HexCoord[] {
  const u = G.units.find((x) => x.id === unitId)
  const ab = ABILITIES[abilityId]
  if (!u || !ab) return []
  const out: HexCoord[] = []
  for (const c of G.cells) {
    const d = distance(u, c)
    if (ab.targeting === 'self') {
      if (c.q === u.q && c.r === u.r) out.push({ q: c.q, r: c.r })
    } else if (d > ab.range) {
      continue
    } else if (ab.targeting === 'enemy') {
      const t = unitAt(G, c.q, c.r)
      if (t && t.faction === 'enemy') out.push({ q: c.q, r: c.r })
    } else if (ab.targeting === 'ally') {
      const t = unitAt(G, c.q, c.r)
      if (t && (t.faction === 'player' || t.faction === 'ally')) out.push({ q: c.q, r: c.r })
    } else if (ab.targeting === 'tile') {
      out.push({ q: c.q, r: c.r })
    }
  }
  return out
}

// 敌人意图覆盖的格子（UI 红格）
// 按"实际可达"渲染：模拟敌人沿计划路径推进，遇阻挡即停（与 resolveEnemyTurn 同逻辑），
// 只高亮真正走得到的格子，且仅当敌人最终落点在攻击射程内才标攻击红格，消除"过度承诺"。
export function intentCells(G: HexCombatState): Array<{ q: number; r: number; attack: boolean }> {
  const out: Array<{ q: number; r: number; attack: boolean }> = []
  for (const e of enemyUnits(G)) {
    if (!e.intent) continue
    // 模拟推进：每步若被占用则停（intent.path 不含起点，与 resolveEnemyTurn 一致）
    const reachablePath: HexCoord[] = []
    for (const step of e.intent.path) {
      if (unitAt(G, step.q, step.r)) break
      reachablePath.push(step)
    }
    for (const c of reachablePath) out.push({ q: c.q, r: c.r, attack: false })
    if (e.intent.attackTarget) {
      const t = G.units.find((u) => u.id === e.intent!.attackTarget && u.hp > 0)
      if (t) {
        const finalPos = reachablePath.length ? reachablePath[reachablePath.length - 1] : { q: e.q, r: e.r }
        const ab = e.intent.abilityId ? ABILITIES[e.intent.abilityId] : undefined
        const inRange = ab ? distance(finalPos, t) <= ab.range : distance(finalPos, t) <= 1
        if (inRange) {
          // 把 aoe / 线状技能的危险区整片高亮，让玩家看得到该躲哪（telegraph）
          if (ab && ab.kind === 'aoe') {
            for (const c of [t, ...neighbors(t.q, t.r)]) out.push({ q: c.q, r: c.r, attack: true })
          } else if (ab && ab.kind === 'line') {
            // lineCells 末端可能超界（与其余分支不同），下方 if (inBoard(c.q, c.r)) 已过滤，杜绝棋盘外「幽灵格」（A-41 已修）
            for (const c of lineCells(finalPos, t, ab.range)) {
              if (inBoard(c.q, c.r)) out.push({ q: c.q, r: c.r, attack: true })
            }
          } else {
            out.push({ q: t.q, r: t.r, attack: true })
          }
        }
      }
    }
  }
  return out
}

// ===== 战斗结束结算（副本奖励由 player.settle 单源发放，这里只处理团战/复制体）=====
// 奖励门控三条（A-12），三者任一命中即零产出：
//  1) 副本内正战（`inScenario`）—— 战果并入 `scenario.reward`，由 finishSurvive → settle 单源发放；
//  2) 重温（`isReplayRun`）—— 与 A-02「重温 = 记忆回放，零货币产出」同口径；
//  3) 前哨复胜 —— 首胜全额，之后只剩线索性微额、且不再产支线剧情（§1.3）。
function awardBattleSpoils(
  G: HexCombatState,
  p: PlayerState,
  title: string,
  flavor: string,
  full: { points: number; branch: number },
  firstWin: boolean,
  inScenario: boolean,
  replay: boolean
) {
  if (inScenario) {
    G.log.push(`【${title}】${flavor}——战果并入本次副本结算，主神不另行赐赏。`)
    return
  }
  if (replay) {
    G.log.push(`【${title}】${flavor}——但这只是记忆回放，主神不会为同一段过去付两次账。`)
    return
  }
  const points = firstWin ? full.points : Math.round(full.points * OUTPOST_BATTLE.repeatPointsRate)
  const branch = firstWin ? full.branch : OUTPOST_BATTLE.repeatBranch
  p.rewardPoints += points
  if (branch > 0) p.branchPoints += branch
  G.log.push(
    firstWin
      ? `【${title}】${flavor}，主神赐下丰厚奖赏：+${points} 奖励点，+${branch} 支线剧情。`
      : `【${title}】${flavor}——同样的对手第二次已不算试炼，主神只折算残余线索：+${points} 奖励点。`
  )
}

export function concludeHexCombat(
  G: HexCombatState,
  p: PlayerState,
  ctx: { inScenario?: boolean } = {}
): Outcome {
  const player = G.units.find((u) => u.id === 'player')
  if (player) p.hp = Math.max(1, player.hp)
  if (G.outcome === 'survive') {
    const inScenario = !!ctx.inScenario
    const replay = isReplayRun(p)
    if (G.kind === '团战') {
      const firstWin = p.flags['teamBattleWon'] !== true
      p.flags['teamBattleWon'] = true
      awardBattleSpoils(G, p, '团战胜利', '你碾碎了心魔的镜像', OUTPOST_BATTLE.demon, firstWin, inScenario, replay)
    } else if (G.kind === '复制体') {
      const firstWin = p.flags['cloneBattleWon'] !== true
      p.flags['cloneBattleWon'] = true
      awardBattleSpoils(G, p, '复制体战胜利', '你击败了毫无破绽的自己', OUTPOST_BATTLE.clone, firstWin, inScenario, replay)
    } else if (G.kind === 'realteam') {
      // 真实对手队只能被抹杀一次（`ledger.alive` 守卫），天然不可复刷，故恒按首胜发放
      awardBattleSpoils(G, p, '团战胜利', '你碾碎了对手队伍', OUTPOST_BATTLE.realteam, true, inScenario, replay)
    }
  }
  return (G.outcome as Outcome) ?? 'dead'
}
