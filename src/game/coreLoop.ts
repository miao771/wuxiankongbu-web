// 主循环：玩家创建 / 轮回 / 效果结算 / 遭遇判定 / 副本结算
import type {
  PlayerState,
  Companion,
  Effect,
  Scenario,
  Encounter,
  Outcome,
  CombatPrep,
  ItemInstance,
  Attributes,
  AttrKey
} from './types'
import {
  BASE_ATTRS,
  STARTING_POINTS,
  STARTING_BRANCH,
  STARTING_HP,
  ATTR_LABELS,
  MAX_ATTR,
  XINMO
} from '../data/balance'
import { makeInstance } from '../data/items'
import { findCompanionTemplate } from '../data/companions'
import type { TeamArchetype, TeamLedger } from '../game/worldSim'
import { signed } from './format'
import {
  MAIN_ENDINGS,
  ENDING_TERMINAL,
  SAMSARA_CYCLES_THRESHOLD,
  BOX_BREAKER_PROVISIONAL_RULE,
  actByClears,
  findEnding,
  pickEnding,
  type EndingCheckpointId,
  type MainEnding,
  type MainEndingId
} from '../data/story'
import { attrCheck } from './survival'
import { tryUnlockGeneLock, stressFromHp, geneLockBonus } from './geneLock'
import { sfx } from './audio'

export function createNewPlayer(name: string): PlayerState {
  const p: PlayerState = {
    name,
    attributes: { ...BASE_ATTRS },
    geneLock: 0,
    skills: [],
    items: [makeInstance('ring'), makeInstance('medkit')],
    rewardPoints: STARTING_POINTS,
    branchPoints: STARTING_BRANCH,
    hp: STARTING_HP,
    maxHp: STARTING_HP,
    cycles: 0,
    danger: 0,
    xinmo: 0, // 心魔状态量（§2.6）：与 danger 同层级，轮回时随本函数重置为 0
    flags: {}
  }
  return p
}

export function reincarnate(p: PlayerState): PlayerState {
  const np = createNewPlayer(`${p.name}·轮回${p.cycles + 1}`)
  np.cycles = p.cycles + 1
  np.items = p.items.map((i) => ({ ...i })) // 轮回保留纳戒与物资
  return np
}

// ——— 读档字段补齐（A-20）———
// `loadGame` / `importSave` 此前裸赋值 `this.player = data.player`：任何在新字段上线前存下的旧档都会缺键，
// 而 `xinmo` / `danger` 被声明为必填 `number` —— 读回 `undefined` 后一路 NaN 级联
// （`effectiveWill` 变 NaN → 全部 spi 检定必败；心魔叠加后仍是 NaN 且本会话不可自愈；第三层门槛永久锁死）。
// 统一在读档入口用 `createNewPlayer` 的默认值补齐缺键：JSON 反序列化不会产生「值为 undefined 的键」，
// 故浅合并不会把已有数据覆盖回默认值；嵌套的 attributes / flags / 数组逐项兜底。
// 新增 PlayerState 字段时**只需在 createNewPlayer 给默认值**，本函数自动覆盖到旧档，无需再写迁移。
export function normalizeLoadedPlayer(raw: unknown): PlayerState {
  const src = (raw ?? {}) as Partial<PlayerState>
  const base = createNewPlayer(typeof src.name === 'string' && src.name ? src.name : '郑吒')
  const p: PlayerState = { ...base, ...src }
  p.attributes = normCompanionAttributes(src.attributes, base.attributes)
  p.flags = { ...(src.flags ?? {}) }
  p.skills = Array.isArray(src.skills) ? src.skills : []
  p.items = Array.isArray(src.items) ? src.items.map(normalizeItem).filter((i): i is ItemInstance => i !== null) : []
  p.xinmo = clampState(p.xinmo)
  p.danger = clampState(p.danger)
  // ——— 其余数值字段的有限性兜底（A-39）———
  // 浅合并只补「缺键」，救不了「键在但值是 NaN / null / 字符串」的手改档与类型变更档：
  // geneLock=NaN → `tryUnlockGeneLock` 全档位判断失效；maxHp=NaN → `stressFromHp`/HP 条 NaN；
  // 货币 NaN → 兑换永远买不起且 NaN 落盘不可自愈。口径与 clampState 一致：非有限值回默认。
  p.geneLock = clampIntOr(src.geneLock, 0, 5, base.geneLock) // 类型契约即 0-5
  p.maxHp = Math.max(1, Math.floor(numOr(src.maxHp, base.maxHp))) // 除数，绝不为 0/负
  p.hp = Math.max(0, Math.min(p.maxHp, Math.floor(numOr(src.hp, p.maxHp))))
  p.cycles = Math.max(0, Math.floor(numOr(src.cycles, base.cycles)))
  // 货币只做有限性兜底、不夹下界：内容侧负值代价（贿赂/交易）可合法把余额压到负数（applyEffects 'points'）
  p.rewardPoints = numOr(src.rewardPoints, base.rewardPoints)
  p.branchPoints = numOr(src.branchPoints, base.branchPoints)
  return p
}

