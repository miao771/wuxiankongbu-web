// 对话样例：主神播报 / 队友闲聊，用于演示 DialogueBox 立绘+打字机演出
import type { DialogueLine } from '../game/types'
import { CHU_CLUE_FLAGS, type ChuStanceFlag } from './story'
import { portrait } from './portraits'

export const LORD_GOD_BROADCAST: DialogueLine[] = [
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '你回来了。或者说，被退回来了。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '下一次投掷的名单已经写好，只是还没轮到你。趁这点空隙，去兑换中心把自己打磨得更经用些。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '基因锁兑换不了。它只在你快死的那一下，自己裂开。别指望我替你说这句话。', side: 'center' }
]

export const CHU_TALK: DialogueLine[] = [
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '根据诅咒之家的结构数据，最优路径是先取支线再直面伽椰子。', side: 'right' },
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '你的情绪会拖累判断。建议在绝境中，把恐惧转化为计算。', side: 'right' },
  // —— C1 楚轩伏笔线（双关，既可解为冷血、也可解为非人；flag 接线见 NEEDS_PLOT 派单）——
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '我房间的桌上有一份队伍死亡概率表。我的那一行，存活率是 0.00%。', side: 'right' },
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '（你盯着那行 0.00%。他平静地补充：）不是算错了。是样本里，从来没有过"我"这一项。', side: 'right' },
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '你问为什么是我来当这个"智将"。答案很简单：因为我不会犹豫。这对队伍最划算。', side: 'right' },
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '（他从不睡觉。你某次夜里推门，看见他正对着那张表，像在等一个永远不会来的数字。）', side: 'right' }
]

export const ZHAO_TALK: DialogueLine[] = [
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '别挡在我前面。近身的事，交给我。', side: 'right' },
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'combat', text: '若我失控——你知道该怎么做。', side: 'right' },
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '在诅咒之家那趟，你替我挡过一次。我没忘——虽然我不常说。', side: 'right' },
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'combat', text: '下个副本如果是城市，记得别信镜子。镜子里映出来的，未必是"你"。', side: 'right' },
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '家族的宿命压了我很久。现在我选为谁而战——为你，也为了不变成他们口里的"怪物"。', side: 'right' }
]

export const ZHANG_TALK: DialogueLine[] = [
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '我会守住你的后背。相信我一次。', side: 'right' },
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '在货舱里，是那根尾刺教会我——弓要比它快。现在我替你盯着黑暗里的动静。', side: 'right' },
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'calm', text: '殖民星那回，你说把先锋交给我。我接住了。下次还交给我，行吗？', side: 'right' },
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '我怕血。可只要你们在我身后，我就没空怕了。', side: 'right' }
]

export const LINGDIAN_TALK: DialogueLine[] = [
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '第一次进主神空间的人，十个里死九个。你活下来了——所以我跟你走。', side: 'right' },
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '我只开一枪。你负责把它们逼进我的准星。', side: 'right' },
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '浣熊市那场火，我隔着瞄准镜看见你扑过去救人。那时候我就知道，你不是会丢下队友的人。', side: 'right' },
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'neutral', text: '楚轩那套概率表我看了。他说胜率够用——我信他的算，但更信你站的位置。', side: 'right' },
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '下一枪，我会打在你指的地方。别指错。', side: 'right' }
]

export const ZHANLAN_TALK: DialogueLine[] = [
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '别把我当拖累。我看得见你看不见的东西——那些还没发生的死法。', side: 'right' },
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '在浣熊市，我听见过主神的声音。它不像在说话，更像在……记账。', side: 'right' },
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '咒怨那间屋子之后，我总能"扫"到一点怨气残留。它在你梦里，对吧？我帮你压着。', side: 'right' },
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '楚轩房间我没敢多扫。他的"信息场"太干净了，干净得像……没有人在里面住过。', side: 'right' },
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'calm', text: '你每次从副本回来，我都先"看"你还在不在。在，我就安心去煮面了。', side: 'right' }
]

/** 队友 id → 专属闲聊台词；无条目者回退到人设描述 */
export const COMPANION_TALK: Record<string, DialogueLine[]> = {
  chu: CHU_TALK,
  zhao: ZHAO_TALK,
  zhang: ZHANG_TALK,
  lingdian: LINGDIAN_TALK,
  zhanlan: ZHANLAN_TALK
}

