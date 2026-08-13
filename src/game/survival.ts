// 属性检定：score = 属性*4 + 1d100*0.5；score >= difficulty 即成功
// 提高属性权重、缩小随机摆动，使属性成长对检定结果有实质影响（原 属性*2+d100 随机性主导）
import type { AttrKey } from './types'

export function d100(): number {
  return Math.floor(Math.random() * 100) + 1
}

export interface CheckResult {
  success: boolean
  roll: number
  score: number
  margin: number
}

export function attrCheck(value: number, difficulty: number): CheckResult {
  const roll = d100()
  const score = Math.round(value * 4 + roll * 0.5)
  const margin = score - difficulty
  return { success: score >= difficulty, roll, score, margin }
}

export function attrLabelSafe(player: { attributes: Record<AttrKey, number> }, key: AttrKey): number {
  return player.attributes[key] ?? 0
}