// 状态量（0-100）有限性兜底：非有限值（undefined / NaN，均来自旧档）一律视为 0
function clampState(n: number): number {
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0
}

// ——— 读档元素级规范化（A-34，A-20 延伸）———
// `normalizeLoadedPlayer` 只覆盖 `PlayerState`；`squad` / `worldTeams` / `items` / `completedScenarios`
// 此前在 `loadGame` / `importSaveFromFile` 裸赋值，旧档/手改档里 Companion.alive/loyalty/trust、
// TeamLedger.alive、ItemInstance.uid 等必填字段可能为 undefined / NaN / 非布尔，加载即污染：
// 信任写回 NaN 落盘、队友 alive 误判死亡、BagView `:key` 缺 uid、completedScenarios 混入非字符串致
// `.includes()` 恒 false → 重派已通副本 + 再开 A-02 刷分。以下助手在加载处逐项 map，缺字段/坏值兜底。
function numOr(x: unknown, fallback: number): number {
  return Number.isFinite(x as number) ? (x as number) : fallback
}
function clampPctOr(x: unknown, fallback: number): number {
  return Number.isFinite(x as number) ? Math.max(0, Math.min(100, x as number)) : fallback
}
function clampIntOr(x: unknown, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(x as number)) return fallback
  return Math.max(min, Math.min(max, Math.floor(x as number)))
}
function normCompanionAttributes(a: unknown, base: Attributes): Attributes {
  const src = (a ?? {}) as Partial<Attributes>
  const out: Attributes = { ...base }
  for (const k of Object.keys(base) as AttrKey[]) {
    const v = src[k]
    out[k] = Number.isFinite(v as number) ? Math.max(0, v as number) : base[k]
  }
  return out
}

// 队友：优先用同 id 模板补全缺字段；坏值兜底，绝不落下 undefined/NaN
export function normalizeCompanion(raw: unknown): Companion {
  const src = (raw ?? {}) as Partial<Companion>
  const tpl = typeof src.id === 'string' ? findCompanionTemplate(src.id) : undefined
  const base: Companion = tpl ?? {
    id: typeof src.id === 'string' ? src.id : 'unknown',
    name: 'unknown',
    archetype: 'unknown',
    attributes: { str: 10, int: 10, agi: 10, vit: 10, spi: 10, mag: 10 },
    loyalty: 50,
    trust: 50,
    alive: true,
    personality: '',
    traits: []
  }
  const c: Companion = { ...base, ...src }
  c.attributes = normCompanionAttributes(src.attributes, base.attributes)
  c.loyalty = clampPctOr(src.loyalty, base.loyalty)
  c.trust = clampPctOr(src.trust, base.trust)
  c.alive = typeof src.alive === 'boolean' ? src.alive : base.alive
  c.traits = Array.isArray(src.traits) ? src.traits.filter((t) => typeof t === 'string') : [...base.traits]
  c.name = typeof src.name === 'string' && src.name ? src.name : base.name
  c.archetype = typeof src.archetype === 'string' ? src.archetype : base.archetype
  c.personality = typeof src.personality === 'string' ? src.personality : base.personality
  c.bloodline = typeof src.bloodline === 'string' ? src.bloodline : undefined
  return c
}

const TEAM_ARCHS: TeamArchetype[] = ['intel', 'tech', 'bruiser', 'cultivation', 'balanced']
// 队伍账本：无 id 的账本无法对应任何队伍，丢弃（避免幽灵队污染排行榜）；其余字段坏值兜底
export function normalizeTeamLedger(raw: unknown): TeamLedger | null {
  const src = (raw ?? {}) as Partial<TeamLedger>
  if (typeof src.id !== 'string' || !src.id) return null
  const archetype = TEAM_ARCHS.includes(src.archetype as TeamArchetype) ? (src.archetype as TeamArchetype) : 'balanced'
  return {
    id: src.id,
    name: typeof src.name === 'string' && src.name ? src.name : src.id,
    archetype,
    points: numOr(src.points, 300),
    branch: numOr(src.branch, 1),
    bloodlines: Array.isArray(src.bloodlines) ? src.bloodlines.filter((b) => typeof b === 'string') : [],
    skills: Array.isArray(src.skills) ? src.skills.filter((s) => typeof s === 'string') : [],
    geneLock: clampIntOr(src.geneLock, 0, 5, 1),
    attrTotal: numOr(src.attrTotal, 80),
    cyclesSurvived: Math.max(0, numOr(src.cyclesSurvived, 0)),
    alive: typeof src.alive === 'boolean' ? src.alive : true,
    lastMovieId: typeof src.lastMovieId === 'string' ? src.lastMovieId : undefined
  }
}