// 对手队伍对峙 / 闲聊（酒吧情报所或团战前的跨队交锋，OtherTeamsView 触发）
export const NIOS_TALK: DialogueLine[] = [
  { speaker: '尼奥斯', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '中洲队的楚轩……我期待与你正面对弈的那一天。', side: 'right' },
  { speaker: '尼奥斯', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '团战的胜负不在武力，而在谁先算清对方的心魔。', side: 'right' }
]
export const IMHOTEP_TALK: DialogueLine[] = [
  { speaker: '伊莫顿', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '亡灵的诅咒能撕开血肉，却撕不开命运。', side: 'right' },
  { speaker: '伊莫顿', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '下一座副本，小心会动的土地。', side: 'right' }
]
export const SONGTIAN_TALK: DialogueLine[] = [
  { speaker: '宋天', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '你们中洲队还太嫩。第五层不是靠拼命，而是靠「理解」。', side: 'right' },
  { speaker: '宋天', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '理解这盒子宇宙的本质——你们连门都还没摸到。', side: 'right' }
]
export const LUOYINGLONG_TALK: DialogueLine[] = [
  { speaker: '罗应龙', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '修真与科技本是一体。蜀山一役，你们会明白什么叫「高维」的碾压。', side: 'right' }
]
export const ADAM_TALK: DialogueLine[] = [
  { speaker: '亚当', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '队伍只是通往终局的筹码。你的楚轩，迟早会明白这一点。', side: 'right' }
]
// 队伍 → 代表对峙台词（OtherTeamsView 触发）
// P-23 · 恶魔队跨队对峙（核心高潮团战对手；demon→transformers）。
// 立绘走 clone_chu 注册表；口吻冷峻、逻辑至上、带「我们本是同一人」宿命感；
// 严禁剧透第二跳真相（复制体楚轩身份 / 终局 box_breaker），严禁决战口吻，保持「遭遇前对峙」张力上限。
export const DEMON_TEAM_TALK: DialogueLine[] = [
  { speaker: '复制体楚轩', portrait: portrait('clone_chu', 'neutral'), emotion: 'neutral', text: '（他站在你面前，轮廓与你熟悉的某个人重合——只是眼神里没有温度。）你们叫我们「黑暗镜像」。那只是你不肯承认：我们才是你剥去羁绊之后，最干净的样子。', side: 'right' },
  { speaker: '复制体楚轩', portrait: portrait('clone_chu', 'neutral'), emotion: 'calm', text: '情绪是噪音。恐惧、犹豫、同伴——这些让你慢下来的东西，我们替你清掉了。所以这场团战，你其实在和「没有弱点的自己」打。', side: 'right' },
  { speaker: '复制体楚轩', portrait: portrait('clone_chu', 'combat'), emotion: 'combat', text: '（他报出一串数字，像在念你的体检报告。）你的基因锁推进速率，我们同步过。区别只在于——你为谁而战，我们什么都不为。', side: 'right' },
  { speaker: '复制体楚轩', portrait: portrait('clone_chu', 'neutral'), emotion: 'neutral', text: '别把这当成决战。我们只是你路径上的一面镜子。镜子不会输，也不会赢，它只是让你看清——你究竟在害怕什么。', side: 'right' }
]
// P-23 · 印洲队跨队对峙（首支被团战歼灭的对手；yinzhou→starship）。
// 立绘走 demon_unit 注册表；语录素材取自 lore.ts:106（湿婆系语录）。
// 宗教狂热 + 对「主神空间」的扭曲理解；严禁剧透第二跳真相，严禁决战口吻。
export const YINZHOU_TEAM_TALK: DialogueLine[] = [
  { speaker: '湿婆系成员', portrait: portrait('demon_unit', 'neutral'), emotion: 'neutral', text: '（他双手合十，指尖燃着幽蓝的火——那是湿婆的焚世之炎，也是毁灭与重生的权柄。）主神赐下的战场，不过是神祇试炼的沙盘。你们中洲队，也只是沙盘里的一群蝼蚁。', side: 'right' },
  { speaker: '湿婆系成员', portrait: portrait('demon_unit', 'combat'), emotion: 'combat', text: '星河战场的虫群？那只是开胃菜。（他笑得虔诚而残忍。）真正的团战，是恶魔队——你们迟早会遇上的，比我们幸运，也比我们……更接近真相。', side: 'right' },
  { speaker: '湿婆系成员', portrait: portrait('demon_unit', 'neutral'), emotion: 'neutral', text: '毁灭不是终点，是通往神位的阶梯。我们印洲队先于你们倒下，是因为我们更早触到了「门」。你们还在害怕死亡，我们已经把它当成了祈祷。', side: 'right' },
  { speaker: '湿婆系成员', portrait: portrait('demon_unit', 'neutral'), emotion: 'calm', text: '（低声，像在念诵。）主神不是囚笼，是祭坛。你在里面挣扎得越久，献给它的香火就越旺。好好活着，中洲队——你的苦，是我们的供品。', side: 'right' }
]
// P-24 · 北冰洲队跨队对峙（背景强队；寒地作战见长的轮回队伍，lore.ts:46 OTHER_TEAMS id=beibingzhou）。
// 立绘走 beibingzhou_unit 注册表（待美术产出，见 NEEDS_ART A-14 派单）；口吻承接 W-19 §4.6b 裁定二「(b) 授权最小人设」：
// 保留 lore.ts 既有「雪娜 / 冰系操控者」两名残线，强度明确弱于天神/恶魔队、对标南炎洲或更低；
// 严禁基因锁五层 / 圣人血统 / 圣位 / 高维表述，严禁决战口吻，保持「遭遇前对峙」张力上限。
export const BEIBINGZHOU_TEAM_TALK: DialogueLine[] = [
  { speaker: '雪娜', portrait: portrait('beibingzhou_unit', 'neutral'), emotion: 'neutral', text: '（冰雾在她指间凝成薄片，又无声碎落。）北冰洲队——寒地出身的轮回者。我们没打过几场漂亮仗，但活到了现在。', side: 'right' },
  { speaker: '雪娜', portrait: portrait('beibingzhou_unit', 'calm'), emotion: 'calm', text: '主神空间的冷，比北极的风更不讲道理。我们学会的不是赢，是冻住自己的一部分，等风暴过去。', side: 'right' },
  { speaker: '冰系操控者', portrait: portrait('beibingzhou_unit', 'combat'), emotion: 'combat', text: '（他抬手，墙面的霜花顺着你的影子爬了一寸又退回。）别紧张。我们不是来决战的——你还没走到需要我们出全力的地方。', side: 'right' },
  { speaker: '冰系操控者', portrait: portrait('beibingzhou_unit', 'neutral'), emotion: 'neutral', text: '（低声）中洲队，你比我们幸运，也……比我们更靠近那道墙。等你也听见冰裂的声音，就会发现，冷是最诚实的。', side: 'right' }
]
export const TEAM_TALK: Record<string, DialogueLine[]> = {
  nanyanzhou: [...NIOS_TALK, ...IMHOTEP_TALK],
  tianshen: [...SONGTIAN_TALK, ...LUOYINGLONG_TALK, ...ADAM_TALK],
  demon: DEMON_TEAM_TALK,
  yinzhou: YINZHOU_TEAM_TALK,
  beibingzhou: BEIBINGZHOU_TEAM_TALK
}

