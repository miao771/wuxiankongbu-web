// 全局类型定义：属性 / 兑换 / 队友 / 副本原生NPC / 事件 / 场景

export type AttrKey = 'str' | 'int' | 'agi' | 'vit' | 'spi' | 'mag'

export interface Attributes {
  str: number // 力量
  int: number // 智力
  agi: number // 敏捷（神经反应）
  vit: number // 体质（细胞活力）
  spi: number // 精神力
  mag: number // 魔力（仙力）
}

export type AttrLabel = Record<AttrKey, string>

export interface Bloodline {
  id: string
  name: string
  desc: string
  cost: { points: number; branch: number }
  bonus?: Partial<Attributes>
}

export interface SkillDef {
  id: string
  name: string
  desc: string
  cost: { points: number; branch: number }
  attr?: AttrKey
}

export type ItemCategory = 'weapon' | 'consumable' | 'serum' | 'skillbook' | 'material' | 'quest'
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'
export type ItemEffectKind = 'heal' | 'revive' | 'buff' | 'attr' | 'none'

export interface ItemDef {
  id: string
  name: string
  desc: string
  cost: { points: number; branch: number }
  effect?: string // 旧字段：简短效果描述（兼容）
  // —— 纳戒物品模型增强字段（均为可选，旧道具不填也合法）——
  category?: ItemCategory
  rarity?: Rarity
  combatUsable?: boolean // 是否可在六边形战棋中使用
  effectKind?: ItemEffectKind // 结构化效果类型
  value?: number // 效果数值（治疗量 / 复活后生命百分比）
  stack?: boolean // 是否可叠加数量
  attr?: AttrKey // 当 effectKind==='attr' 时作用的属性
  bloodlineId?: string // 当 category==='serum' 时，注入的目标血统 id
  learnSkill?: string // 当 category==='skillbook' 时，习得的技能 id
  icon?: string // 纳戒物品图标路径（public/assets/items/{id}.png），缺失时自动回退文字布局
}

// 背包实例（玩家实际持有的物品，带数量与唯一 id）
export interface ItemInstance {
  defId: string
  qty: number
  uid: string
}

export interface Companion {
  id: string
  name: string
  archetype: string
  avatar?: string
  attributes: Attributes
  bloodline?: string
  loyalty: number // 忠诚 0-100
  trust: number // 信任 0-100
  alive: boolean
  personality: string
  traits: string[]
}

export type NpcKind = 'threat' | 'neutral' | 'ally'

export interface NativeNpc {
  id: string
  name: string
  kind: NpcKind
  desc: string
  canRecruit: boolean
  threat: number
  image?: string
}

export interface Effect {
  kind:
    | 'points'
    | 'branch'
    | 'attr'
    | 'geneLock'
    | 'loyalty'
    | 'damage'
    | 'item'
    | 'dead'
    | 'erased'
    | 'recruit'
    | 'message'
    | 'flag' // 空间令牌：在 player.flags 中置位一个标记，用于驱动"垂直状态/后果门控"等关卡逻辑
    | 'xinmo' // 心魔（Inner Demon）状态量触发：value 为增量（可正可负），经 applyXinmo 夹取 [0,100]（WORLDBIBLE §2.6 / 红线11）
  attr?: AttrKey
  value?: number
  text?: string
  flag?: string // 当 kind==='flag' 时，要置位的 flag 名
  itemId?: string
  npcId?: string
}

// —— 战前布置（Boss 遭遇专用）——
// Boss 遭遇的文字选项不再"替代战斗"，而是改写战场初始条件：
// 检定成功 → 削弱敌人 / 抢占先手 / 布置地形；失败 → 负伤上阵 / 敌方增援。
export interface CombatPrep {
  label: string // 战场日志显示的布置名
  note?: string // 附加说明（战场日志）
  enemyHpMul?: number // 敌人生命倍率（<1 削弱）
  enemyAtkMul?: number // 敌人攻击倍率
  playerShield?: number // 玩家开局护盾
  allyShield?: number // 队友开局护盾
  firstStrike?: boolean // 抢占先手：敌人首回合无意图（不行动）
  reinforce?: boolean // 敌方增援：追加一只 Boss 的弱化残体
  barrels?: number // 借地形：敌方半场额外布置爆炸桶
}