// 背包物品：缺 defId 视为损坏条目丢弃；缺 uid 用 makeInstance 兜底生成（A-37）
export function normalizeItem(raw: unknown): ItemInstance | null {
  const src = (raw ?? {}) as Partial<ItemInstance>
  if (typeof src.defId !== 'string' || !src.defId) return null
  return {
    defId: src.defId,
    qty: Math.max(1, Math.floor(numOr(src.qty, 1))),
    uid: typeof src.uid === 'string' && src.uid ? src.uid : makeInstance(src.defId).uid
  }
}

// ——— 存档版本迁移（A-35）———
// saveGame 写 version:1，但 loadGame 此前从不读 version：字段改名/类型变更/必填化等破坏性变更会静默失效，
// 坏档在远处崩。这里按 data.version 路由；当前仅有 v1，未来分版本字段级迁移在此登记，
// 调用方先 migrateSave 再走 normalize 助手（A-20/A-34/A-39）。
export const SAVE_VERSION = 1
export function migrateSave(data: unknown): any {
  if (!data || typeof data !== 'object') return data
  const v = typeof (data as any).version === 'number' ? (data as any).version : 0 // 缺 version 视为最旧档 v0
  if (v >= SAVE_VERSION) return data // 最新版：原样返回，由 normalize 助手兜底缺字段
  // v0 → v1：早期无版本档只补版本登记；缺字段兜底已由 normalize 助手统一处理
  return { ...(data as any), version: SAVE_VERSION }
}

// ——— 重温幂等（A-02）———
// 主神只为「首次完成」支付酬劳。已通关的副本再次投放属于「重温 / 记忆回放」：
// 剧情、检定、战斗照旧，但**任何货币产出一律归零**（结算奖励、遭遇内 points/branch 效果、
// ink 的 award()、探查拾得折算），否则任一已通关副本都是无限刷点的水龙头，
// 直接架空 WORLDBIBLE §1.3（双货币职责分离）与 §1.8/§5.5（复活代价高昂）。
// 该标记是**单次投放的运行态**，由 store 在 enterScenario 时按 completedScenarios 置位、
// 回主神空间时清除；因它随 player.flags 存档，故用 `__` 前缀与内容侧令牌区分（内容不得使用）。
export const REPLAY_FLAG = '__replay_run'

export function isReplayRun(player: PlayerState): boolean {
  return player.flags[REPLAY_FLAG] === true
}

// ——— 心魔（Inner Demon）状态量（WORLDBIBLE §2.6）———
// 0-100，与 danger 同层级，不是第七维属性。三档后果：低(<34) / 中(34-67) / 高(>=68)。
export type XinmoTier = 'low' | 'mid' | 'high'

// 入口一律先过 clampState：旧档缺字段时读回 undefined，裸比较会静默判成 high（A-20）
export function xinmoTier(x: number): XinmoTier {
  const v = clampState(x)
  if (v < XINMO.fuelThreshold) return 'low'
  if (v < XINMO.highMin) return 'mid'
  return 'high'
}

// 心魔惩罚 f(xinmo)：低档≈0；中档为负（意志检定 −）；高档为大负（重罚 + 失控）（§2.6 第4节）
export function xinmoPenalty(x: number): number {
  const v = clampState(x)
  if (v < XINMO.fuelThreshold) return 0
  if (v < XINMO.highMin) return Math.round((v - XINMO.fuelThreshold) * 0.5)
  return Math.round((XINMO.highMin - XINMO.fuelThreshold) * 0.5 + (v - XINMO.highMin) * 0.8)
}

// effectiveWill = spi_base + geneLockBonus − xinmoPenalty（§2.6 第4节）。意志检定统一走它。
export function effectiveWill(p: PlayerState): number {
  return p.attributes.spi + geneLockBonus(p.geneLock) - xinmoPenalty(p.xinmo)
}

// 夹取 [0,100] 的状态量更新，返回实际增量（供日志带符号显示）
export function applyXinmo(p: PlayerState, delta: number): number {
  const before = clampState(p.xinmo) // 旧档可能缺字段，先归零再累加，避免 NaN 落进存档（A-20）
  p.xinmo = clampState(before + delta)
  return p.xinmo - before
}

// 心魔滋长/回落的**统一写入口**（A-42）：重温期一律不写回，返回实际增量 0。
// 判据同 WORLDBIBLE §1.12「归档事实复位、你的状态不被记录的抉择改写」——心魔是「你」的状态量，
// 与 story.ts `REPLAY_WRITEBACK_RULES` 的 `ally_bond` 同类（suspend）；该表暂无 xinmo 条目（story.ts 属内容域，
// 登记已在 backlog 派单），故门控在引擎侧内联，口径与 A-24（tickXinmoPassives）/A-43（绝境基因锁）完全一致。
// 负增量（内容侧的「落」）同样挂起：若重温能净化心魔，A-43 刚封堵的零成本 farming 会从反方向重新流出。
// 主神空间的净化/羁绊缓释不受影响——REPLAY_FLAG 由 toLord 清除，那里 isReplayRun 恒 false。
export function gainXinmoGuarded(p: PlayerState, delta: number): number {
  if (isReplayRun(p)) return 0
  return applyXinmo(p, delta)
}

