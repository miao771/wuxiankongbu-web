import { defineStore } from 'pinia'
import type { PlayerState, Scenario, Encounter, Outcome, AttrKey, HexCombatState, CombatPrep, Companion } from '../game/types'
import {
  createNewPlayer,
  reincarnate,
  resolveEncounter,
  settle,
  isReplayRun,
  REPLAY_FLAG,
  evaluateEnding,
  commitEnding,
  applyXinmo,
  tickXinmoPassives,
  purifyXinmo,
  normalizeLoadedPlayer,
  normalizeCompanion,
  normalizeTeamLedger,
  normalizeItem,
  migrateSave
} from '../game/coreLoop'
import type { EndingCheckpointId, MainEnding, RebuildContext } from '../data/story'
import {
  replayCheckpointSuspended,
  replayWritebackSuspended,
  replayAllyDownLine,
  REPLAY_INTERRUPT_LINES,
  isRebuildPeriod,
  nextRebuildMission
} from '../data/story'
import { findScenario, SCENARIOS, MISSION_ORDER } from '../data/scenarios'
import { useSquadStore } from './squad'
import { maybeBetray, maybeInnerDemon, adjustLoyalty } from '../game/social'
import { ATTR_BUY_COST, MAX_ATTR, XINMO } from '../data/balance'
import { sfx } from '../game/audio'
import { findBloodline, findSkill, findItem } from '../data/exchanges'
import { makeInstance } from '../data/items'
import { findCompanionTemplate } from '../data/companions'
import { RANDOM_EVENTS } from '../data/lore'
import { enemyDefForBoss, concludeHexCombat, createAmbush, type CombatSetup } from '../game/combatGame'
import { createTeamBattle, createCloneBattle, alliesForBattle, createTeamBattleVs } from '../game/teamBattle'
import { findManufacture } from '../game/manufacture'
import { initWorldTeams, advanceWorld, timeFreezeFlavor, type TeamLedger } from '../game/worldSim'

// 空间令牌键：遭遇 id 只在副本内唯一（subway/escape/core/lab 等已跨副本重名），
// 因此"已被前面的选择关闭"的令牌必须带副本作用域，否则 A 副本的抉择会静默关掉 B 副本的同名节点。
function closedKey(scenarioId: string, encId: string): string {
  return `closed_${scenarioId}_${encId}`
}

// A-45：重温进入前的 player 深拷贝（PlayerState 全为可 JSON 序列化的纯数据，无函数/Map/Date）。
// 用 JSON 往返而非 structuredClone，避免 Vue reactive proxy 在克隆期被代理追踪引入的边界问题。
function clonePlayer(p: PlayerState): PlayerState {
  return JSON.parse(JSON.stringify(p)) as PlayerState
}

// 主神复活一名阵亡队友的代价：1 支线剧情 + 随对方实力阶梯递增的奖励点
function reviveCostOf(m: Companion): number {
  const total = Object.values(m.attributes).reduce((a, b) => a + b, 0)
  return 800 + total * 15
}

type Scene = 'menu' | 'lord' | 'scenario' | 'combat' | 'result' | 'story' | 'prologue'

