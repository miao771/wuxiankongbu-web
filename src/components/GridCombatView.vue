<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useCombat } from '../game/useCombat'
import { reachableFor, validTargets, intentCells, allyIntentCells } from '../game/combatGame'
import { hexPixel, HEX_SIZE, key } from '../game/hex'
import { ABILITIES } from '../data/abilities'
import { HAZARDS } from '../data/hazards'
import { findItem } from '../data/items'
import { portrait } from '../data/portraits'
import { XINMO } from '../data/balance'
import {
  COMBAT_VOICE,
  COMPANION_COMBAT_LINES,
  GENE_LOCK_BREAK_NARRATION,
  XINMO_COMBAT_BREAK
} from '../data/dialogues'
import type { HexCoord, Unit, HexCell, CombatFx, DialogueLine, HexCombatState } from '../game/types'
import FxLayer from './FxLayer.vue'
import DialogueBox from './DialogueBox.vue'
import anime from 'animejs'

const game = usePlayerStore()
const setup = game.combatSetup!

const ctrl = useCombat(setup)
const G = ctrl.state

const selectedAbility = ref<string | null>(null)
const logBox = ref<HTMLElement | null>(null)
const boardEl = ref<HTMLElement | null>(null) // 棋盘包裹层（屏幕震动目标）
const unrestFlash = ref(false) // 心魔失控：紫罗兰 vignette 一闪（WORLDBIBLE §2.6 第3节）

// ===== 战斗演出语音（X-26 + X-24）=====
// 内容真相源：dialogues.ts 的 COMBAT_VOICE（11 个 beat）+ COMPANION_COMBAT_LINES（队友四组）
// + GENE_LOCK_BREAK_NARRATION（四/五阶旁白）+ XINMO_COMBAT_BREAK（≥3 阶且心魔已点燃）。
// 本组件只做「事件 → beat 取词 → DialogueBox 浮现」，不新增台词、不改战斗判定。
// beat 判据全部来自结构化 fx 事件流（combatGame.ts 的 by/to 施为者/受体 id）。
const NARRATION_PORTRAIT = '/assets/bg/lordgod.png'
// 心魔专属立绘（QA-10 engine 协作部分）：美术已交付 /assets/npcs/phantom_unbound.png 并注册
// portraits.ts `phantom_unbound`，但战斗低语此前一律复用主神占位（dialogues.ts:414 注释所述
// 「心魔无专属立绘」已过时）。表现层统一改走注册表，dialogues 内容常量不动（plot 权属）。
const XINMO_PORTRAIT = portrait('phantom_unbound', 'combat')
// 把心魔说话人的行换成专属立绘；返回新对象，绝不原地改 dialogues 导出的常量。
function withXinmoPortrait(lines?: DialogueLine[]): DialogueLine[] | undefined {
  if (!lines) return lines
  return lines.map((l) => (l.speaker === '心魔' ? { ...l, portrait: XINMO_PORTRAIT } : l))
}
const voiceQueue = ref<DialogueLine[][]>([])
const voiceNow = ref<DialogueLine[] | null>(null)
const voiceOff = ref(false) // 玩家一键关掉本场演出（不影响战斗结算）
const playedBeats = new Set<string>() // 每个 beat 本场至多一次，避免刷屏
const DMG_FX = new Set(['slash', 'projectile', 'explosion'])