// 突破第三层时点燃心魔（涨 growOnLayer3），返回日志行（非第三层为空）
export function igniteXinmoOnLayer3(p: PlayerState, newLevel: number): string[] {
  if (newLevel !== 3) return []
  const d = applyXinmo(p, XINMO.growOnLayer3)
  return [`【心魔】基因锁第三层觉醒，潜意识与恐惧被点燃——心魔 ${signed(d)}（当前 ${p.xinmo}）。`]
}

// 净化：必须含非货币代价（耗 1 支线剧情；副本内直面抉择由调用方保证），禁止奖励点直接清零（红线11）
export function purifyXinmo(p: PlayerState): { ok: boolean; lines: string[] } {
  if (p.xinmo <= 0) return { ok: false, lines: ['心魔本就平息，无需净化。'] }
  if (p.branchPoints < XINMO.purifyBranchCost)
    return { ok: false, lines: ['净化需消耗 1 支线剧情，你手中已无余裕。'] }
  p.branchPoints -= XINMO.purifyBranchCost
  const d = applyXinmo(p, -XINMO.purifyDrop)
  return {
    ok: true,
    lines: [`你直面了心魔的低语，将其摁回暗处——心魔 ${signed(d)}（当前 ${p.xinmo}），消耗支线剧情 -${XINMO.purifyBranchCost}。`]
  }
}

// 恶魔血统 / 赵樱空在队 的持续滋长（每次进入副本注入一次），返回日志行
export function tickXinmoPassives(p: PlayerState, squad: Companion[]): string[] {
  const lines: string[] = []
  if (p.bloodline === 'demon') {
    const d = applyXinmo(p, XINMO.demonBloodlineDrain)
    lines.push(`【心魔】恶魔血统中的负面能量持续滋长——心魔 ${signed(d)}（当前 ${p.xinmo}）。`)
  }
  if (squad.some((c) => c.id === 'zhao' && c.alive)) {
    const d = applyXinmo(p, XINMO.zhaoPassive)
    lines.push(`【心魔】赵樱空身上的刺客世家暗影与你共鸣——心魔 ${signed(d)}（当前 ${p.xinmo}）。`)
  }
  return lines
}

export interface ApplyResult {
  lines: string[]
  outcome?: Outcome
  geneFlavor?: string
}

// 把一组效果施加到 player / squad，返回日志行与结局
export function applyEffects(
  effects: Effect[] | undefined,
  player: PlayerState,
  squad: Companion[],
  scenario: Scenario
): ApplyResult {
  const lines: string[] = []
  let outcome: Outcome | undefined
  let geneFlavor: string | undefined
  const replay = isReplayRun(player)

  for (const e of effects ?? []) {
    switch (e.kind) {
      // 重温只掐掉"发放"，扣减（负值，如贿赂/交易代价）照常生效
      case 'points': {
        const v = e.value ?? 0
        if (v > 0 && replay) {
          lines.push('奖励点 +0（重温：此段酬劳早已结清）')
          break
        }
        player.rewardPoints += v
        lines.push(`奖励点 ${v >= 0 ? '+' : ''}${v}`)
        break
      }
      case 'branch': {
        const v = e.value ?? 0
        if (v > 0 && replay) {
          lines.push('支线剧情 +0（重温：该副本的支线剧情已归档）')
          break
        }
        player.branchPoints += v
        lines.push(`支线剧情 ${v >= 0 ? '+' : ''}${v}`)
        break
      }
      case 'attr':
        if (e.attr) {
          player.attributes[e.attr] = Math.min(
            MAX_ATTR,
            player.attributes[e.attr] + (e.value ?? 0)
          )
          lines.push(`${ATTR_LABELS[e.attr]} ${e.value! >= 0 ? '+' : ''}${e.value}`)
        }
        break
      case 'damage':
        player.hp = Math.max(0, player.hp - (e.value ?? 0))
        if (e.value) lines.push(`受到 ${e.value} 点伤害（生命 ${player.hp}/${player.maxHp}）`)
        break
      case 'geneLock': {
        const r = tryUnlockGeneLock(player.geneLock, stressFromHp(player.hp, player.maxHp), player.xinmo)
        if (r.unlocked) {
          player.geneLock = r.newLevel!
          geneFlavor = r.flavor
          lines.push(`基因锁突破至第 ${player.geneLock} 层！`)
          lines.push(...igniteXinmoOnLayer3(player, r.newLevel!))
        } else if (r.reason) {
          // 第三层门槛燃料未点燃等拦截，此前全仓零消费者 → 玩家静默卡二层（A-23）
          lines.push(r.reason)
        }
        break
      }
      case 'loyalty':
        squad.forEach((c) => (c.loyalty = Math.max(0, Math.min(100, c.loyalty + (e.value ?? 0)))))
        break
      case 'item':
        if (e.itemId && !player.items.some((i) => i.defId === e.itemId)) player.items.push(makeInstance(e.itemId))
        break
      case 'recruit': {
        const native = scenario.natives.find((n) => n.id === e.npcId)
        if (native && !squad.find((c) => c.id === native.id)) {
          squad.push({
            id: native.id,
            name: native.name,
            archetype: native.kind === 'ally' ? '幸存者' : '被救者',
            attributes: { str: 8, int: 10, agi: 9, vit: 9, spi: 10, mag: 6 },
            loyalty: 60,
            trust: 60,
            alive: true,
            personality: native.desc,
            traits: ['惊魂未定']
          })
          lines.push(`【同伴】${native.name} 加入了你的队伍。`)
        }
        break
      }
      case 'dead':
        outcome = 'dead'
        lines.push('你倒在了副本之中。')
        break
      case 'erased':
        outcome = 'erased'
        lines.push('主神判定：任务失败，抹杀。')
        break
      case 'message':
        if (e.text) lines.push(e.text)
        break
      case 'flag':
        if (e.flag) player.flags[e.flag] = true
        break
      case 'xinmo': {
        // 内容侧触发心魔涨落（净化/中高档叙事/战棋失控等）。value 为增量，经 applyXinmo 夹取 [0,100]。
        // 重温期双向挂起（A-42）：心魔属于「你」而非归档记录（§1.12），涨会让重温白扣状态、
        // 落会变成"重温刷净化"的反向 farming（与 A-43 同源），故统一走 gainXinmoGuarded。
        const d = gainXinmoGuarded(player, e.value ?? 0)
        lines.push(
          replay
            ? '心魔 ±0（重温：归档的心绪不改写你的状态）'
            : `心魔 ${signed(d)}（当前 ${player.xinmo}）`
        )
        break
      }
    }
  }
  return { lines, outcome, geneFlavor }
}

