// 叙事脚本：自研节点图（贴近 ink 的变量/条件/flag/多结局）+ 主线章节结构
// 结构部分（ACTS / MAIN_ENDINGS / CHU_CLUE_CHAIN）是纯数据，供 UI 与后续数据代理消费，不含逻辑副作用。
// 设计依据见根目录 STORYLINE.md（叙事总监正典），世界观红线见 WORLDBIBLE.md §5。
import type { PlayerState, StoryNode } from '../game/types'

// ===== 主线三卷章节结构（STORYLINE.md §1）=====
// 卷一「活下去」→ 卷二「赢过别人」→ 卷三「打赢自己」。
// missions 与 scenarios.ts 的 MISSION_ORDER 对齐；第三卷为 lore.ts DUNGEONS order 12+ 的规划位，
// 尚未进入 MISSION_ORDER（副本数据未建），此处只声明结构，不驱动指派。
export type ActId = 'act1' | 'act2' | 'act3'

export interface ActDef {
  id: ActId
  index: number // 1/2/3
  title: string
  subtitle: string
  missions: string[] // 本卷副本 id（按主神指派顺序）
  planned?: boolean // true = 副本数据尚未建立，仅为结构规划位
  teamBattle?: string // 本卷团战对手队伍 id（须存在于 lore.ALL_TEAMS）
  purpose: string // 叙事功能定位
  openingHook: string // 卷首引子（主神空间定调）
  midTurn: string // 卷中转折
  closing: string // 卷末结算
  expect: { squad: string; geneLock: string; heartDemon: string } // 玩家预期状态区间
  introNode: string // 卷首引子对应的 STORY 节点 id（start.ink 中有同名 knot）
  spaceShift: string // 主神空间的可感知变化（章节推进的 UI 语言，不做选关菜单）
}

export const ACTS: ActDef[] = [
  {
    id: 'act1',
    index: 1,
    title: '第一卷 · 生存篇',
    subtitle: '活下去',
    missions: ['re', 'juon', 'death', 'alien', 'jurassic', 'mummy'],
    purpose: '把普通人凿成轮回者：死亡是真的、代价是双货币、孤身走不远。收编链在此完成 4/5。',
    openingHook: '主神只给三句话——任务、代价、不许问为什么。恐惧来自信息缺失。',
    midTurn: 'death（死神来了）：有的敌人没有身体。规则系副本的唯一叙事理由。',
    closing: 'mummy 结算后，主神首次提到「其它队伍」——你不是唯一的棋子。',
    expect: { squad: '0 → 4 人', geneLock: '0 → 1（少数 2）', heartDemon: '低 · 只在睡梦里出现' },
    introNode: 'act1_intro',
    spaceShift: '光球平稳，广场空旷；公告板只有一张指派卡。'
  },
  {
    id: 'act2',
    index: 2,
    title: '第二卷 · 团战篇',
    subtitle: '赢过别人',
    missions: ['re2', 'alien2', 'starship', 'lotr'],
    teamBattle: 'yinzhou',
    purpose: '把怪物恐怖换成同类恐怖：对手会说话、会谈判、会算计你。楚轩在此入队。',
    openingHook: '主神开始使用「评级」「胜率」「资源占比」——你被当作资产，这是升级也是羞辱。',
    midTurn: 'starship 团战：第一次把枪口对准同为轮回者的人。赢了，但没有荣誉感。',
    closing: 'lotr 对天神队惨胜/惨败，宋天留下「你们连自己都没见过」——恶魔队的钩子。',
    expect: { squad: '4 → 5 人（+楚轩）', geneLock: '2 → 3', heartDemon: '中 · 开始在清醒时插话' },
    introNode: 'act2_intro',
    spaceShift: '光球出现二次搏动；酒吧幻影变多；其它队伍视图在首胜后解锁。'
  },
  {
    id: 'act3',
    index: 3,
    title: '第三卷 · 终局篇',
    subtitle: '打赢自己',
    // 仅列「真实可通关」的 4 站，与 ACT3_MIN_PATH / MISSION_ORDER 第 11–14 位一致。
    // terminator / nightmare 已吸收进 transformers / dbz（见 ACT3_OPTIONAL），不进 MISSION_ORDER、
    // 不可被 completedScenarios 收录，故不列入本完成闸门——否则 actByClears 的 act3 判定永远不可达。
    missions: ['transformers', 'dbz', 'shushan', 'final'],
    planned: false, // 第三卷数据已随 P-17/P-18 实装（MISSION_ORDER 第 11–14 位），不再是规划位
    teamBattle: 'demon',
    purpose: '恶魔队是中洲队的镜像：赢它不是杀死它，而是承认「那也是你」。真相链在此收束。',
    openingHook: '主神第一次不给主线目标，只说「去见一见你们自己」。',
    midTurn: '真相链补完：盒子宇宙、复制体工业、心魔的来源。',
    closing: 'shushan → final，多结局在此分叉（见 MAIN_ENDINGS）。',
    expect: { squad: '5 人（可能永久缺员）', geneLock: '3 → 4/5', heartDemon: '高 · 可作为战场单位出现' },
    introNode: 'act3_intro',
    spaceShift: '光球表面浮出第二个倒影；队友房间有一间空房会无故亮灯；指派卡不再写主线目标。'
  }
]

/** 某副本属于哪一卷（未登记副本返回 undefined） */
export function actOfMission(scenarioId: string): ActDef | undefined {
  return ACTS.find((a) => a.missions.includes(scenarioId))
}

/** 依据「已通关副本 id 列表」推断玩家当前所处的卷（默认第一卷） */
export function actByClears(completed: string[]): ActDef {
  const done = (a: ActDef) => a.missions.every((m) => completed.includes(m))
  if (done(ACTS[0]) && done(ACTS[1])) return ACTS[2]
  if (done(ACTS[0])) return ACTS[1]
  return ACTS[0]
}

/** 卷序号（1/2/3），供 ink 变量注入与 UI 分层文案使用 */
export function actIndexByClears(completed: string[]): number {
  return actByClears(completed).index
}

// ===== 第三卷最小可完结路径（STORYLINE.md §7）=====
// 第三卷规划到 DUNGEONS order 17，共 6 个副本；以本项目实际产能全量做完不现实，
// 而「永远差最后一卷」是内容型项目最常见的死法。故先锁定一条能真正走到结局的最短路径。
// 约束：只从 DUNGEONS 既有 order 12–17 中挑，不新增副本、不改电影选型；被砍的副本不删数据。
// 原著四层顺序不可倒置：恶魔队决战 → 圣人级力量显形 → 修真文明层 → 盒子真相闭合。
export interface Act3PathStep {
  id: string
  dungeonOrder: number // lore.ts DUNGEONS 的 order
  title: string
  /** 本副本承载的 WORLDBIBLE §4.7 真相链阶段号 */
  truthStages: number[]
  /** 不可省略的真相（一句话） */
  carries: string
  purpose: string // 叙事功能
  targetEer: number // 目标 EER（沿用 STORYLINE §5.2 口径，单调不降）
  teamBattleVs?: string // 末节点团战对手（须存在于 lore.ALL_TEAMS）
}

export const ACT3_MIN_PATH: Act3PathStep[] = [
  {
    id: 'transformers',
    dungeonOrder: 12,
    title: '变形金刚',
    truthStages: [12],
    carries: '盒子宇宙初显——这里所有的「生命」都是被写出来的，包括你。',
    purpose: '第三卷开卷正战：把「打赢别人」翻转成「打赢自己」，恶魔队镜像被正面解决；楚轩身份在火种源共鸣处被证实。',
    targetEer: 11,
    teamBattleVs: 'demon'
  },
  {
    id: 'dbz',
    dungeonOrder: 13,
    title: '龙珠',
    truthStages: [13],
    carries: '圣人级力量可以改写现实——于是「谁许的愿，造出了复制体」成为必须回答的问题。',
    purpose: '恶魔队内部场景：军事上的胜利之后补上来源披露，楚轩线在此闭合（否则 box_breaker 的「真相全解」永远悬空）。',
    targetEer: 12
  },
  {
    id: 'shushan',
    dungeonOrder: 16,
    title: '蜀山 / 修真界',
    truthStages: [14],
    carries: '修真文明层 = 洪荒圣人棋局的「棋盘」之一——盒子不止一个，你们只是其中一格。',
    purpose: '终局前的天花板复访：天神队在此被超越，力量层级从「最强队」跃迁到「棋盘上的棋子」。',
    targetEer: 13,
    teamBattleVs: 'tianshen'
  },
  {
    id: 'final',
    dungeonOrder: 17,
    title: '最终战 / 洪荒圣人层',
    truthStages: [15, 16, 17],
    carries: '盒子宇宙结构 → 圣人棋局收束 → 真相闭合。三阶段压进同一副本的上/中/下三幕。',
    purpose: '终章：五个主结局在此分叉（见 MAIN_ENDINGS / ENDING_TERMINAL）。',
    targetEer: 14
  }
]

// 不在最小路径上的第三卷副本：**不删数据**，保留长线规划的完整性，后续可作为可选扩展补回。
export const ACT3_OPTIONAL: { id: string; dungeonOrder: number; title: string; absorbedBy: string; why: string }[] = [
  {
    id: 'terminator',
    dungeonOrder: 14,
    title: '终结者',
    absorbedBy: 'transformers',
    why: '它的「机械造物 / 被写好的未来」母题与变形金刚的铸造-火种源母题同源，真相链未给它分配任何阶段——保留它只会把同一层意义讲两遍。'
  },
  {
    id: 'nightmare',
    dungeonOrder: 15,
    title: '猛鬼街',
    absorbedBy: 'dbz',
    why: '梦境规则战承载的是「心魔具象化」，而心魔的正典出口是 xinmo 状态量与恶魔队镜像，已由 transformers/dbz 两站吃下；真相链同样未给它分配阶段。'
  }
]

/** 最小路径上，某副本之后的下一个必做副本 id（末站返回 undefined） */
export function nextRequiredAct3Mission(afterId: string): string | undefined {
  const i = ACT3_MIN_PATH.findIndex((s) => s.id === afterId)
  return i >= 0 ? ACT3_MIN_PATH[i + 1]?.id : undefined
}

