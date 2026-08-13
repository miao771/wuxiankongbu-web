<script setup lang="ts">
// 战斗特效粒子覆盖层（工程部专属：动画/特效代码域）。
// 复用 hexPixel 与 SVG 同一坐标空间；canvas 内部按 bounds 逻辑坐标绘制，CSS 填满容器，
// 与 <svg :viewBox> 像素级对齐（前提是父容器用相同 aspect-ratio 包裹）。
// 数据契约：props.fx 为 combatGame 注入的结构化特效事件流（见 types.CombatFx）。
import { ref, onMounted, onUnmounted, watch, type PropType } from 'vue'
import { hexPixel } from '../game/hex'
import type { CombatFx, Faction } from '../game/types'

const props = defineProps({
  bounds: { type: Object as PropType<{ minX: number; minY: number; w: number; h: number }>, required: true },
  fx: { type: Array as PropType<CombatFx[]>, required: true }
})

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
  color: string
  shape: 'circle' | 'spark' | 'ring' | 'text' | 'streak'
  text?: string
  grav: number
  ringR?: number
  ringV?: number
  x0?: number
  y0?: number
  x1?: number
  y1?: number
}

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let dpr = 1
let raf = 0
let particles: Particle[] = []
let consumed = 0

const FAC_COL: Record<Faction, [string, string]> = {
  player: ['#5eead4', '#22d3ee'],
  ally: ['#7dd3fc', '#38bdf8'],
  enemy: ['#fb7185', '#f43f5e']
}

function sizeCanvas() {
  const cv = canvas.value
  if (!cv) return
  const b = props.bounds
  dpr = Math.min(2, window.devicePixelRatio || 1)
  cv.width = Math.max(1, Math.round(b.w * dpr))
  cv.height = Math.max(1, Math.round(b.h * dpr))
  ctx = cv.getContext('2d')
}

function spawn(fx: CombatFx) {
  const b = props.bounds
  const px = hexPixel(fx.q, fx.r)
  const [c1, c2] = FAC_COL[fx.faction ?? 'enemy']
  const isHeal = fx.kind === 'heal'
  const baseColor = isHeal ? '#4ade80' : fx.kind === 'shield' ? '#60a5fa' : fx.kind === 'explosion' ? '#fb923c' : c1

  // 浮动数值
  if (fx.amount != null) {
    particles.push({
      x: px.x,
      y: px.y - 26,
      vx: 0,
      vy: -0.45,
      life: 0,
      max: 60,
      size: 0,
      color: fx.kind === 'heal' ? '#86efac' : '#fecaca',
      shape: 'text',
      text: (fx.kind === 'heal' ? '+' : '-') + fx.amount,
      grav: 0
    })
  }

  switch (fx.kind) {
    case 'slash': {
      const n = 10
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.4
        const sp = 1.6 + Math.random() * 2.2
        particles.push({ x: px.x, y: px.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 22 + Math.random() * 10, size: 2 + Math.random() * 2.2, color: Math.random() < 0.5 ? c1 : c2, shape: 'spark', grav: 0.02 })
      }
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 16, size: 0, color: c1, shape: 'ring', ringR: 6, ringV: 2.6, grav: 0 })
      break
    }
    case 'projectile':
    case 'spark': {
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = 1.2 + Math.random() * 2.6
        particles.push({ x: px.x, y: px.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 18 + Math.random() * 12, size: 1.6 + Math.random() * 2, color: Math.random() < 0.6 ? '#fde68a' : '#fca5a5', shape: 'spark', grav: 0 })
      }
      break
    }
    case 'explosion': {
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = 1.5 + Math.random() * 4.5
        particles.push({ x: px.x, y: px.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 26 + Math.random() * 18, size: 2 + Math.random() * 4, color: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#fb923c' : '#f87171', shape: 'circle', grav: 0.03 })
      }
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 26, size: 0, color: '#fdba74', shape: 'ring', ringR: 8, ringV: 4.2, grav: 0 })
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 40, size: 0, color: '#9ca3af', shape: 'ring', ringR: 4, ringV: 2, grav: 0 })
      break
    }
    case 'heal': {
      for (let i = 0; i < 14; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.2
        const sp = 0.8 + Math.random() * 1.8
        particles.push({ x: px.x + (Math.random() - 0.5) * 20, y: px.y + 14, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 30 + Math.random() * 16, size: 2 + Math.random() * 2.4, color: i % 2 ? '#86efac' : '#4ade80', shape: 'circle', grav: -0.02 })
      }
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 22, size: 0, color: '#4ade80', shape: 'ring', ringR: 6, ringV: 2.4, grav: 0 })
      break
    }
    case 'shield': {
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 26, size: 0, color: '#60a5fa', shape: 'ring', ringR: 26, ringV: -1.4, grav: 0 })
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8
        particles.push({ x: px.x + Math.cos(a) * 26, y: px.y + Math.sin(a) * 26, vx: Math.cos(a) * 0.4, vy: Math.sin(a) * 0.4, life: 0, max: 22, size: 2.4, color: '#93c5fd', shape: 'circle', grav: 0 })
      }
      break
    }
    case 'blood': {
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6
        const sp = 0.6 + Math.random() * 1.6
        particles.push({ x: px.x + (Math.random() - 0.5) * 16, y: px.y - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.6, life: 0, max: 24 + Math.random() * 12, size: 1.8 + Math.random() * 2.2, color: '#dc2626', shape: 'circle', grav: 0.12 })
      }
      break
    }
    case 'knockback': {
      const p0 = hexPixel(fx.q, fx.r)
      const p1 = hexPixel(fx.toQ ?? fx.q, fx.toR ?? fx.r)
      particles.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 18, size: 0, color: '#e5e7eb', shape: 'streak', x0: p0.x, y0: p0.y, x1: p1.x, y1: p1.y, grav: 0 })
      for (let i = 0; i < 6; i++) {
        particles.push({ x: p1.x + (Math.random() - 0.5) * 10, y: p1.y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 1.4, vy: -Math.random() * 1.4, life: 0, max: 16, size: 1.8, color: '#d1d5db', shape: 'circle', grav: 0.06 })
      }
      break
    }
    case 'death': {
      for (let i = 0; i < 26; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = 1 + Math.random() * 3.5
        particles.push({ x: px.x, y: px.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 30 + Math.random() * 20, size: 2 + Math.random() * 3, color: i % 2 ? '#fca5a5' : '#7f1d1d', shape: 'circle', grav: 0.04 })
      }
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: 30, size: 0, color: '#fee2e2', shape: 'ring', ringR: 8, ringV: 3, grav: 0 })
      break
    }
    case 'unrest': {
      // 心魔失控：紫罗兰/暗红交织的扭曲乱流（intensity 2 = 高档反噬更强）
      const strong = (fx.intensity ?? 1) >= 2
      const cnt = strong ? 30 : 18
      for (let i = 0; i < cnt; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = 1.2 + Math.random() * (strong ? 4.2 : 2.6)
        particles.push({
          x: px.x + (Math.random() - 0.5) * 14,
          y: px.y + (Math.random() - 0.5) * 14,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - (strong ? 0.4 : 0.1),
          life: 0,
          max: (strong ? 34 : 24) + Math.random() * 16,
          size: 2 + Math.random() * (strong ? 4 : 2.6),
          color: i % 3 === 0 ? '#c4b5fd' : i % 3 === 1 ? '#a78bfa' : '#7c1d4d',
          shape: 'circle',
          grav: 0.03
        })
      }
      particles.push({ x: px.x, y: px.y, vx: 0, vy: 0, life: 0, max: strong ? 34 : 22, size: 0, color: '#a78bfa', shape: 'ring', ringR: strong ? 10 : 6, ringV: strong ? 4.4 : 2.6, grav: 0 })
      break
    }
  }
  void baseColor
}