export interface EncounterResult {
  log: string[]
  next?: string
  outcome?: Outcome
  geneFlavor?: string
  prep?: CombatPrep // 战前布置结果（Boss 遭遇：随检定成败取 success/fail）
}

// 处理一次选择：检定 -> 文本 -> 施加效果
export function resolveEncounter(
  scenario: Scenario,
  encounter: Encounter,
  choiceIndex: number,
  player: PlayerState,
  squad: Companion[],
  delegateId?: string
): EncounterResult {
  const choice = encounter.choices[choiceIndex]
  const log: string[] = []

  // 可指派队友：若该检定允许委派且指定了存活队友，则改用队友属性判定
  const delegate =
    delegateId && choice.delegatable && choice.check
      ? squad.find((c) => c.id === delegateId && c.alive)
      : undefined
  const useDelegate = !!delegate

  // 内容侧是否把这次检定标记为「意志检定」（§2.6 第4节限定「对抗恐惧/魅惑/心魔诱惑」类）。
  // 其余 spi 检定（贴墙静听、清点补给、观察虫群编制…）属侦察/统筹，走裸 attributes.spi，
  // 否则 geneLockBonus/xinmoPenalty 经 survival 的 ×4 放大后会把内容侧校准的 difficulty 整片架空（A-21）。
  // 委派给队友时一律按队友裸属性：队友没有自己的心魔与基因锁账本——但"逃避直面心魔"本身仍会在
  // 玩家暗处生根，委派失败要分摊一半心魔（见下方 xinmo 滋长，A-26 封闭"全委派零负债"套利面）。
  const isWillContent = !!choice.check && choice.check.attr === 'spi' && choice.check.will === true
  const isWillCheck = isWillContent && !useDelegate

  // 仅做一次属性检定：既用于日志展示，也用于判定成败（避免展示与判定用不同 roll 的不一致）
  const attrVal = choice.check
    ? useDelegate
      ? delegate!.attributes[choice.check.attr]
      : isWillCheck
        ? effectiveWill(player) // effectiveWill = spi + geneLockBonus − xinmoPenalty（§2.6）
        : player.attributes[choice.check.attr]
    : 0
  const checkRes = choice.check ? attrCheck(attrVal, choice.check.difficulty) : null
  if (checkRes) sfx(checkRes.success ? 'check_pass' : 'check_fail') // X-05 E2：属性检定成败音效
  if (choice.check && checkRes) {
    // 意志检定展示的是 effectiveWill 而非裸精神，标注出来免得玩家把它误读成属性面板上的数字
    const attrName = isWillCheck ? '意志' : ATTR_LABELS[choice.check.attr]
    const who = useDelegate ? `${delegate!.name}（${attrName} ${attrVal}）` : `你（${attrName} ${attrVal}）`
    log.push(
      `【属性检定·${useDelegate ? '指派 ' + delegate!.name + '·' : ''}${attrName}】${who} 点数 ${checkRes.score} vs 难度 ${choice.check.difficulty} → ${
        checkRes.success ? '成功' : '失败'
      }`
    )
  }

  const success = choice.check ? checkRes!.success : true
  const text = success ? choice.resultText : choice.failText ?? choice.resultText
  log.push(text)

  // 意志检定失败：自我怀疑悄然滋长（§2.6 第4节「低于阈值则失败并可能叠加 xinmo」——涨源同样限定意志检定，
  // 侦察类 spi 检定失手不算心魔滋长）。玩家自身检定全额滋长；委派队友执行则转嫁——你让队友代你扛下精神
  // 压力，但逃避直面心魔的代价不会凭空消失，仍在你暗处生根一半（A-26：封闭"全委派给高 spi 队友零负债"套利面）。
  // 重温期一律不写回（A-42：主动涨源此前漏网，被动通道 A-24 与绝境突破 A-43 已守）。
  const replay = isReplayRun(player)
  if (isWillContent && !success) {
    const d = gainXinmoGuarded(player, useDelegate ? XINMO.growOnCheckFail * 0.5 : XINMO.growOnCheckFail)
    log.push(
      replay
        ? '【心魔】记录里的怯意再次掠过，但回放不会在你身上落下新的阴影（重温：心魔 ±0）。'
        : `【心魔】意志检定失败，自我怀疑悄然滋长——心魔 ${signed(d)}（当前 ${player.xinmo}）。` +
            (useDelegate ? `（由 ${delegate!.name} 代你直面，你仍分摊了一半心魔负担）` : '')
    )
  }

  const effects = success ? choice.effects ?? [] : choice.failEffects ?? choice.effects ?? []
  const applied = applyEffects(effects, player, squad, scenario)
  log.push(...applied.lines)

  // 指派队友的羁绊反馈：成功加信任，失败受伤掉忠诚
  if (delegate) {
    if (success) {
      delegate.trust = Math.min(100, delegate.trust + 8)
      log.push(`【羁绊】${delegate.name} 出色完成了任务，对你的信任 +8（当前 ${delegate.trust}）。`)
    } else {
      delegate.loyalty = Math.max(0, delegate.loyalty - 10)
      log.push(`【羁绊】${delegate.name} 在任务中负伤，忠诚 -10（当前 ${delegate.loyalty}）。`)
    }
  }

  // 抹杀 NPC 的冷酷抉择：心魔滋长（§2.6 涨）
  if (applied.outcome === 'erased') {
    const d = gainXinmoGuarded(player, XINMO.growOnEraseChoice) // 重温期挂起（A-42）
    log.push(
      replay
        ? '【心魔】档案里的那条性命本就已经消失，回放不会再为它向你索价（重温：心魔 ±0）。'
        : `【心魔】你亲手抹去了另一条性命，那份冷酷在暗处生了根——心魔 ${signed(d)}（当前 ${player.xinmo}）。`
    )
  }

  // 绝境自动触发基因锁突破（第三层门槛需心魔已点燃，由 tryUnlockGeneLock 内部拦截）
  // 重温期（isReplayRun）不加守卫会让玩家反复把 HP 压到 ≤25% 零成本 farming 基因锁，违反 §1.12「重温零收益」→ 加 !isReplayRun 门控（A-43）
  if (!applied.outcome && player.hp > 0 && player.hp <= player.maxHp * 0.25 && player.geneLock < 5 && !isReplayRun(player)) {
    const r = tryUnlockGeneLock(player.geneLock, stressFromHp(player.hp, player.maxHp), player.xinmo)
    if (r.unlocked) {
      player.geneLock = r.newLevel!
      applied.geneFlavor = r.flavor
      log.push(`【绝境】基因锁突破至第 ${player.geneLock} 层！`)
      log.push(...igniteXinmoOnLayer3(player, r.newLevel!))
    }
  }

  if (player.hp <= 0 && !applied.outcome) {
    applied.outcome = 'dead'
    log.push('生命耗尽，你倒下了。')
  }

  // 战前布置：Boss 遭遇的选项不推进剧情，而是把成败折算成战场初始修正
  const prep = choice.prep ? (success ? choice.prep.success : choice.prep.fail) : undefined
  if (prep) log.push(`【战前布置】${prep.label}${prep.note ? ' —— ' + prep.note : ''}`)

  // 副本压力系统：危险度随抉择累积，爆表将招来强制遭遇
  // dangerDelta 在任意选项上生效（探查额外 +10、检定额外 +5/15、纯叙事选项单独计入），用于编排"空间反扑"
  const delta = choice.dangerDelta ?? 0
  // 危险度必须夹在 [0,100]：内容侧会用**负** dangerDelta 表达「摸清巡逻规律 → 空间压力回落」，
  // 若只夹上界，danger 会沉到负数，等于让玩家囤出一段永远追不上的安全余量，强制遭遇再也打不响。
  // applyDanger 返回夹取后的**实际**增量，日志一律按实际值带符号显示（避免出现「+-7」）。
  const applyDanger = (raw: number): number => {
    const before = player.danger
    const after = Math.max(0, Math.min(100, before + raw))
    player.danger = after
    // X-05 E3：压力警戒音——仅「跨过」75 / 达到 100 时各响一次，避免每次累加都响
    if (after >= 100 && before < 100) sfx('danger_warn', 2)
    else if (before < 75 && after >= 75) sfx('danger_warn', 1)
    return after - before
  }
  if (choice.explore) {
    const d = applyDanger(10 + delta)
    log.push(
      d >= 0
        ? `【探查环境】你翻找线索，却也惊动了暗处的存在——危险度 ${signed(d)}（当前 ${player.danger}）。${delta ? '（空间压力叠加）' : ''}`
        : `【探查环境】你翻找线索，反而摸清了这片空间的呼吸节奏——危险度 ${signed(d)}（当前 ${player.danger}）。`
    )
  } else if (choice.check) {
    const d = applyDanger((success ? 5 : 15) + delta)
    const mood = d < 0 ? '你为自己争回了一段喘息' : success ? '你勉强稳住局面' : '危机进一步逼近'
    log.push(`【危险度】${mood}${delta ? '（空间压力叠加）' : ''}——危险度 ${signed(d)}（当前 ${player.danger}）。`)
  } else if (delta) {
    const d = applyDanger(delta)
    const mood = d < 0 ? '你避开了暗处的注视' : '空间的反扑正在逼近'
    log.push(`【危险度】${mood}——危险度 ${signed(d)}（当前 ${player.danger}）。`)
  }

  return { log, next: choice.next, outcome: applied.outcome, geneFlavor: applied.geneFlavor, prep }
}