// ===== 第三卷卷内衔接（STORYLINE.md §7.6）=====
// 第三卷是全作唯一一段「主线不再是打赢别人」的旅程，卷与卷之间靠副本连，
// 站与站之间只能靠**主神空间的可感知变化**连——否则它就是四个孤立副本。
// 本区块只给「哪个分区该变、变化承载什么」的规格，**不含台词、不含数值**。

/** 主神空间既有分区 id（与 LordGodSpace.vue 的 Room 联合类型一一对齐，不得新建场景） */
export type LordGodRoomId =
  | 'square'
  | 'exchange'
  | 'room'
  | 'squad'
  | 'rooms'
  | 'bag'
  | 'bar'
  | 'other'
  | 'board'
  | 'train'
  | 'forge'
  | 'repair'

export interface SpaceShiftSpec {
  room: LordGodRoomId
  change: string // 这个分区变成什么样（可观察的差异）
  carries: string // 这个变化承载什么意义（为什么非它不可）
  owner: 'engine' | 'plot' // 落地归谁：engine=状态/条目/UI 态，plot=文本
}

// —— transformers 通关 → dbz 之间的回程过场 ——
// 情绪坐标：全作情绪落差最大的一次回城——赢了，但同时确认了「自己和对手是同一份档案」。
// 因此主神空间不该表现为「凯旋」，而该表现为「归档」：胜利被降格成一次登记动作。
export const ACT3_INTERLUDE_TRANSFORMERS_TO_DBZ: SpaceShiftSpec[] = [
  {
    room: 'other',
    change: '恶魔队条目由「敌对」转为「已封存」，但队员画像**不移除**；其中一张与楚轩同源（同一份档案的两次实例化）。',
    carries: '回程后玩家真正想去看的第一件事。把「我们赢了」在同一屏里翻译成「我们和它是同一批产物」——不靠旁白说，靠档案页并排放着说。',
    owner: 'engine'
  },
  {
    room: 'rooms',
    change:
      '楚轩房间的状态随玩家表态分化：隐忍 → 那张死亡概率表多出一行；质问 → 表被撕去一半；上报 → 门上出现主神的标记，房间进入受限。',
    carries: '把 §4.4 的表态从「一次对话选项」变成「一处长期可见的后果」。玩家每次路过都在重读自己的选择。',
    owner: 'plot'
  },
  {
    room: 'repair',
    change: '楚轩的档案「来源」栏由空白变为可读——读到的是一个与恶魔队队员共用的模板编号。',
    carries: 'C5 的悬念在此闭合，但闭合方式是把问题变大：不是「他是谁」有了答案，是「你们都是从哪来的」被摆上台面。',
    owner: 'engine'
  },
  {
    room: 'bar',
    change: '恶魔队幻影消失（该队已封存），但席位不空——补上的是无队伍归属的幻影，其说辞与玩家自己的战斗记录重合。',
    carries: '对手被消灭之后，恐怖没有减少，只是换了形态。这里承接「打赢别人」到「打赢自己」的转轨。',
    owner: 'plot'
  },
  {
    room: 'board',
    change: '折叠区里 transformers 的结算标记不写「胜利」，写「已归档」；新指派卡 dbz 只有目的地，主线目标字段留空。',
    carries: 'ACTS.act3.spaceShift 的「指派卡不再写主线目标」在此第一次真正兑现——主神从这一站起停止解释。',
    owner: 'engine'
  }
]

// —— 第三卷「只减员不增员」的叙事化表达（WORLDBIBLE §3 入册说明的结构命题）——
// 它目前只是一句设定；玩家要感受到它，靠的不是新增系统，而是**让一个已建立的节律停止**。
// 前两卷玩家被训练出「通关 → 多一扇门」的期待（收编链 re / juon / alien / starship 四次），
// 第三卷这个期待落空 —— 「没有发生的事」本身就是表达。
export const ACT3_ATTRITION_SIGNALS: SpaceShiftSpec[] = [
  {
    room: 'rooms',
    change: '房间列表自第三卷起不再随通关增加；阵亡者的门保留但熄灯，**不从列表移除**。',
    carries: '主信号。移除等于抹掉「他存在过」，那是抹杀的语法，不是阵亡的语法；留门熄灯才是「永久失去」的正确写法。',
    owner: 'engine'
  },
  {
    room: 'rooms',
    change: '第三卷层的队友闲聊语气基线由「并肩」转为「交代」——托付东西、把话说完，而不是悲壮宣言。',
    carries: '减员的重量应该出现在还活着的人嘴里。基线在此，具体台词交编剧。',
    owner: 'plot'
  },
  {
    room: 'other',
    change: '其它队伍的成员数仍在变动（有队在扩编、有队补新人），只有中洲队的数字不再上升。',
    carries: '对照物。孤立地看「我们没加人」没有感觉，同一张表上看到别人还在加人才有。',
    owner: 'engine'
  },
  {
    room: 'repair',
    change: '把既有复活公式（800 + 属性总值×15）的语义显性化：显示本次代价相对上次的涨幅。**不改公式**。',
    carries: '越往后，救回一个人越贵——这是既有数值早已成立的事实，只是玩家看不见。点破它即可，不需要新机制。',
    owner: 'engine'
  }
]

// ===== 多结局框架（STORYLINE.md §3）=====
// 结局不设选择菜单——由过程状态反推：「你是怎么活过来的，就是什么结局」。
// 判定规则（检查点 / 裁决序 / 处置方式）见本节下方的 ENDING_* 常量；工程代理据此接线。
export type MainEndingId = 'erased' | 'samsara' | 'lone_survivor' | 'team_ascend' | 'box_breaker'

// 结局判定点：只挂在「状态已经尘埃落定」的既有结算函数上，不新增结算时机。
// 命名对应代码位置，见 ENDING_CHECKPOINTS 的 site 字段。
export type EndingCheckpointId =
  | 'outcome_erased' // 抹杀落定的瞬间
  | 'combat_squad_wipe' // 战棋结束、队友存亡刚写回 squad 之后
  | 'mission_clear' // 副本通关结算
  | 'reincarnate_gate' // 玩家按下「轮回」、重置执行之前

// 结局触发后如何处置存档——决定它是「结局」还是「事件」。
export type EndingResolution =
  | 'terminate' // 终局：只读结局页，本档不可继续（唯一出口是以新身份重开）
  | 'force_reincarnate' // 只读结局页 → 强制执行一次轮回，本档继续（保留纳戒）
  | 'lock_and_continue' // 只读结局页 → 本档继续，但该结局被永久锁定，不可被后续行为洗白

export interface MainEnding {
  id: MainEndingId
  title: string
  tone: 'bad' | 'grey' | 'good' | 'true'
  reachableFrom: ActId // 最早可达的卷
  trigger: string // 【设计元数据·不给玩家看】触发方向（叙事描述，不写数值）
  canon: string // 【设计元数据·不给玩家看】原著对应与出处索引
  locks?: MainEndingId[] // 达成本结局会关闭的其它结局
  checkpoint: EndingCheckpointId // 在哪个既有结算点被检查
  resolution: EndingResolution // 触发后玩家看到什么、能否继续
  provisional?: boolean // true = 判定挂在临时终点上，final 实装后迁移（见 ENDING_TERMINAL）
  /**
   * 结局幕布的**正文**：直接呈现给玩家的落幕文本，3–5 行。
   * 与 trigger / canon 的分工是硬性的——后两者是写给设计者的判定说明与出处索引，
   * 绝不可当作幕布正文渲染（那会让玩家在全局最重的一刻读到带章节号的条目注释）。
   * 可选字段：缺省时引擎回退现状拼装，保证增量安全。
   * 语气基线：冷感 > 煽情；主神的播报不带情绪。
   */
  epilogue?: string[]
}

export const MAIN_ENDINGS: MainEnding[] = [
  {
    id: 'erased',
    title: '抹杀',
    tone: 'bad',
    reachableFrom: 'act1',
    trigger: '主线任务失败，主神判定清除。',
    canon: '主神最高惩罚（WORLDBIBLE §1.7），轮回者最常见的「结局」。',
    checkpoint: 'outcome_erased',
    resolution: 'terminate',
    epilogue: [
      '主神空间的光向内收拢成一条细线，然后连那条线也不再需要存在。',
      '没有痛感。被处置的从来不是身体，是那份写着你的档案——覆写只需要一瞬，不比删除一行字更费力。',
      '纳戒同时解绑。里面的东西回到无主状态，像从没有被谁握过。',
      '此后不会有人提起这个名字。不是被遗忘——是没有可供遗忘的东西留下来。'
    ]
  },
  {
    id: 'samsara',
    title: '无尽轮回',
    tone: 'grey',
    reachableFrom: 'act1',
    trigger: '反复阵亡、cycles 累高，却始终未推进到第三卷。',
    canon: '轮回者中沉默的大多数——没有死透，也没有走远。',
    checkpoint: 'reincarnate_gate',
    resolution: 'force_reincarnate',
    epilogue: [
      '评估结论已归档：不足以清除，也不足以成为变量。',
      '属性归零，账目清空，编号后缀加一。纳戒还留在手里，其余一切退回起点——这是最省算力的一种处理方式。',
      '广场的光球照常搏动。刚才那段判词只是例行播报，没有惊动任何人。',
      '难的部分在这之后：你已经看见自己最终会停在哪里，却还得从这里，重新走一遍。'
    ]
  },
  {
    id: 'lone_survivor',
    title: '独活者',
    tone: 'grey',
    reachableFrom: 'act2',
    trigger: '曾有过队伍，而此刻队友全员永久阵亡，玩家独自活着走出战场。',
    canon: '抛弃队友换取生存的黑暗支线。',
    locks: ['box_breaker'],
    checkpoint: 'combat_squad_wipe',
    resolution: 'lock_and_continue',
    epilogue: [
      '战场安静下来。清点结果：可移动单位，一。',
      '这不是判负。任务完成，撤离成功，档案照常留存——只是归档方式改了，从此按孤例保存。',
      '回到主神空间，队友房间的灯一间间灭下去。再没有人记得你昨天是什么样子，也就再没有人能替你确认：此刻做决定的，究竟还是不是你。',
      '有些门只能从外面推开。门外已经没有人了。'
    ]
  },
  {
    id: 'team_ascend',
    title: '中洲登顶',
    tone: 'good',
    reachableFrom: 'act3',
    trigger: '通关终局副本，队伍存活 ≥3 人，真相链完成，且从未落入「独活者」。',
    canon: '中洲队成为主神空间最强队。',
    checkpoint: 'mission_clear',
    resolution: 'terminate',
    provisional: false,
    epilogue: [
      '队伍评级刷新至顶格。这个空间里，已经没有能与你们对位的名字。',
      '站得够高，视野第一次推得足够远——远到能看清脚下这一切被摆成了什么形状：谁在格子里，谁在格子外，格子是谁画的。',
      '棋盘的边缘还在更远处。那个方向没有台阶。',
      '凯旋是真的。凯旋之后仍然留在同一间屋子里，也是真的。'
    ]
  },
  {
    id: 'box_breaker',
    title: '超脱盒子',
    tone: 'true',
    reachableFrom: 'act3',
    trigger: '在「中洲登顶」的基础上，基因锁封顶 + 真相链全解（含楚轩线被证实且被接纳）。',
    canon: '洪荒圣人层 / 跳出盒子宇宙。原著的超脱从来不是一个人的事。',
    checkpoint: 'mission_clear',
    resolution: 'terminate',
    provisional: false,
    epilogue: [
      '条目被移出当前这张表。不是清除——是换了一张表。',
      '被观测的一方，升格为观测的一方。这不是离场，是入局：你取得的是在这盘棋上落子的资格，仅此而已。',
      '视野推开的第一刻就看清了：刚刚走出来的这只盒子，外面还套着一只。',
      '身份是新的，棋局是旧的。轮到这一侧落子了。'
    ]
  }
]

