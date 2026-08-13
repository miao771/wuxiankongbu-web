// 队友模板：AI 生成的轮回者人设（名字/性格/初始属性偏向）
// 头像路径对应 public/assets/avatars/*.png（由 AI 生图生成）
import type { Companion, Attributes } from '../game/types'

function attrs(a: Partial<Attributes>): Attributes {
  return { str: 10, int: 10, agi: 10, vit: 10, spi: 10, mag: 10, ...a }
}

export const COMPANION_TEMPLATES: Companion[] = [
  {
    id: 'chu',
    name: '楚轩',
    archetype: '智将 · 绝对理性',
    avatar: '/assets/avatars/chu.png',
    attributes: attrs({ int: 28, spi: 18, mag: 14 }),
    bloodline: '念动力血统',
    loyalty: 70,
    trust: 65,
    alive: true,
    personality: '冷静到近乎冷漠，以最优解为唯一准则，曾主动剥离情感以消除误判。',
    traits: ['战术大师', '零情绪波动', '为大局可牺牲个体']
  },
  {
    id: 'zhao',
    name: '赵樱空',
    archetype: '刺客 · 念动恶魔',
    avatar: '/assets/avatars/zhao.png',
    attributes: attrs({ agi: 26, str: 18, mag: 12 }),
    bloodline: '恶魔血统',
    loyalty: 60,
    trust: 55,
    alive: true,
    personality: '寡言而锐利，背负家族宿命，对“弱者”既轻蔑又保护。',
    traits: ['近身刺杀', '高敏', '心魔偏重']
  },
  {
    id: 'zhang',
    name: '张恒',
    archetype: '弓手 · 精灵',
    avatar: '/assets/avatars/zhang.png',
    attributes: attrs({ agi: 24, int: 14, spi: 12 }),
    bloodline: '精灵血统',
    loyalty: 80,
    trust: 70,
    alive: true,
    personality: '温柔怯懦却极度重情，为所爱之人能爆发出惊人勇气。',
    traits: ['远程精准', '风之箭', '易犹豫']
  },
  {
    id: 'lingdian',
    name: '零点',
    archetype: '狙击手 · 高斯步枪',
    avatar: '/assets/avatars/zhang.png',
    attributes: attrs({ agi: 22, int: 16, spi: 12 }),
    loyalty: 65,
    trust: 60,
    alive: true,
    personality: '冷峻寡言的退役特种兵，高斯步枪在手百步穿杨，重情却不善表达。',
    traits: ['远程精准', '冷静', '护短']
  },
  {
    id: 'zhanlan',
    name: '詹岚',
    archetype: '精神力侦察 · 情报眼',
    avatar: '/assets/avatars/player.png',
    attributes: attrs({ spi: 20, int: 16, mag: 12 }),
    loyalty: 70,
    trust: 65,
    alive: true,
    personality: '开朗敏锐的女孩，精神力可远程扫描，是队伍的信息中枢与情感润滑剂。',
    traits: ['精神扫描', '情报', '鼓舞']
  }
]

// 按 id 取队友模板的深拷贝（收编时推入 squad，避免共享引用）
export function findCompanionTemplate(id: string): Companion | undefined {
  const t = COMPANION_TEMPLATES.find((c) => c.id === id)
  if (!t) return undefined
  return { ...t, attributes: { ...t.attributes }, traits: [...t.traits] }
}

// 玩家默认形象
export const PLAYER_AVATAR = '/assets/avatars/player.png'
