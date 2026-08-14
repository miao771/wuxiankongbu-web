<script setup lang="ts">
/**
 * 副本地图：把当前副本的遭遇有向图画成可读的空间拓扑。
 * 常驻一条紧凑轨（副本头图下方），点「⛶」展开全屏大图。
 * 节点用六边形——与战棋同一套空间语言，玩家一眼知道"这是同一个世界的两个尺度"。
 */
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { buildZoneMap, NODE_GLYPH, NODE_LABEL } from '../game/zoneMap'
import type { MapEdge, MapNode } from '../game/zoneMap'

const game = usePlayerStore()
const expanded = ref(false)

const model = computed(() => {
  const sc = game.scenario
  if (!sc) return null
  return buildZoneMap({
    scenario: sc,
    player: game.player,
    currentId: game.encounterId,
    visited: game.visitedEncounters
  })
})

const R = 21
const hexPoints = (() => {
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30) // pointy-top，与 GridCombatView 一致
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
const currentNode = computed(() => model.value?.nodes.find((n) => n.state === 'current'))
</script>

<template>
  <div v-if="model" class="zone-map">
    <!-- ===== 常驻紧凑轨 ===== -->
    <div class="flex items-center gap-2 px-3 pt-2.5">
      <span class="chip chip-jade shrink-0">副本地图</span>
      <span v-if="currentNode?.zone" class="truncate text-[11px] text-bone/60">
        所在：{{ currentNode.zone }}
      </span>
      <span class="ml-auto shrink-0 font-mono text-[10px] tabular-nums text-bone/40">
        探明 {{ model.explored }}/{{ model.total }}
      </span>
      <button
        class="tap shrink-0 rounded-btn border border-soft px-2 text-[11px] text-bone/60 transition hover:border-ember/60 hover:text-emberlit"
        title="展开全副本地图"
        @click="expanded = true"
      >
        ⛶ 全图
      </button>
    </div>

    <div class="map-scroll compact">
      <svg :viewBox="`0 0 ${model.width} ${model.height}`" :style="{ width: model.width + 'px' }">
        <g class="edges">
          <path v-for="(e, i) in model.edges" :key="i" :d="curve(e)" :class="['edge', 'e-' + e.kind, { walked: e.walked }]" />
        </g>
        <g v-for="n in model.nodes" :key="n.id" :transform="`translate(${n.x},${n.y})`" :class="['node', 's-' + n.state]">
          <title>{{ tip(n) }}</title>
          <polygon :points="hexPoints" class="hex" />
          <text class="glyph" y="1">{{ n.revealed ? NODE_GLYPH[n.kind] : '?' }}</text>
          <text class="cap" :y="R + 15">{{ caption(n) }}</text>
        </g>
      </svg>
    </div>

    <!-- ===== 全屏大图 ===== -->
    <transition name="fade">
      <div v-if="expanded" class="map-overlay" @click.self="expanded = false">
        <div class="map-panel panel">
          <div class="flex flex-wrap items-center gap-2 border-b border-rust/60 px-4 py-3">
            <h3 class="panel-hd mb-0">{{ game.scenario?.title }} · 空间拓扑</h3>
            <span class="chip">{{ game.scenario?.theme }}</span>
            <span class="font-mono text-[11px] tabular-nums text-bone/45">
              探明 {{ model.explored }}/{{ model.total }} 区域
            </span>
            <button class="btn btn-sm btn-ghost ml-auto" @click="expanded = false">✕ 关闭</button>
          </div>

          <div class="map-scroll full">
            <svg :viewBox="`0 0 ${model.width} ${model.height}`" :style="{ width: model.width + 'px' }">
              <g class="edges">
                <path v-for="(e, i) in model.edges" :key="i" :d="curve(e)" :class="['edge', 'e-' + e.kind, { walked: e.walked }]" />
              </g>
              <g v-for="n in model.nodes" :key="n.id" :transform="`translate(${n.x},${n.y})`" :class="['node', 's-' + n.state]">
                <title>{{ tip(n) }}</title>
                <polygon :points="hexPoints" class="hex" />
                <text class="glyph" y="1">{{ n.revealed ? NODE_GLYPH[n.kind] : '?' }}</text>
                <text class="cap" :y="R + 15">{{ caption(n) }}</text>
                <text v-if="n.revealed && n.zone" class="zone" :y="R + 28">{{ n.zone }}</text>
              </g>
            </svg>
          </div>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-rust/60 px-4 py-2.5 text-[11px] text-bone/55">
            <span class="lg lg-current">● 当前所在</span>
            <span class="lg lg-visited">● 已踏足</span>
            <span class="lg lg-ahead">● 前方可去</span>
            <span class="lg lg-locked">● 未解锁</span>
            <span class="lg lg-closed">● 已封闭</span>
            <span class="lg lg-fog">● 未探明</span>
            <span class="ml-auto text-bone/35">⌂入口 ◈通路 ❖剧情 ☠威胁 ⚔战斗 ⏏出口</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.zone-map {
  border-bottom: 1px solid rgb(var(--rgb-rust) / 0.7);
  background: linear-gradient(180deg, rgb(var(--rgb-void) / 0.55), rgb(var(--rgb-ash) / 0.35));
}
.map-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  padding: 4px 12px 10px;
}
.map-scroll.compact svg {
  height: 132px;
}
.map-scroll.full svg {
  height: min(62vh, 620px);
}
.map-scroll svg {
  display: block;
  min-width: 100%;
  overflow: visible;
}

/* ===== 连线 ===== */
.edge {
  fill: none;
  stroke: rgb(var(--rgb-bone) / 0.12);
  stroke-width: 1.4;
}
.edge.e-combat {
  stroke: rgb(var(--rgb-blood) / 0.3);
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
  transition: all 0.18s ease;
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
  fill: rgb(var(--rgb-bone) / 0.24);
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
  0%, 100% { filter: drop-shadow(0 0 2px rgb(var(--rgb-emberlit) / 0.45)); }
  50% { filter: drop-shadow(0 0 9px rgb(var(--rgb-emberlit) / 0.85)); }
}

/* ===== 全屏层 ===== */
.map-overlay {
  position: fixed;
  inset: 0;
  z-index: 58;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3vh 2vw;
  background: var(--scrim-strong);
  backdrop-filter: blur(3px);
}
.map-panel {
  width: 100%;
  max-width: 1600px;
  padding: 0;
  overflow: hidden;
}

/* 图例圆点 */
.lg { white-space: nowrap; }
.lg-current { color: var(--color-emberlit); }
.lg-visited { color: rgb(var(--rgb-jade) / 0.9); }
.lg-ahead { color: rgb(var(--rgb-bone) / 0.75); }
.lg-locked { color: rgb(var(--rgb-steel) / 0.85); }
.lg-closed { color: rgb(var(--rgb-rust) / 0.9); }
.lg-fog { color: rgb(var(--rgb-bone) / 0.28); }

@media (max-width: 639px) {
  .map-scroll.compact svg { height: 112px; }
  .map-scroll.full svg { height: 52vh; }
}
</style>
