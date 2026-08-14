<script setup lang="ts">
/**
 * 副本地图画布。**必须 1:1 渲染**（svg 元素宽高 == viewBox 宽高）——
 * 若只锁高度、宽度另算，viewBox 比例不符会让 preserveAspectRatio 整体缩放，
 * 节点挤成一小团并左右留白。尺寸由 zoneMap 求解，容器负责滚动。
 */
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { NODE_GLYPH, NODE_LABEL } from '../game/zoneMap'
import type { MapEdge, MapNode, ZoneMapModel } from '../game/zoneMap'

const props = defineProps<{ model: ZoneMapModel; showZone?: boolean; maxH: string }>()

const R = 21
const hexPoints = (() => {
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30) // pointy-top，与战棋同一套六边形朝向
    pts.push(`${(R * Math.cos(a)).toFixed(2)},${(R * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
})()

function curve(e: MapEdge) {
  const dx = Math.max(36, Math.abs(e.x2 - e.x1) * 0.5)
  return `M ${e.x1} ${e.y1} C ${e.x1 + dx} ${e.y1}, ${e.x2 - dx} ${e.y2}, ${e.x2} ${e.y2}`
}
function caption(n: MapNode) {
  if (!n.revealed) return '？？？'
  return n.title.length > 7 ? n.title.slice(0, 6) + '…' : n.title
}
function tip(n: MapNode) {
  if (!n.revealed) return '未探明区域'
  return `${n.zone ? n.zone + ' · ' : ''}${n.title}（${NODE_LABEL[n.kind]}）`
}

// 自动把「当前所在」滚到视野中央：长链副本走到第 8 个节点时，
// 默认停在开头的轨会让玩家找不到自己——地图不指示当前位置就等于没有地图。
const scrollEl = ref<HTMLElement | null>(null)
const current = computed(() => props.model.nodes.find((n) => n.state === 'current'))
function centerCurrent(smooth = true) {
  const el = scrollEl.value
  const n = current.value
  if (!el || !n) return
  el.scrollTo({
    left: Math.max(0, n.x - el.clientWidth / 2),
    top: Math.max(0, n.y - el.clientHeight / 2),
    behavior: smooth ? 'smooth' : 'auto'
  })
}
onMounted(() => nextTick(() => centerCurrent(false)))
watch(current, () => nextTick(() => centerCurrent(true)))
defineExpose({ centerCurrent })
</script>

<template>
  <div ref="scrollEl" class="map-scroll" :style="{ maxHeight: maxH }">
    <svg
      :width="model.width"
      :height="model.height"
      :viewBox="`0 0 ${model.width} ${model.height}`"
    >
      <g>
        <path
          v-for="(e, i) in model.edges"
          :key="i"
          :d="curve(e)"
          :class="['edge', 'e-' + e.kind, { walked: e.walked }]"
        />
      </g>
      <g
        v-for="n in model.nodes"
        :key="n.id"
        :transform="`translate(${n.x},${n.y})`"
        :class="['node', 's-' + n.state]"
      >
        <title>{{ tip(n) }}</title>
        <polygon :points="hexPoints" class="hex" />
        <text class="glyph" y="1">{{ n.revealed ? NODE_GLYPH[n.kind] : '?' }}</text>
        <text class="cap" :y="R + 15">{{ caption(n) }}</text>
        <text v-if="showZone && n.revealed && n.zone" class="zone" :y="R + 28">{{ n.zone }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.map-scroll {
  overflow: auto;
  padding: 2px 12px 6px;
}
.map-scroll svg {
  display: block;
  margin: 0 auto;
}

/* ===== 连线 ===== */
.edge {
  fill: none;
  stroke: rgb(var(--rgb-bone) / 0.12);
  stroke-width: 1.4;
}
.edge.e-combat {
  stroke: rgb(var(--rgb-blood) / 0.32);
  stroke-dasharray: 5 4;
}
.edge.e-auto {
  stroke-dasharray: 2 5;
}
.edge.walked {
  stroke: rgb(var(--rgb-jade) / 0.62);
  stroke-width: 2.2;
}

/* ===== 节点 ===== */
.node .hex {
  fill: rgb(var(--rgb-void) / 0.8);
  stroke: rgb(var(--rgb-bone) / 0.14);
  stroke-width: 1.4;
  transition: stroke 0.18s ease;
}
.node .glyph {
  text-anchor: middle;
  dominant-baseline: middle;
  font-size: 15px;
  fill: rgb(var(--rgb-bone) / 0.5);
}
.node .cap {
  text-anchor: middle;
  font-size: 10px;
  fill: rgb(var(--rgb-bone) / 0.42);
}
.node .zone {
  text-anchor: middle;
  font-size: 9px;
  fill: rgb(var(--rgb-bone) / 0.26);
}
.node:hover .hex {
  stroke: rgb(var(--rgb-emberlit) / 0.7);
}

.node.s-current .hex {
  fill: rgb(var(--rgb-blood) / 0.34);
  stroke: var(--color-emberlit);
  stroke-width: 2.4;
  animation: node-pulse 1.7s ease-in-out infinite;
}
.node.s-current .glyph {
  fill: var(--color-emberlit);
}
.node.s-current .cap {
  fill: var(--color-emberlit);
  font-weight: 600;
}

.node.s-visited .hex {
  fill: rgb(var(--rgb-jade) / 0.15);
  stroke: rgb(var(--rgb-jade) / 0.6);
}
.node.s-visited .glyph,
.node.s-visited .cap {
  fill: rgb(var(--rgb-jade) / 0.85);
}

.node.s-ahead .hex {
  stroke: rgb(var(--rgb-bone) / 0.45);
  stroke-dasharray: 4 3;
}
.node.s-ahead .glyph,
.node.s-ahead .cap {
  fill: rgb(var(--rgb-bone) / 0.8);
}

.node.s-locked .hex {
  fill: rgb(var(--rgb-void) / 0.9);
  stroke: rgb(var(--rgb-steel) / 0.5);
  stroke-dasharray: 2 3;
}
.node.s-closed .hex {
  fill: rgb(var(--rgb-void) / 0.92);
  stroke: rgb(var(--rgb-rust) / 0.5);
  opacity: 0.5;
}
.node.s-closed .glyph,
.node.s-closed .cap {
  opacity: 0.45;
  text-decoration: line-through;
}
.node.s-fog .hex {
  fill: rgb(var(--rgb-void) / 0.72);
  stroke: rgb(var(--rgb-bone) / 0.07);
}
.node.s-fog .glyph,
.node.s-fog .cap {
  fill: rgb(var(--rgb-bone) / 0.18);
}

@keyframes node-pulse {
  0%,
  100% {
    filter: drop-shadow(0 0 2px rgb(var(--rgb-emberlit) / 0.45));
  }
  50% {
    filter: drop-shadow(0 0 9px rgb(var(--rgb-emberlit) / 0.85));
  }
}
</style>
