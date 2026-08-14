// 《无限恐怖》世界观真相源（游戏内容池）
// 仅作结构化数据，供兑换/副本/团战/酒吧情报取数，不依赖任何 UI。

// ===== 队伍（主神空间的"盒子"按方位/大陆划分）=====
export interface LoreTeam {
  id: string
  name: string
  role: string
  desc: string
  members: string[]
}

// 中洲队：玩家所属
export const ZHONGZHOU_TEAM: LoreTeam = {
  id: 'zhongzhou',
  name: '中洲队',
  role: '主角团队（玩家所属）',
  desc: '轮回者郑吒所属的主神空间队伍，以羁绊与绝境突破著称。',
  members: ['郑吒', '楚轩', '赵樱空', '张恒', '零点', '王侠', '詹岚', '齐腾一', '李萧毅', '铭烟薇', '程啸', '萧宏律', '罗甘道', '林俊天', '刘郁', '霸王']
}

// 其它已知队伍（对手 / 背景）
export const OTHER_TEAMS: LoreTeam[] = [
  {
    id: 'demon',
    name: '恶魔队',
    role: '中洲队的黑暗镜像',
    desc: '平行盒子宇宙中的心魔具象化队伍，成员皆为中洲队的负面特质放大版。团战宿敌。',
    members: ['复制体郑吒', '复制体楚轩', '复制体赵樱空', '复制体张恒', '复制体零点']
  },
  {
    id: 'tianshen',
    name: '天神队',
    role: '公认最强队',
    desc: '基因锁与血统近乎完美的精英队伍，终局舞台的主宰者。',
    members: ['宋天', '亚当', '罗应龙', '涅磐', '昊天']
  },
  {
    id: 'nanyanzhou',
    name: '南炎洲队',
    role: '强队 · 智将宿敌',
    desc: '以智将尼奥斯为核心，曾收编木乃伊副本的伊莫顿。',
    members: ['尼奥斯', '伊莫顿', '火系法师']
  },
  {
    id: 'beibingzhou',
    name: '北冰洲队',
    role: '背景强队',
    desc: '寒地作战见长的轮回队伍。',
    members: ['雪娜', '冰系操控者']
  },
  { id: 'dongmei', name: '东美洲队', role: '背景队', desc: '团战常客之一。', members: ['未知'] },
  { id: 'ximei', name: '西美洲队', role: '背景队', desc: '团战常客之一。', members: ['未知'] },
  { id: 'senzhou', name: '森洲队', role: '背景队', desc: '丛林作战见长的队伍。', members: ['未知'] },
  { id: 'yinzhou', name: '印洲队', role: '首支被团战歼灭', desc: '中洲队首场团战对手，含湿婆系成员。', members: ['湿婆系成员', '复制体单位'] },
  { id: 'feizhou', name: '非洲队', role: '背景队', desc: '主神空间中的一支轮回队伍。', members: ['未知'] }
]

// 所有队伍扁平表（供其它模块遍历）
export const ALL_TEAMS: LoreTeam[] = [ZHONGZHOU_TEAM, ...OTHER_TEAMS]

// ===== 核心人物 =====
export interface LoreChar {
  id: string
  team: string
  name: string
  role: string
  note: string
  quote?: string // 与玩家对峙 / 闲聊时的代表台词（镜像回廊 demon 五镜，X-28）
}

// 中洲队核心成员
export const ZHONGZHOU_CHARS: LoreChar[] = [
  { id: 'zhengzha', team: 'zhongzhou', name: '郑吒', role: '队长 / 基因锁主力 / 世界观内传奇 · 中洲队前辈', note: '世界观内传奇、中洲队前辈；异形·恶魔混血 + 内力，绝境突破担当。' },
  { id: 'chuxuan', team: 'zhongzhou', name: '楚轩', role: '智将 / 零情绪', note: '基因锁4，后期揭示为恶魔队复制体。' },
  { id: 'zhaoyingkong', team: 'zhongzhou', name: '赵樱空', role: '刺客', note: '刺客世家，近战爆发，心魔重。' },
  { id: 'zhangheng', team: 'zhongzhou', name: '张恒', role: '弓手 / 精灵血统', note: '风之箭远程，与铭烟薇的恋情线。' },
  { id: 'lingdian', team: 'zhongzhou', name: '零点', role: '狙击手', note: '高斯步枪，冷静寡言。' },
  { id: 'wangxia', team: 'zhongzhou', name: '王侠', role: '爆破专家', note: '军人出身，炸弹控场。' },
  { id: 'zhanlan', team: 'zhongzhou', name: '詹岚', role: '精神力侦察', note: '精神力扫描，队内情报眼。' },
  { id: 'qitengyi', team: 'zhongzhou', name: '齐腾一', role: '学者 / 盗墓', note: '智囊型，知识广博。' },
  { id: 'lixiaoyi', team: 'zhongzhou', name: '李萧毅', role: '发明家', note: '机械改造与道具工程。' },
  { id: 'mingyanwei', team: 'zhongzhou', name: '铭烟薇', role: '弓手', note: '张恒恋人，远程输出。' },
  { id: 'chengxiao', team: 'zhongzhou', name: '程啸', role: '医生 / 治疗', note: '搞笑缓冲担当，医疗核心。' },
  { id: 'xiaohonglv', team: 'zhongzhou', name: '萧宏律', role: '少年军师', note: '基因锁策略派。' },
  { id: 'luogandao', team: 'zhongzhou', name: '罗甘道', role: '机甲驾驶', note: '后期加入，驾驶系。' },
  { id: 'linjuntian', team: 'zhongzhou', name: '林俊天', role: '成员', note: '后期少年成员。' },
  { id: 'liuyu', team: 'zhongzhou', name: '刘郁', role: '成员', note: '后期少年成员。' },
  { id: 'bawang', team: 'zhongzhou', name: '霸王', role: '早期猛将', note: '近战，中期阵亡，经典催泪。' }
]

