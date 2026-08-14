// 纳戒物品目录（主神空间"真相源"之一）
// 与 data/exchanges.ts 的 ITEMS 合并为单一权威目录；exchanges 仅做 re-export。
import type { ItemDef, ItemInstance } from '../game/types'

let _seq = 0
// 生成背包实例（带唯一 id，便于 Vue key 与数量管理）
export function makeInstance(defId: string, qty = 1): ItemInstance {
  return { defId, qty, uid: `it_${Date.now().toString(36)}_${(_seq++).toString(36)}` }
}

export const ITEMS: ItemDef[] = [
  // ===== 武器（装备类，不直接消耗）=====
  { id: 'gauss', name: '高斯步枪', desc: '电磁加速弹丸，无视多数护甲，远程高伤。', cost: { points: 800, branch: 0 }, effect: '远程高伤', category: 'weapon', rarity: 'epic', combatUsable: false, icon: '/assets/items/gauss.png' },
  { id: 'skateboard', name: '绿魔滑板', desc: '反重力悬浮滑板，高速机动与闪避。', cost: { points: 600, branch: 0 }, effect: '机动+闪避', category: 'weapon', rarity: 'rare', combatUsable: false, icon: '/assets/items/skateboard.png' },
  { id: 'mg3', name: 'MG3 通用机枪', desc: '高射速弹幕，压制一片区域。', cost: { points: 900, branch: 1 }, effect: '压制', category: 'weapon', rarity: 'epic', combatUsable: false, icon: '/assets/items/mg3.png' },
  { id: 'lightsword', name: '激光剑', desc: '高温切割，近身破甲利器。', cost: { points: 700, branch: 1 }, effect: '近战破甲', category: 'weapon', rarity: 'rare', combatUsable: false, icon: '/assets/items/lightsword.png' },

  // ===== 消耗品（可在战斗中使用）=====
  { id: 'medkit', name: '军用医疗包', desc: '立即恢复 60 点生命。', cost: { points: 250, branch: 0 }, effect: '治疗', category: 'consumable', rarity: 'common', combatUsable: true, effectKind: 'heal', value: 60, stack: true, icon: '/assets/items/medkit.png' },
  { id: 'stim', name: '肾上腺素针', desc: '恢复 30 点生命，并短暂提升神经反应。', cost: { points: 300, branch: 0 }, effect: '治疗+敏捷', category: 'consumable', rarity: 'common', combatUsable: true, effectKind: 'heal', value: 30, stack: true, icon: '/assets/items/stim.png' },
  { id: 'antidote', name: '解毒剂', desc: '清除毒素与腐蚀 debuff，恢复 20 点生命。', cost: { points: 200, branch: 0 }, effect: '净化', category: 'consumable', rarity: 'common', combatUsable: true, effectKind: 'heal', value: 20, stack: true, icon: '/assets/items/antidote.png' },
  { id: 'cross', name: '重生十字章', desc: '死亡时自动复活一次（每副本限一次）。', cost: { points: 1500, branch: 2 }, effect: '复活', category: 'consumable', rarity: 'legendary', combatUsable: true, effectKind: 'revive', value: 50, stack: false, icon: '/assets/items/cross.png' },

  // ===== 血统药剂（注入改变血统）=====
  { id: 'serum_alien', name: '异形基因液', desc: '注入异形血统：强酸血液、外骨骼与猎杀本能。', cost: { points: 2000, branch: 2 }, effect: '异形血统', category: 'serum', rarity: 'epic', combatUsable: false, bloodlineId: 'alien', icon: '/assets/items/serum_alien.png' },
  { id: 'serum_vampire', name: '血族之血', desc: '注入血族血统：噬血恢复，力量体质大涨。', cost: { points: 1500, branch: 1 }, effect: '血族血统', category: 'serum', rarity: 'epic', combatUsable: false, bloodlineId: 'vampire', icon: '/assets/items/serum_vampire.png' },
  { id: 'serum_elf', name: '精灵之泉', desc: '注入精灵血统：敏捷与感知超群，弓箭天赋。', cost: { points: 1200, branch: 1 }, effect: '精灵血统', category: 'serum', rarity: 'rare', combatUsable: false, bloodlineId: 'elf', icon: '/assets/items/serum_elf.png' },
  { id: 'serum_demon', name: '恶魔原血', desc: '注入恶魔血统：召唤业火，精神抗性增强（心魔滋长）。', cost: { points: 1800, branch: 2 }, effect: '恶魔血统', category: 'serum', rarity: 'epic', combatUsable: false, bloodlineId: 'demon', icon: '/assets/items/serum_demon.png' },

  // ===== 技能媒介 =====
  { id: 'book_neigong', name: '内力心法', desc: '习得内力：强化肉体与恢复，可外放伤敌。', cost: { points: 600, branch: 0 }, effect: '内力', category: 'skillbook', rarity: 'rare', combatUsable: false, learnSkill: 'neigong', icon: '/assets/items/book_neigong.png' },
  { id: 'book_bomb', name: '炸弹制作手册', desc: '习得炸弹制作：制造高爆装置，范围杀伤。', cost: { points: 700, branch: 0 }, effect: '炸弹', category: 'skillbook', rarity: 'rare', combatUsable: false, learnSkill: 'bomb', icon: '/assets/items/book_bomb.png' },
  { id: 'book_qinggong', name: '轻功秘籍', desc: '习得轻功：身法如风，闪避与位移提升。', cost: { points: 500, branch: 0 }, effect: '轻功', category: 'skillbook', rarity: 'rare', combatUsable: false, learnSkill: 'qinggong', icon: '/assets/items/book_qinggong.png' },

  // ===== 制造材料（喂给制造工坊）=====
  { id: 'mat_bio', name: '生化人零件', desc: '拼装生化人随从的躯体部件。', cost: { points: 300, branch: 0 }, effect: '材料', category: 'material', rarity: 'common', combatUsable: false, stack: true, icon: '/assets/items/mat_bio.png' },
  { id: 'mat_core', name: '机器人核心', desc: '制造工坊造随从的关键动力核心。', cost: { points: 400, branch: 0 }, effect: '材料', category: 'material', rarity: 'common', combatUsable: false, stack: true, icon: '/assets/items/mat_core.png' },
  { id: 'mat_soul', name: '灵魂碎片', desc: '赋予造物自我意识的稀有材料。', cost: { points: 600, branch: 1 }, effect: '材料', category: 'material', rarity: 'rare', combatUsable: false, stack: true, icon: '/assets/items/mat_soul.png' },

  // ===== 剧情 / 限定物 =====
  { id: 'ring', name: '纳戒', desc: '储物戒指，随身携带大量物资（即你的背包本体）。', cost: { points: 300, branch: 0 }, effect: '仓储', category: 'quest', rarity: 'rare', combatUsable: false, icon: '/assets/items/ring.png' },
  { id: 'sample_vial', name: '异形样本瓶', desc: '从巢穴带回的酸液样本，可换取研究情报。', cost: { points: 0, branch: 0 }, effect: '样本', category: 'quest', rarity: 'rare', combatUsable: false, icon: '/assets/items/sample_vial.png' },
  { id: 'imhotep_shard', name: '伊莫顿残片', desc: '木乃伊副本带回的诅咒碎片，蕴含亡灵之力。', cost: { points: 0, branch: 0 }, effect: '亡灵', category: 'quest', rarity: 'epic', combatUsable: false, icon: '/assets/items/imhotep_shard.png' }
]

export function findItem(id: string): ItemDef | undefined {
  return ITEMS.find((i) => i.id === id)
}
