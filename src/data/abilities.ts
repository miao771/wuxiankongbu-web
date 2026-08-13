// 六边形战术战棋的技能 kit：基础近战 + 各血统专属能力
// 每个战场单位从这批定义里取 abilities id 列表（见 combatGame.ts 的单位生成）
import type { Ability } from '../game/types'

export const ABILITIES: Record<string, Ability> = {
  // —— 基础（所有轮回者可用）——
  strike: {
    id: 'strike',
    name: '奋力一击',
    kind: 'attack',
    range: 1,
    power: 16,
    desc: '近身重击，造成物理伤害。',
    targeting: 'enemy',
    bloodline: 'base'
  },
  rifle: {
    id: 'rifle',
    name: '高斯点射',
    kind: 'ranged',
    range: 4,
    power: 18,
    desc: '远程电磁弹丸，命中远格敌人。',
    targeting: 'enemy',
    bloodline: 'base'
  },
  guard: {
    id: 'guard',
    name: '凝神戒备',
    kind: 'buff',
    range: 0,
    power: 6,
    desc: '进入防御姿态，本回合减伤。',
    targeting: 'self',
    bloodline: 'base'
  },
  medkit: {
    id: 'medkit',
    name: '战地医疗',
    kind: 'heal',
    range: 1,
    power: 20,
    desc: '为相邻单位（含自身）恢复生命。',
    targeting: 'ally',
    bloodline: 'base'
  },

  // —— 异形血统：酸液与强韧 ——
  acid: {
    id: 'acid',
    name: '强酸喷吐',
    kind: 'ranged',
    range: 3,
    power: 22,
    desc: '腐蚀性能量，无视部分护甲。',
    targeting: 'enemy',
    bloodline: 'alien'
  },
  // —— 吸血鬼血统：撕咬吸血 ——
  vampire: {
    id: 'vampire',
    name: '鲜血饥渴',
    kind: 'attack',
    range: 1,
    power: 24,
    desc: '撕咬敌人，造成伤害并回复自身生命。',
    targeting: 'enemy',
    bloodline: 'vampire'
  },
  // —— 恶魔血统：业火范围 ——
  hellfire: {
    id: 'hellfire',
    name: '业火焚身',
    kind: 'aoe',
    range: 2,
    power: 20,
    desc: '在目标格引爆业火，灼烧周围一圈敌人。',
    targeting: 'tile',
    bloodline: 'demon'
  },
  // —— 念动力血统：震退 ——
  telekinesis: {
    id: 'telekinesis',
    name: '念力震退',
    kind: 'push',
    range: 3,
    power: 2,
    desc: '以念力将敌人推开，可撞入陷阱或深渊。',
    targeting: 'enemy',
    bloodline: 'telekinesis'
  },
  // —— 神族血统：圣裁 ——
  smite: {
    id: 'smite',
    name: '圣裁',
    kind: 'attack',
    range: 2,
    power: 26,
    desc: '降下圣光裁决，重创敌人。',
    targeting: 'enemy',
    bloodline: 'elf'
  },
  // —— 内力：斩击与回春 ——
  neigong: {
    id: 'neigong',
    name: '内力斩',
    kind: 'attack',
    range: 1,
    power: 22,
    desc: '以深厚内力劈出刀罡。',
    targeting: 'enemy',
    bloodline: 'neigong'
  },

  // —— Boss 专属威胁技（差异化、可预测的"可读危险"，让战棋从比大小变 puzzle）——
  lineCannon: {
    id: 'lineCannon',
    name: '轨道炮击',
    kind: 'line',
    range: 4,
    power: 26,
    desc: '锁定一道射线，开战前亮出整条火线——站上去就被轰穿，走出射线即安全。',
    targeting: 'tile',
    bloodline: 'tyrant'
  },
  chargeStomp: {
    id: 'chargeStomp',
    name: '践踏震爆',
    kind: 'aoe',
    range: 1,
    power: 30,
    desc: '蓄力后踏碎脚下，冲击波灼烧周围一圈——走出范围即安全。',
    targeting: 'tile',
    bloodline: 'tyrant'
  },

  // —— 各 Boss 主题化威胁技（复用 line/aoe 机制，让 telegraph 可读、可躲）——
  acidLine: {
    id: 'acidLine',
    name: '酸液射线',
    kind: 'line',
    range: 3,
    power: 22,
    desc: '异形喷吐一道酸液射线，开战前亮出整条火线——站上去即被腐蚀。',
    targeting: 'tile',
    bloodline: 'alien'
  },
  railLine: {
    id: 'railLine',
    name: '轨道电磁',
    kind: 'line',
    range: 4,
    power: 24,
    desc: '追踪者肩炮锁定一道电磁射线，沿线贯穿——走出射线即安全。',
    targeting: 'tile',
    bloodline: 'nemesis'
  },
  wailBurst: {
    id: 'wailBurst',
    name: '怨灵尖啸',
    kind: 'aoe',
    range: 1,
    power: 24,
    desc: '伽椰子爆发怨念冲击波，灼烧周围一圈——走出范围即安全。',
    targeting: 'tile',
    bloodline: 'kayako'
  },
  raptorLunge: {
    id: 'raptorLunge',
    name: '扑杀突进',
    kind: 'line',
    range: 3,
    power: 20,
    desc: '迅猛龙沿一条直线扑杀，亮出突进轨迹——错开一线即免伤。',
    targeting: 'tile',
    bloodline: 'raptor'
  },

  // —— 木乃伊 Boss：黄沙与圣甲虫（替代复用的恶魔业火，消除串味）——
  sandBurst: {
    id: 'sandBurst',
    name: '黄沙噬骨',
    kind: 'aoe',
    range: 1,
    power: 24,
    desc: '不朽祭司卷起裹挟圣甲虫的黄沙，噬咬周围一圈——走出范围即安全。',
    targeting: 'tile',
    bloodline: 'mummy'
  }
}

// 依据血统返回该单位的技能 id 列表
export function kitForBloodline(bloodline?: string): string[] {
  const base = ['strike', 'rifle', 'guard', 'medkit']
  if (!bloodline) return base
  const map: Record<string, string[]> = {
    alien: ['strike', 'acid', 'guard', 'medkit'],
    vampire: ['vampire', 'strike', 'guard', 'medkit'],
    demon: ['strike', 'hellfire', 'guard', 'medkit'],
    telekinesis: ['telekinesis', 'strike', 'guard', 'medkit'],
    elf: ['smite', 'rifle', 'guard', 'medkit'],
    neigong: ['neigong', 'strike', 'guard', 'medkit']
  }
  return map[bloodline] ?? base
}
