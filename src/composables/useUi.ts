import { computed, onMounted, onUnmounted, ref } from 'vue'

/**
 * A-15 / A-16 共用的 UI 基座：视口断点 + 无操作空闲检测。
 *
 * 断点数值（640 / 1024）与 `tokens.css` 的 `--bp-sm` / `--bp-md` 字面量对齐 ——
 * CSS `@media` 无法消费 `var()`，故 tokens.css 是正典、此处字面量匹配（A-16 约束）。
 */
const BP_SM = 640
const BP_MD = 1024

const vw = ref(typeof window === 'undefined' ? 1280 : window.innerWidth)
let resizeBound = false
function bindResize() {
  if (resizeBound || typeof window === 'undefined') return
  resizeBound = true
  // 应用级单例监听：全生命周期常驻，无需解绑
  window.addEventListener(
    'resize',
    () => {
      vw.value = window.innerWidth
    },
    { passive: true }
  )
}

/** 视口档位（响应式）：移动 <640 / 平板 640–1024 / 桌面 >1024 */
export function useViewport() {
  bindResize()
  return {
    vw,
    isMobile: computed(() => vw.value < BP_SM),
    isTablet: computed(() => vw.value >= BP_SM && vw.value < BP_MD),
    isDesktop: computed(() => vw.value >= BP_MD)
  }
}

/**
 * Canvas 色彩桥（A-TK-CONV 回归防线）。
 *
 * **Canvas 2D 上下文不解析 CSS 自定义属性，也不解析 `color-mix()`** ——
 * 给 `ctx.fillStyle` 赋 `'rgb(var(--rgb-void) / .08)'` 会被静默丢弃、
 * fillStyle 保持上一次的值，于是「半透明黑覆盖造残影」的拖尾直接失效
 * （MatrixRain 拖尾消失即此因）。
 *
 * 所以 canvas 侧必须在运行时把 token **求值**成具体 rgba 字符串，
 * 而不是退回硬编码 hex（那会脱离 tokens.css 真相源）。
 *
 * @param name  token 通道名，如 `'void'` → 读 `--rgb-void`（值形如 `5 4 10`）
 * @param alpha 0–1
 */
export function cssRgba(name: string, alpha = 1): string {
  const fallback: Record<string, string> = {
    void: '5 4 10',
    neon: '54 255 140',
    mint: '98 240 192',
    bone: '232 224 232'
  }
  let triple = fallback[name] ?? '232 224 232'
  if (typeof window !== 'undefined') {
    const v = getComputedStyle(document.documentElement).getPropertyValue(`--rgb-${name}`).trim()
    if (v) triple = v
  }
  const [r, g, b] = triple.split(/[\s,]+/)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/**
 * A-15 Focus：无操作空闲检测。默认 3000ms（tokens.css `--hud-auto-hide-ms`）。
 * 任意 鼠标移动 / 点击 / 按键 / 触摸 / 滚轮 即唤醒。
 */
export function useIdle(ms = 3000) {
  const idle = ref(false)
  let timer: number | undefined
  const EVENTS = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'wheel', 'click'] as const

  function wake() {
    idle.value = false
    if (timer) clearTimeout(timer)
    if (typeof window !== 'undefined') {
      timer = window.setTimeout(() => {
        idle.value = true
      }, ms)
    }
  }

  onMounted(() => {
    EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    wake()
  })
  onUnmounted(() => {
    EVENTS.forEach((e) => window.removeEventListener(e, wake))
    if (timer) clearTimeout(timer)
  })

  return { idle, wake }
}
