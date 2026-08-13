// 数值配置：所有阈值/成本集中在此，逻辑只读配置，改数值不动代码
import type { Attributes, AttrLabel } from '../game/types'

export const ATTR_LABELS: AttrLabel = {
  str: '力量',
  int: '智力',
  agi: '敏捷',
  vit: '体质',
  spi: '精神',
  mag: '魔力'
}

export const BASE_ATTRS: Attributes = {
  str: 12,
  int: 12,
  agi: 12,
  vit: 12,
  spi: 12,
  mag: 12
}

export const ATTR_BUY_COST = 120 // 每 +1 属性消耗的奖励点
export const MAX_ATTR = 100

export const GENE_LOCK = {
  maxLevel: 5,
  // 绝境压力 stress(0-100) 越高，突破概率越大
  baseChancePerStress: 0.0045,
  bonusPerLevel: 0.12,
  // 心魔抗性加成（effectiveWill 中的 geneLockBonus），索引 = 基因锁层数；第五层近乎免疫心魔诱惑（§2.6）
  xinmoResist: [0, 3, 7, 12, 18, 25]
}

// 心魔（Inner Demon）状态量：0-100，与 danger 同层级，**不是第七维属性**（WORLDBIBLE §2.6 / 红线11）。
// 三档后果阈值（语义档位，§2.6 第3节）+ 涨落增量 + 净化代价（净化必须含非货币代价，禁止奖励点直接清零）。
export const XINMO = {
  // 心魔「点燃线」（A-27：原名 lowMax 只写了其中一面，导致同一常量被两个相反方向解读而易误用）——
  //   下方向 `xinmo < 34`：低档「暗涌」，意志检定无惩罚（`xinmoTier` / `xinmoPenalty`）；
  //   上方向 `xinmo >= 34`：心魔已点燃，方够格作基因锁第三层的燃料（`layer3Fueled`）、方浮现队友低语（`social`）。
  // 取「阈值」而非「某档上限」命名，从任一方向读语义都成立。
  fuelThreshold: 34,
  highMin: 68, // >= 68 高：专属坏结局风险、意志重罚、战棋失控
  // —— 涨（滋长）增量 ——
  growOnCheckFail: 8, // 意志类（spi）检定失败（§2.6 第4节：低于阈值则失败并可能叠加 xinmo）
  growOnAllyDown: 12, // 队友永久阵亡（羁绊撕裂）
  growOnEraseChoice: 10, // 抹杀 NPC 的冷酷抉择（effects 含 'erased'）
  growOnLayer3: 15, // 突破基因锁第三层（点燃心魔）
  demonBloodlineDrain: 6, // 恶魔血统持续滋长（每次进入副本注入一次）
  zhaoPassive: 4, // 赵樱空在队被动 +（每次进入副本注入一次）
  // —— 落（净化）代价（必须含非货币代价，§2.6 落 + 红线11：禁止奖励点直接清零）——
  purifyBranchCost: 1, // 净化支线消耗 1 支线剧情
  purifyDrop: 25, // 净化支线回落的心魔量（直面抉择 + 支线，由调用方保证抉择已发生）
  bondTrustRelief: 1 // 羁绊共处：每点信任提升回落的心魔量（小幅，内容侧调用）
}

// 属性检定：score = 属性*4 + 1d100*0.5；score>=difficulty 即成功（详见 survival.ts）
export const CHECK = {
  easy: 40,
  normal: 60,
  hard: 80,
  extreme: 95
}

// 战斗结算奖励分层（WORLDBIBLE §4.5/§4.7「前哨 vs 正战」）——
// 前哨 = 广场的「团战·恶魔队」「复制体战」，正典允许反复打，但只有**首胜**是试炼、给全额；
// 复胜只折算线索性微额，且**不再产支线剧情**（§1.3 支线剧情来源不含前哨，它是复活队友的唯一货币）。
// 副本内的正战（`teamBattleVs` 末节点）奖励一律由 `scenario.reward` 单源发放，不在战斗结算里另计。
// ⚠️ 前哨首胜 `branch` 三档恒为 0（W-14 红线「任何战斗不产支线剧情」+ §1.3/§5.5：支线剧情是复活队友唯一货币，前哨不得稀释）。
// 老板裁定（2026-08-13 12:35）：零化首胜 branch、points 不变；若日后确需前哨给支线剧情，须由 [LEVEL] 在副本侧 sideTask 单源定义，绝不从前哨战斗结算发。
export const OUTPOST_BATTLE = {
  demon: { points: 2000, branch: 0 },
  clone: { points: 500, branch: 0 },
  realteam: { points: 1500, branch: 0 },
  repeatPointsRate: 0.1, // 复胜保留的奖励点比例
  repeatBranch: 0 // 复胜的支线剧情产出
}

export const DEMON_TEAM_NAME = '恶魔队'
export const STARTING_POINTS = 500
export const STARTING_BRANCH = 1
export const STARTING_HP = 100