function unitById(id?: string): Unit | undefined {
  if (!id) return undefined
  return G.value?.units.find((u) => u.id === id)
}
function queueBeat(dedupKey: string, lines?: DialogueLine[]) {
  if (voiceOff.value || !lines || !lines.length) return
  if (playedBeats.has(dedupKey)) return
  playedBeats.add(dedupKey)
  voiceQueue.value.push(lines)
  if (!voiceNow.value) voiceNow.value = voiceQueue.value.shift() ?? null
}
function onVoiceFinished() {
  voiceNow.value = voiceQueue.value.shift() ?? null
  if (!voiceNow.value) tryFinishCombat()
}
function skipAllVoice() {
  voiceOff.value = true
  voiceQueue.value = []
  voiceNow.value = null
  tryFinishCombat()
}
// 演出队列排空钩子：combat 场景收尾由 over 监听统一驱动，此处仅占位（不阻断结算）
function tryFinishCombat() {}
// 心魔战斗低语：仅心魔已点燃（≥ XINMO.fuelThreshold）时浮现
function queueXinmoVoice() {
  if ((game.player.xinmo ?? 0) < XINMO.fuelThreshold) return
  queueBeat('xinmoInCombat', withXinmoPortrait(COMBAT_VOICE.xinmoInCombat))
}
// 基因锁突破（X-24）：玩家视角短句 + 四/五阶旁白 + 心魔联动段（爆发演出之后）
function queueGeneLockVoice(tier: number) {
  const lines: DialogueLine[] = [...(COMBAT_VOICE.geneLockBreak ?? [])]
  for (const t of GENE_LOCK_BREAK_NARRATION[tier] ?? []) {
    lines.push({ speaker: '旁白', portrait: NARRATION_PORTRAIT, text: t, side: 'center' })
  }
  if ((game.player.xinmo ?? 0) >= XINMO.fuelThreshold) {
    for (const t of XINMO_COMBAT_BREAK[tier] ?? []) {
      lines.push({ speaker: '心魔', portrait: XINMO_PORTRAIT, text: t, side: 'left' })
    }
  }
  queueBeat('geneLockBreak', lines)
}
// fx 事件 → 演出 beat
function consumeVoiceFx(f: CombatFx) {
  if (voiceOff.value) return
  if (f.kind === 'unrest') {
    queueXinmoVoice()
    return
  }
  const target = unitById(f.to)
  if (!target) return
  if (DMG_FX.has(f.kind) && (f.amount ?? 0) > 0) {
    if (target.id === 'player') {
      queueBeat('playerHurt', COMBAT_VOICE.playerHurt)
      if (Math.random() < 0.5) queueXinmoVoice()
    } else if (target.faction === 'ally' && target.hp > 0) {
      queueBeat('allyHurt', COMBAT_VOICE.allyHurt)
      queueBeat(`hurt:${target.id}`, COMPANION_COMBAT_LINES[target.id]?.hurt)
    }
    return
  }
  if (f.kind === 'death') {
    if (target.faction === 'enemy') queueBeat('killEnemy', COMBAT_VOICE.killEnemy)
    else if (target.faction === 'ally') {
      // 队友替你挡下致命一击、倒下（真实惩罚结算仍归引擎 endHexCombat）
      queueBeat('allyProtectsYou', COMBAT_VOICE.allyProtectsYou)
      queueBeat(`sacrifice:${target.id}`, COMPANION_COMBAT_LINES[target.id]?.sacrifice)
    }
    return
  }
  if ((f.kind === 'heal' || f.kind === 'shield') && f.by && f.by !== f.to) {
    const caster = unitById(f.by)
    if (!caster) return
    if (caster.id === 'player' && target.faction === 'ally') {
      // 治疗前生命 = 当前生命 − 本次治疗量：低于四成视作「救起倒下的队友」
      const prev = target.hp - (f.kind === 'heal' ? (f.amount ?? 0) : 0)
      const dire = prev <= target.maxHp * 0.4
      queueBeat(dire ? 'rescueAlly' : 'protectAlly', dire ? COMBAT_VOICE.rescueAlly : COMBAT_VOICE.protectAlly)
      queueBeat(`youProtect:${target.id}`, COMPANION_COMBAT_LINES[target.id]?.youProtect)
    } else if (caster.faction === 'ally' && target.id === 'player') {
      queueBeat('allyProtectsYou', COMBAT_VOICE.allyProtectsYou)
      queueBeat(`protectYou:${caster.id}`, COMPANION_COMBAT_LINES[caster.id]?.protectYou)
    }
  }
}

// 屏幕震动：爆炸/死亡/心魔失控事件触发（anime.js 编排 tween）
let shakeConsumed = 0
watch(
  () => G.value?.fx.length ?? 0,
  (len) => {
    const fx = G.value?.fx ?? []
    for (let i = shakeConsumed; i < len; i++) {
      if (fx[i]) consumeVoiceFx(fx[i])
      const k = fx[i]?.kind
      if (k === 'explosion' || k === 'death') {
        const el = boardEl.value
        if (el) {
          anime.remove(el)
          anime({
            targets: el,
            translateX: [0, -6, 5, -3, 0],
            translateY: [0, 4, -3, 2, 0],
            duration: 320,
            easing: 'easeOutQuad'
          })
        }
      } else if (k === 'unrest') {
        // 心魔失控：紫罗兰频震，高档（intensity 2）更剧（WORLDBIBLE §2.6 第3节）
        const el = boardEl.value
        if (el) {
          const strong = (fx[i]?.intensity ?? 1) >= 2
          anime.remove(el)
          anime({
            targets: el,
            translateX: strong ? [0, -10, 8, -5, 3, 0] : [0, -5, 4, -2, 0],
            translateY: strong ? [0, 7, -5, 3, -2, 0] : [0, 3, -2, 1, 0],
            duration: strong ? 480 : 320,
            easing: 'easeOutQuad'
          })
        }
        // 紫罗兰 vignette 一闪（与 FxLayer 的失控粒子对仗）
        unrestFlash.value = true
        const ms = (fx[i]?.intensity ?? 1) >= 2 ? 700 : 450
        window.setTimeout(() => {
          unrestFlash.value = false
        }, ms)
      }
    }
    shakeConsumed = len
  }
)

// —— 撤退（仅副本 Boss 战：保命但主线奖励缩水）——
const retreatAsk = ref(false)
function askRetreat() {
  retreatAsk.value = true
}
function doRetreat() {
  retreatAsk.value = false
  game.retreatFromCombat()
}

