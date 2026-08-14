<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { cssRgba } from '../composables/useUi'

const props = withDefaults(
  defineProps<{
    /** 雨色 token 通道名（tokens.css `--rgb-<name>`）；默认 neon 荧光绿 */
    tone?: string
    /** 下落速度倍率 */
    speed?: number
    dim?: boolean
    /** 各列错峰浮现的总时长 */
    rampMs?: number
  }>(),
  { tone: 'neon', speed: 1, dim: false, rampMs: 2600 }
)

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let w = 0
let h = 0
let rows = 0
let reduced = false
let bootStart = 0
let lastT = 0

const FONT = 14
const glyphs =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789ABCDEFZ<>=*+-/|$#@%¦｜ｱｲｳｴｵ'

/** 每一列的下落状态。拖尾 = 从 head 往上 len 个字符逐级变暗，而非靠整屏覆盖碰运气。 */
interface Column {
  head: number // 头部所在行（浮点，亚像素平滑）
  vel: number // 该列速度（行/秒）——各列异速才有"雨"的层次
  len: number // 尾长（字符数）
  delay: number // 浮现延迟
  glyph: string[] // 该列字符缓存：只低概率变异，避免整列每帧乱闪
}
let cols: Column[] = []

/** 色阶查找表：把尾部渐隐量化成 STEPS 档，避免每字符都切 fillStyle */
const STEPS = 12
let tailColors: string[] = []
let headColor = ''
let headGlow = ''
let fadeColor = ''

function buildPalette() {
  tailColors = Array.from({ length: STEPS }, (_, k) => {
    // k=0 最靠头（最亮），k=STEPS-1 尾梢（近乎透明）
    const t = k / (STEPS - 1)
    return cssRgba(props.tone, 0.92 * Math.pow(1 - t, 1.55) + 0.03)
  })
  // 头字符：雨色掺白 —— 经典 Matrix 的"引导亮点"
  headColor = cssRgba('bone', 0.96)
  headGlow = cssRgba(props.tone, 0.85)
  // 每帧的轻微清屏：极低 alpha，纯粹用于抹平亚像素残渣（真正的拖尾由 tailColors 画出）
  fadeColor = cssRgba('void', 0.16)
}

function newColumn(randomStart: boolean): Column {
  return {
    head: randomStart ? -Math.random() * rows : -Math.random() * 12,
    vel: (7 + Math.random() * 16) * props.speed,
    len: 9 + ((Math.random() * 22) | 0),
    delay: Math.random() * props.rampMs * 0.6,
    glyph: Array.from({ length: rows + 2 }, () => glyphs[(Math.random() * glyphs.length) | 0])
  }
}

function resize() {
  const c = canvas.value
  if (!c) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = c.clientWidth
  h = c.clientHeight
  c.width = Math.max(1, Math.floor(w * dpr))
  c.height = Math.max(1, Math.floor(h * dpr))
  ctx = c.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  rows = Math.ceil(h / FONT) + 2
  const n = Math.ceil(w / FONT)
  cols = Array.from({ length: n }, () => newColumn(true))

  buildPalette()
  if (ctx) {
    ctx.fillStyle = cssRgba('void', 1)
    ctx.fillRect(0, 0, w, h)
  }
}

function draw(dt: number, intensity: number) {
  if (!ctx) return
  const now = performance.now()

  // 1) 轻清屏（具体 rgba —— 绝不可写 CSS var，否则赋值被丢弃、拖尾消失）
  ctx.fillStyle = fadeColor
  ctx.fillRect(0, 0, w, h)

  ctx.font = `${FONT}px "Courier New", ui-monospace, monospace`
  ctx.textBaseline = 'top'
  ctx.save()
  ctx.globalAlpha = intensity

  for (let i = 0; i < cols.length; i++) {
    const col = cols[i]
    if (now - bootStart < col.delay) continue
    const x = i * FONT

    // 2) 尾巴：从头往上逐级变暗 —— 这才是"拖尾"的本体
    const headRow = Math.floor(col.head)
    let lastStep = -1
    for (let k = col.len - 1; k >= 1; k--) {
      const row = headRow - k
      if (row < 0 || row >= rows) continue
      const step = Math.min(STEPS - 1, ((k / col.len) * (STEPS - 1)) | 0)
      if (step !== lastStep) {
        ctx.fillStyle = tailColors[step]
        lastStep = step
      }
      ctx.fillText(col.glyph[row], x, row * FONT)
    }

    // 3) 头字符：近白 + 雨色外发光，带出"正在书写"的锐感
    if (headRow >= 0 && headRow < rows) {
      ctx.shadowColor = headGlow
      ctx.shadowBlur = 8
      ctx.fillStyle = headColor
      ctx.fillText(col.glyph[headRow], x, headRow * FONT)
      ctx.shadowBlur = 0
    }

    // 4) 推进 + 字符低概率变异（保持"数据在流动"而非整列抽搐）
    col.head += col.vel * dt
    if (Math.random() < 0.06) {
      const r = (Math.random() * rows) | 0
      col.glyph[r] = glyphs[(Math.random() * glyphs.length) | 0]
    }
    // 5) 整列走出画面后重生（换速度/尾长），雨才不会同步化
    if (col.head - col.len > rows) cols[i] = newColumn(false)
  }

  ctx.restore()
}

function frame(t: number) {
  const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016)
  lastT = t
  draw(dt, Math.min(1, (t - bootStart) / props.rampMs))
  raf = requestAnimationFrame(frame)
}

// 尊重 prefers-reduced-motion：推进若干步形成静态雨幕（含拖尾）后停住
function staticFrames() {
  for (let k = 0; k < 90; k++) draw(0.033, 1)
}

function start() {
  resize()
  bootStart = performance.now()
  lastT = bootStart
  if (reduced) staticFrames()
  else raf = requestAnimationFrame(frame)
}

const onResize = () => {
  if (raf) cancelAnimationFrame(raf)
  start()
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div class="matrix-rain" :class="{ dim }" aria-hidden="true">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style scoped>
.matrix-rain {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--color-void);
  pointer-events: none;
}
.matrix-rain canvas {
  display: block;
  width: 100%;
  height: 100%;
}
/* 背景态：压暗但不能压没——0.26 时拖尾的暗尾梢会整段沉进底色，读不出"雨"的形状 */
.matrix-rain.dim {
  opacity: 0.42;
}
</style>
