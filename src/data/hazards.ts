// 地形 / 陷阱：六边形战术战棋的环境反杀要素
import type { HazardKind } from '../game/types'

export interface HazardDef {
  kind: HazardKind
  name: string
  power: number // 伤害 / 减益强度
  desc: string
  // 触发时机：unitEnter（单位移动进入时）| onAttack（被攻击命中相邻时，用于爆炸物）
  trigger: 'enter' | 'adjacentHit'
  consume?: boolean // 触发后是否消失（爆炸物）
  cover?: boolean // 是否提供掩护（处于此格的单位受到伤害降低）
}

export const HAZARDS: Record<HazardKind, HazardDef> = {
  fire: {
    kind: 'fire',
    name: '火场',
    power: 8,
    desc: '踏入火焰的单位每回合受到灼烧。',
    trigger: 'enter'
  },
  barrel: {
    kind: 'barrel',
    name: '爆炸桶',
    power: 26,
    desc: '被攻击或邻近爆炸时引爆，重创周围一圈。',
    trigger: 'adjacentHit',
    consume: true
  },
  acid: {
    kind: 'acid',
    name: '酸液池',
    power: 10,
    desc: '酸液侵蚀护甲，进入者受伤且防御下降。',
    trigger: 'enter'
  },
  cover: {
    kind: 'cover',
    name: '掩体',
    power: 0,
    desc: '提供掩护，处于此格的单位受到伤害降低。',
    trigger: 'enter',
    cover: true
  },

  // ===== 新增地形（美术已交付对应精灵 public/assets/hazards/{kind}.png）=====
  boulder: {
    kind: 'boulder',
    name: '滚石',
    power: 5,
    desc: '松动的滚石碾过，碰撞受伤。',
    trigger: 'enter'
  },
  brazier: {
    kind: 'brazier',
    name: '火盆',
    power: 8,
    desc: '悬吊的火盆，踏入即被灼热舔舐。',
    trigger: 'enter'
  },
  bugbomb: {
    kind: 'bugbomb',
    name: '爆虫囊',
    power: 20,
    desc: '异形爆虫囊，被攻击或邻近爆炸时重创一圈。',
    trigger: 'adjacentHit',
    consume: true
  },
  crate: {
    kind: 'crate',
    name: '集装箱',
    power: 0,
    desc: '集装箱掩体，提供掩护。',
    trigger: 'enter',
    cover: true
  },
  fuelcan: {
    kind: 'fuelcan',
    name: '燃料罐',
    power: 22,
    desc: '燃料罐，被命中即猛烈爆炸。',
    trigger: 'adjacentHit',
    consume: true
  },
  furniture: {
    kind: 'furniture',
    name: '家具',
    power: 0,
    desc: '倾倒的家具，切断怨灵视线、提供掩护。',
    trigger: 'enter',
    cover: true
  },
  lantern: {
    kind: 'lantern',
    name: '吊灯',
    power: 6,
    desc: '坠落的吊灯，砸中即灼烧。',
    trigger: 'enter'
  },
  lava: {
    kind: 'lava',
    name: '熔岩',
    power: 10,
    desc: '炽热熔岩，踏入持续灼烧。',
    trigger: 'enter'
  },
  mirror: {
    kind: 'mirror',
    name: '镜面',
    power: 0,
    desc: '破碎镜面偏折攻击，提供掩护。',
    trigger: 'enter',
    cover: true
  },
  resinsac: {
    kind: 'resinsac',
    name: '树脂爆囊',
    power: 6,
    desc: '粘稠树脂囊，踩破即被粘滞灼伤。',
    trigger: 'enter'
  },
  ridge: {
    kind: 'ridge',
    name: '岩脊',
    power: 0,
    desc: '嶙峋岩脊，构成交叉火力掩体。',
    trigger: 'enter',
    cover: true
  },
  rubble: {
    kind: 'rubble',
    name: '瓦砾',
    power: 4,
    desc: '散落瓦砾，绊倒受伤。',
    trigger: 'enter'
  },
  statue: {
    kind: 'statue',
    name: '石俑',
    power: 0,
    desc: '残破石俑，提供掩护。',
    trigger: 'enter',
    cover: true
  },
  urn: {
    kind: 'urn',
    name: '圣甲虫瓮',
    power: 18,
    desc: '封印圣甲虫的瓮，击中即爆裂。',
    trigger: 'adjacentHit',
    consume: true
  },
  vent: {
    kind: 'vent',
    name: '通风口',
    power: 3,
    desc: '喷涌的气流，轻微推挤与擦伤。',
    trigger: 'enter'
  },
  wreck: {
    kind: 'wreck',
    name: '废弃车辆',
    power: 22,
    desc: '锈蚀的废弃车辆，被命中即爆炸。',
    trigger: 'adjacentHit',
    consume: true
  }
}