// —— 棋盘几何 ——
const W = HEX_SIZE * Math.sqrt(3)
const H = HEX_SIZE * 2
const px = (q: number, r: number) => hexPixel(q, r)
const bounds = computed(() => {
  const cells = G.value?.cells ?? []
  if (!cells.length) return { minX: 0, minY: 0, w: 600, h: 420 }
  const pts = cells.map((c) => px(c.q, c.r))
  const minX = Math.min(...pts.map((p) => p.x)) - W / 2 - 6
  const maxX = Math.max(...pts.map((p) => p.x)) + W / 2 + 6
  const minY = Math.min(...pts.map((p) => p.y)) - H / 2 - 6
  const maxY = Math.max(...pts.map((p) => p.y)) + H / 2 + 6
  return { minX, minY, w: maxX - minX, h: maxY - minY }
})
const viewBox = computed(() => `${bounds.value.minX} ${bounds.value.minY} ${bounds.value.w} ${bounds.value.h}`)

// pointy-top 六边形顶点
const HEX_POINTS = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 180) * (60 * i - 30)
  return `${(HEX_SIZE * Math.cos(a)).toFixed(2)},${(HEX_SIZE * Math.sin(a)).toFixed(2)}`
}).join(' ')

// —— 选中与高亮 ——
const selectedUnit = computed<Unit | undefined>(() =>
  G.value?.units.find((u) => u.id === G.value?.selected && u.hp > 0)
)
const moveCells = computed(() => {
  if (!G.value || !selectedUnit.value || selectedAbility.value) return new Set<string>()
  return new Set(reachableFor(G.value, selectedUnit.value.id).map((c) => key(c.q, c.r)))
})
const targetCells = computed(() => {
  if (!G.value || !selectedUnit.value || !selectedAbility.value) return new Set<string>()
  return new Set(validTargets(G.value, selectedUnit.value.id, selectedAbility.value).map((c) => key(c.q, c.r)))
})
const intents = computed(() => {
  if (!G.value) return { move: new Set<string>(), attack: new Set<string>() }
  const move = new Set<string>()
  const attack = new Set<string>()
  for (const c of intentCells(G.value)) {
    if (c.attack) attack.add(key(c.q, c.r))
    else move.add(key(c.q, c.r))
  }
  return { move, attack }
})

// 队友行动预告（青=计划移动，琥珀=计划出手目标）
const allyIntent = computed(() => {
  if (!G.value) return { move: new Set<string>(), target: new Set<string>() }
  return allyIntentCells(G.value)
})

function unitAt(q: number, r: number): Unit | undefined {
  return G.value?.units.find((u) => u.hp > 0 && u.q === q && u.r === r)
}

// A-TK-CONV：格子高亮改用色板工具类（fill-<token>/<alpha>），
// 不再用 fill-[rgba(...)] 任意值绕过 tokens.css。
function cellClass(c: HexCell): string {
  const k = key(c.q, c.r)
  if (targetCells.value.has(k)) return 'fill-emberlit/[.34] stroke-ember'
  if (moveCells.value.has(k)) return 'fill-frost/20 stroke-frost/80'
  if (allyIntent.value.target.has(k)) return 'fill-goldlit/30 stroke-goldlit'
  if (allyIntent.value.move.has(k)) return 'fill-frost/[.14] stroke-frost/60'
  if (intents.value.attack.has(k)) return 'fill-blood/[.34] stroke-blood'
  if (intents.value.move.has(k)) return 'fill-blood/[.16] stroke-blood/60'
  return 'fill-coal/[.62] stroke-faint'
}

// 地形标签（中文单字，侧栏用；不依赖 emoji 字体，避免部分系统中 🛢/☣ 渲染成黑块）
const HAZ_ICON: Record<string, string> = { fire: '火', barrel: '桶', acid: '酸', cover: '盾' }
// 地形矢量图标配色（SVG 图标兜底，跨平台一致，不依赖 emoji 字形）
// A-TK-CONV：一律走 tokens.css。注意 SVG **表现属性**（fill="" / stroke=""）
// 不解析 CSS 自定义属性，故模板改用 :style 绑定 fill/stroke，使 var() 生效。
const HAZ_COLOR: Record<string, string> = {
  fire: 'var(--color-emberlit)',
  barrel: 'var(--color-gold)',
  acid: 'var(--color-jade)',
  cover: 'var(--color-frost)'
}
// 矢量图标描边（同色系提亮，由色板 color-mix 派生，不另起裸 hex）
const HAZ_EDGE: Record<string, string> = {
  fire: 'color-mix(in srgb, var(--color-emberlit) 42%, var(--color-bone))',
  barrel: 'color-mix(in srgb, var(--color-goldlit) 52%, var(--color-bone))',
  acid: 'color-mix(in srgb, var(--color-jade) 42%, var(--color-bone))',
  cover: 'color-mix(in srgb, var(--color-frost) 42%, var(--color-bone))'
}
// 地形图片图标（可选，由美术产出）：放入 public/assets/hazards/{kind}.png 即自动启用；
// 缺失或加载失败时下方 SVG 矢量图标兜底，保证任何环境都不会黑屏。
const HAZ_IMG: Record<string, string> = {
  fire: '/assets/hazards/fire.png',
  barrel: '/assets/hazards/barrel.png',
  acid: '/assets/hazards/acid.png',
  cover: '/assets/hazards/cover.png',
  boulder: '/assets/hazards/boulder.png',
  brazier: '/assets/hazards/brazier.png',
  bugbomb: '/assets/hazards/bugbomb.png',
  crate: '/assets/hazards/crate.png',
  fuelcan: '/assets/hazards/fuelcan.png',
  furniture: '/assets/hazards/furniture.png',
  lantern: '/assets/hazards/lantern.png',
  lava: '/assets/hazards/lava.png',
  mirror: '/assets/hazards/mirror.png',
  resinsac: '/assets/hazards/resinsac.png',
  ridge: '/assets/hazards/ridge.png',
  rubble: '/assets/hazards/rubble.png',
  statue: '/assets/hazards/statue.png',
  urn: '/assets/hazards/urn.png',
  vent: '/assets/hazards/vent.png',
  wreck: '/assets/hazards/wreck.png'
}
// —— A-PROPSKIN：道具贴图三级回退（副本专属皮肤 → 通用 kind 贴图 → SVG 矢量）——
// hazArtOk 以 URL 为键，探测结果即"能不能用这张脸"，与机制完全解耦：
// 皮肤只改外观，伤害/触发仍取 HAZARDS[kind]，缺图自动降级，零平衡风险。
const hazArtOk = reactive<Record<string, boolean>>({})
const skinUrl = (skin: string) => '/assets/hazards/' + skin + '.png'

