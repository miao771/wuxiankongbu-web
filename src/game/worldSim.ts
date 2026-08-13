// 世界模拟层：让"其它队伍"各自独立变强（每过 1 个玩家副本周期推演一次）
// 设计：恶魔队 = 玩家心魔镜像（由 teamBattle.ts 的 buildDemonEnemies 从 player 派生，不在此处）；
//       其余真实队伍 = 各自独立账本（TeamLedger），互不耦合，按 archetype 模拟收益与支出。
import { OTHER_TEAMS } from '../data/lore'

export type TeamArchetype = 'intel' | 'tech' | 'bruiser' | 'cultivation' | 'balanced'

// 一支 NPC 队伍的"世界账本"——与玩家 PlayerState 同构的精简版
export interface TeamLedger {
  id: string
  name: string
  archetype: TeamArchetype
  points: number
  branch: number
  bloodlines: string[] // 已兑换血统 id（取最后一个为当前主血统）
  skills: string[]
  geneLock: number // 0-5
  attrTotal: number // 估算六维总和，用于生成团战敌人强度
  cyclesSurvived: number // 经历的周期数（驱动基因锁推进）
  alive: boolean // 被玩家在团战歼灭则置 false
  lastMovieId?: string
}

// 各真实队伍的原型配置（恶魔队除外，它走镜像逻辑）
interface TeamProfile {
  archetype: TeamArchetype
  geneLock0: number // 起始基因锁层数（设定上强弱）
  attrTotal0: number // 起始属性总和
  favBloodline?: string // 优先兑换的血统
  favSkills: string[] // 优先兑换的技能
}

const TEAM_PROFILES: Record<string, TeamProfile> = {
  tianshen: { archetype: 'cultivation', geneLock0: 4, attrTotal0: 150, favBloodline: 'demon', favSkills: ['strike', 'rifle', 'guard', 'heal'] },
  nanyanzhou: { archetype: 'intel', geneLock0: 3, attrTotal0: 120, favBloodline: 'telekinesis', favSkills: ['rifle', 'strike', 'guard'] },
  beibingzhou: { archetype: 'bruiser', geneLock0: 2, attrTotal0: 95, favBloodline: 'vampire', favSkills: ['strike', 'guard'] },
  dongmei: { archetype: 'balanced', geneLock0: 1, attrTotal0: 80, favSkills: ['strike', 'rifle'] },
  ximei: { archetype: 'balanced', geneLock0: 1, attrTotal0: 80, favSkills: ['strike', 'rifle'] },
  senzhou: { archetype: 'bruiser', geneLock0: 2, attrTotal0: 90, favBloodline: 'alien', favSkills: ['strike', 'guard'] },
  yinzhou: { archetype: 'cultivation', geneLock0: 2, attrTotal0: 100, favBloodline: 'demon', favSkills: ['strike', 'rifle', 'guard'] },
  feizhou: { archetype: 'balanced', geneLock0: 1, attrTotal0: 78, favSkills: ['strike', 'rifle'] }
}

// 初始化世界账本（仅真实队伍；恶魔队不在此）
export function initWorldTeams(): TeamLedger[] {
  return OTHER_TEAMS.filter((t) => t.id !== 'demon').map((t) => {
    const prof = TEAM_PROFILES[t.id] ?? { archetype: 'balanced' as TeamArchetype, geneLock0: 1, attrTotal0: 80, favSkills: ['strike'] }
    return {
      id: t.id,
      name: t.name,
      archetype: prof.archetype,
      points: 300 + prof.attrTotal0,
      branch: prof.geneLock0,
      bloodlines: prof.favBloodline ? [prof.favBloodline] : [],
      skills: [...prof.favSkills],
      geneLock: prof.geneLock0,
      attrTotal: prof.attrTotal0,
      cyclesSurvived: 0,
      alive: true
    }
  })
}

// 各队伍在"自己的"恐怖片里循环（与玩家不同步，但按周期数同频推进）
const MOVIE_POOL = ['re', 'alien', 'juon', 'jurassic', 'mummy', 'death', 're2', 'starship', 'lotr', 'terminator']
function pickMovie(cycles: number, id: string): string {
  // 用 id 哈希错位，让各队"看"不同的电影
  const seed = (id.charCodeAt(0) + id.charCodeAt(id.length - 1)) % MOVIE_POOL.length
  return MOVIE_POOL[(cycles + seed) % MOVIE_POOL.length]
}

// 各队伍"独立"算收益：基础点数 + 与自身强度/基因锁挂钩的加成；支线随周期小步增长
function earn(ledger: TeamLedger, movie: string): { points: number; branch: number } {
  const base = 400 + ledger.geneLock * 120 + Math.round(ledger.attrTotal * 0.8)
  const movieBonus = movie.startsWith('re') || movie === 'death' ? 150 : 80
  const points = base + movieBonus
  const branch = 1 + (ledger.cyclesSurvived % 3 === 0 ? 1 : 0)
  return { points, branch }
}