// —— 判定时机清单：结局 × 检查点（STORYLINE.md §3.1）——
// 原则：只挂既有结算函数，不新增时机；只在「状态已尘埃落定」处检查，避免半个回合里弹结局。
export interface EndingCheckpoint {
  id: EndingCheckpointId
  site: string // 代码位置（函数名），工程代理接线用
  when: string // 什么时候到达这里
  checks: MainEndingId[] // 在此处需要检查的结局
  note: string
}

export const ENDING_CHECKPOINTS: EndingCheckpoint[] = [
  {
    id: 'outcome_erased',
    site: "player.ts finishByOutcome('erased') / endHexCombat(outcome==='erased')",
    when: '主线失败或战棋败北被判定抹杀的那一刻',
    checks: ['erased'],
    note: '短路：一旦命中立即终局，不再走下面任何检查——档案已被清除，其余状态无从谈起。'
  },
  {
    id: 'combat_squad_wipe',
    site: 'player.ts endHexCombat（队友存亡写回 squad 之后、场景切换之前）',
    when: '战棋结束且玩家存活，刚把 hp<=0 的 ally 置 alive=false',
    checks: ['lone_survivor'],
    note: '必须在写回之后检查，否则读到的是上一帧的存活名单。玩家自己阵亡时不判定——那是 dead → 轮回。'
  },
  {
    id: 'mission_clear',
    site: 'player.ts finishSurvive（settle 之后、result 落定之前）',
    when: '副本通关结算，且该副本是当前终局副本（见 ENDING_TERMINAL）',
    checks: ['box_breaker', 'team_ascend'],
    note: '非终局副本通关不检查任何结局；终局副本按裁决序先 box_breaker 后 team_ascend。'
  },
  {
    id: 'reincarnate_gate',
    site: 'player.ts reincarnateNow（执行 reincarnate 之前）',
    when: '玩家在结算页按下「轮回」',
    checks: ['samsara'],
    note: '判定用的是「本次轮回之后的 cycles」，即 player.cycles + 1。'
  }
]

// 明确排除的候选检查点（写下来是为了让后来的人不必重新论证一遍）：
// - coreLoop.settle()：纯经济函数，签名里只有 scenario+player，拿不到 squad / completedScenarios，
//   在此判定要么读不到数据、要么被迫扩签名把结算函数变成结局函数，职责污染。
// - player.toLord()：每次回城都会调用（含 reincarnateNow 内部），在此判定会重复触发，
//   且「刚回到安全区、满血」是全局叙事张力最低点，把结局摆在这里等于把高潮塞进走廊。
export const ENDING_CHECKPOINTS_REJECTED = ['coreLoop.settle', 'player.toLord'] as const

// —— 裁决序：五个结局同时满足时的判定顺序（数组下标即优先级，越小越优先）——
// erased 短路一切；box_breaker 是 team_ascend 的超集故必须先判；
// lone_survivor 与 team_ascend 条件天然互斥（队友全灭 vs 存活≥3），排序只为兜底；
// samsara 最低——它是「什么都没发生」的累积结局，不该盖过任何一次真实的落幕。
export const ENDING_PRIORITY: MainEndingId[] = [
  'erased',
  'box_breaker',
  'team_ascend',
  'lone_survivor',
  'samsara'
]

/** 从若干同时满足的候选结局中裁决出唯一生效者（纯函数，无副作用） */
export function pickEnding(candidates: MainEndingId[]): MainEndingId | undefined {
  return ENDING_PRIORITY.find((id) => candidates.includes(id))
}

/** 查表：结局定义 */
export function findEnding(id: MainEndingId): MainEnding | undefined {
  return MAIN_ENDINGS.find((e) => e.id === id)
}

// —— 终局副本：判定点统一读本常量（STORYLINE.md §3.4）——
// 工程接线一律读本常量，不要在代码里硬编码副本 id；终局副本变更时只改这里，判定点自动迁移。
export const ENDING_TERMINAL = {
  /** 当前生效的终局副本 id */
  missionId: 'final',
  /** 正典终局副本 id（DUNGEONS order 17，已随 P-18 实装） */
  canonicalMissionId: 'final',
  provisional: false,
  reason:
    '终局副本 = final（DUNGEONS order 17，已随 P-18 实装上线，MISSION_ORDER 第 14 位）。' +
    'team_ascend / box_breaker 挂在 final 通关处的 mission_clear 检查点，游戏至此具备真正的「结束」状态。' +
    'X-15 迁移：原临时期终点 transformers 已迁至 final，provisional 置 false，box_breaker 恢复正典口径。'
} as const

// 轮回结局阈值：本次轮回之后的 cycles 达到此值、且仍未进入第三卷 → samsara。
// 3 次的口径来自「玩家已经把前两卷的内容至少见过一轮却仍在原地」，不是数值平衡结论。
export const SAMSARA_CYCLES_THRESHOLD = 3

/**
 * @deprecated X-15 迁移后作废（2026-08-13）：final 已实装，ENDING_TERMINAL.provisional=false，
 * 引擎 coreLoop.ts 的 `ENDING_TERMINAL.provisional ? rule.geneLockAtLeast : rule.canonical.geneLockAtLeast`
 * 现恒取 canonical 分支（基因锁 5 + 真相链全解 requireTruthChainComplete）。本对象保留导出仅为兼容
 * coreLoop.ts 的 import（A-47/A-48 工程项仍消费其结构），实际已不再作为任何判定依据；
 * box_breaker 的正典条件恢复为 `canonical`（geneLock 5 + requireTruthChainComplete）。
 * 原临时期降级（基因锁≥4 + chuTruthKnown + 接纳表态之一）已失效。
 */
export const BOX_BREAKER_PROVISIONAL_RULE = {
  geneLockAtLeast: 4,
  requireFlags: [/* chuTruthKnown */ 'chuTruthKnown'],
  requireAnyFlag: [/* 接纳表态 */ 'chuShielded', 'chuConfronted'],
  canonical: { geneLockAtLeast: 5, requireTruthChainComplete: true }
} as const

// ===== 楚轩伏笔线（STORYLINE.md §4）=====
// 「他是复制体，但他的选择依然是他自己的」——每个线索都必须同时可被解释成「他只是冷血」。
// 所有线索点均在 starship（收编楚轩）之后触发，之前出现即为穿帮。
export const CHU_CLUE_FLAGS = {
  zeroRow: 'chuClueZeroRow', // C1 房间里的 0.00% 死亡概率表
  adamLine: 'chuClueAdamLine', // C2 天神队亚当的那句话（主线必置）
  niosIntel: 'chuClueNiosIntel', // C3 酒吧付费情报
  noTemplate: 'chuClueNoTemplate', // C4 复制体战「无原始基因档案」
  blankFile: 'chuClueBlankFile', // C5 修复舱档案来源空白
  suspected: 'chuSuspected', // 汇总：进入怀疑期
  truthKnown: 'chuTruthKnown', // C6 兜底揭示：身份被证实
  confronted: 'chuConfronted', // 玩家质问
  shielded: 'chuShielded', // 玩家隐忍
  reported: 'chuReported' // 玩家上报主神
} as const

export interface ClueBeat {
  id: string
  carrier: string // 载体（在哪个系统里发生）
  when: string // 触发条件
  perceive: string // 玩家可感知到什么
  missable: boolean // 是否可被玩家主动错过
  flag: string
  raisesSuspicion: boolean // 命中后是否推进到「怀疑期」
}

