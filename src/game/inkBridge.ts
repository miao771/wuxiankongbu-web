// ink 叙事运行时桥接（OSS：inkjs）
// .ink 源码以 ?raw 方式导入，浏览器端用 inkjs/full 的 Compiler 现场编译，免构建步骤。
// 约定：
//   台词标签 —— # speaker: 楚轩   # portrait: chu   # emotion: angry   # side: right
//   外部函数 —— EXTERNAL award(points, branch) / setFlag(name) / damage(n) / geneCheck()
//   结局     —— # ending: erased | dead | survive（无则视为普通结束）
import { Compiler, Story } from 'inkjs/full'
import type { DialogueLine, Emotion, Outcome, PlayerState } from './types'
import { isReplayRun } from './coreLoop'
import { portrait } from '../data/portraits'

export interface InkChoice {
  index: number
  label: string
}

export interface InkHost {
  player: PlayerState
  onAward?: (points: number, branch: number) => void
  onFlag?: (name: string) => void
  onDamage?: (n: number) => void
  onAttr?: (key: string, n: number) => void
  onLog?: (text: string) => void
}

// # ending: 标签白名单（A-06）：作者笔误写成 survived/deadd 之类变体时，
// 不能让未知字符串透传成 Outcome 下游静默按「继续」处理。仅收下三个正典值。
const VALID_OUTCOMES: Outcome[] = ['survive', 'dead', 'erased']

// 立绘统一走注册表 portrait(id, emotion)（含 FALLBACK 链，未知 id 落到玩家中立态），
// 不再用固定白名单 —— 见 A-08：旧 PORTRAITS 手维护白名单覆盖不全，未命中时把 key
// 当图片 URL 用会导致 404 破图。任意 pKey 都经注册表解析，自带 fallback。
function parseTags(tags: string[] | null): Record<string, string> {
  const out: Record<string, string> = {}
  for (const t of tags ?? []) {
    const i = t.indexOf(':')
    if (i > 0) out[t.slice(0, i).trim()] = t.slice(i + 1).trim()
    else out[t.trim()] = 'true'
  }
  return out
}

export class InkRunner {
  story: Story
  lines: DialogueLine[] = []
  choices: InkChoice[] = []
  ended = false
  endingText = ''
  outcome?: Outcome

  constructor(source: string, private host: InkHost) {
    this.story = new Compiler(source).Compile()
    this.bindExternals()
    this.pushPlayerVars()
    this.advance()
  }

  private bindExternals() {
    const s = this.story
    const bind = (name: string, fn: (...args: never[]) => unknown) => {
      try {
        s.BindExternalFunction(name, fn as (...a: unknown[]) => unknown, false)
      } catch {
        /* 该 .ink 未声明此 EXTERNAL，忽略 */
      }
    }
    bind('award', ((points: number, branch: number) => {
      let pts = Number(points) || 0
      let br = Number(branch) || 0
      // 重温幂等（A-02）：已通关副本的再次投放不重复发放货币。
      // 宿主（StoryView）只是把回调直接加到 player 上，没有幂等键，故在此统一掐掉正向发放；
      // 负值（剧情代价）不受影响。
      if (isReplayRun(this.host.player)) {
        if (pts > 0) pts = 0
        if (br > 0) br = 0
        if (pts === 0 && br === 0) {
          this.host.onLog?.('【重温】此段剧情的酬劳早已结清，不再发放。')
          return 0
        }
      }
      this.host.onAward?.(pts, br)
      return 0
    }) as never)
    bind('setFlag', ((name: string) => {
      this.host.onFlag?.(String(name))
      return 0
    }) as never)
    bind('damage', ((n: number) => {
      this.host.onDamage?.(Number(n) || 0)
      return 0
    }) as never)
    bind('gainAttr', ((keyName: string, n: number) => {
      this.host.onAttr?.(String(keyName), Number(n) || 0)
      return 0
    }) as never)
    bind('geneCheck', (() => this.host.player.geneLock) as never)
  }

  // 把玩家状态写进 ink 变量，供 {geneLock >= 3: ...} 之类的条件分支使用
  private pushPlayerVars() {
    const p = this.host.player
    const vars: Record<string, string | number> = {
      geneLock: p.geneLock,
      rewardPoints: p.rewardPoints,
      branchPoints: p.branchPoints,
      cycles: p.cycles,
      hp: p.hp,
      bloodline: p.bloodline ?? '',
      playerName: p.name,
      strAttr: p.attributes.str,
      intAttr: p.attributes.int,
      agiAttr: p.attributes.agi,
      vitAttr: p.attributes.vit,
      spiAttr: p.attributes.spi,
      magAttr: p.attributes.mag
    }
    for (const [k, v] of Object.entries(vars)) {
      try {
        this.story.variablesState.$(k, v)
      } catch {
        /* 脚本未声明该变量 */
      }
    }
  }

  // 推进到下一个选择点（或结束），收集这一段的所有台词
  advance() {
    this.lines = []
    while (this.story.canContinue) {
      const text = this.story.Continue()?.trim() ?? ''
      const tags = parseTags(this.story.currentTags)
      if (tags.ending) {
        const raw = tags.ending
        if (VALID_OUTCOMES.includes(raw as Outcome)) {
          this.outcome = raw as Outcome
        } else {
          console.warn(
            `[inkBridge] 非法 # ending: 标签值 "${raw}" —— 仅接受 survive|dead|erased，已忽略该结局判定。`
          )
        }
      }
      if (tags.log) this.host.onLog?.(tags.log)
      if (!text) continue
      const pKey = tags.portrait
      this.lines.push({
        speaker: tags.speaker ?? '',
        portrait: pKey ? portrait(pKey, (tags.emotion as Emotion) ?? 'neutral') : undefined,
        emotion: (tags.emotion as Emotion) ?? undefined,
        text,
        side: (tags.side as 'left' | 'right' | 'center') ?? undefined
      })
    }
    this.choices = this.story.currentChoices.map((c, i) => ({ index: i, label: c.text }))
    if (this.choices.length === 0 && !this.story.canContinue) {
      this.ended = true
      this.endingText = this.lines.length ? this.lines[this.lines.length - 1].text : ''
    }
  }

  choose(i: number) {
    if (this.ended) return
    this.story.ChooseChoiceIndex(i)
    this.advance()
  }
}

// 通过 Vite 的 glob 一次性收集所有 .ink 源码（?raw）
const INK_SOURCES = import.meta.glob('../story/*.ink', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

export function inkSource(id: string, locale: 'zh' | 'en' = 'zh'): string | undefined {
  // 英文副本优先：<id>.en.ink（结构标签不变，仅文本/显示名已翻译）。
  // 缺失英文副本时回退中文 <id>.ink —— 半翻译状态永不崩。
  if (locale === 'en') {
    const en = Object.entries(INK_SOURCES).find(([path]) => path.endsWith(`/${id}.en.ink`))
    if (en) return en[1]
  }
  const hit = Object.entries(INK_SOURCES).find(([path]) => path.endsWith(`/${id}.ink`))
  return hit?.[1]
}

export function hasInkStory(id: string): boolean {
  return !!inkSource(id)
}