// 蜀山团战末节点 · 天神队再遇对峙（P-17）。你曾在末日裂隙亲手打散过他们，此处被「重新落下」，档案完好。
// 立绘暂借 lordgod（team 专属立绘 A-06 尚未产出）；口吻承接 lotr 对峙但更进一步：从「差距」转为「你究竟在和谁打」。
// 单源放此处，由 scenarios.ts 的 shushan.teamwar 引用（避免台词散落两处）。
export const TIANSHEN_REUNION_TALK: DialogueLine[] = [
  { speaker: '宋天', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '末日裂隙那次，你打散的是我们那「一次」。落子的人手上，还有很多次。', side: 'right' },
  { speaker: '罗应龙', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '修真与科技本是一体。你以为赢了蜀山，就摸到了高维？这盘棋，你连边都还没站上去。', side: 'right' },
  { speaker: '亚当', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '（低声）你的楚轩，迟早会明白——他也是被「落下」的那一枚。不过在那之前，先过我们这关。', side: 'right' },
  { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（不是和一支队伍打。是和那只在盘外落子的手打——而你们，是它随手摆回的棋子。）', side: 'left' }
]

// ============================================================================
// P-10 R1 · 楚轩房间的一次性抉择（早鸟落点）
// 解锁与置位规则一律读 story.ts 的 CHU_RESOLUTION_POINTS['R1'] / CHU_STANCE_RULES，
// 本表只提供台词与选项文本，不复述判定条件、不另起 flag 字面量。
// 台词纪律：他既不否认也不辩解，用期望收益的口吻回答；零情绪是性格，不是证据。
// ============================================================================

export interface StanceChoice {
  label: string
  /** 置位的表态；null = 什么都不做（合法选项，不置任何 flag，且不写惩罚性文案） */
  stance: ChuStanceFlag | null
  reply: DialogueLine[]
}

export const CHU_R1_ROOM_INTRO: DialogueLine[] = [
  {
    speaker: '楚轩',
    portrait: '/assets/avatars/chu.png',
    emotion: 'neutral',
    text: '（你推门时他没有回头。那张概率表压在灯下，边角已经卷了。）你要问的东西，我推演过三十七种问法。挑最短的那种。',
    side: 'right'
  },
  {
    speaker: '楚轩',
    portrait: '/assets/avatars/chu.png',
    emotion: 'calm',
    text: '（你是带着一块拼不进去的碎片来的——它不属于任何一个活人的档案。）',
    side: 'right'
  },
  {
    speaker: '楚轩',
    portrait: '/assets/avatars/chu.png',
    emotion: 'calm',
    text: '我不否认，也不解释。否认要花时间，解释会让你更慢。你能做的处理有四种，我按期望收益排过序——排序是我的，选是你的。',
    side: 'right'
  }
]

export const CHU_R1_ROOM_CHOICES: StanceChoice[] = [
  {
    label: '「表上那一行，到底是什么。」——当面问清楚',
    stance: CHU_CLUE_FLAGS.confronted,
    reply: [
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'neutral',
        text: '零。不是算错，是那一栏本来就没有可填的东西。',
        side: 'right'
      },
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'calm',
        text: '（他把表推到你面前，像在交接一件公物。）你要的确认，拿走。队伍剩下的路，不因为这张纸变短。',
        side: 'right'
      }
    ]
  },
  {
    label: '什么都不问，伸手把卷起的边角按平',
    stance: CHU_CLUE_FLAGS.shielded,
    reply: [
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'calm',
        text: '（他看着你的手，没有拦。）这是低效的处理方式。信息被你压住，等于没有被使用。',
        side: 'right'
      },
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'neutral',
        text: '……不过它把变量留在了队伍内部。从收益上说，可以接受。',
        side: 'right'
      }
    ]
  },
  {
    label: '把这件事报给主神',
    stance: CHU_CLUE_FLAGS.reported,
    reply: [
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'neutral',
        text: '合理。上报能换信息，信息能换命——同样的位置，我也会这么做。',
        side: 'right'
      },
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'calm',
        text: '（他说完就转回桌前。门在你身后合拢时，那张表还摊着，没有收起来。）',
        side: 'right'
      }
    ]
  },
  {
    label: '退出房间',
    stance: null,
    reply: [
      {
        speaker: '楚轩',
        portrait: '/assets/avatars/chu.png',
        emotion: 'calm',
        text: '（他没有叫住你。你带上门，灯还亮着。）',
        side: 'right'
      }
    ]
  }
]

// ============================================================================
// P-10 · 过场氛围：楚轩房间随表态分化的长期可见描述（第三卷开卷之后）
// key 为已置位的表态 flag；'none' 用于未表态（含「什么都不做」）。
// ============================================================================

export const CHU_ROOM_AMBIENCE: Record<string, string> = {
  [CHU_CLUE_FLAGS.shielded]:
    '桌上的概率表比上次多了一行。新的那一行还是零，墨色更淡——像写的人也不确定要不要留下它。',
  [CHU_CLUE_FLAGS.confronted]:
    '概率表被撕去了一半，剩下的半张仍摊在灯下。缺口很整齐，是一次撕成的。',
  [CHU_CLUE_FLAGS.reported]:
    '门上多了一枚主神的标记，门只开到一半。里面的灯亮着，桌前的人没有回头。',
  none: '房间和上次一模一样。表在原处，灯没关——像是在等你想好了再来。'
}

// 酒吧席位：恶魔队被封存后补上来的「无归属幻影」，其说辞与玩家自己的战斗记录重合
export const UNBOUND_PHANTOM_TALK: DialogueLine[] = [
  {
    speaker: '无归属的幻影',
    portrait: '/assets/bg/lordgod.png',
    emotion: 'calm',
    text: '那个位置空了。规矩是空了就补——我坐在这儿，说明我已经被补上来了。',
    side: 'right'
  },
  {
    speaker: '无归属的幻影',
    portrait: '/assets/bg/lordgod.png',
    emotion: 'neutral',
    text: '我只卖一条情报：上一场你在第三段退了半步，右边那个没跟上。你记得的。',
    side: 'right'
  },
  {
    speaker: '无归属的幻影',
    portrait: '/assets/bg/lordgod.png',
    emotion: 'calm',
    text: '（你确实记得。那半步你没有对任何人讲过。）',
    side: 'right'
  },
  {
    speaker: '无归属的幻影',
    portrait: '/assets/bg/lordgod.png',
    emotion: 'calm',
    text: '价钱照旧。你买的不是我的记忆——是你自己的。',
    side: 'right'
  }
]

// ============================================================================
// P-10 · 第三卷队友闲聊语气基线：由「并肩」转为「交代」
// 托付东西、把话说完，不是悲壮宣言，是收尾的人在收尾。
// 承载位与 COMPANION_TALK 相同（队友房间），由引擎按卷次择表。
// ============================================================================