// 副本结算（存活通关）
export function settle(scenario: Scenario, player: PlayerState): { points: number; branch: number; lines: string[] } {
  // 战场撤退过：主线判定为"未彻底完成"，奖励大幅缩水且无支线结算
  const fledKey = `retreat_${scenario.id}`
  const fled = !!player.flags[fledKey]
  if (fled) delete player.flags[fledKey]
  // 重温（本副本已通关过）：主神不重复支付同一份酬劳，奖励点与支线剧情一并归零
  const replay = isReplayRun(player)
  if (replay) {
    return {
      points: 0,
      branch: 0,
      lines: [
        '主神：「此任务的酬劳早已结清。重温只是记忆的回放，不再计入结算。」',
        '主线完成，获得奖励点 +0',
        '支线结算：重温不发放支线剧情 +0',
        player.hp < player.maxHp ? `（残血归来：生命 ${player.hp}/${player.maxHp}）` : '（状态完好）'
      ]
    }
  }
  const points = fled ? Math.round(scenario.reward.points * 0.4) : scenario.reward.points
  const branch = fled ? 0 : scenario.reward.branch
  player.rewardPoints += points
  player.branchPoints += branch
  const lines = [
    `主线完成，获得奖励点 +${points}`,
    fled ? '支线结算：因中途撤退，支线剧情 +0' : `支线结算，获得支线剧情 +${branch}`,
    player.hp < player.maxHp ? `（残血归来：生命 ${player.hp}/${player.maxHp}）` : '（状态完好）'
  ]
  if (fled) lines.unshift('主神：「你避战脱逃。任务达成度不足，奖励按四成折算。」')
  return { points, branch, lines }
}

