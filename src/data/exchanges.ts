// 主神兑换目录：血统 / 技能 / 道具 / 属性——价格表（双货币）
import type { Bloodline, SkillDef } from '../game/types'

export const BLOODLINES: Bloodline[] = [
  {
    id: 'vampire',
    name: '血族血统',
    desc: '吸食鲜血恢复生命，力量与体质大幅提升，畏惧阳光。',
    cost: { points: 1500, branch: 1 },
    bonus: { str: 20, vit: 25, mag: 10 }
  },
  {
    id: 'alien',
    name: '异形血统',
    desc: '强酸血液、外骨骼与猎杀本能，近身爆发恐怖。',
    cost: { points: 2000, branch: 2 },
    bonus: { str: 30, agi: 20, vit: 15 }
  },
  {
    id: 'demon',
    name: '恶魔血统',
    desc: '召唤业火，精神抗性增强，代价是心魔滋长。',
    cost: { points: 1800, branch: 2 },
    bonus: { mag: 30, spi: 15, str: 10 }
  },
  {
    id: 'telekinesis',
    name: '念动力血统',
    desc: '以念力操控物体与能量，远程压制，精神力暴涨。',
    cost: { points: 1600, branch: 1 },
    bonus: { spi: 35, mag: 15 }
  },
  {
    id: 'elf',
    name: '精灵血统',
    desc: '敏捷与感知超群，弓箭与风之箭天赋。',
    cost: { points: 1200, branch: 1 },
    bonus: { agi: 25, int: 10, spi: 10 }
  }
]

export const SKILLS: SkillDef[] = [
  { id: 'neigong', name: '内力', desc: '运转内力强化肉体与恢复，可外放伤敌。', cost: { points: 600, branch: 0 }, attr: 'vit' },
  { id: 'qinggong', name: '轻功', desc: '身法如风，闪避与位移大幅提升。', cost: { points: 500, branch: 0 }, attr: 'agi' },
  { id: 'bomb', name: '炸弹制作', desc: '制造高爆装置，范围杀伤。', cost: { points: 700, branch: 0 }, attr: 'int' },
  { id: 'aura', name: '光环', desc: '为队友提供增益光环，提升整体战力。', cost: { points: 800, branch: 1 }, attr: 'spi' },
  { id: 'mindlink', name: '心灵链锁', desc: '与队友共享感知与情绪，提升信任与配合。', cost: { points: 900, branch: 1 }, attr: 'spi' },
  { id: 'explosive', name: '爆炸拳', desc: '将能量灌注拳锋，一击崩山。', cost: { points: 1000, branch: 1 }, attr: 'str' }
]

export { ITEMS, findItem } from './items'

export function findBloodline(id: string) {
  return BLOODLINES.find((b) => b.id === id)
}
export function findSkill(id: string) {
  return SKILLS.find((s) => s.id === id)
}