export const CHU_TALK_ACT3: DialogueLine[] = [
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '（他把折好的表放进你手里。）留着。里面有一行你以后用得上——不是我的那一行。', side: 'right' },
  { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '若最后只能回来一个人，让它是你。这不是偏袒，是剩余价值的最优解。', side: 'right' }
]
export const ZHAO_TALK_ACT3: DialogueLine[] = [
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '我家那套刀法，我教过你三成。剩下七成来不及了——照着前三成打，也够你活。', side: 'right' },
  { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'combat', text: '这次别替我挡。你替我挡过一次，我记了很久，该轮到我了。', side: 'right' }
]
export const ZHANG_TALK_ACT3: DialogueLine[] = [
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '（他把弓弦重缠了一遍，比平时紧。）我不会讲场面话。箭袋里第三支给你，那支我校过风。', side: 'right' },
  { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'calm', text: '要是下一趟我没跟上来，你别回头找。回头一次，队伍就少两个。', side: 'right' }
]
export const LINGDIAN_TALK_ACT3: DialogueLine[] = [
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '（他拆下瞄准镜，放在桌上。）归你了。我的眼睛只剩一发的量，别浪费在我身上。', side: 'right' },
  { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'neutral', text: '最后一枪我会自己挑时机。你只要别站在准星和目标之间。', side: 'right' }
]
export const ZHANLAN_TALK_ACT3: DialogueLine[] = [
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '我把「看」到的都写下来了，压在你床头。有些还没发生——你别先去翻。', side: 'right' },
  { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'calm', text: '面我煮好了，放凉了也吃。回来一次吃一碗，这是我给自己定的规矩。', side: 'right' }
]

/** 第三卷层的队友闲聊（语气基线：交代）；引擎按卷次在此表与 COMPANION_TALK 之间择一 */
export const COMPANION_TALK_ACT3: Record<string, DialogueLine[]> = {
  chu: CHU_TALK_ACT3,
  zhao: ZHAO_TALK_ACT3,
  zhang: ZHANG_TALK_ACT3,
  lingdian: LINGDIAN_TALK_ACT3,
  zhanlan: ZHANLAN_TALK_ACT3
}

// ============================================================================
// P-09 + P-28 · 基因锁第 1–5 层突破时浮现的叙事插话
// 玩家视角、冷感、不作道德评价；不触碰楚轩身份；不剧透后续主线。
// 每层 2–4 行第一人称短句，承接「绝境中看见真相」语境。
// 由引擎在 GeneLockFlash 时停演出（X-24）中于 flavor 之后逐行浮现；
// 视觉情绪仪态由 GeneLockFlash 负责，本表只给文字层。
// （不引入 ink：基因锁突破是状态机瞬时事件，统一走本 Record 由 X-24 按层号取用，
//   与 P-09 既有 4–5 层同址同构，避免多源渲染冲突。）
// ============================================================================

export const GENE_LOCK_BREAK_NARRATION: Record<number, string[]> = {
  1: [
    '血是凉的。可你的身体比脑子先知道了——它没问你，就自己动了。',
    '那一下的命，是你自己捡回来的。事后会疼，会虚，但刚才那一刻你比平时快，也比平时狠。',
    '你第一次意识到，身体里住着一个比「你」更想活的东西。'
  ],
  2: [
    '你把痛觉拧小了。不是不疼，是把它关进一间你暂时不进去的房间。',
    '指尖的颤抖停了。肌肉一处一处地听你话——你第一次觉得自己是这具身体的主人。',
    '伤口还在流血，但你已经决定先不管它。活人的事，等活下来再说。'
  ],
  3: [
    '世界慢了下来。不是它真的慢，是你的眼睛终于肯把每一道缝隙都看进去。',
    '敌人的动作提前在你脑子里演了一遍——你看见他抬手之前，就已经知道了他要打哪里。',
    '情报不再是眼睛收集的，是空气直接递给你的。你站在棋盘外面，看了一眼棋。'
  ],
  4: [
    '疼痛没有减少。它只是终于有了归属——是你的疼，不再是发生在你身上的事。',
    '你听见自己的心跳从很远的地方传回来，中间隔着一层从前不敢碰的东西。你认出了它，也认出了自己。',
    '心魔还在。它只是不能再冒用你的声音说话了。'
  ],
  5: [
    '恐惧还在原处，一点没少。只是身体已经不听它的了。',
    '念头刚起，肉体已经在那里——中间那段叫作「犹豫」的东西被省略掉了。',
    '没有播报，没有嘉奖。你只是被从一张表，挪到了另一张表上。'
  ]
}

// ============================================================================
// P-16 · 重建期（轮回后队伍归零至重建出口）的玩家可见文案
// 三处承载位的呈现层用字；判定与规则由引擎读 story.ts，本表不复述条件、不写数值。
// 调性：主神在陈述一个流程，不给同情。
// ============================================================================

export const REBUILD_NOTICE_COPY = {
  /** 承载位一：主神空间状态区 */
  spaceState: {
    badge: '重建中',
    line: '主神：「当前编制不完整。已重新开放早期坐标。」',
    entryHint: '名单上的门，走一站亮一扇。'
  },
  /** 承载位二：公告板取代「主神当前指派」的清单卡 */
  missionBoardCard: {
    title: '重建清单',
    subtitle: '主神：「以下坐标均已归档。重走不产生结算。」',
    tagPending: '未完成',
    tagRecruited: '已收编',
    emptyHint: '清单已走完。下一次指派将回到你原本的进度前线。'
  },
  /** 承载位三：轮回结算页在轮回动作之后插入的通知（三条须全部覆盖） */
  settleNotice: [
    '主神：「本局终止。轮回者身份、既往进度与随身之物，予以保留。」',
    '主神：「队伍需重建。清单上的坐标你都走过——记录不因你再走一次而改变，故不予结算。」',
    '主神：「附注：带回来的人取自记录。他们认得那条路，不认得你们一起走过的前几轮。」'
  ]
} as const

// ============================================================================
// P-19 · 心魔系统内容表现（净化支线 + 档位叙事插话 + 战棋失控演出）
// 文本可先于 X-10 接线落盘：X-10 负责在主神空间接入净化入口、HudBar 已有常驻显示、
// coreLoop.purifyXinmo 已落地（消耗 1 支线剧情 + 一次直面抉择，见 balance.ts XINMO.purifyBranchCost）。
// 本表只给演出文本，不定义数值；数值由 balance.ts 的 XINMO 与 coreLoop.xinmoTier 单一控制。
//
// 纪律（WORLDBIBLE §2.6 / 红线11）：
//  - 净化代价必须是"非货币"——消耗支线剧情 + 一次副本内直面抉择（purifyXinmo 已扣支线）；
//    绝不可写成"花奖励点清零心魔"。
//  - 三档后果与 coreLoop.xinmoTier 一致：低（<34）暗涌 / 中（34–67）低语分支 / 高（≥68）专属结局风险。
//  - 战棋失控演出与基因锁第三层 layer3Fueled() 门槛联动：第三层须心魔已点燃
//    （xinmo >= XINMO.lowMax）方能觉醒，故 XINMO_COMBAT_BREAK 不孤立成段，仅在该联动成立时浮现。
// ============================================================================