// 为某个副本/战斗生成地形布置（offset 列/行坐标，7x6 棋盘）
// 确定性布局，保证可重复与平衡：中场散布陷阱，玩家半场提供掩体
export function defaultHazards(): Array<{ col: number; row: number; kind: HazardKind }> {
  return [
    { col: 2, row: 1, kind: 'fire' },
    { col: 5, row: 1, kind: 'barrel' },
    { col: 3, row: 2, kind: 'acid' },
    { col: 1, row: 3, kind: 'barrel' },
    { col: 4, row: 3, kind: 'fire' },
    { col: 0, row: 4, kind: 'cover' },
    { col: 5, row: 4, kind: 'cover' },
    { col: 3, row: 5, kind: 'cover' }
  ]
}

// 副本签名地形：让六边形战场呼应各自的空间（"用空间讲述故事"）
// 仅用既有四种地形，靠布局差异区分：洋馆封锁(火+桶+掩体) / 异形酸巢(酸液隘口) /
// 侏罗纪开阔(集装箱掩体) / 神鬼(火把+虫瓮+俑像) / 追踪者燃城(满场火) / 星河岩脊 / 魔戒熔岩。
// 注意避开出生格：玩家(1,5)、队友(0,4)(2,5)(0,5)、敌人(5,0)(3,1)(6,1)(4,0)。
/** A-PROPSKIN：`skin` 为副本专属道具皮肤 id（可选）。
 *  渲染侧取 `/assets/hazards/{skin}.png`，缺图自动回退到
 *  `/assets/hazards/{kind}.png`，再回退 SVG 矢量图标。
 *  皮肤只改外观，机制/数值仍取 HAZARDS[kind] —— 零平衡风险。 */
export type HazardLayout = { col: number; row: number; kind: HazardKind; skin?: string }

