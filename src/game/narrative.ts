// 自研叙事引擎：节点图 + 条件分支 + flag + 多结局，绑定玩家状态
// 设计贴近 ink 的能力（变量/条件/选择/flag/结局），但用纯 TS 实现，免外部编译器依赖。
import type { StoryNode, DialogueChoice, Effect, PlayerState, Companion, Outcome } from './types'
import { STORY } from '../data/story'
import { tryUnlockGeneLock, stressFromHp } from './geneLock'

export interface StoryCtx {
  player: PlayerState
  squad: Companion[]
  flags: Record<string, boolean>
  outcome?: Outcome // 叙事触发的结局（erased/dead），由 StoryView 回传给 PlayerStore 导向结算
}

// 把对话/剧情里的效果施加到运行时上下文（不依赖 Scenario，故只处理通用种类）
export function applyStoryEffects(effects: Effect[] | undefined, ctx: StoryCtx) {
  const p = ctx.player
  for (const e of effects ?? []) {
    switch (e.kind) {
      case 'points':
        p.rewardPoints += e.value ?? 0
        break
      case 'branch':
        p.branchPoints += e.value ?? 0
        break
      case 'attr':
        if (e.attr) p.attributes[e.attr] = Math.min(100, p.attributes[e.attr] + (e.value ?? 0))
        break
      case 'geneLock': {
        const r = tryUnlockGeneLock(p.geneLock, stressFromHp(p.hp, p.maxHp), p.xinmo)
        if (r.unlocked) p.geneLock = r.newLevel!
        break
      }
      case 'loyalty':
        ctx.squad.forEach((c) => (c.loyalty = Math.max(0, Math.min(100, c.loyalty + (e.value ?? 0)))))
        break
      case 'erased':
        ctx.outcome = 'erased'
        break
      case 'dead':
        ctx.outcome = 'dead'
        break
      case 'message':
        break
    }
  }
}

export class StoryRunner {
  nodeId: string
  ctx: StoryCtx
  ended = false
  endingText?: string

  constructor(startId: string, ctx: StoryCtx) {
    this.nodeId = startId
    this.ctx = ctx
    this.enterNode(startId)
  }

  current(): StoryNode {
    return STORY[this.nodeId]
  }

  availableChoices(): DialogueChoice[] {
    const n = this.current()
    if (!n) return []
    return (n.choices ?? []).filter((c) => !c.cond || c.cond(this.ctx.player))
  }

  private enterNode(id: string) {
    this.nodeId = id
    const n = STORY[id]
    // 缺失节点 → 立即安全终局，避免 A-11 类软锁与 current().lines 崩溃（A-57）
    if (!n) {
      this.ended = true
      return
    }
    if (n.onEnter) applyStoryEffects(n.onEnter, this.ctx)
    if (n.ending) {
      this.ended = true
      this.endingText = n.ending
    }
  }

  choose(i: number) {
    if (this.ended) return
    const choices = this.availableChoices()
    const c = choices[i]
    if (!c) return
    if (c.effects) applyStoryEffects(c.effects, this.ctx)
    if (c.setFlags) c.setFlags.forEach((f) => (this.ctx.flags[f] = true))
    if (c.next) {
      // 目标节点缺失 → 安全终局，防止停留在原节点无限循环（A-11 类软锁）
      if (STORY[c.next]) this.enterNode(c.next)
      else this.ended = true
    }
  }

  // 是否仍停留在无结局的普通节点（可继续选择）
  canContinue(): boolean {
    return !this.ended && !!this.current()?.choices?.length
  }
}