/** 净化支线「心魔的低语」的抉择项；reply 为选后演出，purifies 标记该路径对应 purifyXinmo 的支线扣减 */
export interface XinmoWhisperChoice {
  label: string
  purifies: boolean
  reply: DialogueLine[]
}

/** 净化支线「心魔的低语」：多段开场 + 多段抉择；含可错过 beat（见 XINMO_WHISPER_MISSABLE）。
 *  portrait 复用中立占位 /assets/bg/lordgod.png（心魔无专属立绘，美术需求见 NEEDS_ART 派单说明）。 */
export const XINMO_WHISPER = {
  intro: [
    { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '你听见自己的声音从镜子里传出来——不是回声，是另一个你，在替你把没说出口的话说完。', side: 'left' },
    { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '（它坐在你常坐的位置上，翻着你没写完的遗书，整理着你不敢看的阵亡名单。）', side: 'left' },
    { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「别急着赶我。」它说，「陪你走过每一场副本的是我。你要先看清我，才摁得回我。」', side: 'left' }
  ] as DialogueLine[],
  choices: [
    {
      label: '「你不是我。报出我的名字，证明你认得边界。」——正面质问',
      purifies: true,
      reply: [
        { speaker: '你', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '你盯着镜中那张和自己一模一样的脸，一字一顿念出自己的名字。名字落地的瞬间，它眯了下眼，像被人按了暂停。', side: 'right' },
        { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '「……你叫我了。」它后退半步，「认得名字，就认得边界。边界立住，我就只是个客人——不是主人。」', side: 'left' },
        { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（代价：你以一次直面抉择，换它退回暗处。这不是打赢，是划定了谁主谁客。净化由净化入口结算，消耗 1 支线剧情，不以奖励点计价。）', side: 'center' }
      ]
    },
    {
      label: '「说下去。我想听你到底替我想过什么。」——倾听',
      purifies: false,
      reply: [
        { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '它笑了，把你没对赵樱空说的那句「别替我挡」、没对零点说的「你那枪我接不住」，原样复述。', side: 'left' },
        { speaker: '你', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '你听得脊背发凉——这些你都没说过，它却知道。因为它就蹲在你说的每个字背后。', side: 'right' }
      ]
    },
    {
      label: '「闭嘴。我不需要第二个人替我做决定。」——压制',
      purifies: false,
      reply: [
        { speaker: '你', portrait: '/assets/bg/lordgod.png', emotion: 'combat', text: '你一拳砸在镜面上。裂纹从落点炸开，它的脸碎成一片片，却没有消失，只是不说话了。', side: 'right' },
        { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（你喘着气。你知道它没走，只是被你摁进了更深的地方——摁得越狠，回潮越凶。选这条，净化支线本次错过，它转为常驻背景噪声。）', side: 'center' }
      ]
    }
  ] as XinmoWhisperChoice[]
}

/** 可错过 beat：仅在「未净化」且心魔已点燃（高基因锁 / 恶魔血统）时常驻浮现 */
export const XINMO_WHISPER_MISSABLE: DialogueLine[] = [
  { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（你某次醒来，枕边多了一行字——是你的笔迹，却不是你写的：「他们都会死。只有我陪你到最后。」）', side: 'center' },
  { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（这是心魔的低语留下的痕迹。净化支线一旦错过，它便成了常驻的背景噪声，在你每次独处时低响。）', side: 'center' }
]

/** 中档（≈34–67）叙事插话：心魔的低语分支文本，偶发、可错过 */
export const XINMO_TIER_MID: string[] = [
  '主神空间的灯偶尔在你经过时暗一瞬，像有人替你记下了什么不该记的东西。',
  '意志类检定前，你听见自己心跳抢拍——不是害怕，是另一个你在替你演练失败。',
  '赵樱空、零点闲聊时，你偶尔走神：他们说的话，镜中的「你」早说过了。',
  '战棋基因锁爆发时，时停的视界边缘开始发灰——你看见的不只是战场，还有「如果输了的自己」。'
]

/** 高档（≥68）叙事插话：专属结局风险、意志重罚、战棋失控前兆 */
export const XINMO_TIER_HIGH: string[] = [
  '主神空间的镜像不再只是映你——它会先于你做出表情，像在预习你下一秒的反应。',
  '意志检定里，「另一个你」开始替你作答，而它的答案总往最冷的方向偏。',
  '战棋中你分不清瞄准镜里的是敌人，还是队友的背影；时停视界扭曲成漩涡。',
  '若再放任，心魔将不再满足于低语——它会替你接管这只手。这就是「心魔吞噬」坏结局的入口：不是你输了，是你早就不在了。'
]

/**
 * 战棋失控演出（与基因锁第三层 layer3Fueled() 门槛联动）。
 * key = 已点燃的基因锁层；仅 ≥3 有失控演出，因为第三层觉醒前提就是心魔已点燃
 * （geneLock.layer3Fueled：xinmo >= XINMO.lowMax）。心魔未点燃则第三层本就无法觉醒，
 * 故本表不孤立成段，仅在该联动成立、且爆发演出之后浮现。
 */
export const XINMO_COMBAT_BREAK: Record<number, string[]> = {
  3: [
    '第三层点燃的瞬间，心魔与本能交织——你「看见」了战斗的流动，也看见了最省力的杀法。时停视界边缘发灰，你分不清那是预判，还是它替你做的决定。',
    '若心魔已偏重，爆发的那一下，你的准星会自己偏向最近的活物——包括队友。这是失控，不是增益。'
  ],
  4: [
    '第四层让自我与本能融合，也让你更难把「我」和「它」分开。高压下，融合的那道缝会漏——你偶尔会以为某个命令是自己的，其实是它递来的。',
    '失控风险：融合越深，回拨越难；一次误判，可能把队友推进你亲手开的火里。'
  ],
  5: [
    '第五层近乎圣人，也最危险：你几乎能听见盒子外的声音。心魔若在此刻反扑，你会有瞬间分不清「超脱」和「被它带着超脱」。',
    '这不是更稳，是赌注更大——你站得越高，它离你的手越近。'
  ]
}

// ============================================================================
// P-28 · 战斗演出语音（沉浸感补完）
// 解决「点几下选择就进战斗棋盘、没有演出」的体验断层：战棋内各关键 beat
// 浮现玩家内心独白 / 旁白 / 队友对白。文本层在此就位，渲染由引擎在
// GridCombatView 的对应事件钩子消费（派单见 ITERATION_BACKLOG.md [ENGINE]）。
// 纪律：不写死数值/规则；不写"队友死亡"（按惩罚梯度 抹杀>阵亡>轮回，
//       战斗内只到"替你挡下致命一击、倒下"，真实结算归引擎）；不越权改战斗逻辑/UI。
// key = 引擎钩子名（combatEnter / geneLockBreak / protectAlly / allyProtectsYou /
//       allyHurt / playerHurt / rescueAlly / killEnemy / combatWin / combatLose /
//       xinmoInCombat），引擎按 beat 取 DialogueLine[] 逐行浮现。
// ============================================================================

/** 战斗内通用 beat → 演出文本（玩家视角独白 + 旁白）。 */
export const COMBAT_VOICE: Record<string, DialogueLine[]> = {
  // 进入棋盘：承接探索/抉择，避免"突兀落子"
  combatEnter: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（视野收拢成方格。脚下的地面忽然有了重量，空气里每一道气流都成了可计算的线。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '来了。把杂念留在格子外面——这一局，只算活路。', side: 'right' }
  ],
  // 基因锁突破：复用 GENE_LOCK_BREAK_NARRATION 精神，给玩家视角短句
  geneLockBreak: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（有什么在骨头里炸开。不是力量，是「不再犹豫」本身。）', side: 'right' },
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（基因锁又破了一层。你听见自己的心跳从很远的地方传回来——中间隔着那层从前不敢碰的东西。）', side: 'center' }
  ],
  // 你为队友挡下攻击
  protectAlly: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（横移半步，把那道来势挡在身前。）这一下，我替你接了。', side: 'right' }
  ],
  // 队友为你挡下 / 救援
  allyProtectsYou: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（一道身影先于你撞开火线。你听见布料撕裂，和她/他落地时的闷响。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（牙关一紧。）……谁让你挡的。', side: 'right' }
  ],
  // 队友受伤，你的内心独白
  allyHurt: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（血溅到我脸上的时候，时间慢了半拍。不能停。停了就真完了。）', side: 'right' }
  ],
  // 你受伤，内心独白
  playerHurt: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（疼。但疼是好消息——说明我还在这儿，还能动。）', side: 'right' }
  ],
  // 你救起倒下的队友
  rescueAlly: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（把 TA 拖到掩体后，按住伤口。）别睡。我带你出去。', side: 'right' }
  ],
  // 击杀
  killEnemy: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（目标静止。棋盘上少了一格威胁，你多了一瞬喘息。）', side: 'center' }
  ],
  // 战斗胜利
  combatWin: [
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（棋盘重新变回房间。腿有点软，但我们都还站着。）', side: 'right' }
  ],
  // 战斗失败 / 濒死（旁白，不写死）
  combatLose: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（视线边缘开始发白。这一局，你输了——但主神空间从不立刻收走输家。）', side: 'center' }
  ],
  // 战斗中心魔低语（联动 XINMO_COMBAT_BREAK / XINMO_TIER_MID·HIGH；心魔已点燃时浮现）
  xinmoInCombat: [
    { speaker: '心魔', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（开火前它先替你数完了弹道。你分不清那是预判，还是它递来的手。）', side: 'left' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（压下去。现在不是分你我的地方。）', side: 'right' }
  ]
}