export const CHU_CLUE_CHAIN: ClueBeat[] = [
  {
    id: 'C1',
    carrier: 'SquadRooms · 楚轩房间（COMPANION_TALK 进度分层）',
    when: '收编楚轩（starship 通关）后首次进入其房间',
    perceive: '房内无任何私人物品，只有一张手写的队伍死亡概率表——他自己那一行是 0.00%',
    missable: true,
    flag: CHU_CLUE_FLAGS.zeroRow,
    raisesSuspicion: false
  },
  {
    id: 'C2',
    carrier: 'lotr 团战对峙台词（天神队 · 亚当）',
    when: 'lotr 团战必经',
    perceive: '「你的楚轩迟早会明白」之后补一句「——不过我在别的地方见过这张脸」',
    missable: false,
    flag: CHU_CLUE_FLAGS.adamLine,
    raisesSuspicion: true
  },
  {
    id: 'C3',
    carrier: 'BarView 幻影情报（尼奥斯，付费 hint）',
    when: '第二卷任意时刻，花奖励点购买',
    perceive: '与楚轩交手两次「思路一模一样，像同一份程序跑了两遍」',
    missable: true,
    flag: CHU_CLUE_FLAGS.niosIntel,
    raisesSuspicion: true
  },
  {
    id: 'C4',
    carrier: '广场 ⚔复制体战结算文本（定位为「样本采集 · 前哨」）',
    when: '对楚轩发起复制体战',
    perceive: '系统播报「样本采集失败：目标无原始基因档案可供复制」',
    missable: true,
    flag: CHU_CLUE_FLAGS.noTemplate,
    raisesSuspicion: true
  },
  {
    id: 'C5',
    carrier: 'RepairBay 复活档案界面',
    when: '任意队友进入复活流程（含未真正复活）',
    perceive: '档案「来源」一栏，只有楚轩是空白',
    missable: true,
    flag: CHU_CLUE_FLAGS.blankFile,
    raisesSuspicion: true
  },
  {
    id: 'C6',
    carrier: 'transformers · 火种源共鸣（ink 节点）',
    when: '第三卷开卷副本必经',
    perceive: '火种源同时点亮两个楚轩；主神播报「检测到重复实例」',
    missable: false, // 兜底揭示点：错过全部线索者仍会被正面砸中
    flag: CHU_CLUE_FLAGS.truthKnown,
    raisesSuspicion: true
  }
]

// ===== 楚轩线的收束点：「接纳 / 质问」在哪里被真正置位（STORYLINE.md §7.6）=====
// 背景（X-15 迁移后口径更新）：box_breaker 的判定已于 X-15 迁至 canonical 路径——
// 基因锁 5 + 真相链全解 requireTruthChainComplete（boxSeen / secondLeapKnown / throneClaimed，
// 由 A-47/A-48 在 coreLoop.ts 真读取）。故 chuShielded / chuConfronted **已不再是真结局硬门槛**，
// 原 X-08「缺 chu 写入点导致 box_breaker 不可达」的死结已由真相链接管解决，而非靠本区块接线。
// chu 表态 flag（chuShielded/chuConfronted/chuReported）现仅承担叙事（楚轩线「被接纳」的软表达），
// hasChuStance() 仍导出但已脱离 box_breaker 关键路径。本区块指定落点与时机，供编剧在 ink 落位叙事表态；
// 置位一律发生在**既有交互**内，不新增结算时机。

/** 玩家对楚轩身份的三种表态（互斥，全局只置一次） */
export type ChuStanceFlag = 'chuShielded' | 'chuConfronted' | 'chuReported'

export interface ChuResolutionPoint {
  id: string
  order: number // 先到先得的顺序（小者先遇到）
  site: string // 落点（分区 / 副本节点）
  when: string // 什么时候可用
  unlockIf: string // 解锁条件
  stances: ChuStanceFlag[] // 此处可置的表态
  requiredForProvisional: boolean // @deprecated (X-15 后失效) 原「临时终点期 box_breaker 是否依赖此点」；X-15 迁移后 box_breaker 改走 canonical（基因锁5+真相链 boxSeen/secondLeapKnown/throneClaimed），不再依赖 chu 表态，字段不再驱动任何判定，仅留历史可读性
  note: string
}

// 硬约束（X-15 后修订）：box_breaker 的 canonical 判定（基因锁5 + 真相链 boxSeen/secondLeapKnown/
// throneClaimed）依赖的 flag 由 final_rift.ink / shushan_secondleap.ink / transformers 王座抉择落位，
// 这些写入点均早于 ENDING_TERMINAL.missionId（='final'，X-15 迁移后 provisional=false）的 mission_clear，时序成立。
// chu 表态（R1/R2/R3）现仅叙事——其落点任何时序都不再硬性阻断 box_breaker（X-15 后 chu 已非门槛）；
// 但 R2 仍建议安排在 transformers 火种源共鸣之后、团战之前，让玩家在终局前完成「楚轩线被接纳」的叙事弧。
export const CHU_RESOLUTION_POINTS: ChuResolutionPoint[] = [
  {
    id: 'R1',
    order: 1,
    site: "主神空间 · 队友房间（room='rooms'）楚轩房间的一次性对话",
    when: '第二卷末至第三卷开卷之前的任意时刻，玩家主动进入其房间',
    unlockIf: 'chuSuspected 已置，且 chuClueNoTemplate / chuClueBlankFile 命中任一（即 C4 或 C5）',
    stances: ['chuShielded', 'chuConfronted', 'chuReported'],
    requiredForProvisional: false,
    note: '早鸟落点，沿用 §4.4 既有设计。玩家凭自己拼出的答案先开口——收集线索者独享的体验，比被剧情砸中更贵。可主动错过。'
  },
  {
    id: 'R2',
    order: 2,
    site: "transformers · 火种源共鸣（C6）之后、终节点团战（vs 'demon'）之前的 ink 抉择",
    when: '第三卷开卷副本必经段落，身份刚被证实的当场',
    unlockIf: '无条件（C6 是兜底揭示点，chuTruthKnown 必置）',
    stances: ['chuShielded', 'chuConfronted', 'chuReported'],
    requiredForProvisional: true,
    note:
      '**主落点，叙事上不可省略**（楚轩线「被接纳」弧光的最佳落点）。' +
      '⚠️ 历史口径修正（X-15 后）：box_breaker 真结局现由真相链（boxSeen/secondLeapKnown/throneClaimed）门控，' +
      '不再依赖 chu 表态——「不置 stance 导致临时期真结局不可达」的旧说已作废，缺失 chu 表态不会阻断真结局。' +
      'R2 仍建议安排在 transformers 火种源共鸣之后、团战之前，让玩家在终局前完成楚轩线叙事弧，但这是体验而非门槛。'
  },
  {
    id: 'R3',
    order: 3,
    site: 'dbz · 来源披露之后（恶魔队内部场景）的 ink 抉择',
    when: '第三卷第 2 站，「复制体是谁许愿造出来的」被回答之后',
    unlockIf: 'R1 / R2 均未表态（先到先得，已表态者此处不再询问）',
    stances: ['chuShielded', 'chuConfronted', 'chuReported'],
    requiredForProvisional: false,
    note:
      '正典期的收束落点：final 实装后终点迁移，dbz 早于 final，时序成立。' +
      '在此表态的玩家是「知道了全部来源之后才决定」，与 R2「当场决定」互为镜像，两种都成立。'
  }
]

// 表态的读取时机与截止线（不新增结算时机，全部对齐 ENDING_CHECKPOINTS）。
export const CHU_STANCE_RULES = {
  /** 置位发生在既有交互内（对话选项 / ink 选项），不是结算函数 */
  writeSites: ['SquadRooms 对话选项', 'ink 选项（transformers / dbz）'] as const,
  /** 读取发生在既有检查点 mission_clear —— 即 ENDING_TERMINAL.missionId 通关结算处 */
  readCheckpoint: 'mission_clear' as EndingCheckpointId,
  /** 全局只置一次，不可改口：先到先得，后续落点检测到已有 stance 即跳过询问 */
  onceOnly: true,
  /** 「什么都不做」是合法选项，不置任何 flag；后果是失去真结局资格，不额外惩罚 */
  abstainAllowed: true
} as const

/** 玩家是否已对楚轩表过态（供解锁判断与后续落点跳过询问） */
export function hasChuStance(flags: Record<string, boolean | undefined>): boolean {
  return (['chuShielded', 'chuConfronted', 'chuReported'] as ChuStanceFlag[]).some((f) => !!flags[f])
}

// ===== 重温期规则（STORYLINE.md §8 · S-08 / WORLDBIBLE §1.12 W-12）=====
// 正典前提（W-12 裁定二）只有一条分界线：**属于记录的复位，属于你的不复位。**
// 本组常量把这条线翻译成引擎可直接照做的开关——判定点逐个标注、写回动作逐个标注，
// 接线时只读表、不做二次决策（ITERATION_BACKLOG X-09 的闭环判据）。
// 统一门控：`coreLoop.isReplayRun(player) === true`（REPLAY_FLAG 由 enterScenario 置位、toLord 清除）。

export type ReplayDisposition = 'suspend' | 'as_usual'

export interface ReplayCheckpointRule {
  checkpoint: EndingCheckpointId
  /** suspend = 重温期整点跳过；as_usual = 重温期不加门控，行为与真实投放一致 */
  disposition: ReplayDisposition
  site: string
  /** 工程照做的一句话 */
  rule: string
  why: string
}

// 四个判定点在重温期的处置：三挂起、一照常。四个点性质不同，故不给统一口径。
export const REPLAY_ENDING_RULES: ReplayCheckpointRule[] = [
  {
    checkpoint: 'outcome_erased',
    disposition: 'suspend',
    site: "player.ts endHexCombat(outcome==='erased') :524 / finishByOutcome('erased') :593",
    rule: "重温期不调用 checkEnding('outcome_erased')；改走 REPLAY_DEATH_RULE 的「回放中断」收场。",
    why:
      '抹杀处置的是档案本体，而回放里的你是一段投影，没有档案可供清除（W-12 裁定二）。' +
      '若照常判定，玩家会在零收益的记忆回放里被终档，这是纯粹的单向损失。'
  },
  {
    checkpoint: 'combat_squad_wipe',
    disposition: 'suspend',
    site: 'player.ts endHexCombat :482（存亡写回之后）',
    rule: "重温期不调用 checkEnding('combat_squad_wipe')。",
    why:
      '该点的判定输入是「本体存活名单」，而重温期 ally_death 写回已挂起，名单不可能被改写——' +
      '照常判定要么恒为 no-op，要么在写回门控出 bug 时误判独活者。判定点自身门控是第二道保险，' +
      '两道都要有：lone_survivor 是 lock_and_continue，一旦误落定就永久关闭 box_breaker，不可撤销。'
  },
  {
    checkpoint: 'mission_clear',
    disposition: 'suspend',
    site: 'player.ts finishSurvive :578',
    rule: "重温期不调用 checkEnding('mission_clear')，终局副本也不例外。",
    why:
      'W-12 裁定二点名 team_ascend 与 box_breaker「尤其不行」：它们要求玩家真的走到了那里，' +
      '不是又看了一遍自己曾走到那里。这一条直接堵死「首通存活<3 → 修复舱复活 → 重温终局副本 → team_ascend 终档」' +
      '的可复现路径（见 TERMINAL_ENDING_WINDOW）。'
  },
  {
    checkpoint: 'reincarnate_gate',
    disposition: 'as_usual',
    site: 'player.ts reincarnateNow :642',
    rule: '不加 isReplayRun 门控，保持现状。重温期结构上到不了这里——见下方 why 的两条硬约束。',
    why:
      '它判定的是跨副本的累积轨迹（cycles + 1），与「本次投放是不是回放」正交，加门控反而会误伤。' +
      '结构保证：① 重温不产生轮回，cycles 不变；② REPLAY_DEATH_RULE 规定中断页唯一出口是 toLord，' +
      '不得出现轮回按钮。若引擎复用 ResultView 呈现中断，必须隐藏该按钮，否则此点会被违规抵达。'
  }
]

