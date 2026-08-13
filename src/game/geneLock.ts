// 基因锁：1->5 层，靠绝境压力(stress 0-100)触发突破
import { GENE_LOCK, XINMO } from '../data/balance'
import { GENE_LOCK_FLAVOR } from '../data/lore'

export interface UnlockResult {
  unlocked: boolean
  newLevel?: number
  reason?: string
  flavor?: string
}

// 心魔抗性加成（effectiveWill 中的 geneLockBonus）：随层数提升，第五层近乎免疫心魔诱惑（§2.6）
export function geneLockBonus(level: number): number {
  const arr = GENE_LOCK.xinmoResist
  return arr[Math.max(0, Math.min(arr.length - 1, level))] ?? 0
}

// 第三层觉醒前提：心魔需已「点燃」（中档以上，>= XINMO.fuelThreshold）。心魔是第三层的燃料（§2.6 第4节 / 红线）。
// xinmo 缺省 / 非有限值（旧档缺字段，A-20）一律视为未点燃（保守拦截），调用方必须显式传入 player.xinmo 才能放开门槛。
function layer3Fueled(xinmo?: number): boolean {
  return Number.isFinite(xinmo) && (xinmo as number) >= XINMO.fuelThreshold
}

export function tryUnlockGeneLock(currentLevel: number, stress: number, xinmo?: number): UnlockResult {
  if (currentLevel >= GENE_LOCK.maxLevel) {
    return { unlocked: false, reason: '已触及基因锁顶层' }
  }
  const chance =
    GENE_LOCK.baseChancePerStress * stress + currentLevel * GENE_LOCK.bonusPerLevel * 0.1
  const roll = Math.random()
  if (roll < Math.min(0.95, chance)) {
    const newLevel = currentLevel + 1
    // 第三层需心魔已点燃：绝境压力够了，但「燃料」不足——不消耗本次突破
    if (newLevel === 3 && !layer3Fueled(xinmo)) {
      return { unlocked: false, reason: '心魔尚未被点燃，第三层无从觉醒' }
    }
    return {
      unlocked: true,
      newLevel,
      flavor: GENE_LOCK_FLAVOR[newLevel - 1] ?? '基因锁突破。'
    }
  }
  return { unlocked: false, reason: '心魔未至临界点' }
}

// 根据当前 hp 比例估算“绝境压力”
export function stressFromHp(hp: number, maxHp: number): number {
  const ratio = Math.max(0, hp) / Math.max(1, maxHp)
  return Math.round((1 - ratio) * 100)
}