function tick() {
  const cv = canvas.value
  const b = props.bounds
  if (!cv || !ctx) {
    raf = requestAnimationFrame(tick)
    return
  }
  ctx.setTransform(dpr, 0, 0, dpr, -b.minX * dpr, -b.minY * dpr)
  ctx.clearRect(b.minX, b.minY, b.w, b.h)
  ctx.globalCompositeOperation = 'lighter'
  for (const p of particles) {
    p.life++
    const t = p.life / p.max
    const alpha = 1 - t
    if (p.shape === 'text') {
      p.x += p.vx
      p.y += p.vy
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.font = `bold ${Math.round(20)}px ui-sans-serif, system-ui`
      ctx.textAlign = 'center'
      ctx.lineWidth = 3
      ctx.strokeStyle = 'rgba(0,0,0,0.6)'
      ctx.strokeText(p.text ?? '', p.x, p.y)
      ctx.fillStyle = p.color
      ctx.fillText(p.text ?? '', p.x, p.y)
      continue
    }
    if (p.shape === 'ring') {
      p.ringR = (p.ringR ?? 0) + (p.ringV ?? 0)
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.strokeStyle = p.color
      ctx.lineWidth = 2.5 * alpha + 0.5
      ctx.beginPath()
      ctx.arc(p.x, p.y, Math.max(0, p.ringR ?? 0), 0, Math.PI * 2)
      ctx.stroke()
      continue
    }
    if (p.shape === 'streak') {
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.strokeStyle = p.color
      ctx.lineWidth = 3 * alpha + 0.5
      ctx.beginPath()
      ctx.moveTo(p.x0 ?? 0, p.y0 ?? 0)
      ctx.lineTo(p.x1 ?? 0, p.y1 ?? 0)
      ctx.stroke()
      continue
    }
    p.vy += p.grav
    p.x += p.vx
    p.y += p.vy
    ctx.globalAlpha = Math.max(0, alpha)
    ctx.fillStyle = p.color
    if (p.shape === 'spark') {
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)
    } else {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * (1 - t * 0.4), 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
  particles = particles.filter((p) => p.life < p.max)
  raf = requestAnimationFrame(tick)
}

watch(
  () => props.fx.length,
  (len) => {
    for (let i = consumed; i < len; i++) spawn(props.fx[i])
    consumed = len
  },
  { immediate: true }
)

watch(() => props.bounds, sizeCanvas, { deep: true })

onMounted(() => {
  sizeCanvas()
  raf = requestAnimationFrame(tick)
})
onUnmounted(() => cancelAnimationFrame(raf))
</script>

<template>
  <canvas ref="canvas" class="pointer-events-none absolute inset-0 h-full w-full"></canvas>
</template>