// 恶魔队镜像（中洲的负面版）
export const DEMON_CHARS: LoreChar[] = [
  { id: 'd_zhengzha', team: 'demon', name: '复制体郑吒', role: '镜像队长', note: '郑吒的负面特质放大版，更冷酷嗜杀。', quote: '力量不需要理由。你们每一次犹豫，都是在替我们磨刀。' },
  { id: 'd_chuxuan', team: 'demon', name: '复制体楚轩', role: '镜像智将', note: '楚轩的复制体，算计更深。', quote: '最优解从来只有一个。我们只是比你先承认了这一点。' },
  { id: 'd_zhaoyingkong', team: 'demon', name: '复制体赵樱空', role: '镜像刺客', note: '心魔更重的刺客。', quote: '影子不会怕黑。你缩在同伴身后时，我们已经习惯独自走进去。' },
  { id: 'd_zhangheng', team: 'demon', name: '复制体张恒', role: '镜像弓手', note: '失去软弱的弓手。', quote: '软弱是射不中目标时的借口。我们把它扔了，所以箭不会再偏。' },
  { id: 'd_lingdian', team: 'demon', name: '复制体零点', role: '镜像狙击', note: '无情的狙击机器。', quote: '扣下扳机之前，我不会去想谁在准星里。想，就慢了。' }
]

// 其它队代表（用于酒吧幻影 NPC / 团战情报）
export const OTHER_TEAM_REPS: { id: string; team: string; name: string; portrait?: string; desc: string; intelCost: number; hint: string }[] = [
  { id: 'rep_nioss', team: 'nanyanzhou', name: '尼奥斯（幻影）', desc: '南炎洲队智将，楚轩的宿敌。', intelCost: 200, hint: '「团战的胜负不在武力，而在谁先算清对方的心魔。中洲队的楚轩……是我唯一的对手。」' },
  { id: 'rep_imhotep', team: 'nanyanzhou', name: '伊莫顿（幻影）', desc: '被南炎洲队收编的木乃伊祭司。', intelCost: 150, hint: '「亡灵的诅咒能撕开血肉，却撕不开命运。下一座副本，小心会动的土地。」' },
  { id: 'rep_songtian', team: 'tianshen', name: '宋天（幻影）', desc: '天神队领袖，基因锁5的圣人血统。', intelCost: 400, hint: '「你们中洲队还太嫩。基因锁第五层不是靠拼命，而是靠「理解」——理解这盒子宇宙的本质。」' },
  { id: 'rep_luoyinglong', team: 'tianshen', name: '罗应龙（幻影）', desc: '天神队的蜀山修真者。', intelCost: 350, hint: '「修真与科技本是一体。蜀山一役，你们会明白什么叫「高维」的碾压。」' },
  { id: 'rep_shiva', team: 'yinzhou', name: '湿婆系成员（幻影）', desc: '印洲队残存的神性单位。', intelCost: 120, hint: '「星河战场的虫群……那只是开胃菜。真正的团战，是恶魔队。」' }
]

// 队伍成员独立人设（对手队伍的"队员画像"，团战前可见；天神/南炎洲已细化，其余为占位）
export interface LoreMember {
  id: string
  team: string
  name: string
  role: string
  personality: string
  archetype: 'intel' | 'bruiser' | 'cultivation' | 'tech' | 'balanced'
  quote: string // 与玩家对峙 / 闲聊时的代表台词
}