function probe(url: string) {
  if (url in hazArtOk) return
  hazArtOk[url] = false
  const img = new Image()
  img.onload = () => { hazArtOk[url] = true }
  img.onerror = () => { hazArtOk[url] = false }
  img.src = url
}

/** 该格最终用哪张贴图；返回 undefined 表示走 SVG 矢量兜底 */
function hazArtUrl(c: HexCell): string | undefined {
  if (c.hazardSkin) {
    const s = skinUrl(c.hazardSkin)
    if (hazArtOk[s]) return s
  }
  const k = c.hazard && HAZ_IMG[c.hazard]
  return k && hazArtOk[k] ? k : undefined
}
function hazImgReady(c: HexCell): boolean {
  return !!hazArtUrl(c)
}

onMounted(() => {
  for (const url of Object.values(HAZ_IMG)) probe(url)
})
// 皮肤按需预探测：棋盘换布局（副本切换 / 地形被消耗重排）时补探新皮肤
watch(
  () => (G.value?.cells ?? []).map((c) => c.hazardSkin ?? '').join('|'),
  () => {
    for (const c of G.value?.cells ?? []) if (c.hazardSkin) probe(skinUrl(c.hazardSkin))
  },
  { immediate: true }
)
// 进入战斗：先播 combatEnter 独白（X-26），承接探索/抉择，避免「突兀落子」
onMounted(() => {
  queueBeat('combatEnter', COMBAT_VOICE.combatEnter)
})

// —— 交互 ——
function onCellClick(c: HexCell) {
  const g = G.value
  if (!g || g.over) return
  const u = unitAt(c.q, c.r)
  const sel = selectedUnit.value
  const k = key(c.q, c.r)

  // 施法模式
  if (sel && selectedAbility.value) {
    if (targetCells.value.has(k)) {
      ctrl.ability(sel.id, selectedAbility.value, { q: c.q, r: c.r })
      selectedAbility.value = null
      return
    }
    selectedAbility.value = null
    return
  }
  // 选中己方单位
  if (u && (u.faction === 'player' || u.faction === 'ally')) {
    ctrl.select(u.id)
    return
  }
  // 移动
  if (sel && moveCells.value.has(k) && !u) {
    ctrl.move(sel.id, { q: c.q, r: c.r } as HexCoord)
  }
}

function pickAbility(id: string) {
  const sel = selectedUnit.value
  if (!sel || sel.actedThisTurn) return
  selectedAbility.value = selectedAbility.value === id ? null : id
  const ab = ABILITIES[id]
  if (ab?.targeting === 'self' && selectedAbility.value) {
    ctrl.ability(sel.id, id, { q: sel.q, r: sel.r })
    selectedAbility.value = null
  }
}

function endTurn() {
  selectedAbility.value = null
  ctrl.endTurn()
}
function undo() {
  selectedAbility.value = null
  ctrl.undo()
}

// —— 结束与基因锁演出 ——
const geneFlash = ref<string | null>(null)
const geneTier = ref<number | undefined>(undefined)
watch(
  () => G.value?.geneFlash,
  (v) => {
    if (v && !geneFlash.value) {
      geneFlash.value = v
      geneTier.value = G.value?.geneBurstTier
      // 基因锁突破独白（X-24）：玩家视角短句 + 四/五阶旁白 + 心魔联动段
      queueGeneLockVoice(G.value?.geneBurstTier ?? 1)
      // 阶层越高演出越长：一阶 2600ms，五阶 4200ms，制造绝境压迫感
      const ms = 2600 + (geneTier.value ?? 1) * 400
      setTimeout(() => {
        geneFlash.value = null
        geneTier.value = undefined
      }, ms)
    }
  }
)
watch(
  () => G.value?.over,
  (over) => {
    if (over && G.value) {
      const snapshot = G.value
      // 战斗收尾独白（X-26）：胜/败各一拍，叠在结束遮罩上
      if (snapshot.outcome === 'survive') queueBeat('combatWin', COMBAT_VOICE.combatWin)
      else queueBeat('combatLose', COMBAT_VOICE.combatLose)
      setTimeout(() => game.endHexCombat(snapshot), 1400)
    }
  }
)
watch(
  () => G.value?.log.length,
  async () => {
    await new Promise((r) => setTimeout(r, 30))
    if (logBox.value) logBox.value.scrollTop = logBox.value.scrollHeight
  }
)

