// 制造工坊：主神造物功能——消耗点数/支线制造随从（生化人/机器人）
import type { Companion, Attributes } from './types'

function attrs(a: Partial<Attributes>): Attributes {
  return { str: 10, int: 10, agi: 10, vit: 10, spi: 10, mag: 10, ...a }
}

export interface ManufactureOption {
  id: string
  name: string
  desc: string
  cost: { points: number; branch: number }
  // 纳戒材料需求：造物须消耗对应材料（WORLDBIBLE §264 材料经济设计）。
  materials?: { id: string; qty: number }[]
  build: () => Companion
}

export const MANUFACTURES: ManufactureOption[] = [
  {
    id: 'biochem',
    name: '生化人护卫',
    desc: '主神以基因技术培育的无情战士，忠诚恒定，怯于自保。',
    cost: { points: 600, branch: 0 },
    materials: [{ id: 'mat_bio', qty: 2 }],
    build: () => ({
      id: 'biochem_' + Math.floor(Math.random() * 9999),
      name: '生化人 · 单位',
      archetype: '生化造物',
      attributes: attrs({ str: 16, agi: 12, vit: 14 }),
      loyalty: 100,
      trust: 50,
      alive: true,
      personality: '没有自我，只执行指令。',
      traits: ['绝对服从', '无恐惧', '可被牺牲']
    })
  },
  {
    id: 'robot',
    name: '战斗机器人',
    desc: '全金属躯壳与火力平台，适合正面火力压制。',
    cost: { points: 900, branch: 1 },
    materials: [{ id: 'mat_core', qty: 1 }, { id: 'mat_soul', qty: 1 }],
    build: () => ({
      id: 'robot_' + Math.floor(Math.random() * 9999),
      name: '机器人 · 铁卫',
      archetype: '机械造物',
      attributes: attrs({ str: 20, int: 14, agi: 8 }),
      loyalty: 100,
      trust: 60,
      alive: true,
      personality: '逻辑驱动的战斗单元。',
      traits: ['火力平台', '无心智', '护甲厚重']
    })
  }
]

export function findManufacture(id: string) {
  return MANUFACTURES.find((m) => m.id === id)
}