export interface Choice {
  label: string
  // 属性检定。`will` 是**意志检定**标记（WORLDBIBLE §2.6 第4节），仅对 attr==='spi' 有意义：
  // - 标 true = 「对抗恐惧 / 魅惑 / 心魔诱惑」类检定 → 引擎取 effectiveWill（spi + geneLockBonus − xinmoPenalty）判定，
  //   且玩家自身失败时会叠加心魔；difficulty 请按 effectiveWill 的量级校准（基因锁与心魔会把它拉开 ±40 以上）。
  // - 不标（默认）= 侦察 / 统筹 / 心电感应等普通精神检定 → 一律读裸 attributes.spi，difficulty 按裸属性校准。
  // 委派队友执行时本标记不生效：队友没有自己的心魔与基因锁账本，一律用其裸属性。
  check?: { attr: AttrKey; difficulty: number; will?: boolean }
  resultText: string
  failText?: string
  effects?: Effect[]
  failEffects?: Effect[]
  next?: string
  // 探查环境：一种有限次数的"搜寻线索"行动，每次都会抬高副本危险度（+10）
  explore?: boolean
  // 可指派队友：该检定允许交给存活队友执行（用其属性判定）；成功加信任、失败受伤掉忠诚
  delegatable?: boolean
  // 战前布置：仅在所属遭遇带 combat 时生效（成功/失败分别写入不同战场修正）
  prep?: { success?: CombatPrep; fail?: CombatPrep }
  // 空间压力令牌：该选择额外叠加到副本危险度上（默认 +5/+15 之上），用于编排"空间反扑"。
  // 允许为负（表示"摸清规律 → 压力回落"）；最终 danger 由引擎夹在 [0,100]，不会下溢为负数。
  dangerDelta?: number
}

export interface Encounter {
  id: string
  title: string
  text: string
  // 空间令牌：zone 为该遭遇的空间氛围标签（如 "洋馆·门厅"），用于界面呈现"用空间讲故事"
  zone?: string
  npcRef?: string
  dialogue?: DialogueLine[]
  combat?: string // 该遭遇可进入专用战斗场景（值为敌人 id，如 'kayako'）
  teamBattleVs?: string // 该遭遇可进入"指定对手队伍"的团战（值为 worldTeams 的队伍 id，如 'yinzhou'）
  story?: string // 该遭遇挂载一条剧情线（ink 式分支），由 StoryView 演出并返回
  next?: string // 剧情/无选项遭遇结束后自动推进到的下一遭遇 id
  combatNext?: string // 从专用战斗胜利后推进到的收尾遭遇 id（避免跳过剧情收尾）
  // 空间令牌：requires 为进入本遭遇的前置条件（player.flags 中需全部为 true，非仅"存在"——写 false 不算满足，A-04）；closes 为"选了某条路则关闭的其它遭遇 id"（后果门控，支撑分层/分叉空间）。
  // 契约：closes 写的是**本副本内**的遭遇 id，引擎落令牌时自动加副本作用域（closed_<副本id>_<遭遇id>），因此与其它副本的同名遭遇互不干扰；不支持跨副本关闭。
  requires?: string[]
  closes?: string[]
  // 真实倒计时（秒）：进入该遭遇即开始读秒；归零前未做出选择则触发超时结算（player.timeoutEncounter）。
  // 用于「主线完成倒计时」类紧张收尾，制造实时压迫感，而非仅一行叙事文字。
  timer?: number
  choices: Choice[]
}

export interface Scenario {
  id: string
  title: string
  theme: string
  bg?: string
  intro: string
  natives: NativeNpc[]
  mainTask: string
  sideTask?: string
  encounters: Encounter[]
  successText: string
  reward: { points: number; branch: number }
  exploreLimit?: number // 副本内"探查环境"的可用次数（压力系统：每次探查抬高危险度）；不填默认 3
  recruitOnClear?: string[] // 通关后自动收编的中洲队成员（COMPANION_TEMPLATES id）；用于"独身开局、副本中逐步结识队友"
}