export const usePlayerStore = defineStore('player', {
  state: () => ({
    player: createNewPlayer('郑吒') as PlayerState,
    scene: 'menu' as Scene,
    scenarioId: null as string | null,
    encounterId: null as string | null,
    combatSetup: null as CombatSetup | null, // 六边形战棋的开局配置（战斗实时状态由 GridCombatView 持有）
    combatEnemyId: null as string | null,
    combatEncounterId: null as string | null, // 进入战斗时所在副本遭遇 id（用于战斗胜利后补全收尾节点）
    log: [] as string[],
    result: null as null | { outcome: Outcome; lines: string[] },
    geneFlash: null as null | string,
    hint: '' as string,
    prologueDone: false, // 序章（脑波广告→空荡主神空间→强制首通生化危机）是否已完成
    hasSave: false,
    worldTeams: [] as TeamLedger[], // 其它真实队伍的"世界账本"（恶魔队走玩家镜像，不在此列）
    exploreUsed: 0, // 本副本已使用的"探查环境"次数（压力系统：有限次数）
    exploreLimit: 3, // 本副本"探查环境"上限（由 Scenario.exploreLimit 初始化）
    // 本副本已踏足的遭遇 id（按到达顺序）。副本地图（ZoneMap）据此把 encounters 有向图
    // 渲染为「走过的路 / 当前所在 / 前方未知」，让副本恢复空间感，而不是一条看不见形状的文字流。
    // 与 exploreUsed 同属副本内运行态，不入存档。
    visitedEncounters: [] as string[],
    // 已落定、待玩家确认的主线结局（story.ts MAIN_ENDINGS）；非空时由 EndingOverlay 全屏接管
    ending: null as null | { def: MainEnding; lines: string[] },
    completedScenarios: [] as string[], // 已通关副本 id（主神按 MISSION_ORDER 顺序指派，完成推进下一个）
    // 重温期玩家被判抹杀/阵亡时进入「回放中断」页（唯一出口 toLord，隐藏轮回按钮）；见 X-09 接线
    replayInterrupt: false as boolean,
    // A-45：进入重温前对 player 的深拷贝快照；退出重温（toLord）时整体还原，
    // 统一根绝散点 isReplayRun 门控的漏写回（xinmo/danger/flags 等），忠实 WORLDBIBLE §1.12 裁定二。
    // 运行态、不入存档（saveGame 只序列化 player/squad/worldTeams/completedScenarios）。
    replaySnapshot: null as null | PlayerState
  }),
  getters: {
    scenario(state): Scenario | undefined {
      return state.scenarioId ? findScenario(state.scenarioId) : undefined
    },
    scenarioList(): Scenario[] {
      return SCENARIOS
    },
    encounter(state): Encounter | undefined {
      const sc = this.scenario
      return sc?.encounters.find((e) => e.id === state.encounterId)
    },
    exploreLeft(state): number {
      return Math.max(0, state.exploreLimit - state.exploreUsed)
    },
    // 主神当前指派的下一个副本：重建期优先走重建清单首站（X-11 接线，规则表在 story.ts），
    // 否则回退 MISSION_ORDER 前线（第一个未通关）。
    nextMission(state): Scenario | undefined {
      const squad = useSquadStore()
      const alive = squad.members.filter((m) => m.alive)
      const ctx: RebuildContext = {
        cycles: this.player.cycles,
        geneLock: this.player.geneLock,
        squadAliveCount: alive.length,
      }
      if (isRebuildPeriod(ctx)) {
        const rid = nextRebuildMission(alive.map((m) => m.id))
        if (rid) return findScenario(rid)
      }
      const id = MISSION_ORDER.find((sid) => !state.completedScenarios.includes(sid))
      return id ? findScenario(id) : undefined
    },
    // 已通关的副本（可在公告板重温）
    clearedMissions(state): Scenario[] {
      return state.completedScenarios.map((id) => findScenario(id)).filter((s): s is Scenario => !!s)
    },
    // 是否还有未指派的副本（用于广场/公告板的"已通关"提示）
    allCleared(state): boolean {
      return MISSION_ORDER.every((sid) => state.completedScenarios.includes(sid))
    }
  },
  actions: {
    newGame(name: string) {
      this.player = createNewPlayer(name && name.trim() ? name.trim() : '郑吒')
      useSquadStore().initSquad()
      this.worldTeams = initWorldTeams() // 重置世界账本（各队回到初始强弱）
      this.completedScenarios = [] // 重置主神指派进度
      this.log = []
      this.result = null
      this.combatSetup = null
      this.ending = null
      this.replayInterrupt = false
      this.replaySnapshot = null
      this.prologueDone = false
      this.scene = 'prologue'
    },
    // 完成序章：解锁主神空间，并强制进入第一个任务（生化危机1）
    completePrologue() {
      this.prologueDone = true
      this.enterScenario('re')
    },
    toLord() {
      this.scene = 'lord'
      this.scenarioId = null
      this.encounterId = null
      this.visitedEncounters = []
      this.combatSetup = null
      this.replayInterrupt = false
      // A-45：退出重温时整体还原本体，统一根绝散点 isReplayRun 门控的漏写回（xinmo/danger/flags 等）。
      // 先于下方重置逻辑执行；还原后下方 REPLAY_FLAG 清除/hp 满血对还原态照常生效，语义不变。
      if (this.replaySnapshot) {
        this.player = this.replaySnapshot
        this.replaySnapshot = null
      }
      // 单次投放的运行态标记随本次副本结束而失效（避免残留到主神空间内的 ink 剧情上）
      delete this.player.flags[REPLAY_FLAG]
      // 主神空间是安全区：回到这里身体自动修复至满（免费满血，忠实原著）
      this.player.hp = this.player.maxHp
    },
    startStory() {
      this.scene = 'story'
    },

    // —— 主神兑换 ——
    buyAttr(attr: AttrKey) {
      const p = this.player
      if (p.attributes[attr] >= MAX_ATTR) return this.flash('该属性已达上限')
      if (p.rewardPoints < ATTR_BUY_COST) return this.flash('奖励点不足')
      p.rewardPoints -= ATTR_BUY_COST
      p.attributes[attr] += 1
    },
    // 内部：施加/切换血统（撤销旧 bonus + 施加新 bonus + 夹 MAX_ATTR），不扣点
    // 供 buyBloodline（兑换中心）与 useItem（纳戒血清）复用，杜绝旧 bonus 累积与击穿 MAX_ATTR
    applyBloodline(id: string) {
      const p = this.player
      const old = findBloodline(p.bloodline ?? '')
      if (old?.bonus) {
        for (const k in old.bonus) {
          const key = k as AttrKey
          p.attributes[key] = Math.max(0, (p.attributes[key] ?? 0) - (old.bonus[key as AttrKey] ?? 0))
        }
      }
      const b = findBloodline(id)
      if (!b) return
      p.bloodline = id
      if (b.bonus) {
        for (const k in b.bonus) {
          const key = k as AttrKey
          p.attributes[key] = Math.min(MAX_ATTR, (p.attributes[key] ?? 0) + (b.bonus[key as AttrKey] ?? 0))
        }
      }
    },
    buyBloodline(id: string) {
      const b = findBloodline(id)
      const p = this.player
      if (!b) return
      if (p.bloodline === id) return this.flash('已拥有该血统')
      if (p.rewardPoints < b.cost.points || p.branchPoints < b.cost.branch)
        return this.flash('奖励点 / 支线剧情不足')
      p.rewardPoints -= b.cost.points
      p.branchPoints -= b.cost.branch
      this.applyBloodline(id)
    },
    buySkill(id: string) {
      const s = findSkill(id)
      const p = this.player
      if (!s || p.skills.includes(id)) return this.flash('已拥有或不存在')
      if (p.rewardPoints < s.cost.points || p.branchPoints < s.cost.branch)
        return this.flash('奖励点 / 支线剧情不足')
      p.rewardPoints -= s.cost.points
      p.branchPoints -= s.cost.branch
      p.skills.push(id)
    },
    buyItem(id: string) {
      const it = findItem(id)
      const p = this.player
      if (!it || this.hasItem(id)) return this.flash('已拥有或不存在')
      if (p.rewardPoints < it.cost.points || p.branchPoints < it.cost.branch)
        return this.flash('奖励点 / 支线剧情不足')
      p.rewardPoints -= it.cost.points
      p.branchPoints -= it.cost.branch
      this.addItem(id, 1)
    },
    // —— 纳戒：物品实例管理 ——
    addItem(defId: string, qty = 1) {
      const it = findItem(defId)
      if (!it) return
      const p = this.player
      const existing = p.items.find((i) => i.defId === defId)
      if (existing) {
        if (it.stack !== false) existing.qty += qty
        else if (existing.qty < 1) existing.qty = 1
      } else {
        p.items.push(makeInstance(defId, qty))
      }
    },
    removeItem(defId: string, qty = 1): boolean {
      const p = this.player
      const idx = p.items.findIndex((i) => i.defId === defId)
      if (idx < 0) return false
      const inst = p.items[idx]
      inst.qty -= qty
      if (inst.qty <= 0) p.items.splice(idx, 1)
      return true
    },
    hasItem(defId: string): boolean {
      return this.player.items.some((i) => i.defId === defId && i.qty > 0)
    },
    // 战斗内消耗：仅扣除一件并返回其定义（由调用方施加效果到战场单位）
    consumeItem(defId: string): import('../game/types').ItemDef | null {
      const def = findItem(defId)
      if (!def || !this.hasItem(defId)) return null
      this.removeItem(defId, 1)
      return def
    },
    // 主神空间内使用道具（治疗 / 复活 / 属性）
    useItem(defId: string): boolean {
      const def = findItem(defId)
      const p = this.player
      if (!def) return false
      if (def.effectKind === 'heal') {
        if (p.hp >= p.maxHp) return this.flash('生命已满，暂不需要')
        this.removeItem(defId, 1)
        p.hp = Math.min(p.maxHp, p.hp + (def.value ?? 0))
        this.flash(`使用 ${def.name}，恢复 ${def.value} 点生命`)
        return true
      }
      if (def.effectKind === 'revive') {
        if (p.hp > 0) return this.flash('当前无需复活')
        this.removeItem(defId, 1)
        p.hp = Math.max(1, Math.floor((p.maxHp * (def.value ?? 50)) / 100))
        this.flash(`使用 ${def.name}，满血复活！`)
        return true
      }
      if (def.effectKind === 'attr' && def.attr) {
        this.removeItem(defId, 1)
        p.attributes[def.attr] = Math.min(999, p.attributes[def.attr] + (def.value ?? 0))
        this.flash(`使用 ${def.name}，${def.attr} +${def.value}`)
        return true
      }
      // 血统血清：注入即切换血统（已付购买价，不再扣点），复用 applyBloodline 撤销旧 bonus + 夹 MAX_ATTR
      if (def.category === 'serum' && def.bloodlineId) {
        if (p.bloodline === def.bloodlineId) { this.flash('已拥有该血统'); return false }
        this.removeItem(defId, 1)
        this.applyBloodline(def.bloodlineId)
        const bl = findBloodline(def.bloodlineId)
        this.flash(`注入 ${bl?.name ?? def.name}，血统已改变！`)
        return true
      }
      // 技能媒介：习得技能（已付购买价，不再扣点）
      if (def.category === 'skillbook' && def.learnSkill) {
        if (p.skills.includes(def.learnSkill)) { this.flash('已习得该技能'); return false }
        this.removeItem(defId, 1)
        p.skills.push(def.learnSkill)
        this.flash(`习得 ${def.name}，掌握新技能！`)
        return true
      }
      // 武器：明确指引而非静默吞（战棋暂无武器槽系统，引导至兑换中心装备处）
      if (def.category === 'weapon') {
        this.flash(`${def.name} 已存入纳戒——请于兑换中心装备处装备，战棋中生效`)
        return false
      }
      this.flash(`${def.name} 需在兑换中心 / 装备处使用`)
      return false
    },

    // 主神修复舱：消耗 1 支线剧情 + 奖励点（按对方实力阶梯计价）复活一名阵亡队友
    reviveCompanion(id: string) {
      const squad = useSquadStore()
      const m = squad.members.find((x) => x.id === id)
      if (!m) return
      if (m.alive) return this.flash('该队友仍然在世')
      const cost = reviveCostOf(m)
      if (this.player.branchPoints < 1) return this.flash('支线剧情不足（需 1 个）')
      if (this.player.rewardPoints < cost) return this.flash(`奖励点不足（需 ${cost}）`)
      this.player.branchPoints -= 1
      this.player.rewardPoints -= cost
      m.alive = true
      m.loyalty = Math.max(0, m.loyalty - 15) // 死而复生，心神未稳
      this.log.push(
        `【复活】主神攫取了 1 个支线剧情与 ${cost} 奖励点，将 ${m.name} 从虚无中拉回——ta 的眼中多了一抹挥之不去的灰。`
      )
      this.flash(`主神已复活 ${m.name}`)
    },

    // —— 心魔（Inner Demon）净化与羁绊缓释（WORLDBIBLE §2.6 / 红线11）——
    // 主神修复舱旁的冥想室：直面心魔，消耗 1 支线剧情（非货币清零，不碰奖励点）将其摁回暗处。
    // 代价是「直面抉择」的叙事前置，由调用方（LordGodSpace 净化入口）保证已发生。
    purifyXinmo(): { ok: boolean; lines: string[] } {
      const r = purifyXinmo(this.player)
      this.log.push(...r.lines)
      this.flash(r.lines[0] ?? '净化失败')
      return r
    },
    // 与存活队友静坐闲聊：羁绊共处缓释心魔（唯一可持续的回落通道），小幅提升信任。
    // 回落量取自 XINMO.bondTrustRelief（§2.6 落），信任 +2 作为羁绊反馈。
    bondReliefWith(id: string) {
      const squad = useSquadStore()
      const m = squad.members.find((x) => x.id === id)
      if (!m || !m.alive) return this.flash('对方已不在世间')
      if (this.player.xinmo <= 0) return this.flash('心魔本就平息，无需缓释')
      const d = applyXinmo(this.player, -XINMO.bondTrustRelief)
      m.trust = Math.max(0, Math.min(100, m.trust + 2))
      this.log.push(
        `【羁绊】你与 ${m.name} 静坐闲谈，熟悉的温度驱散了心头阴影——心魔 ${d >= 0 ? '+' : ''}${d}（当前 ${this.player.xinmo}）。`
      )
      this.flash(`与 ${m.name} 闲聊，心魔 -${XINMO.bondTrustRelief}`)
    },

    // —— 训练区：花点数锤炼属性 ——
    trainAttr(attr: AttrKey) {
      const p = this.player
      const cost = ATTR_BUY_COST
      if (p.attributes[attr] >= MAX_ATTR) return this.flash('已至凡人极限')
      if (p.rewardPoints < cost) return this.flash('奖励点不足，无法训练')
      p.rewardPoints -= cost
      p.attributes[attr] += 1
      this.flash('训练完成，属性提升')
    },

    // —— 制造工坊：消耗资源造随从 ——
    manufacture(id: string) {
      const opt = findManufacture(id)
      const p = this.player
      if (!opt) return
      if (p.rewardPoints < opt.cost.points || p.branchPoints < opt.cost.branch)
        return this.flash('资源不足，无法制造')
      // 纳戒材料校验（WORLDBIBLE §264：材料是制造造物的消耗出口，不可绕开）
      for (const need of opt.materials ?? []) {
        const have = p.items.find((i) => i.defId === need.id)?.qty ?? 0
        if (have < need.qty) {
          const name = findItem(need.id)?.name ?? need.id
          return this.flash(`材料不足：需要 ${name} ×${need.qty}`)
        }
      }
      p.rewardPoints -= opt.cost.points
      p.branchPoints -= opt.cost.branch
      for (const need of opt.materials ?? []) this.removeItem(need.id, need.qty)
      useSquadStore().addCompanion(opt.build())
      this.flash(`已制造：${opt.name}`)
    },

    // —— 副本流程 ——
    enterScenario(id: string) {
      const sc = findScenario(id)
      if (!sc) return
      this.scenarioId = id
      this.scene = 'scenario'
      this.log = [sc.intro]
      this.result = null
      this.replayInterrupt = false
      // 重置本副本路线令牌（closed_<副本>_<遭遇>）：每次进入都从首个遭遇重走，
      // 上一轮（含重温）关闭的分支必须清零，否则互斥分叉会退化为"只能走第一次那条路"的 railroad（A-04）。
      for (const k of Object.keys(this.player.flags)) {
        if (k.startsWith(`closed_${id}_`)) delete this.player.flags[k]
      }
      // 重温幂等：已通关的副本再次投放不再产出任何货币（结算/遭遇效果/ink award/探查折算全部归零）
      const replay = this.completedScenarios.includes(id)
      if (replay) {
        // A-45：进入重温前快照本体，退出时整体回滚；先于一切改写（danger 清零/xinmo 被动/路线令牌）捕获原状
        this.replaySnapshot = clonePlayer(this.player)
        this.player.flags[REPLAY_FLAG] = true
        this.log.push('【重温】这段空间你已走通过一次。主神不会为同一份记忆付两次酬劳——本次投放无奖励点、无支线剧情。')
      } else {
        delete this.player.flags[REPLAY_FLAG]
        this.replaySnapshot = null // 安全清理：非重温入口不应残留任何快照
      }
      // 副本压力系统：进入副本即清空危险度与探查次数
      this.player.danger = 0
      this.exploreUsed = 0
      this.visitedEncounters = [] // 地图迷雾重置：每次投放都从"只见入口"重新走

      this.exploreLimit = sc.exploreLimit ?? 3
      // 心魔被动滋长：恶魔血统 / 赵樱空在队，每次进入副本注入一次（§2.6 涨）。
      // 重温期（记忆回放）不加成：心魔被动涨落属 X-09「重温净身」范畴，与货币四漏点一并封死（A-24）。
      const squad = useSquadStore()
      if (!replay) this.log.push(...tickXinmoPassives(this.player, squad.members))
      // 路线导航：解析不出可用遭遇时 gotoEncounter 自动导向结算（A-03 软锁兜底）
      this.gotoEncounter(sc, sc.encounters[0].id)
    },
    // 空间令牌导航：跳过"前置未满足(requires)"或"已被前面的选择关闭(closed_<副本id>_<遭遇id>)"的遭遇，避免软锁；最多 12 跳
    resolveEncounterId(sc: Scenario, id: string): string {
      let cur = id
      for (let i = 0; i < 12 && cur; i++) {
        const enc = sc.encounters.find((e) => e.id === cur)
        if (!enc) return '' // 找不到目标遭遇：软兜底，交由 gotoEncounter 导向结算，绝不把未知 id 落成 encounterId
        const blocked =
          (enc.requires && !enc.requires.every((f) => this.player.flags[f] === true)) ||
          closedKey(sc.id, cur) in this.player.flags
        if (!blocked) return cur
        cur = enc.next ?? ''
      }
      return '' // 12 跳耗尽或落到空串：一律返回 ''，绝不把仍被 block / 未知的 id 落成 encounterId（A-03 软锁根因）
    },
    // 软锁兜底：resolveEncounterId 解析不出可用遭遇（空串）时直接导向结算，
    // 不再把 '' 落成 encounterId 造成"只剩探查、无选项无战斗无结算"的死界面。
    // 触发极苛刻（被 requires/closed_ 全拦且无 next 的遭遇），当前内容靠 death.subway / prep_* 恰好写了 next 偶然维持——引擎必须自保。
    gotoEncounter(sc: Scenario, id: string) {
      const nextId = this.resolveEncounterId(sc, id)
      if (!nextId) {
        this.log.push('【空间令牌】前方路线已被此前的抉择彻底封闭，无路可走——主神判定本次投放已抵达终点。')
        this.finishSurvive()
        return
      }
      this.encounterId = nextId
      this.markVisited(nextId)
    },
    /** 记录踏足过的遭遇（副本地图的"已走过的路"）。幂等，重复到达不重复入列。 */
    markVisited(id: string | null) {
      if (!id) return
      if (!this.visitedEncounters.includes(id)) this.visitedEncounters.push(id)
    },
    choose(idx: number, opts?: { delegate?: string }) {
      if (this.scene !== 'scenario') return
      const sc = this.scenario
      const enc = this.encounter
      if (!sc || !enc) return
      const squad = useSquadStore()
      // 仅当该选项允许指派队友、且指定的队友存活时，才委派其执行检定
      const delegateId =
        opts?.delegate && enc.choices[idx]?.delegatable
          ? (squad.members.find((m) => m.id === opts.delegate && m.alive)?.id ?? undefined)
          : undefined
      const res = resolveEncounter(sc, enc, idx, this.player, squad.members, delegateId)
      this.log.push(...res.log)
      if (res.geneFlavor) this.triggerGeneFlash(res.geneFlavor)
      // 空间令牌：本遭遇的"后果门控"——选了这里任意一条路，就关闭所列的其它遭遇（空间不再可回溯）。
      // 令牌带副本作用域，关闭效果只在本副本内生效，绝不外溢到其它副本的同名遭遇。
      if (enc.closes) enc.closes.forEach((cid) => (this.player.flags[closedKey(sc.id, cid)] = true))

      const stress = Math.max(0, Math.round((1 - this.player.hp / this.player.maxHp) * 100))
      squad.members.forEach((m) => {
        const inner = maybeInnerDemon(m, this.player.xinmo)
        if (inner) this.log.push(inner)
        if (maybeBetray(m, stress)) {
          adjustLoyalty(m, -20)
          this.log.push(`【背叛】${m.name} 在恐惧中动摇，悄然退到了你身后——不可全信。`)
        }
      })

      if (res.outcome) {
        this.result = { outcome: res.outcome, lines: [...this.log] }
        this.scene = 'result'
        return
      }
      // Boss 遭遇：文字选项只是"战前布置"，无论成败都必须踏上战场（战棋不可绕过）
      if (enc.combat) {
        this.startCombat(enc.combat, res.prep)
        return
      }
      // 副本压力：危险度爆表 → 无论如何先面对被惊动的恐怖（强制遭遇战），不再推进剧情
      // A-51：纯叙事终章(final)豁免——X-15 落地后 final 已可达，否则终章被拽入战棋（Scenario.noAmbush 旗标需改 scenarios.ts，故引擎侧直接按 id 豁免）
      if (this.player.danger >= 100 && !res.outcome && this.scenarioId !== 'final') {
        this.startAmbush()
        return
      }
      if (res.next) {
        this.gotoEncounter(sc, res.next)
      } else {
        this.finishSurvive()
      }
    },
    // 进入副本 Boss 战（六边形战棋，玩家可带队友上场；prep 为战前布置的战场修正）
    startCombat(enemyId: string, prep?: CombatPrep) {
      const squad = useSquadStore()
      this.combatSetup = {
        player: this.player,
        enemyUnits: [enemyDefForBoss(enemyId)],
        kind: '副本',
        allies: alliesForBattle(squad.members),
        scenarioId: this.scenarioId,
        prep: prep ?? null
      }
      this.combatEnemyId = enemyId
      this.combatEncounterId = this.encounterId
      this.scene = 'combat'
    },
    // 危险度爆表时的强制遭遇：副本主题的杂兵群涌来（玩家可带队友上场；可撤退）
    startAmbush() {
      const squad = useSquadStore()
      this.combatSetup = createAmbush(this.player, alliesForBattle(squad.members), this.scenarioId)
      this.combatEnemyId = 'ambush'
      this.combatEncounterId = null
      this.log.push(
        '【危险爆发】你制造的动静惊动了整片阴影——它们从四面涌来，你被迫迎战！'
      )
      this.scene = 'combat'
    },
    // 副本 Boss 战中途撤退：保命但主线奖励缩水（团战/复制体战无此出口——败即抹杀）
    retreatFromCombat() {
      if (!this.scenarioId) return this.flash('主神已封锁退路——团战唯有死战')
      const p = this.player
      const loss = Math.max(10, Math.round(p.maxHp * 0.28))
      p.hp = Math.max(1, p.hp - loss)
      p.flags[`retreat_${this.scenarioId}`] = true
      const encId = this.combatEncounterId
      this.combatSetup = null
      this.combatEncounterId = null
      this.log.push(
        `【撤退】你扔下未竟的杀戮转身逃开，代价是 ${loss} 点生命与半条主线（生命 ${p.hp}/${p.maxHp}）。`
      )
      const enc = encId ? this.scenario?.encounters.find((e) => e.id === encId) : undefined
      if (enc?.combatNext) {
        this.encounterId = enc.combatNext
        this.markVisited(enc.combatNext)
        this.scene = 'scenario'
        return
      }
      this.finishSurvive()
    },
    // 进入团战（多敌：恶魔队镜像）
    startTeamBattle() {
      const squad = useSquadStore()
      if (!this.player.geneLock && !squad.members.some((m) => m.alive)) {
        // A-17：teamwar 末节点唯一出口即团战按钮，守卫不通过会软锁（轮回后 geneLock=0
        // 且无队友是默认状态）。副本内（scenarioId 非空）撤出回主神空间并提示重建队伍，
        // 给出场景级出口；广场入口则原地停留（本就在广场，不软锁）。
        if (this.scenarioId) {
          this.log.push('主神：「你尚不足以匹配恶魔队的团战——先去主神空间强化，或重温早期副本重建你的队伍，再来应战。」')
          this.toLord()
        } else {
          this.flash('需先在主神空间强化，或拥有队友，方可匹配团战')
        }
        return
      }
      this.combatSetup = createTeamBattle(this.player, squad.members)
      this.combatEnemyId = 'demon'
      this.combatEncounterId = null
      const opening = ['主神：「侦测到平行宇宙波动——团战匹配：恶魔队。失败将被抹杀。」']
      if (this.scenarioId) this.log.push(...opening)
      else this.log = opening
      this.scene = 'combat'
    },
    // 复制体战：以当前最强存活队友的完美复制体为宿敌（多敌战斗框架，单敌）
    startCloneBattle() {
      const squad = useSquadStore()
      const alive = squad.members.filter((m) => m.alive)
      if (alive.length === 0) return this.flash('需先拥有队友，方可匹配复制体战')
      const strongest = alive.sort(
        (a, b) =>
          b.attributes.str +
          b.attributes.int +
          b.attributes.agi +
          b.attributes.vit +
          b.attributes.spi +
          b.attributes.mag -
          (a.attributes.str + a.attributes.int + a.attributes.agi + a.attributes.vit + a.attributes.spi + a.attributes.mag)
      )[0]
      this.combatSetup = createCloneBattle(this.player, strongest)
      this.combatEnemyId = 'clone'
      this.combatEncounterId = null
      const opening = [
        `主神：「侦测到主神空间的造物波动——复制体战匹配：${strongest.name} 的复制体。它拥有本体的全部力量，却无恐惧。败北将被抹杀。」`
      ]
      if (this.scenarioId) this.log.push(...opening)
      else this.log = opening
      this.scene = 'combat'
    },
    // 与某真实对手队伍发起团战（读其 worldSim 账本快照生成敌人；胜利则对方被抹杀）
    startTeamBattleVs(teamId: string) {
      if (teamId === 'demon') return this.startTeamBattle()
      const ledger = this.worldTeams.find((t) => t.id === teamId)
      if (!ledger) return this.flash('未找到该队伍的世界档案')
      // A-13：`ledger.alive` 是**世界账本**事实（该队已被抹杀于轮回），只约束「主神空间 · 其它队伍」的
      // 主动挑战；副本内的 `teamBattleVs` 是剧情**正战**，其所在遭遇是无 choices / next 的末节点，
      // 团战按钮即唯一出口 —— 若也按 alive 拦截，首胜后任何一次重温/轮回都必定软锁（连带
      // starship 的 recruitOnClear:['chu'] 永远够不着，楚轩永久丢失）。故副本内视为「记忆复现」放行。
      if (!ledger.alive && !this.scenarioId) return this.flash(`${ledger.name} 已被抹杀，无法再战`)
      const squad = useSquadStore()
      if (!this.player.geneLock && !squad.members.some((m) => m.alive)) {
        // A-17：同上，副本内 teamwar 末节点守卫不通过时撤出回主神空间，给出场景级出口，
        // 避免与 A-13 同一死胡同（teamwar 无 choices/next，只有团战按钮一个出口）。
        if (this.scenarioId) {
          this.log.push(`主神：「你尚不足以匹配 ${ledger.name} 的团战——先去主神空间强化，或重温早期副本重建你的队伍，再来应战。」`)
          this.toLord()
        } else {
          this.flash('需先在主神空间强化，或拥有队友，方可匹配团战')
        }
        return
      }
      this.combatSetup = createTeamBattleVs(this.player, squad.members, ledger)
      this.combatEnemyId = teamId
      this.combatEncounterId = null
      const opening = [
        `主神：「侦测到平行宇宙波动——团战匹配：${ledger.name}。其当前估算战力 ${ledger.geneLock} 层基因锁 / 属性约 ${ledger.attrTotal}。败北将被抹杀。」`
      ]
      if (this.scenarioId) this.log.push(...opening)
      else this.log = opening
      this.scene = 'combat'
    },
    // 六边形战棋结束：由 GridCombatView 在 over 后回调
    endHexCombat(G: HexCombatState) {
      // A-12：副本内正战的战果并入副本结算（finishSurvive → settle 的 scenario.reward 单源），
      // 战斗结算侧不再另发一份，避免与副本奖励双份计入。
      const outcome = concludeHexCombat(G, this.player, { inScenario: !!this.scenarioId })
      const lines = [...G.log]
      const enemyId = this.combatEnemyId
      this.combatSetup = null
      // 任何战斗存活通关都清空副本危险度（战斗本身已"释放"了紧张感，避免立刻再被强制遭遇）
      if (outcome === 'survive') this.player.danger = 0
      // 队友阵亡 = 永久失去：把战棋中 hp<=0 的 ally 单位映射回 squad，置 alive=false；
      // 存活队友则把本场战斗表现（信任/忠诚）写回 squad，使"社交→战斗"耦合真正闭环。
      if (outcome === 'survive') {
        const replay = isReplayRun(this.player)
        const squad = useSquadStore()
        for (const u of G.units) {
          if (u.faction !== 'ally') continue
          const m = squad.members.find((x) => x.id === u.id)
          if (!m) continue
          if (u.hp <= 0) {
            if (m.alive) {
              if (replay) {
                // X-09 ally_death 写回挂起：投影里的倒下照常演出，但不写回本体、不滋长心魔
                this.log.push(replayAllyDownLine(m.name))
              } else {
                m.alive = false
                sfx('ally_down') // X-05 E6：队友阵亡音效（永久失去）
                const d = applyXinmo(this.player, XINMO.growOnAllyDown)
                this.log.push(
                  `【阵亡】${m.name} 在战斗中倒下，再没能站起来——回到主神空间，ta 成了又一具冰冷的统计数字。可用支线剧情在主神修复舱将其复活。`
                )
                this.log.push(`【心魔】羁绊被生生撕裂，暗影趁虚而入——心魔 ${d >= 0 ? '+' + d : d}（当前 ${this.player.xinmo}）。`)
              }
            }
          } else if (!replay) {
            // X-09 ally_bond 写回挂起：重温不刷羁绊（否则零货币无限刷信任/忠诚）
            let dTrust = 3
            if (u.hp <= u.maxHp * 0.25) dTrust += 3 // 共患难：残血存活额外加信任
            if (u.hesitated) dTrust = 0 // 曾因低忠诚迟疑，则本场不增进信任
            m.trust = Math.max(0, Math.min(100, m.trust + dTrust))
            m.loyalty = Math.max(0, Math.min(100, m.loyalty + (u.hesitated ? -2 : 1)))
          }
        }
        // 结局判定点 combat_squad_wipe：必须在存亡写回之后检查；重温期挂起（X-09）
        if (!replay || !replayCheckpointSuspended('combat_squad_wipe')) {
          this.checkEnding('combat_squad_wipe')
        }
      }
      if (enemyId === 'ambush') {
        // 中途遭遇爆发：突围后留在当前副本继续抉择
        this.combatEncounterId = null
        if (outcome === 'survive') {
          this.log.push('【突围】你杀出重围，阴影暂时退去。')
          this.scene = 'scenario'
        } else if (isReplayRun(this.player) && (outcome === 'erased' || outcome === 'dead')) {
          this.enterReplayInterrupt()
        } else {
          this.result = { outcome, lines: [...this.log, ...lines] }
          this.scene = 'result'
        }
        return
      }
      if (outcome === 'survive') {
        // 真实对手队伍团战胜利 → 该队被抹杀（从世界账本移除）
        if (enemyId && enemyId !== 'demon' && enemyId !== 'clone') {
          const lt = this.worldTeams.find((t) => t.id === enemyId)
          if (lt && lt.alive) {
            // X-09 world_team_erase 写回挂起：重温不改世界账本（其它队伍的存亡是归档事实）
            if (!isReplayRun(this.player) || !replayWritebackSuspended('world_team_erase')) {
              lt.alive = false
              this.player.flags[`erased_${lt.id}`] = true
            }
            lines.push(`【团战胜利】${lt.name} 被主神抹杀，自轮回中彻底消失。`)
          }
        }
        const encId = this.combatEncounterId
        this.combatEncounterId = null
        const enc = encId ? this.scenario?.encounters.find((e) => e.id === encId) : undefined
        // 副本 Boss 战胜利后推进到收尾遭遇（climax/escape/exit/control），避免跳过剧情收尾
        if (enc?.combatNext) {
          this.encounterId = enc.combatNext
          this.markVisited(enc.combatNext)
          this.scene = 'scenario'
          return
        }
        if (this.scenarioId) {
          this.finishSurvive()
        } else {
          // 团战 / 复制体战 / 真实队团战胜利：奖励已在 concludeHexCombat 发放，返回主神空间（以结算页展示战果）
          this.result = { outcome: 'survive', lines: [...this.log, ...lines] }
          this.scene = 'result'
        }
      } else {
        // 前哨（恶魔队 / 复制体战）败北：W-15 口径——心魔翻涌上涨、不触发抹杀 / 轮回，退回主神空间。
        // 与 W-14 同源（前哨属战斗、不产支线剧情），故此处只涨心魔、不落任何货币 / 结局判定。
        if (enemyId === 'demon' || enemyId === 'clone') {
          const d = applyXinmo(this.player, XINMO.growOnCheckFail)
          this.log.push(
            `【前哨败退】你被自己的心魔反噬击溃，踉跄退回主神空间——黑暗在眼底翻涌。心魔 ${d >= 0 ? '+' + d : d}（当前 ${this.player.xinmo}）。`
          )
          this.toLord()
          return
        }
        // 结局判定点 outcome_erased：战棋败北被判抹杀
        if (isReplayRun(this.player) && (outcome === 'erased' || outcome === 'dead')) {
          // X-09 附带①：重温期玩家死亡改走「回放中断」页，不调用 checkEnding（避免零收益终档）
          this.enterReplayInterrupt()
        } else {
          if (outcome === 'erased') this.checkEnding('outcome_erased')
          this.result = { outcome, lines }
          this.scene = 'result'
        }
      }
    },
    // X-09 附带①：重温期玩家被判抹杀/阵亡时的收场页（REPLAY_DEATH_RULE）。
    // 只读中断、正文取 REPLAY_INTERRUPT_LINES、唯一出口 toLord（隐藏「轮回」按钮，否则 reincarnate_gate 被违规抵达）。
    enterReplayInterrupt() {
      this.replayInterrupt = true
      this.result = { outcome: 'erased', lines: [...REPLAY_INTERRUPT_LINES] }
      this.scene = 'result'
    },
    // 探查环境（压力系统）：有限次数；每次抬高危险度 +10，并有几率带回物资/受到伤害，用尽后无法再探
    randomEvent() {
      if (this.scene !== 'scenario') return
      if (this.exploreUsed >= this.exploreLimit) {
        this.flash('这一带已被你翻遍，再探也无新线索')
        return
      }
      this.exploreUsed += 1
      this.player.danger = Math.min(100, this.player.danger + 10)
      this.log.push(
        `【探查环境】你翻找四周的线索，却也惊动了暗处的存在——危险度 +10（当前 ${this.player.danger}）。`
      )
      const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)]
      this.log.push('· ' + ev.text)
      if (ev.effect?.kind === 'damage' && ev.effect.value) {
        // 探查风险只伤不致死：至少留 1 点生命（死亡只发生在战斗/剧情判定）
        this.player.hp = Math.max(1, this.player.hp - ev.effect.value)
      }
      // 偶尔的回馈：拾得物资折算奖励点，让探查有正收益（重温不折算，否则探查次数即是刷点上限）
      if (!isReplayRun(this.player) && Math.random() < 0.4) {
        const reward = Math.floor(Math.random() * 40) + 10
        this.player.rewardPoints += reward
        this.log.push(`· 你在角落拾得一些物资，折算奖励点 +${reward}。`)
      }
      // 危险度爆表 → 强制遭遇（纯叙事终章 final 豁免，A-51）
      if (this.player.danger >= 100 && this.scenarioId !== 'final') this.startAmbush()
    },
    finishSurvive() {
      const sc = this.scenario
      if (!sc) return
      const s = settle(sc, this.player)
      // 主神指派进度：通关后写入已完成，使公告板自动推进到下一个副本
      if (this.scenarioId && !this.completedScenarios.includes(this.scenarioId)) {
        this.completedScenarios.push(this.scenarioId)
      }
      // 独身开局：通关副本后按原著节奏逐步收编中洲队成员
      const recruitLines: string[] = []
      const squad = useSquadStore()
      for (const id of sc.recruitOnClear ?? []) {
        if (!squad.member(id)) {
          const tpl = findCompanionTemplate(id)
          if (tpl) {
            squad.addCompanion(tpl)
            squad.feed.push(`${tpl.name} 加入中洲队（${sc.title}）`)
            recruitLines.push(`【同伴】${tpl.name} 在副本中与你并肩，自此加入中洲队。`)
          }
        }
      }
      // 结局判定点 mission_clear：settle 之后、result 落定之前；只有终局副本会命中（见 ENDING_TERMINAL）
      // 重温期挂起（X-09）：回放不产生真结局，终局副本也不例外
      if (!isReplayRun(this.player) || !replayCheckpointSuspended('mission_clear')) {
        this.checkEnding('mission_clear', { scenarioId: this.scenarioId })
      }
      // 玩家完成一次副本投放 → 其它真实队伍同步经历一个周期，各自独立变强
      // X-09 world_advance 写回挂起：重温期时间不向前走
      let worldLines: string[] = []
      if (!isReplayRun(this.player) || !replayWritebackSuspended('world_advance')) {
        worldLines = advanceWorld(this.worldTeams)
      }
      const flavor = timeFreezeFlavor(this.scenarioId, this.worldTeams.reduce((n, t) => n + t.cyclesSurvived, 0) + 1)
      this.result = {
        outcome: 'survive',
        lines: [...this.log, ...s.lines, ...recruitLines, flavor, ...worldLines]
      }
      this.scene = 'result'
    },
    // 叙事线直接判定的抹杀/阵亡（如死神来了·无视征兆），跳过遭遇推进直接结算
    finishByOutcome(outcome: Outcome) {
      this.combatSetup = null
      this.combatEncounterId = null
      // 结局判定点 outcome_erased：抹杀落定的瞬间（短路一切，直接终局）
      // 重温期改走「回放中断」页（X-09 附带①），不调用 checkEnding
      if (isReplayRun(this.player) && (outcome === 'erased' || outcome === 'dead')) {
        this.enterReplayInterrupt()
        return
      }
      if (outcome === 'erased') this.checkEnding('outcome_erased')
      this.result = {
        outcome,
        lines: [
          ...this.log,
          outcome === 'erased' ? '主神判定：任务失败，抹杀。' : '你倒在了副本之中。'
        ]
      }
      this.scene = 'result'
    },
    // —— 主线结局（story.ts MAIN_ENDINGS）——
    // 只在 story.ts §3.1 列出的四个既有结算点调用，不新增结算时机。
    // 命中后立刻落定（写持久标记 + 播报入行动日志），并置 ending 让 EndingOverlay 全屏接管；
    // 底下的场景照常推进，处置方式（终局 / 强制轮回 / 锁定后继续）由 overlay 的按钮执行。
    checkEnding(cp: EndingCheckpointId, extra?: { scenarioId?: string | null; cyclesAfter?: number }): boolean {
      const def = evaluateEnding(cp, {
        player: this.player,
        squad: useSquadStore().members,
        completedScenarios: this.completedScenarios,
        ...extra
      })
      if (!def) return false
      const lines = commitEnding(this.player, def)
      this.log.push(...lines)
      this.ending = { def, lines }
      return true
    },
    // lock_and_continue：读完结局页继续本档（场景在底下已经推进过了）
    dismissEnding() {
      this.ending = null
    },
    // terminate：本档不可继续，唯一出口是回主菜单以新身份重开
    endingRestart() {
      this.ending = null
      this.result = null
      this.combatSetup = null
      this.hasSave = this.hasSaveNow()
      this.scene = 'menu'
    },
    triggerGeneFlash(text: string) {
      this.geneFlash = text
      sfx('gene', this.player.geneLock) // X-05 E7：基因锁突破分层音效（4/5 层自动改走专属 stinger）
      setTimeout(() => {
        if (this.geneFlash === text) this.geneFlash = null
      }, 2800)
    },
    reincarnateNow() {
      // 结局判定点 reincarnate_gate：在真正执行轮回之前，用「本次轮回之后的 cycles」判定。
      // 命中则先只读结局页（force_reincarnate），玩家确认后本方法被再次调用，此时结局已在展示中，直接放行。
      if (this.ending?.def.resolution === 'force_reincarnate') this.ending = null
      else if (this.checkEnding('reincarnate_gate', { cyclesAfter: this.player.cycles + 1 })) return
      this.player = reincarnate(this.player)
      sfx('reincarnate') // X-05 E5：轮回重置音效
      useSquadStore().initSquad()
      this.log = []
      this.result = null
      this.combatSetup = null
      this.toLord()
    },
    flash(msg: string) {
      this.hint = msg
      setTimeout(() => {
        if (this.hint === msg) this.hint = ''
      }, 1800)
    },
    // 副本遭遇内的剧情线演出结束后，回到副本（推进至 next 或通关结算）
    advanceAfterStory(next?: string) {
      if (next) {
        this.gotoEncounter(this.scenario!, next)
      } else {
        this.finishSurvive()
      }
    },

    // 限时遭遇倒计时归零：玩家未在限时内做出选择 → 超时结算（带惩罚，但绝不软锁）
    timeoutEncounter() {
      if (this.scene !== 'scenario') return
      const enc = this.encounter
      if (!enc || !enc.timer) return
      const p = this.player
      const dmg = Math.max(20, Math.round(p.maxHp * 0.35))
      p.hp = Math.max(1, p.hp - dmg)
      this.log.push(
        `【倒计时归零】你迟疑了太久——追兵在最后一刻扑到舱门，你带着 ${dmg} 点伤险险翻进机舱，被气浪甩出老远。`
      )
      // 超时等同于「失败登机」：仍完成主线，但付出重伤代价（下一场轮回带着这份虚弱进入）
      if (enc.combat) {
        this.startCombat(enc.combat)
        return
      }
      if (enc.next) {
        this.gotoEncounter(this.scenario!, enc.next)
      } else {
        this.finishSurvive()
      }
    },

    // —— 存档 / 读档 / 导出 / 导入（localStorage + JSON）——
    saveGame() {
      // 仅主神空间可手动存档：副本/战棋内不可存，刷新即回到上次枢纽存档（忠于原著“安全屋”语义）
      if (this.scene !== 'lord') {
        this.flash('只能在主神空间存档')
        return
      }
      try {
        const data = {
          version: 1,
          savedAt: Date.now(),
          player: this.player,
          squad: useSquadStore().members,
          prologueDone: this.prologueDone,
          worldTeams: this.worldTeams,
          completedScenarios: this.completedScenarios
        }
        localStorage.setItem('xianxia_save_v1', JSON.stringify(data))
        this.hasSave = true
        this.flash('已存档')
      } catch {
        this.flash('存档失败（浏览器限制）')
      }
    },
    loadGame(): boolean {
      const raw = localStorage.getItem('xianxia_save_v1')
      if (!raw) {
        this.flash('没有可用的存档')
        return false
      }
      try {
        const data = migrateSave(JSON.parse(raw)) // A-35：按版本路由，先迁移再 normalize
        if (!data.player) throw new Error('no player')
        // 旧档缺 xinmo / danger 等必填数值键，裸赋值会 NaN 级联（A-20）——统一补齐后再落库
        this.player = normalizeLoadedPlayer(data.player)
        // 队友/队伍账本/物品：旧档或手改档里 alive/loyalty/trust/uid 等必填字段可能为 undefined/NaN，
        // 逐项规范化兜底，避免加载即污染（A-34）
        useSquadStore().members = Array.isArray(data.squad) ? data.squad.map(normalizeCompanion) : []
        // 兼容早期存档：能成功读档（data.player 存在）必然已过序章——序章阶段被 saveGame 拦截、存不了档。
        // 旧档可能缺 prologueDone 字段，若直接 !!undefined 会得到 false，把已玩过的存档误判为序章重放。
        this.prologueDone = data.prologueDone ?? !!data.player
        const loadedTeams = Array.isArray(data.worldTeams)
          ? data.worldTeams.map(normalizeTeamLedger).filter((t): t is TeamLedger => t !== null)
          : []
        this.worldTeams = loadedTeams.length ? loadedTeams : initWorldTeams()
        this.completedScenarios = Array.isArray(data.completedScenarios)
          ? data.completedScenarios.filter((c) => typeof c === 'string')
          : []
        this.hasSave = true
        this.flash('已读档，继续轮回')
        return true
      } catch {
        this.flash('存档损坏，无法读取')
        return false
      }
    },
    hasSaveNow(): boolean {
      return !!localStorage.getItem('xianxia_save_v1')
    },
    exportSave() {
      try {
        const data = {
          version: 1,
          savedAt: Date.now(),
          player: this.player,
          squad: useSquadStore().members,
          prologueDone: this.prologueDone,
          worldTeams: this.worldTeams,
          completedScenarios: this.completedScenarios
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `主神空间存档_${new Date().toISOString().slice(0, 10)}.json`
        a.click()
        URL.revokeObjectURL(url)
        this.flash('存档已导出为 JSON')
      } catch {
        this.flash('导出失败')
      }
    },
    importSaveFromFile() {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'application/json'
      input.onchange = () => {
        const f = input.files?.[0]
        if (!f) return
        const reader = new FileReader()
        reader.onload = () => {
          try {
            const data = migrateSave(JSON.parse(String(reader.result))) // A-35：按版本路由，先迁移再 normalize
            if (!data.player) throw new Error('no player')
            // 旧档 / 手改档缺 xinmo 等必填数值键，裸赋值会 NaN 级联（A-20）——统一补齐后再落库
            this.player = normalizeLoadedPlayer(data.player)
            // 队友/队伍账本/物品：逐项规范化兜底，避免加载即污染（A-34）
            useSquadStore().members = Array.isArray(data.squad) ? data.squad.map(normalizeCompanion) : []
            // 兼容早期存档：能成功读档（data.player 存在）必然已过序章——序章阶段被 saveGame 拦截、存不了档。
            // 旧档可能缺 prologueDone 字段，若直接 !!undefined 会得到 false，把已玩过的存档误判为序章重放。
            this.prologueDone = data.prologueDone ?? !!data.player
            const loadedTeams = Array.isArray(data.worldTeams)
              ? data.worldTeams.map(normalizeTeamLedger).filter((t): t is TeamLedger => t !== null)
              : []
            this.worldTeams = loadedTeams.length ? loadedTeams : initWorldTeams()
            this.completedScenarios = Array.isArray(data.completedScenarios)
              ? data.completedScenarios.filter((c) => typeof c === 'string')
              : []
            this.hasSave = true
            this.flash('已导入存档')
          } catch {
            this.flash('文件无效，无法导入')
          }
        }
        reader.readAsText(f)
      }
      input.click()
    }
  }
})
