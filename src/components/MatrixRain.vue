<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{ color?: string; speed?: number; dim?: boolean; rampMs?: number }>(),
  { color: '54, 255, 140', speed: 1, dim: false, rampMs: 2600 }
)

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let drops: number[] = []
let colDelay: number[] = []
let w = 0
let h = 0
let reduced = false
let bootStart = 0
const fontSize = 13
const glyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモ0123456789ABCDEFｱｲｳｴｵ<>=*+-/|$#@%'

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
  const n = Math.ceil(w / fontSize)
  drops = new Array(n).fill(0).map(() => Math.random() * (h / fontSize))
  // 各列错峰浮现，雨从虚空里逐根亮起
  colDelay = new Array(n).fill(0).map(() => Math.random() * (props.rampMs * 0.6))
  if (ctx) {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, w, h)
  }
}

function frame() {
  if (!ctx) return
  const now = performance.now()
  const intensity = Math.min(1, (now - bootStart) / props.rampMs)
  ctx.fillStyle = 'rgb(var(--rgb-void) / 0.08)'
  ctx.fillRect(0, 0, w, h)
  ctx.font = `${fontSize}px "Courier New", monospace`
  ctx.textBaseline = 'top'
  ctx.save()
  ctx.globalAlpha = intensity
  for (let i = 0; i < drops.length; i++) {
    if (now - bootStart < colDelay[i]) continue // 该列尚未浮现
    const x = i * fontSize
    const y = drops[i] * fontSize
    const ch = glyphs[(Math.random() * glyphs.length) | 0]
    // 头部偶尔更亮（白绿），形成引导点
    ctx.fillStyle = Math.random() < 0.05 ? 'color-mix(in srgb, var(--color-neon) 20%, rgb(var(--rgb-bone) / 0.95))' : `rgba(${props.color},0.85)`
    ctx.fillText(ch, x, y)
    drops[i] += props.speed
    if (y > h && Math.random() > 0.975) drops[i] = 0
  }
  ctx.restore()
  raf = requestAnimationFrame(frame)
}

// 尊重 prefers-reduced-motion：仅渲染若干帧形成静态雨幕后停
function staticFrames() {
  for (let k = 0; k < 70; k++) {
    if (!ctx) break
    ctx.fillStyle = 'rgb(var(--rgb-void) / 0.08)'
    ctx.fillRect(0, 0, w, h)
    ctx.font = `${fontSize}px "Courier New", monospace`
    ctx.textBaseline = 'top'
    ctx.save()
    ctx.globalAlpha = 1
    for (let i = 0; i < drops.length; i++) {
      const x = i * fontSize
      const y = drops[i] * fontSize
      ctx.fillStyle = `rgba(${props.color},0.85)`
      ctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], x, y)
      drops[i] += props.speed
      if (y > h && Math.random() > 0.975) drops[i] = 0
    }
    ctx.restore()
  }
}

function start() {
  resize()
  bootStart = performance.now()
  if (reduced) staticFrames()
  else raf = requestAnimationFrame(frame)
}

const onResize = () => start()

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
  background: #000;
  pointer-events: none;
}
.matrix-rain canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.matrix-rain.dim {
  opacity: 0.26;
}
</style>