// ——— 主线结局判定（X-01 ②）———
// 规则的唯一真相源是 `src/data/story.ts`：结局表 MAIN_ENDINGS、判定点 ENDING_CHECKPOINTS、
// 裁决序 ENDING_PRIORITY、临时终局副本 ENDING_TERMINAL、box_breaker 临时期降级 BOX_BREAKER_PROVISIONAL_RULE。
// 本节只做「读表 → 判定 → 落定」：不硬编码结局条件，也不硬编码终局副本 id（final 实装后只改 story.ts）。
// 约束（story.ts §3.1）：只挂既有结算函数，不新增结算时机；只在状态尘埃落定处检查。

/** 已落定结局的持久标记（`ending_` 为引擎系统前缀，内容侧不得读写） */
export function endingFlag(id: MainEndingId): string {
  return `ending_${id}`
}

export function hasEnding(player: PlayerState, id: MainEndingId): boolean {
  return player.flags[endingFlag(id)] === true
}

/** 某结局是否已被「已达成的其它结局」永久关闭（读 MAIN_ENDINGS.locks，不写死对应关系） */
function isEndingLocked(player: PlayerState, id: MainEndingId): boolean {
  return MAIN_ENDINGS.some((e) => e.locks?.includes(id) && hasEnding(player, e.id))
}

/** 结局判定的输入快照（判定为纯函数，不改任何状态） */
export interface EndingContext {
  player: PlayerState
  squad: Companion[]
  completedScenarios: string[]
  scenarioId?: string | null // mission_clear：刚刚结算完成的副本 id
  cyclesAfter?: number // reincarnate_gate：本次轮回**之后**的 cycles
}

// box_breaker 的门槛：临时期（ENDING_TERMINAL.provisional）走降级口径，
// 正典口径的「真相链全解」依附于未实装的 final，届时由 story.ts 切换后自动生效。
// 真相链「全解」的运行时落位证据（story.ts §A-48）：第 15–17 落点的 flag 集合。
// BOX_BREAKER_PROVISIONAL_RULE.canonical.requireTruthChainComplete=true 时，引擎据此运行时判定真相链是否已解。
// A-47：throneClaimed 为正向门槛（主动认领王座）；throneAlone / throneRefused 不置位 → 自然不解锁，走中性收束。
const TRUTH_CHAIN_COMPLETE_FLAGS = ['boxSeen', 'secondLeapKnown', 'throneClaimed'] as const