export type Outcome = 'survive' | 'dead' | 'erased'

// —— 动态立绘情绪 ——
export type Emotion = 'neutral' | 'combat' | 'hurt' | 'angry' | 'calm'

// —— 对话系统 ——
export interface DialogueLine {
  speaker: string
  portrait?: string
  emotion?: Emotion
  text: string
  side?: 'left' | 'right' | 'center'
}

export interface DialogueChoice {
  label: string
  cond?: (p: PlayerState) => boolean
  effects?: Effect[]
  next?: string
  setFlags?: string[]
}

export interface StoryNode {
  id: string
  lines?: DialogueLine[] // 结局节点可无台词，仅 ending
  choices?: DialogueChoice[]
  onEnter?: Effect[]
  next?: string
  ending?: string
}

// ===== 六边形战术战棋（Into the Breach 式）类型 =====
export interface HexCoord {
  q: number // 轴向列
  r: number // 轴向行
}

export type HazardKind =
  | 'fire'
  | 'barrel'
  | 'acid'
  | 'cover'
  | 'boulder'
  | 'brazier'
  | 'bugbomb'
  | 'crate'
  | 'fuelcan'
  | 'furniture'
  | 'lantern'
  | 'lava'
  | 'mirror'
  | 'resinsac'
  | 'ridge'
  | 'rubble'
  | 'statue'
  | 'urn'
  | 'vent'
  | 'wreck'

export interface HexCell {
  q: number
  r: number
  hazard?: HazardKind
  // 地形效果强度（伤害/减益），由 hazards.ts 提供基准
  hazardPower?: number
  /** A-PROPSKIN：副本专属道具皮肤 id（只改脸，不动机制）。
   *  由 SCENARIO_HAZARDS[].skin 注入；渲染取图优先级
   *  skin → kind → SVG 矢量兜底，缺图自动回退，零平衡风险。 */
  hazardSkin?: string
}

export type Faction = 'player' | 'enemy' | 'ally'

export type AbilityKind = 'attack' | 'push' | 'aoe' | 'heal' | 'buff' | 'ranged' | 'line'

// 技能定义（data/abilities.ts 提供具体 kit）
export interface Ability {
  id: string
  name: string
  kind: AbilityKind
  range: number // 施放距离（hex）
  power: number // 基础数值（伤害/治疗/推力）
  desc: string
  targeting: 'enemy' | 'ally' | 'self' | 'tile' // 目标类型
  bloodline?: string // 所属血统（基础近战为 'base'）
}

// 战场单位（玩家 / 队友 / 敌人）
export interface Unit {
  id: string
  name: string
  faction: Faction
  q: number
  r: number
  hp: number
  maxHp: number
  atk: number
  def: number
  move: number // 每回合可移动 hex 数
  abilities: string[] // 可用技能 id（见 data/abilities.ts）
  portrait?: string
  emotion?: Emotion
  movedThisTurn?: boolean
  actedThisTurn?: boolean
  // 敌人意图 telegraph（玩家阶段展示，结束回合时执行）
  intent?: {
    path: HexCoord[] // 计划移动路径（含起点与终点）
    attackTarget?: string // 计划攻击的单位 id（抵达后）
    abilityId?: string // 计划使用的技能 id
    targetCoord?: HexCoord // 技能落点（与 attackTarget 对应）
  }
  demon?: boolean // 恶魔队镜像（红染视觉）
  clone?: boolean // 复制体（红染视觉）
  team?: boolean // 真实对手队伍（红染视觉）
  geneLock?: number // 玩家单位携带的基因锁层数（决定爆发倍率）
  xinmo?: number // 玩家单位携带的心魔值（驱动战棋失控演出，WORLDBIBLE §2.6 第3节；仅 player 单位填充）
  bloodline?: string // 血统（驱动 AI 行为倾向 / 技能 kit）
  shield?: number // 临时护盾
  // —— 队友人设（驱动 AI 行为倾向，由 Companion 透传）——
  traits?: string[] // 行为标签：近身刺杀/远程精准/战术大师/…
  loyalty?: number // 忠诚 0-100（过低可能迟疑）
  trust?: number // 信任 0-100
  personality?: string
  archetype?: string
  bonusAction?: boolean // 基因锁爆发：本回合额外获得一次出手（不锁 actedThisTurn）
  fought?: boolean // 本场是否实际参与作战（社交→战斗信任积累用）
  hesitated?: boolean // 本场是否曾因低忠诚而迟疑（信任不增进）
}