export type ReplayWritebackId =
  | 'ally_death'
  | 'ally_bond'
  | 'world_team_erase'
  | 'world_advance'
  | 'recruit_on_clear'
  | 'completed_mark'
  | 'story_flags'
  | 'currency_and_items'
  | 'player_hp'

export interface ReplayWritebackRule {
  id: ReplayWritebackId
  site: string
  disposition: ReplayDisposition
  rule: string
  why: string
}

// 写回动作清单：哪些状态变更在重温期被挂起，哪些照常。
// 判据始终是同一句：这件东西属于「记录」还是属于「你」。
export const REPLAY_WRITEBACK_RULES: ReplayWritebackRule[] = [
  {
    id: 'ally_death',
    site: 'player.ts endHexCombat :468（m.alive = false）',
    disposition: 'suspend',
    rule:
      '重温期不置 m.alive = false。战斗内该倒下照常倒下（演出、日志、失去行动力全部保留），' +
      '只是不写回本体；播报改用 replayAllyDownLine()，不得沿用「再没能站起来」那句真死文案。',
    why:
      '进回放的只有玩家意识，队友留在主神空间（W-12）。你看见的是「她可能怎么死」，不是她死了——' +
      '情绪上比真死更难受，这正是重温值得存在的理由，所以演出不能砍，只砍写回。'
  },
  {
    id: 'ally_bond',
    site: 'player.ts endHexCombat :477–478（m.trust / m.loyalty 写回）',
    disposition: 'suspend',
    rule: '重温期不写回存活队友的 trust / loyalty 增减（含 hesitated 惩罚）。',
    why:
      'brief 未点名，但与 ally_death 同源且是新的刷子洞：本体队友没有同行，凭什么因为这场并肩而更信任你。' +
      '不挂起则重温变成「零货币但可无限刷羁绊」，A-02 掐掉的水龙头会从社交侧重新流出来。'
  },
  {
    id: 'world_team_erase',
    site: 'player.ts endHexCombat :501（lt.alive = false + flags[`erased_${id}`]）',
    disposition: 'suspend',
    rule: '重温期不改世界账本：不置对手队伍 alive=false、不写 erased_<id>。',
    why:
      'brief 未点名，但 starship / lotr / transformers 是团战复合节点，重温它们会走到这里。' +
      '其它队伍的存亡是归档事实（§5.9 世界账本），回放不改变归档。现有 if (lt && lt.alive) 只保证幂等，不等于挂起。'
  },
  {
    id: 'world_advance',
    site: 'player.ts finishSurvive :580（advanceWorld(worldTeams)）',
    disposition: 'suspend',
    rule: '重温期不推进其它队伍的成长周期。',
    why: '「玩家完成一次投放 → 世界同步走一个周期」的前提是真实投放。回放里时间没有向前走。'
  },
  {
    id: 'recruit_on_clear',
    site: 'player.ts finishSurvive :567（sc.recruitOnClear → squad.addCompanion）',
    disposition: 'as_usual',
    rule: '重温期照常收编。这一条是**可完成性的硬需求**，不得按「记录不改变」一刀切挂起。',
    why:
      '轮回不重置 completedScenarios（reincarnateNow 只换 player + initSquad 清空队伍），' +
      '因此轮回后所有收编副本都已是「重温」——若一并挂起，玩家将永久无法重建队伍，' +
      'team_ascend 的「存活 ≥3」变成死条件，真结局对任何轮回过的存档彻底关闭。' +
      '正典自洽口径：收编是主神空间侧的编制登记（发生在你退出回放之后），与「纳戒里的东西真会少」同属' +
      '「跨越回放边界的是你自己的东西」。'
  },
  {
    id: 'completed_mark',
    site: 'player.ts finishSurvive :561（completedScenarios.push）',
    disposition: 'as_usual',
    rule: '无需门控。重温的前提就是该 id 已在表内，push 前的 includes 守卫使其天然幂等。',
    why: '加门控是多余代码，反而增加读者困惑。'
  },
  {
    id: 'story_flags',
    site: 'ink setFlag / 遭遇 effect / closed_<副本>_<遭遇> 软锁标记',
    disposition: 'as_usual',
    rule: '重温期 flag 照常置位，不区分「副本内运行态」与「跨副本档案」两类。',
    why:
      '① 分类门控成本高且危险——closed_* 一旦被挡，重温流程会走进 P-12 刚修完的互斥分叉软锁；' +
      '② 置了也换不出结局：三个结局判定点已在时机层面挂起，flag 无法在回放中兑现为终局；' +
      '③ 正典自洽：知识属于你，不属于记录——「你在回放里看清了当时没看清的东西」与纳戒同构。'
  },
  {
    id: 'currency_and_items',
    site: 'coreLoop.applyEffects / settle / inkBridge.award（A-02 已上线）',
    disposition: 'as_usual',
    rule: '维持现状：发放归零，扣减照常生效。本节不改动任何已上线行为。',
    why: 'W-12 裁定一与裁定二均已正面认可该行为，写在这里是为了让读表的人不必再去翻 coreLoop。'
  },
  {
    id: 'player_hp',
    site: 'player.ts 各处 hp 增减',
    disposition: 'as_usual',
    rule: '维持现状，无需门控。',
    why: '回主神空间即满血（§1.1 修复舱），重温期掉血本就不留痕，额外门控没有意义。'
  }
]

/** 重温期玩家「死亡 / 被判抹杀」的收场：回放中断，不是结算 */
export const REPLAY_DEATH_RULE = {
  /** 命中条件：重温期内任何本会产出 erased / dead 的判定 */
  triggers: ["战棋 outcome === 'erased' | 'dead'", "叙事线 finishByOutcome('erased' | 'dead')"] as const,
  /** 呈现：只读中断页，正文取 REPLAY_INTERRUPT_LINES */
  present: 'interrupt_page',
  /** 唯一出口：回主神空间（既有 toLord，顺带清 REPLAY_FLAG 并满血） */
  exit: 'toLord',
  /** 明确禁止的四件事 */
  forbid: [
    '写任何 ending flag（不调用 commitEnding）',
    '执行 reincarnate（cycles 不得 +1）',
    '执行 newGame / 清空纳戒',
    '在中断页提供「轮回」按钮（否则 reincarnate_gate 会被违规抵达）'
  ] as const,
  /** 明确保留的两件事：它们属于你，已经发生就不退回 */
  keep: ['本次回放中消耗的纳戒物资与货币扣减', '本次回放中置位的剧情 flag（见 story_flags）'] as const
} as const

/** 回放中断页正文（冷感，不评价玩家，不出现字段名/条件/章节号；口径同 §3.6 epilogue） */
export const REPLAY_INTERRUPT_LINES: string[] = [
  '记录到此为止。',
  '你在那份档案里停下了呼吸——档案没有因此改动一个字节。',
  '主神收回投影：「样本已采集。该次分支不予归档。」',
  '你睁开眼，仍站在广场上。手里的东西少了一些，别的什么都没变。'
]

/** 重温期队友倒下的播报（替代真死文案；不提修复舱、不提复活代价——她根本没死） */
export function replayAllyDownLine(name: string): string {
  return `【记录】${name} 在你眼前倒下。这是档案里的那一天可能有过的走向——退出回放时，ta 仍在主神空间等你。`
}

/** 重温入口预警规格（只给规格，文案与 UI 由工程/美术落地） */
export const REPLAY_ENTRY_NOTICE = {
  /** 触发位置：公告板已通关折叠区的「重温」按钮，点击后、enterScenario 之前 */
  site: 'MissionBoard.vue 重温按钮 → 投放确认',
  /** 语气口径：不是风险警告，是预期管理——最终规则下重温没有任何不可撤销的真实代价 */
  tone: 'expectation_not_warning',
  /** 必须让玩家在进入前知道的三条 */
  mustTell: [
    '无奖励点、无支线剧情产出（已上线台词已覆盖，保留即可）',
    '纳戒物资与货币的消耗照常生效，且不会随退出回放退回',
    '本次投放不会产出任何结局，队友也不会真的失去'
  ] as const,
  /** 额外一条：仅当该副本是当前终局副本时追加 */
  terminalExtra: '这段记录是当前的终点所在，但回放不会为你落幕——终局只在真实投放里落定。',
  /** 二次确认：不需要。没有不可撤销代价的操作不该拦一道 */
  requireConfirm: false
} as const

/**
 * 终局副本的结局机会窗（S-08 对「首通未命中怎么办」的裁定）。
 * 结论：首通即唯一机会，不设补判。这是 §1.8 / §5.5「不可撤销」的应有重量，
 * 也是 mission_clear 挂起之后必须正面回答的那一半。
 */