/** 单名队友在战斗中的守护/受伤演出。key = 队友 id（同 COMPANION_TALK）。 */
export interface CompanionCombatLines {
  youProtect: DialogueLine[]   // 你为 TA 挡下攻击时，TA 的反应
  protectYou: DialogueLine[]   // TA 为你挡下/救援时，TA 的台词
  hurt: DialogueLine[]         // TA 受伤时，TA 的台词
  sacrifice: DialogueLine[]    // TA 替你挡下致命一击、倒下时
}

export const COMPANION_COMBAT_LINES: Record<string, CompanionCombatLines> = {
  zhao: {
    youProtect: [
      { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '（她侧身避开你挡出的那一下，眉头一皱。）我说过——别挡在我前面。近身的事，交给我。', side: 'left' }
    ],
    protectYou: [
      { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'combat', text: '（她鬼魅般切到你与火线之间，反手一格把你推开。）这一下，记在浣熊市那次上了。', side: 'left' }
    ],
    hurt: [
      { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'combat', text: '（血从肋间渗出来，她却笑了。）没事。还能站，就还能近身。', side: 'left' }
    ],
    sacrifice: [
      { speaker: '赵樱空', portrait: '/assets/avatars/zhao.png', emotion: 'neutral', text: '（她没躲。那一下本该落在你身上。她替你接了，膝盖一软，单膝跪进格子里。）……这次，换我了。', side: 'left' }
    ]
  },
  lingdian: {
    youProtect: [
      { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '（他透过准星看见你替他挡的弹道，指节一紧。）下一枪，我会打在你指的地方。别指错。', side: 'left' }
    ],
    protectYou: [
      { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'calm', text: '（枪声响在你耳边，他站在你和狙点之间。）我只开一枪。这一枪，是替你挡的。', side: 'left' }
    ],
    hurt: [
      { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'neutral', text: '（肩头一沉，他闷哼半声，重新架枪。）没事。手还能扣扳机。', side: 'left' }
    ],
    sacrifice: [
      { speaker: '零点', portrait: '/assets/avatars/lingdian.png', emotion: 'neutral', text: '（他把你按进掩体，自己留在火线那侧。最后一眼从瞄准镜后抬起。）告诉你——我信你站的位置。', side: 'left' }
    ]
  },
  zhanlan: {
    youProtect: [
      { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '（她"看"到你替她挡下的死法，瞳孔一缩。）你……你看得见那道轨迹？谢谢你，又替我压住一次。', side: 'left' }
    ],
    protectYou: [
      { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '（她闭眼，像在"扫"过你周围的死亡可能，把你往安全格推。）我看得见你下一步会怎么死——所以，往这边走。', side: 'left' }
    ],
    hurt: [
      { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '（她按住伤口，指尖发白。）没事，我"看"过更糟的。还能帮你盯着没发生的死法。', side: 'left' }
    ],
    sacrifice: [
      { speaker: '詹岚', portrait: '/assets/avatars/zhanlan.png', emotion: 'neutral', text: '（她没躲开那道她早就"看"见的死法——因为它原本指向你。她轻轻笑了。）我帮你压着的那一下……这次，压的是我自己。', side: 'left' }
    ]
  },
  zhang: {
    youProtect: [
      { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '（你替他挡下尾刺的横扫，他回头，眼里第一次有了慌。）你别——你比我能扛吗！', side: 'left' }
    ],
    protectYou: [
      { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '（一支箭先于你钉进扑来的影子，他挡在你背后。）我说过，我会守住你的后背。怕血，可你在我前面，我就没空怕了。', side: 'left' }
    ],
    hurt: [
      { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '（他捂着划开的臂，弓弦没松。）小伤。只要还能拉满，就还守得住。', side: 'left' }
    ],
    sacrifice: [
      { speaker: '张恒', portrait: '/assets/avatars/zhang.png', emotion: 'neutral', text: '（他没让你去接那一下。弓臂横在你身前，替你断了去路，也断了那一击。）先锋……我接住了。下次的，也交给我。', side: 'left' }
    ]
  },
  chu: {
    youProtect: [
      { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '（你挡下的瞬间，他抬眼，像在重新录入一条数据。）你的存活概率因此上升了 3.7%。理性上，这是划算的。', side: 'left' }
    ],
    protectYou: [
      { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'calm', text: '（他不动声色地移到你与威胁之间，手里的计算没停。）别误会。我评估过，保住你比保住我，对队伍期望收益更高。', side: 'left' }
    ],
    hurt: [
      { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '（他低头看了眼伤处，继续布算。）不影响判断。继续。', side: 'left' }
    ],
    sacrifice: [
      { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '（那一下本该留给"最划算的牺牲位"——他替你站了上去。）我的存活率那一行，原本就是 0.00%。由我接，期望收益最大。别浪费这次交换。', side: 'left' }
    ]
  }
}