export type CombatKind = '副本' | '团战' | '复制体' | 'realteam'

// 特效事件（动画/粒子覆盖层 FxLayer 消费）。combatGame 各伤害/治疗/爆炸/技能分支 push，
// 表现层据此播放命中/火花/爆炸/治疗/护盾/血流/击退/死亡演出，并弹出浮动数值。
export type FxKind =
  | 'slash' // 近战斩击
  | 'spark' // 能量火花
  | 'projectile' // 远程弹道命中
  | 'explosion' // 爆炸桶
  | 'heal' // 治疗
  | 'shield' // 护盾获得
  | 'blood' // 受击溅血
  | 'knockback' // 击退位移
  | 'death' // 单位死亡
  | 'unrest' // 心魔失控演出（基因锁爆发瞬间：中档视觉扭曲 / 高档反噬攻击友军，WORLDBIBLE §2.6 第3节）

export interface CombatFx {
  id: number // 单调递增，组件据此去重/消费新事件
  kind: FxKind
  q: number // 事件中心 hex（像素由 hexPixel 换算）
  r: number
  toQ?: number // knockback 终点 / 弹道终点
  toR?: number
  faction?: Faction // 施法者阵营（决定配色：玩家青、敌人红）
  by?: string // 施为者 unit id（技能/治疗/护盾的施法者；地形与爆炸类无施为者则留空）
  to?: string // 受体 unit id（受击/被治疗/被护盾者），表现层据此把 beat 映射到具体角色（X-26 演出语音）
  amount?: number // 伤害/治疗数值（浮动数字）
  intensity?: number // 失控强度（仅 unrest 用）：1 = 中档视觉扭曲，2 = 高档反噬（FxLayer / 屏幕震动据此调强度）
  t: number // 逻辑时间戳（战斗 step 计数，用于排序/节流）
}

export interface HexCombatState {
  cells: HexCell[] // 战场 hex 列表（含地形）
  units: Unit[]
  turn: number
  phase: 'plan' // 玩家规划阶段；敌人意图已 telegraph
  selected?: string // 当前选中单位 id
  log: string[]
  fx: CombatFx[] // 特效事件流（动画/粒子覆盖层消费，见 FxLayer.vue）
  over: boolean
  outcome?: Outcome
  kind: CombatKind
  geneFlash?: string // 基因锁突破演出文本（多行，含阶层独白）
  geneBurstTier?: number // 触发时的基因锁阶层（UI 演出用，显示「第 N 阶」）
  autoAlly?: boolean // 队友是否交由 AI 自动作战（默认 true）
  width: number
  height: number
}

export interface PlayerState {
  name: string
  attributes: Attributes
  geneLock: number // 0-5
  bloodline?: string
  skills: string[]
  items: ItemInstance[]
  rewardPoints: number
  branchPoints: number // 支线剧情
  hp: number
  maxHp: number
  cycles: number // 轮回次数
  danger: number // 副本压力：危险度 0-100（失败检定 +15 / 成功 +5 / 探查 +10；满 100 触发强制遭遇战）
  xinmo: number // 心魔（Inner Demon）状态量 0-100，与 danger 同层级；**不是第七维属性**（WORLDBIBLE §2.6 / 红线11）。随存档持久化、与 attributes 同生命周期，轮回时随 createNewPlayer 重置为 0。
  // 空间令牌 + 系统内部键共用的平坦命名空间。约定：
  //   内容侧（requires/closes/setFlag）用普通名字；系统内部键用前缀 `closed_` / `retreat_` / `ending_` / `__`。
  //   `ending_<结局id>` 为已落定的主线结局（story.ts MAIN_ENDINGS），随存档持久化、用于 locks 与去重。
  //   `__` 开头为**引擎运行态**（如 `__replay_run` 重温标记），内容侧不得读写。
  flags: Record<string, boolean>
}