export const TERMINAL_ENDING_WINDOW = {
  /** 机会窗 = ENDING_TERMINAL.missionId 的首次真实通关，命中与否都就此关闭 */
  opensAt: 'first_real_clear_of_ENDING_TERMINAL',
  reopenViaReplay: false,
  reopenViaReincarnate: false,
  /** 为什么不设补判：不是省事，是三条都堵死了 */
  why:
    '① 正典封死：W-12 明令结局不在回放中落定，任何「重温补判」的方案都直接违反 canon；' +
    '② 时机封死：brief 与 §3.1 均约束「不新增结算时机」，而放宽 mission_clear 的副本条件会污染「终局副本」语义；' +
    '③ 轮回封死：reincarnateNow 不重置 completedScenarios 且 initSquad 清空队伍，轮回后存活恒 <3，本就不是补判路径。',
  /**
   * @deprecated X-15 迁移后作废（2026-08-13）：临时期终点已迁至 final（真实副本），
   * 机会窗随 final 首通自然开启且仅一次，原「毫不知情用掉唯一机会窗」的代价不再成立。
   * 字段保留仅为兼容既有读取方（如有），box_breaker 正典口径现由 canonical 分支承担。
   */
  provisionalCost:
    '[DEPRECATED X-15] 本字段已随 ENDING_TERMINAL 迁至 final 而作废：临时期"不知情用掉唯一机会窗"的代价不再成立，' +
    'final 作为真实终点、机会窗在首通自然开启且仅一次；box_breaker 正典口径（基因锁5 + 真相链全解 + 楚轩线接纳）现由 canonical 分支承担。',
  mitigation: 'pre_entry_notice_only'
} as const

/** 判定点在重温期是否挂起（引擎门控直接调用；表里没有的点一律视为照常） */
export function replayCheckpointSuspended(cp: EndingCheckpointId): boolean {
  return REPLAY_ENDING_RULES.some((r) => r.checkpoint === cp && r.disposition === 'suspend')
}

/** 写回动作在重温期是否挂起（引擎门控直接调用） */
export function replayWritebackSuspended(id: ReplayWritebackId): boolean {
  return REPLAY_WRITEBACK_RULES.some((r) => r.id === id && r.disposition === 'suspend')
}

// ===== 重建期（S-09 · 轮回之后的主线结构）=====
// 轮回后 reincarnateNow 只换 player + initSquad() 清空队伍，不重置 completedScenarios / worldTeams
// （S-08 §8.3 红线：recruit_on_clear 因此必须照常），故 nextMission 仍指向进度前线的团战复合副本
// （多为 transformers）。此刻 geneLock=0、队伍=0 人 → 团战入口守卫（!geneLock && 无存活队友）
// 不通过 → 撞死墙（A-13 / A-17）。本段给「重建期」的定义、出口、主线指派规则与叙事承载规格，
// 全部可被工程读表实现（X-11 接线依据）。不新增/不改结局、不重置 completedScenarios。
// 详见 STORYLINE.md §9；命名风格同上方 REPLAY_* / ACT3_*。

/** 重建期的判定上下文（由引擎在 nextMission / 入口处组装，不耦合 store） */
export interface RebuildContext {
  /** 轮回次数（reincarnateNow 每次 +1，createNewPlayer 归 0） */
  cycles: number
  /** 当前基因锁层数（reincarnate 归 0） */
  geneLock: number
  /** 当前存活队友数（initSquad() 清空后为 0） */
  squadAliveCount: number
}

/** 进入重建期所需的最小轮回次数：必须真的轮回过，独身开局（cycles=0）不算重建 */
export const REBUILD_PERIOD_MIN_CYCLES = 1

/** 重建完成的出口阈值：重新收编到至少 1 名队友即视为重建完成（团战守卫解除的最小条件） */
export const REBUILD_EXIT_MIN_ALIVE = 1

/**
 * 重建期判定：已轮回 且 当前无存活队友。
 * 与「独身开局」区分的唯一结构量是 cycles：独身开局 cycles=0，重建期 cycles>=1。
 */
export function isRebuildPeriod(ctx: RebuildContext): boolean {
  return ctx.cycles >= REBUILD_PERIOD_MIN_CYCLES && ctx.squadAliveCount === 0
}

/**
 * 重建完成判定（出口条件，单一可判定结构量）：存活队友数 >= 阈值。
 * 该阈值同时是团战入口守卫（!geneLock && 无存活队友）解除的最小条件——
 * 拿到 1 名队友后守卫通过，玩家不再撞死墙（A-13 / A-17 直接对应量）。
 */
export function rebuildExitMet(ctx: RebuildContext): boolean {
  return ctx.squadAliveCount >= REBUILD_EXIT_MIN_ALIVE
}

/**
 * 团战入口守卫解除判定（A-13 / A-17 的直接对应量，比 rebuildExitMet 更宽）：
 * 基因锁 >=1 或 存活队友 >=1 任一满足，守卫即放行。供入口拦截处直接调用，
 * 不重抄守卫表达式。
 *
 * ⚠️ 2026-08-13 对账实测：**守卫本身当前不存在** —— `ScenarioView.vue:273` 的
 * 「⚔ 进入团战」按钮只受 `enc.teamBattleVs` 与 `teamErased()` 约束，无基因锁/队友数
 * 前置；`LordGodSpace.vue` 全文无 `geneLock`/`alive` 判断。故 A-17 所述「撞死墙」在
 * 现版本已不成立（零队友进团战 = `alliesForBattle` 返回空 → 孤身苦战必败，但不软锁）。
 * 本函数因此**无消费点是正确状态，而非漏接线**：保留导出供守卫回归时直接调用，
 * 但不再列入 X-11 接线清单，engine 勿再据此挖坑。
 */
export function rebuildWallCleared(ctx: RebuildContext): boolean {
  return ctx.geneLock >= 1 || ctx.squadAliveCount >= REBUILD_EXIT_MIN_ALIVE
}

/** 重建清单：轮回后须重走以重建队伍的四个 recruitOnClear 收编站，按难度/顺序排（与 §1.6 收编链同源） */
export const REBUILD_STATIONS: { id: string; recruits: string[] }[] = [
  { id: 're', recruits: ['lingdian', 'zhanlan'] },
  { id: 'juon', recruits: ['zhao'] },
  { id: 'alien', recruits: ['zhang'] },
  { id: 'starship', recruits: ['chu'] },
]

/** 重建清单登记的队友总数（=全部 5 名 companions）：清单是否收齐的唯一结构量，勿硬编码 5 */
export const REBUILD_ROSTER_FULL = REBUILD_STATIONS.reduce((n, st) => n + st.recruits.length, 0)

/**
 * 重建期内 nextMission 应指向的副本：重建清单中第一个「尚未收编齐」的站。
 * @param aliveMemberIds 当前 squad 中存活队友的 id 集合（由引擎从 store 组装）
 * @returns 应指派的副本 id；若清单全部收编齐（理论上此时已不在重建期）返回 null
 *
 * ⚠️ **调用点的退化行为（2026-08-13 对账发现，S-09 原始设计缺陷）**：
 * 本函数在 `player.ts` 的唯一调用点被包在 `if (isRebuildPeriod(ctx))` 内，而
 * `isRebuildPeriod` 要求 `squadAliveCount === 0` ⇒ 传入数组**恒为空** ⇒ 恒返回首站 `re`。
 * 清走 `re` 即收编 lingdian+zhanlan（`recruitOnClear` 在重温期刻意照常，见 §8.3），
 * `aliveCount` 变 2 → 立即脱离重建期。**故 juon/alien/starship 三站永远不会被指派。**
 *
 * 这是**有意保留的行为**，不是待修 bug —— 若改成「走完四站才退出」，早轮回玩家
 * （如仅通关到 `mummy` 就轮回）会被指派到进度前线之后的 `starship`（MISSION_ORDER 第 9 位），
 * 越过 re2/alien2 直接撞团战复合节点。**顺序安全优先于清单完整性**：
 * 主神只负责把你送回第一站站稳，其余队友由玩家自行从公告板重温收编（见 rebuildChecklist）。
 */
export function nextRebuildMission(aliveMemberIds: string[]): string | null {
  const have = new Set(aliveMemberIds)
  for (const st of REBUILD_STATIONS) {
    if (!st.recruits.every((r) => have.has(r))) return st.id
  }
  return null
}

/**
 * 重建清单卡的数据源（REBUILD_ENTRY_NOTICE.missionBoardCard 的实现依据）。
 * 与 `nextRebuildMission`（只管「指派哪一站」）分工不同：本函数给**玩家自行重温**用的全清单视图，
 * 因此生命周期比重建期更长 —— 只要还有队友没收回来就应可见，而非在脱离重建期时消失。
 *
 * **顺序安全**：只列出玩家**已通关过**的站。早轮回玩家（进度未到 starship）不应在清单里
 * 看到 `starship`，否则会把人导向一个越级的团战复合节点（零队友孤身必败）。
 *
 * @param clearedIds 玩家 `completedScenarios`（轮回不重置，故重建期内即全部历史通关记录）
 * @param aliveMemberIds 当前存活队友 id
 */
export function rebuildChecklist(
  clearedIds: string[],
  aliveMemberIds: string[]
): { id: string; recruits: string[]; missing: string[]; done: boolean }[] {
  const have = new Set(aliveMemberIds)
  const cleared = new Set(clearedIds)
  return REBUILD_STATIONS.filter((st) => cleared.has(st.id)).map((st) => {
    const missing = st.recruits.filter((r) => !have.has(r))
    return { id: st.id, recruits: [...st.recruits], missing, done: missing.length === 0 }
  })
}

/** 队伍是否已重建完整（清单登记的每名队友都在队）：清单卡的隐藏条件 */
export function rebuildRosterFull(aliveMemberIds: string[]): boolean {
  const have = new Set(aliveMemberIds)
  return REBUILD_STATIONS.every((st) => st.recruits.every((r) => have.has(r)))
}

/**
 * 重建期主线指派规则（优先级，供 nextMission getter 读表实现）：
 *  1. isRebuildPeriod(ctx) 为真 → nextMission = nextRebuildMission(存活队友 id)
 *     （走重建清单首站，而非 MISSION_ORDER 进度前线；starship 站依赖 A-13 修复后团战可重入）
 *  2. 否则 → 维持现状（MISSION_ORDER.find(!completedScenarios.includes(sid))）
 * 重建期全为重温（completedScenarios 不重置），故长时间零货币产出是既定正典，不破例
 * （见 STORYLINE §9.2 / W-12 §1.12）。
 */