export const TEAM_MEMBERS: LoreMember[] = [
  // 天神队（公认最强）
  { id: 't_songtian', team: 'tianshen', name: '宋天', role: '队长', personality: '冷峻自信，信奉力量即真理', archetype: 'cultivation', quote: '你们中洲队还太嫩。第五层不是靠拼命，而是靠「理解」——理解这盒子宇宙的本质。' },
  { id: 't_adam', team: 'tianshen', name: '亚当', role: '智将', personality: '无情的棋手，视队友为棋子', archetype: 'intel', quote: '队伍只是通往终局的筹码。你的楚轩，迟早会明白这一点。' },
  { id: 't_luoyinglong', team: 'tianshen', name: '罗应龙', role: '修真者', personality: '清傲，执着于大道', archetype: 'cultivation', quote: '修真与科技本是一体。蜀山一役，你们会明白什么叫「高维」的碾压。' },
  { id: 't_niepan', team: 'tianshen', name: '涅磐', role: '圣位', personality: '近乎神性，无喜无悲', archetype: 'cultivation', quote: '……（它只是静静注视着你，仿佛在看一只蝼蚁。）' },
  { id: 't_haotian', team: 'tianshen', name: '昊天', role: '战将', personality: '好战，享受碾压', archetype: 'bruiser', quote: '别让智将们废话了——手底下见真章。' },
  // 南炎洲队（智将宿敌）
  { id: 'n_nios', team: 'nanyanzhou', name: '尼奥斯', role: '智将', personality: '沉静如水的谋士，楚轩的宿敌', archetype: 'intel', quote: '团战的胜负不在武力，而在谁先算清对方的心魔。中洲队的楚轩……是我唯一的对手。' },
  { id: 'n_imhotep', team: 'nanyanzhou', name: '伊莫顿', role: '亡灵祭司', personality: '怨毒而忠诚，护主至上', archetype: 'cultivation', quote: '亡灵的诅咒能撕开血肉，却撕不开命运。下一座副本，小心会动的土地。' },
  { id: 'n_firemage', team: 'nanyanzhou', name: '火系法师', role: '元素炮台', personality: '暴躁，信任火焰', archetype: 'tech', quote: '在我的火墙面前，效率是最无用的词汇。' },
  // 印洲队（首支被团战歼灭；P-24 交付最小人设，W-19 裁定二 (b)，强度弱于天神/恶魔队）
  { id: 'y_shiva', team: 'yinzhou', name: '湿婆系成员', role: '神性单位', personality: '焚世之炎与重生的权柄，视战场为神祇试炼的沙盘。', archetype: 'cultivation', quote: '星河战场的虫群？那只是开胃菜。真正的团战，是恶魔队——你们迟早会遇上的。' },
  // 北冰洲队（寒地强队；P-24 交付最小人设，W-19 裁定二 (b)，强度弱于天神/恶魔队）
  { id: 'b_xuena', team: 'beibingzhou', name: '雪娜', role: '冰系操控者', personality: '冷峻沉静，学会冻住自己的一部分以熬过风暴。', archetype: 'tech', quote: '主神空间的冷，比北极的风更不讲道理。我们学会的不是赢，是冻住自己的一部分，等风暴过去。' },
  { id: 'b_ice', team: 'beibingzhou', name: '冰系操控者', role: '冰系操控者', personality: '出手克制，尚未到需要中洲队全力应对的地步。', archetype: 'tech', quote: '别紧张。我们不是来决战的——你还没走到需要我们出全力的地方。' }
]

export function membersOf(teamId: string): LoreMember[] {
  return TEAM_MEMBERS.filter((m) => m.team === teamId)
}

// 指定队伍对应的"主题电影副本"（团战节点升级为"指定电影里的指定团战"）
// 注：demon→transformers 已据 WORLDBIBLE §4.6 接入正典，但 transformers 副本本身尚未实装（P-05 卡 W-04）。
// 该映射为声明式数据，不进 MISSION_ORDER；OtherTeamsView 会在副本实装后自动改走 enterScenario，
// 实装前回退到 startTeamBattleVs 保证恶魔队团战仍可触发（见 launchTeamBattle 的存在性守卫）。
export const TEAM_MOVIE: Record<string, string> = {
  yinzhou: 'starship', // 星河战队 → 印洲队
  tianshen: 'lotr', // 魔戒 → 天神队
  demon: 'transformers' // 变形金刚 → 恶魔队（核心高潮团战）
}

