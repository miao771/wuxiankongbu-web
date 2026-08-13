// 社交系统：羁绊 / 信任 / 背叛 / 心魔
import type { Companion } from './types'
import { XINMO } from '../data/balance'

export function adjustLoyalty(c: Companion, delta: number) {
  c.loyalty = Math.max(0, Math.min(100, c.loyalty + delta))
}
export function adjustTrust(c: Companion, delta: number) {
  c.trust = Math.max(0, Math.min(100, c.trust + delta))
}

// 高压力 + 低忠诚 => 可能背叛
export function maybeBetray(c: Companion, stress: number): boolean {
  const risk = ((100 - c.loyalty) / 100) * (stress / 100) * 0.6
  return Math.random() < risk
}

// 心魔事件：与数值引擎 xinmo 同源（A-25 闭合双真相源）。
// 心魔未点燃（xinmo < XINMO.fuelThreshold）时不出现低语风味；
// 点燃后概率随心魔值升高而放大，恶魔血统队友为易感放大项（仍为概率修饰，非独立真相源）。
export function maybeInnerDemon(c: Companion, xinmo: number): string | null {
  if (!Number.isFinite(xinmo) || xinmo < XINMO.fuelThreshold) return null
  const amplify = c.bloodline?.includes('恶魔') ? 1.8 : 1
  const weight = ((xinmo - XINMO.fuelThreshold) / (100 - XINMO.fuelThreshold)) * 0.6 * amplify
  if (Math.random() < weight) {
    return `${c.name} 的眼中闪过一抹猩红——心魔在低语：「抛弃他们，你才能活。」`
  }
  return null
}