export const REBUILD_ASSIGN_RULE = {
  priority: [
    'isRebuildPeriod 为真 → nextRebuildMission(存活队友id)（覆盖 MISSION_ORDER 前线）',
    '否则 → MISSION_ORDER.find(!completedScenarios.includes(sid))（维持现状）',
  ] as const,
  /**
   * 作用域澄清（2026-08-13 对账补记）：重建期只覆盖「一站」——
   * aliveCount===0 → 指派 re → 收编 2 人 → 立即退出。juon/alien/starship 不经指派，
   * 由玩家在公告板按 `rebuildChecklist()` 自行重温收编。这是顺序安全的取舍：
   * 走完四站的方案会让早轮回玩家被指派越级的 starship（详见 nextRebuildMission 注释）。
   */
  assignmentCoversFirstStationOnly: true as const,
  /** 零货币产出是否破例：否（与 W-12 §1.12 一致，不单方开口子） */
  currencyException: false as const,
  currencyExceptionNote:
    '重建期所走 re/juon/alien/starship 均已归档（completedScenarios 不重置），重走即回放、零收益。' +
    'W-12 §1.12：酬劳是对「改变了什么」的支付，记录未变则主神无物可结。玩家以轮回保留的纳戒资源' +
    '（§2.5 轮回保留）推进，零收益是主神空间残酷性的核心表达（§1.10 samsara 的世界观定义），非福利。' +
    '若实测发现空纳戒导致软锁，属数值平衡问题（balance.ts），不破 W-12 正典。',
} as const

/** 重建期叙事承载规格（只给承载位与必须告知项，不写台词/UI 文案，台词派编剧） */
export const REBUILD_ENTRY_NOTICE = {
  /** 承载位一：主神空间「重建期」状态区（轮回后至出口之前持续可见） */
  spaceStateZone:
    'LordGodSpace.vue 主神空间分区态：cycles>=1 且 aliveCount===0 时显示「重建中」标识 + 高亮重建清单站入口',
  /**
   * 承载位二：公告板重建清单卡（覆盖/前置 normal nextMission 单卡）。
   * 数据源用 `rebuildChecklist(completedScenarios, aliveIds)` 而非裸 REBUILD_STATIONS——
   * 后者会把玩家尚未通关的站（早轮回玩家的 starship）也列进清单，导向越级团战。
   * 可见期比重建期长：只要 `!rebuildRosterFull(aliveIds)` 就该可见，否则玩家在退出重建期后
   * （手里只有 2 名队友）会失去「其余队友怎么找回来」的唯一指引。
   */
  missionBoardCard:
    'MissionBoard.vue：以「重建清单」卡前置于「主神当前指派」单卡，逐站标注 未完成/已收编（读 rebuildChecklist() + rebuildRosterFull()）',
  /** 承载位三：reincarnateNow 结算页通知 */
  settleNotice: 'ResultView.vue / 轮回结算页：reincarnateNow 之后插入「重建期开启」提示（读 REBUILD_ENTRY_NOTICE）',
  /** 必须让玩家知道的三条（与 REPLAY_ENTRY_NOTICE 同源口径，但聚焦「为何走回头路」） */
  mustTell: [
    // 口径校正（2026-08-13）：主神只指派第一站，不会牵着玩家走完四站——
    // 原文「让你把队友重新收编回来」暗示系统全程带路，与 assignmentCoversFirstStationOnly 不符。
    '你已轮回：队伍散了，但进度与纳戒还在——主神先把你送回第一站，其余队友要你自己从公告板重温里找回来',
    '重建期所走的副本均为「重温」（已通关记录回放），无奖励点、无支线剧情产出',
    '第二次走同一条路：你记得这条路，但收编回来的队友是记录里的人——他们不记得与你共度的前几轮',
  ] as const,
  /** 二次确认：不需要（无不可撤销代价） */
  requireConfirm: false,
} as const

// 卷判定（供 STORY 节点的 cond 使用）：
// DialogueChoice.cond 只能拿到 PlayerState，而 completedScenarios 挂在 store 上，
// 因此这里用「基因锁层数 + 真相链/团战 flag」作为等价成长刻度，与 ACTS 的 expect 区间对齐。
function isAct3(p: PlayerState): boolean {
  return p.geneLock >= 4 || !!p.flags[CHU_CLUE_FLAGS.truthKnown]
}
function isAct2(p: PlayerState): boolean {
  return !isAct3(p) && (p.geneLock >= 2 || !!p.flags['teamBattleWon'])
}