function boxBreakerReady(player: PlayerState): boolean {
  const rule = BOX_BREAKER_PROVISIONAL_RULE
  // 临时期降级口径（X-15 前）：基因锁≥4 + 楚轩线接纳。provisional 现已恒 false，仅兼容旧档。
  if (ENDING_TERMINAL.provisional) {
    if (player.geneLock < rule.geneLockAtLeast) return false
    if (!rule.requireFlags.every((f) => player.flags[f] === true)) return false
    if (!rule.requireAnyFlag.some((f) => player.flags[f] === true)) return false
    return true
  }
  // 正典口径（X-15 落地 final 后生效）：基因锁 5 + 真相链全解（A-48）+ 须主动认领王座（A-47）。
  if (player.geneLock < rule.canonical.geneLockAtLeast) return false
  if (!TRUTH_CHAIN_COMPLETE_FLAGS.every((f) => player.flags[f] === true)) return false
  return true
}

/** 某判定点上，此刻同时成立的候选结局 */
function endingCandidates(cp: EndingCheckpointId, ctx: EndingContext): MainEndingId[] {
  const { player, squad } = ctx
  const alive = squad.filter((m) => m.alive).length
  const out: MainEndingId[] = []
  switch (cp) {
    case 'outcome_erased':
      // 短路结局：档案已被清除，其余状态无从谈起
      out.push('erased')
      break
    case 'combat_squad_wipe':
      // 曾有过队伍（独身开局，squad 非空即代表收编过），此刻全员永久阵亡，而玩家自己活着走出战场
      if (squad.length > 0 && alive === 0 && player.hp > 0) out.push('lone_survivor')
      break
    case 'mission_clear': {
      // 只有终局副本通关才检查结局；终局副本 id 一律读 ENDING_TERMINAL（final 实装后自动迁移）
      if (ctx.scenarioId !== ENDING_TERMINAL.missionId) break
      // 「从未落入独活者」是 team_ascend 的显式条件：修复舱复活队友也洗不白（lock_and_continue）
      if (alive < 3 || hasEnding(player, 'lone_survivor')) break
      out.push('team_ascend')
      if (!isEndingLocked(player, 'box_breaker') && boxBreakerReady(player)) out.push('box_breaker')
      break
    }
    case 'reincarnate_gate': {
      const cyclesAfter = ctx.cyclesAfter ?? player.cycles + 1
      // 反复轮回却始终没推进到第三卷
      if (cyclesAfter >= SAMSARA_CYCLES_THRESHOLD && actByClears(ctx.completedScenarios).index < 3)
        out.push('samsara')
      break
    }
  }
  return out
}

/** 在某判定点裁决出唯一生效的结局；无结局则返回 undefined（纯函数） */
export function evaluateEnding(cp: EndingCheckpointId, ctx: EndingContext): MainEnding | undefined {
  const id = pickEnding(endingCandidates(cp, ctx))
  if (!id) return undefined
  const def = findEnding(id)
  // lock_and_continue 类结局只落定一次：已锁定过就不再重复播报
  if (def && def.resolution === 'lock_and_continue' && hasEnding(ctx.player, id)) return undefined
  return def
}

// 处置方式对应的收束语（结局本身的叙述在 MainEnding.canon / trigger，此处只说明"接下来会怎样"）
const RESOLUTION_NOTE: Record<MainEnding['resolution'], string> = {
  terminate: '本档到此为止——唯一的出口，是以另一个身份重新走进主神空间。',
  force_reincarnate: '主神收回了这具身体。你会再醒来，在下一次轮回里。',
  lock_and_continue: '这一页不会被翻过去：它已被永久写进你的档案，往后的任何选择都洗不掉。'
}

/** 落定一个结局：写入持久标记（含 locks 语义所依赖的自身标记），返回播报文本 */
export function commitEnding(player: PlayerState, ending: MainEnding): string[] {
  player.flags[endingFlag(ending.id)] = true
  const lines: string[] = []
  if (ending.epilogue && ending.epilogue.length) {
    // 叙事化落幕正文（来自 story.ts，缺省回退现状）
    lines.push(`【结局 · ${ending.title}】`, ...ending.epilogue)
  } else {
    // 回退现状：trigger / canon 是设计者字段，仅在 epilogue 缺省时透出
    lines.push(`【结局 · ${ending.title}】${ending.trigger}`, ending.canon)
  }
  lines.push(RESOLUTION_NOTE[ending.resolution])
  if (ending.provisional && ENDING_TERMINAL.provisional) {
    lines.push(
      `（临时终点：${ENDING_TERMINAL.canonicalMissionId} 尚未实装，本结局暂挂在「${ENDING_TERMINAL.missionId}」通关处。）`
    )
  }
  return lines
}