// 基因锁突破台词（按层 1→5，索引 0→4），供 geneLock.ts 在绝境突破时引用
export const GENE_LOCK_FLAVOR: string[] = [
  '基因锁第一层解锁——肌肉纤维超频，痛觉被压制，身体爆发出野兽般的蛮力。',
  '基因锁第二层解锁——神经反应骤然加速，视野中的时间仿佛变慢，你能看清每一道飞来的弹轨。',
  '基因锁第三层解锁——潜意识的恐惧被点燃，心魔与本能交织，你开始「看见」战斗的流动。',
  '基因锁第四层解锁——自我与本能彻底融合，你不再只是「使用」身体，而是「成为」它。',
  '基因锁第五层解锁——超越人类界限，触及圣人遗留的「盒子宇宙」真相，你已是另一种存在。'
]

// ===== 恐怖片 / 支线副本（按出场顺序）=====
export interface LoreDungeon {
  id: string
  title: string
  order: number
  type: string
  sideTask?: string
  note: string
}

export const DUNGEONS: LoreDungeon[] = [
  { id: 're', title: '生化危机1', order: 1, type: '副本', sideTask: '带回 T 病毒样本', note: '郑吒初入，脑波广告 → 主神空间。' },
  { id: 'alien', title: '异形1', order: 2, type: '副本', sideTask: '活体带回异形样本', note: '伽椰子前的最早 Boss 体验。' },
  { id: 'juon', title: '咒怨', order: 3, type: '副本', sideTask: '安抚伽椰子的怨念', note: '伽椰子，经典心理恐怖。' },
  { id: 'jurassic', title: '侏罗纪公园', order: 4, type: '副本', sideTask: '获取恐龙基因', note: '异形巢穴原型。' },
  { id: 'mummy', title: '神鬼传奇 / 木乃伊', order: 5, type: '副本', sideTask: '夺取亡灵黑经', note: '伊莫顿，收编安苏娜。' },
  { id: 'final_destination', title: '死神来了', order: 6, type: '副本', sideTask: '逆转死亡规律', note: '规则系 / 支线剧情典范。' },
  { id: 're2', title: '生化危机2', order: 7, type: '副本', sideTask: '救出幸存者', note: '代号维罗妮卡。' },
  { id: 'alien2', title: '异形2', order: 8, type: '副本', sideTask: '保护新生宿主', note: 'Aliens，团战前哨。' },
  { id: 're3', title: '生化危机3 / 复仇女神', order: 9, type: '副本', sideTask: '摧毁追踪者', note: 'Nemesis 追击。' },
  { id: 'starship', title: '星河战队', order: 10, type: '团战', sideTask: '歼灭虫巢', note: '团战 vs 印洲队。' },
  { id: 'lotr', title: '魔戒', order: 11, type: '团战', sideTask: '护送魔戒', note: '大规模团战舞台。' },
  { id: 'transformers', title: '变形金刚', order: 12, type: '团战', sideTask: '摧毁火种源', note: '团战 vs 恶魔队（核心高潮）。' },
  { id: 'dbz', title: '龙珠', order: 13, type: '团战', sideTask: '集齐龙珠', note: '恶魔队内部场景。' },
  { id: 'terminator', title: '终结者', order: 14, type: '副本', sideTask: '保护约翰', note: '已吸收进 transformers（按 story.ts fd513d1 口径，不单独实装）。' },
  { id: 'nightmare', title: '猛鬼街', order: 15, type: '副本', sideTask: '唤醒弗莱迪', note: '已吸收进 transformers（按 story.ts fd513d1 口径，不单独实装）。' },
  { id: 'shushan', title: '蜀山 / 修真界', order: 16, type: '团战', sideTask: '问鼎修真', note: '终局 vs 天神队。' },
  { id: 'final', title: '最终战 / 洪荒圣人层', order: 17, type: '团战', sideTask: '超脱盒子', note: '终局 BOSS 层（鸿钧等）。' }
]

// 关键血统摘要（与 exchanges.BLOODLINES 对应，供其它界面快速取名）
export const BLOODLINE_SUMMARY = [
  { id: 'vampire', name: '血族血统' },
  { id: 'alien', name: '异形血统' },
  { id: 'demon', name: '恶魔血统' },
  { id: 'telekinesis', name: '念动力血统' },
  { id: 'elf', name: '精灵血统' }
]

// 随机休整事件（主神空间闲笔）
export interface RandomEvent {
  text: string
  effect?: { kind: string; value?: number }
}
export const RANDOM_EVENTS: RandomEvent[] = [
  { text: '主神空间的灯光忽然暗了一瞬，仿佛有谁在窥视你的记忆。' },
  { text: '你在广场角落捡到一枚陌生的齿轮，触感冰凉。' },
  { text: '远处传来不属于任何已知队友的低语——是另一个盒子的回声。' },
  { text: '训练区的重力忽然紊乱，你踉跄了一下，却莫名觉得韧带更坚韧了。', effect: { kind: 'attr', value: 0 } }
]