// 各队伍"独立"花点数：按 archetype 权重把属性练强 / 补技能，绝不互相耦合
function spend(ledger: TeamLedger) {
  let guard = 0
  while (ledger.points > 90 && guard < 40) {
    guard++
    const roll = Math.random()
    if (ledger.archetype === 'intel' || ledger.archetype === 'balanced') {
      // 智将型：偏属性打磨 + 技能补完
      if (roll < 0.55) {
        ledger.points -= 90
        ledger.attrTotal += 6
      } else if (ledger.skills.length < 5) {
        ledger.skills.push(`skill_${ledger.archetype}_${ledger.skills.length}`)
        ledger.points -= 120
      } else break
    } else if (ledger.archetype === 'tech') {
      ledger.points -= 90
      ledger.attrTotal += 5
    } else if (ledger.archetype === 'bruiser') {
      // 暴力型：死磕属性
      ledger.points -= 90
      ledger.attrTotal += 8
    } else if (ledger.archetype === 'cultivation') {
      // 修真/圣人型：属性 + 偶尔补技能
      if (roll < 0.7) {
        ledger.points -= 90
        ledger.attrTotal += 7
      } else {
        ledger.skills.push(`skill_cult_${ledger.skills.length}`)
        ledger.points -= 120
      }
    } else {
      ledger.points -= 90
      ledger.attrTotal += 6
    }
  }
}

// 基因锁推进：按"经历周期数"做阶梯式解锁（高战队伍起点已高，继续随周期爬升）
function maybeAdvanceGeneLock(ledger: TeamLedger) {
  if (ledger.geneLock >= 5) return
  // 层级越高（越接近 5）突破所需周期越长 → 差异化成长（原 `geneLock * 0` 恒 0 使阈值恒为 8，失去按层递增难度）
  const threshold = ledger.geneLock + 2
  if (ledger.cyclesSurvived > 0 && ledger.cyclesSurvived % threshold === 0 && Math.random() < 0.7) {
    ledger.geneLock = Math.min(5, ledger.geneLock + 1)
  }
}

// 每过 1 个玩家副本周期：各存活真实队伍独立推演一次（收益→支出→基因锁）
export function advanceWorld(ledgers: TeamLedger[]): string[] {
  const lines: string[] = []
  for (const t of ledgers) {
    if (!t.alive) continue
    const movie = pickMovie(t.cyclesSurvived, t.id)
    const gain = earn(t, movie)
    t.points += gain.points
    t.branch += gain.branch
    t.lastMovieId = movie
    t.cyclesSurvived += 1
    spend(t)
    const before = t.geneLock
    maybeAdvanceGeneLock(t)
    if (t.geneLock > before) lines.push(`【世界】${t.name} 在 ${movie} 副本中突破至基因锁第 ${t.geneLock} 层。`)
  }
  return lines
}

// 估算该队当前战力（供团战生成敌人 / 酒吧读数）
export function teamPower(t: TeamLedger): number {
  return Math.round(t.attrTotal * 0.18 + t.geneLock * 12 + t.skills.length * 4)
}

// 酒吧情报读数：把"大家在变强"可视化
export interface TeamIntel {
  id: string
  name: string
  geneLock: number
  bloodline: string
  power: number
  alive: boolean
}
export function teamIntel(t: TeamLedger): TeamIntel {
  return {
    id: t.id,
    name: t.name,
    geneLock: t.geneLock,
    bloodline: t.bloodlines[t.bloodlines.length - 1] ?? '无',
    power: teamPower(t),
    alive: t.alive
  }
}

// ===== 时间换算（模型 A · 冻结）=====
// 主神空间时间近乎静止；副本在"电影内"度过若干天，仅作叙事文本。
// 电影内天数表（与小说常见跨度一致，仅叙事用途，不影响数值）。
const MOVIE_DAYS: Record<string, number> = {
  re: 3, alien: 2, juon: 4, jurassic: 2, mummy: 5, death: 1,
  re2: 3, re3: 3, alien2: 2, starship: 6, lotr: 7, transformers: 2,
  dbz: 1, terminator: 2, nightmare: 3, shushan: 5, final: 0
}
export function movieDays(scenarioId: string | null | undefined): number {
  if (!scenarioId) return 0
  return MOVIE_DAYS[scenarioId] ?? 2
}
// 主神空间时间冻结的叙事文案（每完成一次副本投放时展示）
export function timeFreezeFlavor(scenarioId: string | null | undefined, worldCycles: number): string {
  const d = movieDays(scenarioId)
  const dayText = d > 0 ? `你在电影内度过了约 ${d} 天` : '这是一场没有昼夜的终局'
  return `${dayText}——而主神空间的时间近乎静止。你已在 ${worldCycles} 次轮回副本中穿梭，世界却几乎未老去一分。`
}