onBeforeUnmount(() => ctrl.stop())

const stageBg = computed(() =>
  setup.kind === '副本' ? (game.scenario?.bg ?? '/assets/bg/lordgod.png') : '/assets/bg/lordgod.png'
)
const abilityList = computed(() => (selectedUnit.value?.abilities ?? []).map((id) => ABILITIES[id]).filter(Boolean))
const hpPct = (u: Unit) => Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100))

// 纳戒中可在战斗使用的恢复类消耗品
const healItems = computed(() =>
  (game.player.items ?? [])
    .map((i) => ({ inst: i, def: findItem(i.defId) }))
    .filter((x) => x.def && x.def.combatUsable && x.def.effectKind === 'heal')
)
function useHealItem() {
  const sel = selectedUnit.value
  if (!sel || sel.faction === 'enemy') return
  const row = healItems.value[0]
  if (!row || !row.def) return
  const consumed = game.consumeItem(row.def.id)
  if (!consumed) return
  ctrl.useCombatItem(sel.id, consumed.value ?? 0)
}
</script>

<template>
  <div v-if="G" class="relative min-h-screen w-full overflow-hidden">
    <!-- 背景 -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      :style="{ backgroundImage: `url(${stageBg})`, filter: 'brightness(.32) saturate(.7)' }"
    />
    <div class="absolute inset-0 bg-gradient-to-b from-scrim-strong via-scrim-panel to-scrim-strong" />

    <!--
      棋盘容器：此前锁 max-w-6xl(1152px)，扣掉 260px 侧栏后棋盘实宽仅 ~870px，
      7×6 六边形被压成"小棋盘"。改为吃满可用宽、超宽屏留 1700px 上限（再宽会让
      单位间距远到读不出战术关系）。
    -->
    <div class="relative z-10 mx-auto flex min-h-screen w-full max-w-[1700px] flex-col gap-3 px-3 py-4 sm:px-4">
      <!-- 顶栏 -->
      <header class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold tracking-[.2em] text-emberlit">
            {{ G.kind === '团战' ? '团战 · 恶魔队' : G.kind === '复制体' ? '复制体战' : '战术遭遇' }}
          </h2>
          <p class="text-xs text-bone/70">
            第 {{ G.turn }} 回合 · 红格 = 敌人预告 · 青/琥珀格 = 队友计划移动 / 出手（可关"队友自动作战"手动接管）
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            class="rounded border px-3 py-1.5 text-xs transition"
            :class="
              G.autoAlly
                ? 'border-jade/60 bg-jade/15 text-jade hover:bg-jade/25'
                : 'border-faint text-bone/55 hover:border-soft'
            "
            @click="ctrl.setAutoAlly(!G.autoAlly)"
          >
            队友自动作战 {{ G.autoAlly ? '✓' : '✗' }}
          </button>
          <button
            class="rounded border border-frost/40 px-3 py-1.5 text-xs text-frost transition hover:bg-frost/10"
            title="撤销上一步操作：若上一步为「结束回合」，则一并回退整回合的敌我结算"
            @click="undo"
          >
            ↶ 撤销一步
          </button>
          <button
            v-if="G.kind === '副本' && !G.over"
            class="rounded border border-soft px-3 py-1.5 text-xs text-bone/60 transition hover:border-blood/60 hover:text-emberlit"
            title="保命脱离战场：损失生命，主线奖励按四成折算，且无支线剧情"
            @click="askRetreat"
          >
            ⤺ 撤退
          </button>
          <button
            class="rounded border border-ember/60 bg-ember/15 px-4 py-1.5 text-xs font-bold tracking-widest text-emberlit transition hover:bg-ember/30"
            :disabled="G.over"
            @click="endTurn"
          >
            结束回合 ▶
          </button>
        </div>
      </header>

      <div class="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-[1fr_260px] 2xl:grid-cols-[1fr_320px]">
        <!-- 棋盘 -->
        <div class="relative flex flex-col rounded-lg border border-faint bg-scrim-panel p-2">
          <div ref="boardEl" class="relative w-full" :style="{ aspectRatio: `${bounds.w} / ${bounds.h}` }">
            <svg :viewBox="viewBox" class="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
            <g v-for="c in G.cells" :key="`c${c.q},${c.r}`" :transform="`translate(${px(c.q, c.r).x},${px(c.q, c.r).y})`">
              <polygon
                :points="HEX_POINTS"
                :class="cellClass(c)"
                stroke-width="1.5"
                class="cursor-pointer transition-colors"
                @click="onCellClick(c)"
              />
              <!-- 地形图标（A-PROPSKIN 三级回退）：副本专属皮肤 {skin}.png →
                   通用 {kind}.png → SVG 矢量兜底（避免 emoji 黑块问题） -->
              <g v-if="c.hazard" class="pointer-events-none select-none">
                <image
                  v-if="hazImgReady(c)"
                  :href="hazArtUrl(c)"
                  x="-16"
                  y="-16"
                  width="32"
                  height="32"
                  preserveAspectRatio="xMidYMid meet"
                />
                <template v-else>
                  <g v-if="c.hazard === 'fire'">
                    <path d="M0,-10 C5,-3 4,4 1,5 C6,6 6,11 0,11 C-6,11 -5,6 -1,5 C-4,4 -5,-3 0,-10 Z" :style="{ fill: HAZ_COLOR.fire, stroke: HAZ_EDGE.fire }" stroke-width="0.9" />
                  </g>
                  <g v-else-if="c.hazard === 'barrel'">
                    <rect x="-6" y="-9" width="12" height="18" rx="2.5" :style="{ fill: HAZ_COLOR.barrel, stroke: HAZ_EDGE.barrel }" stroke-width="1" />
                    <line x1="-6" y1="-3.5" x2="6" y2="-3.5" :style="{ stroke: HAZ_EDGE.barrel }" stroke-width="1" />
                    <line x1="-6" y1="3.5" x2="6" y2="3.5" :style="{ stroke: HAZ_EDGE.barrel }" stroke-width="1" />
                  </g>
                  <g v-else-if="c.hazard === 'acid'">
                    <path d="M0,-10 C5,-2 4,5 0,10 C-4,5 -5,-2 0,-10 Z" :style="{ fill: HAZ_COLOR.acid, stroke: HAZ_EDGE.acid }" stroke-width="0.9" />
                  </g>
                  <g v-else>
                    <path d="M0,-10 L7,-7 V2 C7,7 0,11 0,11 C0,11 -7,7 -7,2 V-7 Z" :style="{ fill: HAZ_COLOR.cover, stroke: HAZ_EDGE.cover }" stroke-width="0.9" />
                  </g>
                </template>
              </g>
            </g>

            <!-- 单位 -->
            <g
              v-for="u in G.units.filter((x) => x.hp > 0)"
              :key="u.id"
              :transform="`translate(${px(u.q, u.r).x},${px(u.q, u.r).y})`"
              class="pointer-events-none"
              :style="{ transition: 'transform .35s cubic-bezier(.2,.8,.2,1)', willChange: 'transform' }"
            >
              <circle
                r="25"
                :class="
                  u.faction === 'enemy'
                    ? 'fill-[rgb(var(--rgb-blooddeep) / .9)] stroke-blood'
                    : u.faction === 'player'
                      ? 'fill-[color-mix(in srgb, var(--color-frost) 20%, rgb(var(--rgb-void) / .9))] stroke-frost'
                      : 'fill-[color-mix(in srgb, var(--color-jade) 14%, rgb(var(--rgb-void) / .9))] stroke-emerald-400/70'
                "
                :stroke-width="G.selected === u.id ? 3.5 : 2"
              />
              <clipPath :id="`clip-${u.id}`"><circle r="23" /></clipPath>
              <image
                v-if="u.portrait"
                :href="u.portrait"
                x="-23"
                y="-23"
                width="46"
                height="46"
                preserveAspectRatio="xMidYMid slice"
                :clip-path="`url(#clip-${u.id})`"
                :style="{ filter: u.demon || u.clone || u.team ? 'hue-rotate(-30deg) saturate(1.5) brightness(.8)' : 'none' }"
              />
              <!-- 血条 -->
              <rect x="-24" y="27" width="48" height="5" rx="2" class="fill-scrim-strong" />
              <rect
                x="-24"
                y="27"
                :width="(48 * hpPct(u)) / 100"
                height="5"
                rx="2"
                :class="u.faction === 'enemy' ? 'fill-blood' : 'fill-emerald-500'"
                :style="{ transition: 'width .3s ease' }"
              />
              <text y="-30" text-anchor="middle" class="fill-bone" :style="{ fontSize: '11px' }">
                {{ u.name }}
              </text>
              <text
                v-if="u.faction !== 'enemy' && (u.movedThisTurn || u.actedThisTurn)"
                y="44"
                text-anchor="middle"
                class="fill-bone/60"
                :style="{ fontSize: '9px' }"
              >
                {{ u.movedThisTurn && u.actedThisTurn ? '已行动' : u.movedThisTurn ? '已移动' : '已出手' }}
              </text>
            </g>
          </svg>
            <FxLayer :bounds="bounds" :fx="G.fx" />
          </div>

          <!-- 未选中提示 -->
          <div
            v-if="!selectedUnit"
            class="pointer-events-none absolute inset-x-0 top-3 flex justify-center px-2"
          >
            <span
              class="rounded-full bg-scrim-strong px-4 py-1.5 text-center text-[11px] text-bone/85 ring-1 ring-frost/30"
            >
              点击你的单位（青/绿圈）以选中 → 在下方技能条选择技能 → 点橙色格出手
            </span>
          </div>

          <!-- 常驻技能条：选中单位后显示技能，未选中时给出引导 -->
          <!-- A-16 #5：移动态退化为「底部横向滚动一行」，避免换行把棋盘顶出视口 -->
          <div
            class="skill-rail mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-scrim px-3 py-2 ring-1 ring-soft"
          >
            <template v-if="selectedUnit">
              <span class="text-[11px] font-bold text-bone">{{ selectedUnit.name }}</span>
              <button
                v-for="ab in abilityList"
                :key="ab.id"
                :disabled="selectedUnit.actedThisTurn"
                class="skill-btn rounded border px-2.5 py-1 text-[11px] transition"
                :class="
                  selectedAbility === ab.id
                    ? 'border-ember bg-ember/30 text-emberlit'
                    : selectedUnit.actedThisTurn
                      ? 'border-faint text-bone/40'
                      : 'border-soft text-bone hover:border-ember/70 hover:bg-ember/15'
                "
                @click="pickAbility(ab.id)"
              >
                <span class="font-bold">{{ ab.name }}</span>
                <span class="ml-1 text-bone/50">射{{ ab.range }}</span>
              </button>
              <span
                v-if="selectedAbility"
                class="ml-1 animate-pulse text-[11px] font-bold text-emberlit"
                >→ 点橙色格出手（再点技能可取消）</span
              >
              <span v-else-if="!selectedUnit.actedThisTurn" class="ml-1 text-[11px] text-bone/55"
                >· 选技能后棋盘高亮目标格</span
              >
              <span v-else class="ml-1 text-[11px] text-bone/55">· 本回合已行动，点「结束回合」继续</span>
            </template>
            <span v-else class="text-[11px] text-bone/55"
              >未选中单位 — 先点棋盘上你的单位（青/绿圈）</span
            >
          </div>
        </div>

        <!-- 侧栏 -->
        <aside class="flex flex-col gap-3">
          <div class="rounded-lg border border-faint bg-scrim-dock p-3">
            <h3 class="mb-2 text-xs tracking-widest text-bone/60">选中单位</h3>
            <template v-if="selectedUnit">
              <div class="mb-2 flex items-center gap-2">
                <img
                  v-if="selectedUnit.portrait"
                  :src="selectedUnit.portrait"
                  class="h-10 w-10 rounded-full object-cover ring-1 ring-soft"
                />
                <div>
                  <p class="text-sm font-bold text-bone">{{ selectedUnit.name }}</p>
                  <p class="text-[11px] text-bone/70">
                    HP {{ selectedUnit.hp }}/{{ selectedUnit.maxHp }} · 攻 {{ selectedUnit.atk }} · 防
                    {{ selectedUnit.def }} · 移 {{ selectedUnit.move }}
                  </p>
                </div>
              </div>
              <p class="text-[11px] leading-relaxed text-bone/55">
                技能与出手请在<b class="text-bone">棋盘下方技能条</b>操作：选技能后棋盘高亮
                <span class="text-emberlit">橙色目标格</span>，点格即出手；移动则点<span class="text-frost">蓝色格</span>。每单位每回合 1
                次移动 + 1 次技能；<span class="text-emberlit">基因锁爆发时本回合可额外出手一次</span>。
              </p>
            </template>
            <p v-else class="text-[11px] text-bone/50">点击棋盘上你的单位（青/绿圈）以选中。</p>
          </div>

          <!-- 战斗道具（纳戒消耗品） -->
          <div
            v-if="selectedUnit && selectedUnit.faction !== 'enemy'"
            class="rounded-lg border border-jade/40 bg-scrim-dock p-3"
          >
            <h3 class="mb-1.5 text-xs tracking-widest text-jade/80">纳戒 · 战斗道具</h3>
            <button
              v-if="healItems.length"
              class="btn btn-sm btn-primary w-full"
              @click="useHealItem"
            >
              使用 {{ healItems[0].def?.name }}（+
              {{ healItems[0].def?.value }}）
            </button>
            <p v-else class="text-[11px] text-bone/50">
              无可用的战斗消耗品——去兑换中心或纳戒补充医疗包。
            </p>
          </div>

          <div class="rounded-lg border border-faint bg-scrim-dock p-3">
            <h3 class="mb-1.5 text-xs tracking-widest text-bone/60">地形</h3>
            <ul class="space-y-0.5 text-[11px] text-bone/60">
              <li v-for="h in Object.values(HAZARDS)" :key="h.kind">
                {{ HAZ_ICON[h.kind] }} <span class="text-bone/80">{{ h.name }}</span> — {{ h.desc }}
              </li>
            </ul>
          </div>

          <div ref="logBox" class="max-h-48 flex-1 overflow-y-auto rounded-lg border border-faint bg-scrim p-3">
            <p v-for="(l, i) in G.log" :key="i" class="mb-1 text-[11px] leading-relaxed text-bone/80">{{ l }}</p>
          </div>
        </aside>
      </div>
    </div>

    <!-- 基因锁爆发演出 -->
    <transition name="fade">
      <div v-if="geneFlash" class="gene-flash pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center">
        <div class="absolute inset-0 bg-blood/30 backdrop-brightness-150 gene-strobe" />
        <div class="gene-text relative flex flex-col items-center px-6 text-center">
          <span
            v-if="geneTier"
            class="mb-3 rounded-full border border-emberlit/70 bg-scrim px-3 py-0.5 text-[11px] tracking-[.35em] text-emberlit"
            >第 {{ geneTier }} 阶 · 解放</span
          >
          <p class="whitespace-pre-line text-2xl font-black leading-relaxed tracking-[.18em] text-emberlit">
            {{ geneFlash }}
          </p>
        </div>
      </div>
    </transition>

    <!-- 心魔失控演出：紫罗兰 vignette 一闪（与 FxLayer 失控粒子对仗，WORLDBIBLE §2.6 第3节） -->
    <transition name="fade">
      <div v-if="unrestFlash" class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div class="absolute inset-0 unrest-strobe" />
      </div>
    </transition>

    <!-- 撤退确认 -->
    <transition name="fade">
      <div
        v-if="retreatAsk"
        class="absolute inset-0 z-40 flex items-center justify-center bg-scrim-strong px-6"
        @click.self="retreatAsk = false"
      >
        <div class="w-full max-w-md rounded-card border border-blood/50 bg-ash/95 p-5 shadow-panel">
          <h3 class="mb-2 font-display text-lg tracking-widest text-emberlit">确认撤退？</h3>
          <p class="mb-4 text-xs leading-relaxed text-bone/75">
            你将扔下未竟的杀戮转身逃开：立即损失约三成生命，主线奖励按<span class="text-emberlit"
              >四成</span
            >折算，且<span class="text-emberlit">不结算支线剧情</span>。主神不会为逃兵鼓掌，但你至少还活着。
          </p>
          <div class="flex gap-2">
            <button class="btn btn-sm flex-1" @click="retreatAsk = false">继续死战</button>
            <button class="btn btn-sm btn-danger flex-1" @click="doRetreat">撤退</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 结束遮罩 -->
    <transition name="fade">
      <div v-if="G.over" class="absolute inset-0 z-40 flex items-center justify-center bg-scrim-strong">
        <p class="text-3xl font-black tracking-[.4em]" :class="G.outcome === 'survive' ? 'text-emberlit' : 'text-blood'">
          {{ G.outcome === 'survive' ? '战斗胜利' : G.outcome === 'erased' ? '抹 杀' : '败 北' }}
        </p>
      </div>
    </transition>

    <!-- 战斗演出语音（X-26 + X-24）：事件驱动的 DialogueBox 浮现层，一键可关 -->
    <transition name="fade">
      <div
        v-if="voiceNow"
        class="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3"
      >
        <div
          class="pointer-events-auto relative w-full max-w-3xl overflow-hidden rounded-card border border-ember/40 bg-ash/95 shadow-panel"
          style="max-height: 46vh"
        >
          <button
            class="absolute right-2 top-2 z-10 rounded border border-soft px-2 py-0.5 text-[10px] text-bone/55 transition hover:border-blood/60 hover:text-emberlit"
            title="一键关闭本场战斗演出（不影响战斗结算）"
            @click="skipAllVoice"
          >
            关闭演出 ✕
          </button>
          <DialogueBox :lines="voiceNow" @finished="onVoiceFinished" />
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
/* A-16 #5：移动态技能条不换行、横向滚动；技能格与撤退/结束回合按钮吃到 44px touch */
@media (max-width: 639px) {
  .skill-rail {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .skill-rail::-webkit-scrollbar {
    display: none;
  }
  .skill-rail > * {
    flex: none;
  }
  .skill-btn {
    min-height: var(--touch-min);
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
}
.gene-text {
  text-shadow: 0 0 18px rgb(var(--rgb-emberlit) / 0.9), 0 0 42px rgb(var(--rgb-blood) / 0.7);
  animation: gene-pulse 0.7s ease-in-out infinite alternate;
}
@keyframes gene-pulse {
  from {
    transform: scale(1);
    opacity: 0.86;
  }
  to {
    transform: scale(1.06);
    opacity: 1;
  }
}
/* 时停演出：全屏一闪即收的凝血色频闪，强化「时间凝固」的瞬间 */
.gene-strobe {
  animation: gene-strobe 0.9s ease-out forwards;
}
@keyframes gene-strobe {
  0% {
    opacity: 0;
    background: rgb(var(--rgb-bone) / 0.85);
  }
  12% {
    opacity: 1;
    background: rgb(var(--rgb-bone) / 0.85);
  }
  55% {
    opacity: 1;
    background: rgb(var(--rgb-blood) / 0.3);
  }
  100% {
    opacity: 0.6;
    background: rgb(var(--rgb-blood) / 0.3);
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
/* 心魔失控：全屏一闪即收的紫罗兰频闪，强化「黑暗接管手臂」的瞬间（与基因锁爆发血色频闪对仗） */
.unrest-strobe {
  background: radial-gradient(circle at center, rgb(var(--rgb-psilit) / 0.18) 0%, color-mix(in srgb, var(--color-psi) 42%, rgb(var(--rgb-blood) / 0.42)) 75%, color-mix(in srgb, var(--color-psi) 16%, rgb(var(--rgb-void) / 0.6)) 100%);
  animation: unrest-strobe 0.5s ease-out forwards;
}
@keyframes unrest-strobe {
  0% {
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
.skill-btn:not(:disabled):hover {
  box-shadow: 0 0 12px rgb(var(--rgb-emberlit) / 0.45);
}
</style>