// ============================================================================
// P-29 · 首入沉浸感补完（主神空间落地 + 坠入仪式 叙事文本）
// 解决「点 YES → 进主神空间 → 进副本，演出太儿戏、不恐怖、无电影感」：
//   · PrologueView 现有硬代码 BROADCAST 是「教程式任务简报」（"你的第一个任务已选定：生化危机1"），
//     像菜单而非神谕 → 用 PROLOGUE_ARRIVAL 替换（冰冷、占有感、非简报）。
//   · 「坠入副本」这一无限恐怖招牌恐怖 beat 全仓缺失（X-21 投放仪式组件未建）→ 用 DROP_CEREMONY 给文本，待引擎接出。
// 纪律：纯内容层；引擎侧须把 PrologueView 的硬代码 BROADCAST 改为读 PROLOGUE_ARRIVAL，
//       并把 DROP_CEREMONY 接进 X-21 投放仪式序列（派单见 ITERATION_BACKLOG X-21/X-27）；
//       不碰 .vue / UI / start.ink（start.ink 为 storyline 权属）。
// ============================================================================

/** 序章·空荡主神空间的第一次宣判（替代 PrologueView 硬代码 BROADCAST）：占有而非简报。 */
export const PROLOGUE_ARRIVAL: DialogueLine[] = [
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '……你醒了。不，你没有被允许睡过。是我让你「以为」你醒着。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '这片虚空没有墙——因为你不需要墙。你出不去，和有没有门没有关系。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '我选中你，不是因为你特别。是因为你刚好「可以被投掷」。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '下一站，会是一段别人的噩梦。你会在里面醒来，记不起自己怎么来的——那不是失误，是规矩。', side: 'center' },
  { speaker: '主神', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '活下来，你才有机会问我「为什么是你」。死在里面，连这个问题都不会留下。', side: 'center' }
]

/**
 * 坠入仪式 · 叙事脚本（对应 X-21 投放仪式序列组件）。
 * 玩家点「投放」后：黑屏 → 光球脉动特写 → 倒数 → 切白 → 在副本里「醒来」。
 * 本表为「醒来那一刻」的旁白/独白，营造"被掷入他人噩梦、无过渡记忆"的招牌恐怖感。
 * 引擎在白光退去、副本场景首帧时逐行浮现；可配合 AU-10 heartbeat 音。
 */