export const STORY: Record<string, StoryNode> = {
  // —— 卷首引子（主线弧光骨架，与 start.ink 的同名 knot 一一对应）——
  // 这里只定调、不写副本文本；具体副本剧情由 src/story/*.ink 承担。
  act1_intro: {
    id: 'act1_intro',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「任务已下发。代价已告知。不要提问。」', side: 'center' },
      { speaker: '旁白', text: '广场空旷得能听见自己的心跳。没有人告诉你规则，因为规则不需要你同意。', side: 'center' }
    ],
    choices: [
      { label: '记住这份冷漠', cond: (p) => p.cycles < 3, next: 'heart_demon', setFlags: ['actOnePrologue'] },
      { label: '（这声音你已听过太多次）', cond: (p) => p.cycles >= 3, next: 'samsara_echo', setFlags: ['actOnePrologue'] }
    ]
  },
  act2_intro: {
    id: 'act2_intro',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「队伍评级更新。当前胜率区间：可接受。资源占比：可回收。」', side: 'center' },
      { speaker: '旁白', text: '你从耗材变成了资产。这是升迁，也是另一种羞辱——接下来要杀的，不再是怪物。', side: 'center' }
    ],
    choices: [
      { label: '接受这个称呼', cond: (p) => p.cycles < 3, next: 'heart_demon', setFlags: ['actTwoPrologue'] },
      { label: '（被评级、被回收——轮回也没改变什么）', cond: (p) => p.cycles >= 3, next: 'samsara_echo', setFlags: ['actTwoPrologue'] }
    ]
  },
  act3_intro: {
    id: 'act3_intro',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「本次指派无主线目标。去见一见你们自己。」', side: 'center' },
      { speaker: '旁白', text: '光球表面浮出第二个倒影。它比你慢了半拍——像是在等你先动。', side: 'center' }
    ],
    choices: [
      { label: '走向那个倒影', cond: (p) => p.cycles < 3, next: 'heart_demon', setFlags: ['actThreePrologue'] },
      { label: '（倒影还是那个倒影，你却已回来数次）', cond: (p) => p.cycles >= 3, next: 'samsara_echo', setFlags: ['actThreePrologue'] }
    ]
  },
  // —— 轮回者的回声（cycles>=3 专属，samsara 伏笔，不进 §3 主判定链）——
  samsara_echo: {
    id: 'samsara_echo',
    lines: [
      { speaker: '心魔', text: '「……你又回来了。」', side: 'right', emotion: 'calm' },
      { speaker: '心魔', text: '「第三次了。主神没抹杀你，也没放你走。你卡在『差一点』里——像一段删不掉的存档。」', side: 'right', emotion: 'calm' }
    ],
    choices: [
      { label: '「这次会不一样。」', next: 'heart_demon', setFlags: ['samsaraResolve'] },
      { label: '「……也许不会。」', next: 'heart_demon', setFlags: ['samsaraDoubt'] }
    ]
  },
  // 入口路由：按卷分流（三个条件互斥，玩家只会看到一条通路）。
  // 卷判定不依赖 completedScenarios（那是 store 字段，cond 只拿得到 PlayerState），
  // 改用基因锁层数 + 真相链 flag 作为等价的成长刻度。
  start: {
    id: 'start',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「检测到精神波动异常……轮回者，你心中之物正在苏醒。」', side: 'center' }
    ],
    choices: [
      { label: '（听见了。这是第几次了？）', cond: (p) => !isAct2(p) && !isAct3(p), next: 'act1_intro' },
      { label: '（听见了。它比上次更清晰。）', cond: (p) => isAct2(p) && !isAct3(p), next: 'act2_intro' },
      { label: '（听见了。这次，它用的是我的声音。）', cond: (p) => isAct3(p), next: 'act3_intro' }
    ]
  },
  // 三卷引子统一汇流到「心魔的低语」：心魔水位随卷推进而升高，是同一条弧光的三次回访。
  heart_demon: {
    id: 'heart_demon',
    lines: [
      { speaker: '心魔', text: '「抛弃他们。你本可以独自活下去。加入我，你便不再软弱。」', side: 'right' }
    ],
    choices: [
      {
        label: '直视心魔，正面回应',
        next: 'face'
      },
      {
        label: '【第三卷】直呼它的名字',
        cond: (p) => isAct3(p),
        next: 'name_it',
        setFlags: ['heartDemonNamed']
      },
      {
        label: '转身逃避，假装无事发生',
        next: 'flee',
        effects: [{ kind: 'loyalty', value: -12 }],
        setFlags: ['feared']
      }
    ]
  },
  name_it: {
    id: 'name_it',
    lines: [
      { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（我知道你是谁了。你不是别的东西——你是我省下来的那一半。）', side: 'left' }
    ],
    choices: [
      {
        label: '承认它，并把它带进副本',
        next: 'accept_mirror',
        setFlags: ['mirrorAccepted'],
        effects: [{ kind: 'attr', attr: 'spi', value: 3 }]
      },
      {
        label: '否认它，把它锁回去',
        next: 'deny_mirror',
        setFlags: ['mirrorDenied']
      }
    ]
  },
  accept_mirror: {
    id: 'accept_mirror',
    ending:
      '你没有战胜它，只是把它请进了门。第三卷的门槛就在这里——能打赢自己的人，从来不是那个否认自己的人。',
    onEnter: [{ kind: 'branch', value: 1 }]
  },
  deny_mirror: {
    id: 'deny_mirror',
    ending: '你把它按回深处，锁扣咬合的声音清脆而空洞。它没有反抗——因为它知道，下一次不用它开口，你也会来。'
  },
  face: {
    id: 'face',
    lines: [
      { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '我承认恐惧，但我不会把同伴当作筹码。', side: 'left' }
    ],
    choices: [
      {
        label: '【基因锁≥3】以突破之姿碾压心魔',
        cond: (p) => p.geneLock >= 3,
        next: 'ascend',
        setFlags: ['awakened'],
        effects: [{ kind: 'attr', attr: 'spi', value: 4 }]
      },
      {
        label: '以意志硬撑，将其压回深渊',
        next: 'endure',
        effects: [{ kind: 'attr', attr: 'spi', value: 1 }]
      }
    ]
  },
  ascend: {
    id: 'ascend',
    ending:
      '心魔在基因锁的辉光中碎裂。你第一次触到了“自我”之上的领域——那不是力量，而是抉择的重量。主神默然记录：支线剧情 +1。',
    onEnter: [{ kind: 'branch', value: 1 }]
  },
  endure: {
    id: 'endure',
    ending: '心魔低笑着退回阴影。你活了下来，但它记住了你的裂缝——下一次，它会更响。'
  },
  flee: {
    id: 'flee',
    ending: '你背过身去。身后，队友的目光悄然冷却。活下来的代价，是某种更贵的东西。'
  },

  // —— 死神来了 · 死兆（嵌入副本遭遇，ink 式条件分支）——
  death_omens: {
    id: 'death_omens',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「副本载入：死神来了。主线：于连环巧合中活到天亮。注意——死亡会从最寻常处降临。」', side: 'center' },
      { speaker: '同事', portrait: '/assets/npcs/player.png', emotion: 'neutral', text: '“刚才那根钢筋……差点就砸中我了。这地方邪门。”他抹了把冷汗。', side: 'right' }
    ],
    choices: [
      { label: '【智力≥60】察觉“死亡预兆”的规律', cond: (p) => p.attributes.int >= 60, next: 'pattern', setFlags: ['sawPattern'] },
      { label: '拉起同事，立刻撤离公路', next: 'flee_road' },
      { label: '漠视，继续赶路', next: 'ignore', effects: [{ kind: 'damage', value: 10 }] }
    ]
  },
  pattern: {
    id: 'pattern',
    lines: [
      { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（每一次意外都像被编排好的……是“它”在按顺序收人。）', side: 'left' }
    ],
    choices: [
      { label: '【基因锁≥2】以预知般的直觉打断连锁', cond: (p) => p.geneLock >= 2, next: 'foresee', setFlags: ['defied'], effects: [{ kind: 'branch', value: 1 }] },
      { label: '按图索骥，逐个排除陷阱', next: 'disarm', effects: [{ kind: 'attr', attr: 'int', value: 2 }] }
    ]
  },
  foresee: {
    id: 'foresee',
    ending: '你在钢筋坠地的刹那侧身，顺手将同事拽离死亡轨迹。死神第一次扑空——主神记录：支线剧情 +1。',
    onEnter: [{ kind: 'branch', value: 1 }]
  },
  disarm: {
    id: 'disarm',
    ending: '你拆掉了沿途的连锁陷阱，惊险地活到了天亮。恐惧让你更敏锐了。'
  },
  flee_road: {
    id: 'flee_road',
    lines: [
      { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '“别回头，跑！”你们冲进岔路——身后爆出刺耳的金属撕裂声。', side: 'left' }
    ],
    choices: [
      { label: '【敏捷≥65】在坍塌前翻滚避险', cond: (p) => p.attributes.agi >= 65, next: 'survive_road', effects: [{ kind: 'attr', attr: 'agi', value: 1 }] },
      { label: '硬扛冲击波', next: 'survive_road', effects: [{ kind: 'damage', value: 14 }] }
    ]
  },
  survive_road: {
    id: 'survive_road',
    ending: '烟尘散去，你们喘着粗气活了下来。同事看你像看怪物——你刚才好像提前知道了什么。'
  },
  ignore: {
    id: 'ignore',
    ending: '你忽视了征兆。车子在桥上诡异地熄火，护栏正一寸寸松动……主神冷冷判定：抹杀。',
    onEnter: [{ kind: 'erased' }]
  },

  // —— 咒怨 · 怨念的开端（嵌入副本首遇）——
  juon_curse: {
    id: 'juon_curse',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「副本载入：咒怨。诅咒之家的怨气已锁定你。注意——它从你最深的恐惧里长出来。」', side: 'center' },
      { speaker: '伽椰子', portrait: '/assets/npcs/kayako.png', emotion: 'angry', text: '「……为什么要进我的家？」女人的声音从地板下传来，温柔得发毛。', side: 'right' }
    ],
    choices: [
      { label: '【精神≥58】以意志压住恐惧，不被怨念牵着走', cond: (p) => p.attributes.spi >= 58, next: 'hold', setFlags: ['resisted'], effects: [{ kind: 'branch', value: 1 }] },
      { label: '拔腿狂奔，先离开这间屋', next: 'flee_house', effects: [{ kind: 'damage', value: 8 }] },
      { label: '出言挑衅，逼它现身', next: 'provoke', effects: [{ kind: 'damage', value: 12 }] }
    ]
  },
  hold: {
    id: 'hold',
    ending: '你死死攥住理智，怨气如潮水般退去一寸。主神记录：你在诅咒中守住了自我——支线剧情 +1。'
  },
  flee_house: {
    id: 'flee_house',
    ending: '你撞开纸门冲进雨里，身后传来婴儿般的呜咽。你活下来了，但那声音记住了你。'
  },
  provoke: {
    id: 'provoke',
    ending: '黑发从天花板垂落，缠上你的脚踝。你挣脱时已被割出数道血口——这下，它彻底盯上你了。'
  },

  // —— 生化危机 · 实验体的低语（嵌入副本首遇）——
  re_lab: {
    id: 're_lab',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「副本载入：生化危机。保护伞的造物正在苏醒。记住——病毒会放大你心中的兽性。」', side: 'center' },
      { speaker: '研究员日志', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '“T 病毒不只改造肉体……它让被感染者‘想吃’的渴望盖过一切。别变成它们。”', side: 'right' }
    ],
    choices: [
      { label: '【智力≥60】冷静分析病毒机制，规划撤离', cond: (p) => p.attributes.int >= 60, next: 'plan', setFlags: ['analysed'], effects: [{ kind: 'attr', attr: 'int', value: 2 }] },
      { label: '一把火烧了实验室，断其后路', next: 'burn', effects: [{ kind: 'damage', value: 10 }] },
      { label: '贪婪搜刮，多拿一份样本', next: 'grab', effects: [{ kind: 'item', itemId: 'sample_vial' }, { kind: 'damage', value: 6 }] }
    ]
  },
  plan: {
    id: 'plan',
    ending: '你用终端推演出暴君的巡逻节律，撤离路线在脑中清晰起来。主神记录：支线剧情 +1。'
  },
  burn: {
    id: 'burn',
    ending: '火舌吞没实验台，也惊醒了更深的休眠舱。你夺路而逃，背后传来金属撕裂的巨响。'
  },
  grab: {
    id: 'grab',
    ending: '你多抓了一份样本，却也因此慢了半拍——走廊尽头，某种高大之物睁开了眼。'
  },

  // —— 侏罗纪公园 · 岛屿的真相（嵌入副本首遇）——
  jurassic_island: {
    id: 'jurassic_island',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「副本载入：侏罗纪公园。基因公司的造物已脱离控制。主线：摧毁主控室并撤离。注意——它们靠群体狩猎。」', side: 'center' },
      { speaker: '公园广播', portrait: '/assets/npcs/raptor.png', emotion: 'combat', text: '“欢迎来到侏罗纪公园……警告：捕食者已突破外围围栏。”电流杂音里，一声嘶鸣刺破夜色。', side: 'right' }
    ],
    choices: [
      { label: '【智力≥62】从监控推断迅猛龙群动向', cond: (p) => p.attributes.int >= 62, next: 'track', setFlags: ['mapped'], effects: [{ kind: 'branch', value: 1 }] },
      { label: '抄起铁棍，正面迎敌', next: 'melee', effects: [{ kind: 'damage', value: 10 }] },
      { label: '躲进吉普车，猛踩油门', next: 'drive', effects: [{ kind: 'damage', value: 6 }] }
    ]
  },
  track: {
    id: 'track',
    ending: '你在监控里画出猎杀阵型，抢在兽群合围前找到缺口。主神记录：支线剧情 +1。'
  },
  melee: {
    id: 'melee',
    ending: '铁棍与利爪交击，你浑身是血地杀出重围，却也彻底激怒了兽群。'
  },
  drive: {
    id: 'drive',
    ending: '吉普车撞翻护栏冲下山坡，你灰头土脸，但暂时甩开了追兵。'
  },

  // —— 神鬼传奇 · 亡灵的契约（嵌入副本首遇）——
  mummy_tomb: {
    id: 'mummy_tomb',
    lines: [
      { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「副本载入：神鬼传奇。亡灵古城自黄沙下苏醒。主线：取走黄金面具并生还。注意——贪婪会唤醒守墓人。」', side: 'center' },
      { speaker: '守墓人残魂', portrait: '/assets/npcs/mummy.png', emotion: 'angry', text: '“凡触碰面具者，将以魂魄偿守墓之责……你，准备好了么？”沙粒凝成一道人形，挡在门前。', side: 'right' }
    ],
    choices: [
      { label: '【精神≥60】以镇魂之心安抚残魂', cond: (p) => p.attributes.spi >= 60, next: 'calm', setFlags: ['soothed'], effects: [{ kind: 'branch', value: 1 }] },
      { label: '劈开沙傀儡，硬闯墓室', next: 'break_in', effects: [{ kind: 'damage', value: 12 }] },
      { label: '低声念诵夺来的咒文', next: 'chant', effects: [{ kind: 'damage', value: 8 }] }
    ]
  },
  calm: {
    id: 'calm',
    ending: '你以毫无贪念的眼神望进残魂的空洞眼眶，它缓缓退开。主神记录：支线剧情 +1。'
  },
  break_in: {
    id: 'break_in',
    ending: '沙傀儡碎裂，却引出墓室深处更古老的脚步声——守墓人，醒了。'
  },
  chant: {
    id: 'chant',
    ending: '咒文在墓室回荡，黄金面具微微震颤。你听不懂自己在念什么，但某种东西听到了。'
  }
}