export const SCENARIO_HAZARDS: Record<string, HazardLayout[]> = {
  // 生化危机·洋馆：东侧火线、中央大厅爆炸桶、接待台后掩体、实验室酸溢
  re: [
    { col: 5, row: 1, kind: 'fire' },
    { col: 6, row: 0, kind: 'fire' },
    { col: 4, row: 1, kind: 'fire' },
    { col: 3, row: 2, kind: 'barrel', skin: 'fuelcan' },
    { col: 4, row: 2, kind: 'barrel', skin: 'fuelcan' },
    { col: 1, row: 4, kind: 'cover', skin: 'furniture' },
    { col: 2, row: 4, kind: 'cover', skin: 'crate' },
    { col: 2, row: 1, kind: 'acid' },
    { col: 3, row: 0, kind: 'lantern' },
    { col: 0, row: 2, kind: 'furniture' }
  ],
  // 咒怨：家具即掩体（切断怨灵视线），仅一盏吊灯可作爆发点——留白即是逃生空间
  juon: [
    { col: 2, row: 2, kind: 'cover', skin: 'furniture' },
    { col: 3, row: 3, kind: 'cover', skin: 'mirror' },
    { col: 4, row: 1, kind: 'cover', skin: 'furniture' },
    { col: 1, row: 3, kind: 'cover', skin: 'mirror' },
    { col: 5, row: 1, kind: 'barrel', skin: 'lantern' },
    { col: 2, row: 4, kind: 'furniture' }
  ],
  // 死神来了：无战斗；仅作 ambush 兜底——空旷庭院，几乎无陷阱
  death: [
    { col: 1, row: 4, kind: 'cover', skin: 'furniture' },
    { col: 4, row: 1, kind: 'cover', skin: 'wreck' }
  ],
  // 异形·巢穴：顶滴酸液 + Explosive 卵囊 + 通风管掩体（垂直酸巢）
  alien: [
    { col: 2, row: 1, kind: 'acid' },
    { col: 4, row: 1, kind: 'acid' },
    { col: 3, row: 2, kind: 'acid' },
    { col: 6, row: 0, kind: 'barrel', skin: 'resinsac' },
    { col: 5, row: 1, kind: 'barrel', skin: 'resinsac' },
    { col: 0, row: 4, kind: 'cover', skin: 'vent' },
    { col: 4, row: 2, kind: 'resinsac' },
    { col: 1, row: 2, kind: 'resinsac' }
  ],
  // 侏罗纪：开阔地与集装箱掩体、燃料罐，留出包抄通道
  jurassic: [
    { col: 1, row: 4, kind: 'cover', skin: 'crate' },
    { col: 2, row: 4, kind: 'cover', skin: 'crate' },
    { col: 4, row: 2, kind: 'cover', skin: 'wreck' },
    { col: 5, row: 4, kind: 'cover', skin: 'crate' },
    { col: 2, row: 1, kind: 'barrel', skin: 'fuelcan' },
    { col: 4, row: 1, kind: 'barrel', skin: 'fuelcan' },
    { col: 1, row: 2, kind: 'crate' }
  ],
  // 神鬼传奇：火把(火) + 圣甲虫瓮(爆炸桶) + 俑像(掩体)
  mummy: [
    { col: 2, row: 1, kind: 'fire', skin: 'brazier' },
    { col: 4, row: 1, kind: 'fire', skin: 'brazier' },
    { col: 2, row: 2, kind: 'cover', skin: 'statue' },
    { col: 4, row: 2, kind: 'cover', skin: 'statue' },
    { col: 5, row: 1, kind: 'barrel', skin: 'urn' },
    { col: 1, row: 3, kind: 'barrel', skin: 'urn' },
    { col: 3, row: 3, kind: 'urn' },
    { col: 1, row: 2, kind: 'statue' }
  ],
  // 生化危机2·追踪者：满场燃烧瓦砾 + 废弃车辆掩体
  re2: [
    { col: 2, row: 1, kind: 'fire', skin: 'rubble' },
    { col: 4, row: 1, kind: 'fire' },
    { col: 5, row: 1, kind: 'fire', skin: 'rubble' },
    { col: 3, row: 2, kind: 'fire' },
    { col: 1, row: 3, kind: 'barrel', skin: 'fuelcan' },
    { col: 3, row: 3, kind: 'barrel', skin: 'wreck' },
    { col: 0, row: 4, kind: 'cover', skin: 'wreck' },
    { col: 5, row: 4, kind: 'cover', skin: 'wreck' },
    { col: 4, row: 3, kind: 'fuelcan' },
    { col: 2, row: 3, kind: 'wreck' }
  ],
  // 异形2·女王：卵场(酸液) + 树脂爆囊(爆炸桶) + 通风管掩体
  alien2: [
    { col: 2, row: 2, kind: 'acid' },
    { col: 3, row: 2, kind: 'acid' },
    { col: 4, row: 2, kind: 'acid' },
    { col: 5, row: 1, kind: 'barrel', skin: 'resinsac' },
    { col: 1, row: 3, kind: 'barrel', skin: 'resinsac' },
    { col: 0, row: 4, kind: 'cover', skin: 'vent' },
    { col: 2, row: 1, kind: 'resinsac' }
  ],
  // 星河战队·虫潮：岩脊掩体(交叉火力) + 爆虫罐（团战若走标准棋盘亦适用）
  starship: [
    { col: 2, row: 0, kind: 'cover', skin: 'ridge' },
    { col: 2, row: 1, kind: 'cover', skin: 'ridge' },
    { col: 1, row: 4, kind: 'cover', skin: 'ridge' },
    { col: 5, row: 1, kind: 'barrel', skin: 'bugbomb' },
    { col: 1, row: 3, kind: 'barrel', skin: 'bugbomb' },
    { col: 3, row: 0, kind: 'ridge' }
  ],
  // 魔戒·末日火山：熔岩(火)主导 + 窄崖岩掩体 + 滚石(爆炸桶)
  lotr: [
    { col: 2, row: 2, kind: 'fire', skin: 'lava' },
    { col: 4, row: 2, kind: 'fire', skin: 'lava' },
    { col: 5, row: 1, kind: 'fire', skin: 'lava' },
    { col: 3, row: 2, kind: 'fire', skin: 'lava' },
    { col: 1, row: 4, kind: 'cover', skin: 'ridge' },
    { col: 3, row: 3, kind: 'barrel', skin: 'boulder' },
    { col: 4, row: 3, kind: 'lava' },
    { col: 2, row: 3, kind: 'ridge' },
    { col: 5, row: 2, kind: 'lava' }
  ],

  // 变形金刚·赛博坦废墟：废铁场(爆炸车辆) + 燃料罐(爆炸) + 金属脊掩体 + 松动废铁(滚石)
  transformers: [
    { col: 2, row: 0, kind: 'wreck' },
    { col: 4, row: 1, kind: 'fuelcan' },
    { col: 5, row: 2, kind: 'wreck' },
    { col: 1, row: 2, kind: 'ridge' },
    { col: 3, row: 3, kind: 'crate' },
    { col: 5, row: 3, kind: 'fuelcan' },
    { col: 4, row: 4, kind: 'ridge' },
    { col: 6, row: 2, kind: 'boulder' }
  ],
  // 龙珠·天下武道会 / 赛亚人：滚石隘口 + 瓦砾 + 岩脊交叉掩体 + 武道石像 + 竞技火盆
  dbz: [
    { col: 2, row: 0, kind: 'boulder' },
    { col: 4, row: 1, kind: 'boulder' },
    { col: 1, row: 2, kind: 'rubble' },
    { col: 3, row: 2, kind: 'ridge' },
    { col: 5, row: 2, kind: 'statue' },
    { col: 2, row: 3, kind: 'brazier' },
    { col: 4, row: 4, kind: 'statue' },
    { col: 6, row: 3, kind: 'rubble' }
  ],
  // 蜀山·二次飞升：岩脊(山势) + 仙山石俑掩体 + 滚石 + 镜湖偏折(镜面阵法)
  shushan: [
    { col: 2, row: 0, kind: 'ridge' },
    { col: 4, row: 1, kind: 'ridge' },
    { col: 1, row: 2, kind: 'statue' },
    { col: 3, row: 2, kind: 'boulder' },
    { col: 5, row: 2, kind: 'mirror' },
    { col: 2, row: 3, kind: 'rubble' },
    { col: 5, row: 3, kind: 'mirror' },
    { col: 4, row: 4, kind: 'statue' }
  ],
  // 终章·终局战场：熔岩主导 + 废铁/燃料(爆炸) + 岩脊石俑掩体 + 滚石瓦砾，密度拉满
  final: [
    { col: 2, row: 0, kind: 'lava' },
    { col: 4, row: 1, kind: 'wreck' },
    { col: 5, row: 1, kind: 'lava' },
    { col: 1, row: 2, kind: 'ridge' },
    { col: 3, row: 2, kind: 'fuelcan' },
    { col: 5, row: 2, kind: 'statue' },
    { col: 2, row: 3, kind: 'boulder' },
    { col: 4, row: 3, kind: 'rubble' },
    { col: 6, row: 3, kind: 'wreck' },
    { col: 1, row: 3, kind: 'lava' },
    { col: 3, row: 4, kind: 'fuelcan' },
    { col: 5, row: 4, kind: 'ridge' },
    { col: 3, row: 3, kind: 'bugbomb' }
  ],
  // 规则系·迷宫：镜面迷宫(镜面) + 岩脊掩体 + 石像 + 滚石 + 瓦砾，空间叙事呼应「路径试炼」
  maze: [
    { col: 2, row: 0, kind: 'mirror' },
    { col: 4, row: 1, kind: 'ridge' },
    { col: 1, row: 2, kind: 'statue' },
    { col: 3, row: 2, kind: 'boulder' },
    { col: 5, row: 2, kind: 'mirror' },
    { col: 2, row: 3, kind: 'rubble' },
    { col: 4, row: 3, kind: 'ridge' },
    { col: 5, row: 4, kind: 'statue' }
  ],
  // 规则系·博弈(叛徒)：集装箱/家具掩体 + 心象镜面 + 石像，呼应「信任与背叛」主题
  traiter: [
    { col: 2, row: 0, kind: 'crate' },
    { col: 4, row: 1, kind: 'mirror' },
    { col: 1, row: 2, kind: 'furniture' },
    { col: 3, row: 2, kind: 'statue' },
    { col: 5, row: 2, kind: 'ridge' },
    { col: 2, row: 3, kind: 'mirror' },
    { col: 4, row: 3, kind: 'crate' },
    { col: 5, row: 4, kind: 'furniture' }
  ],
  // 规则系·认知：镜面(镜像自我) + 吊灯 + 通风口 + 滚石 + 岩脊，呼应「心智试炼」
  cognito: [
    { col: 2, row: 0, kind: 'mirror' },
    { col: 4, row: 1, kind: 'lantern' },
    { col: 1, row: 2, kind: 'vent' },
    { col: 3, row: 2, kind: 'boulder' },
    { col: 5, row: 2, kind: 'mirror' },
    { col: 2, row: 3, kind: 'ridge' },
    { col: 4, row: 3, kind: 'lantern' },
    { col: 5, row: 4, kind: 'vent' }
  ]
}