export const DROP_CEREMONY: DialogueLine[] = [
  { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（白光退去。你听见自己的呼吸，比记忆里快。地板、天花板、空气的味道——全都不认识。）', side: 'center' },
  { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（我想不起是怎么来的。上一秒还在那片虚空，下一秒……已经站在了这里。）', side: 'right' },
  { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（远处有动静。不是欢迎，是某种「活物」察觉了你的存在。你低头看自己的手——还在，至少这一刻还在。）', side: 'center' },
  { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（主神最后一句在脑子里回响："活下来，你才有机会问为什么。"——好。先活。）', side: 'right' }
]

// ============================================================================
// P-29（续）· 副本专属冷开场（SCENARIO_COLD_OPEN）
// 承接 DROP_CEREMONY 的「醒来」之后：按副本 id 给一段专属感官错位——让玩家
// 明确「我不在那片虚空了，我正站在某段别人的噩梦里」。纯氛围、零任务简报、零剧透。
// 引擎在 DROP_CEREMONY 之后、副本场景首帧时按 scenario.id 取 SCENARIO_COLD_OPEN[id] 浮现。
// 覆盖：MISSION_ORDER 14 主线 + SIDE_SCENARIOS 3 支线。键名与 scenarios.ts 完全一致。
// ============================================================================

export const SCENARIO_COLD_OPEN: Record<string, DialogueLine[]> = {
  re: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（空气里有一股铁锈混着腐甜的味道。墙纸在潮气里卷边，远处某处传来金属被慢慢掰弯的呻吟。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这地方曾经有人住。现在住的东西，不睡在床上。）', side: 'right' }
  ],
  juon: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（木质楼梯在脚下咯吱，像有人在你身后同时下楼。空气里那股腐甜，比记忆里任何地方都旧。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这屋子记得每一个死在这里的人。它好像……也记住了我。）', side: 'right' }
  ],
  death: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（你站在一节车厢里，一切正常得可笑——直到你看见自己的倒影，比你慢了半拍才抬头。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（主神说过，死亡会从最寻常处降临。那我现在站的，是不是就是「最寻常处」？）', side: 'right' }
  ],
  alien: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（金属舱壁在呼吸。某种湿冷的东西在暗处的管道里爬行，你听得出它比你更熟悉这条路。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这里没有风，可脊背的汗是凉的。这艘船，早就不属于活人了。）', side: 'right' }
  ],
  jurassic: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（泥土和蕨类的腥气扑面。远处一声低频的吼，震得你脚下的地面先一步读懂了恐惧。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这些不是布景。它们是真的，而且它们饿了。）', side: 'right' }
  ],
  mummy: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（风沙从石缝里钻进来，像有手指在试探你有没有气。墙上的象形文字，眼睛好像跟着你转。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（古城埋了千年，却像刚合上眼在等谁推开这扇门——比如我。）', side: 'right' }
  ],
  re2: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（街道空得过分。玻璃碎了一地，远处有拖行的脚步，节奏不像赶路，像在觅食。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（整座城的人，一夜之间都变成了同一种东西。我得在它们认出「活物」之前，先认出路。）', side: 'right' }
  ],
  alien2: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（殖民地的灯一盏盏自己亮起，又自己灭。通风管深处，有细密的多只脚的摩擦声在靠近。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这里的人本来有几百个。现在能回答我的，只剩墙上的血迹。）', side: 'right' }
  ],
  starship: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（沙地远处隆起一片会移动的黑潮。那不是军队，是一张铺向地平线的嘴。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（子弹打不穿「数量」本身。主神把我丢进这张嘴里，看我能不能吐出来。）', side: 'right' }
  ],
  lotr: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（冷雾裹着古树的气息。你脚边的溪水映出的不是你的脸，是某个更古老的东西掠过。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这片土地比任何副本都老。它不在乎我是谁，只在乎我挡不挡路。）', side: 'right' }
  ],
  transformers: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（天际线在火光里坍塌。钢铁巨人在楼宇间翻身，每一次落地都让「战争」有了重量。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这不是电影。这些铁皮真的会死，也会让我死。）', side: 'right' }
  ],
  dbz: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（纯白的走廊干净得没有影子。尽头有某种「被造出来」的东西，正在等一个能问它问题的人。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（这里静得能听见自己的心跳。可这地方，好像本不该有「人」来。）', side: 'right' }
  ],
  shushan: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（云海在脚下翻涌，山岩悬浮半空。一道剑光擦过耳际——不是警告，是这片天地的呼吸方式。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（修真者的「高维」不是比喻。空气本身，就在用我看不懂的语法写字。）', side: 'right' }
  ],
  final: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（你站在一道边界前。边界这边是所有的「副本」，那边是一行你一直以为是隐喻、其实从未是隐喻的字。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（原来我走过的每一处恐怖，都是同一只盒子的内壁。现在，我摸到边了。）', side: 'right' }
  ],
  maze: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（六面墙在你身后合拢，没有门，没有光，只有你自己的呼吸被弹回来。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（困住我的不是墙。是某个想看我怎么选的人。）', side: 'right' }
  ],
  traiter: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（一间屋，一扇门，另一个「你」坐在对面。TA 笑得和你一模一样，却先一步说出了你没说的话。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（如果门只能出去一个，我得先确定——对面那个，是不是更像「我」。）', side: 'right' }
  ],
  cognito: [
    { speaker: '旁白', portrait: '/assets/bg/lordgod.png', emotion: 'neutral', text: '（桌上摊开的手稿自己改写着字。你一读懂，世界就跟着歪了一寸。）', side: 'center' },
    { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'neutral', text: '（认知一旦被污染，连「我在哪里」都成了可疑的命题。）', side: 'right' }
  ]
}

/**
 * 主神空间流言库（W-21 裁定 · WORLDBIBLE.md §10.2 1:1 转录，P-31 实装）。
 * - 仅转录 world 已落定的 12 条（7 真 T1–T7 / 5 误导 F1–F5），不创作、不删改口径。
 * - `misleading` 仅供数据保真（UI 渲染层不得显示真伪，玩家自行判断）。
 * - `gate` 为可见门槛字符串 token，由 engine 的 X-25 解析；无则常显：
 *   - `outpost`      = 广场前哨入口已可见（T5）
 *   - `otherTeams`   = 「其它队伍」视图已解锁（T6）
 *   - `cleared:re`   = re 已通关（T7）
 *   - `replay`       = 已解锁重温入口（F3）
 *   - `afterTeamBattle` = 首次团战之后（F5）
 * - 飘字不署名、不指向任何已定档人物（§10.2 四）；流言非机制必要提示（§10.2 四）。
 */
export const PLAZA_RUMORS: { text: string; misleading: boolean; gate?: string }[] = [
  // ---- 真（T1–T7）----
  { text: '从副本回来那一下，伤会自己好。广场上没人在这儿死过。', misleading: false },
  { text: '支线剧情别乱花。想把人从修复舱里捞出来，只认它。', misleading: false },
  { text: '基因锁不是练出来的。是被逼到墙角那一下，自己开的。', misleading: false },
  { text: '别指望翻菜单挑关。菜单是给你买东西的，关是主神派给你的。', misleading: false },
  { text: '广场上那些照面，赢了也不算数——它不往前推任何东西。', misleading: false, gate: 'outpost' },
  { text: '有几支队伍你连名字都查不到。不是没记录，是你们没在同一个盒子里撞过。', misleading: false, gate: 'otherTeams' },
  { text: '上一轮有个孤身进洋馆的，出来的时候身边跟了两个人。', misleading: false, gate: 'cleared:re' },
  // ---- 误导（F1–F5，均须有正典明确反面条款，见 §10.2 表）----
  { text: '点数攒够了，死人也能买回来——我见过。', misleading: true },
  { text: '心魔嘛，花钱洗掉就行，跟买属性一个道理。', misleading: true },
  { text: '重温老副本能刷点。刷够了就不用再进新的了。', misleading: true, gate: 'replay' },
  { text: '听说给主神足够多的点，就能自己挑下一关去哪。', misleading: true },
  { text: '有人打完一场团战，队里死掉的那个第二天自己回来了。', misleading: true, gate: 'afterTeamBattle' }
]
