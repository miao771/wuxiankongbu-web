<script setup lang="ts">
/**
 * 副本地图：把当前副本的遭遇有向图画成可读的空间拓扑。
 * 常驻一条紧凑轨（副本头图下方），点「⛶ 全图」展开全屏大图。
 * 节点用六边形——与战棋同一套空间语言，让玩家读出"这是同一个世界的两个尺度"。
 */
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { buildZoneMap } from '../game/zoneMap'
import ZoneMapSvg from './ZoneMapSvg.vue'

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

    <ZoneMapSvg :model="model" max-h="300px" />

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

          <ZoneMapSvg :model="model" show-zone max-h="62vh" />

          <div
            class="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-rust/60 px-4 py-2.5 text-[11px] text-bone/55"
          >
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
.lg {
  white-space: nowrap;
}
.lg-current {
  color: var(--color-emberlit);
}
.lg-visited {
  color: rgb(var(--rgb-jade) / 0.9);
}
.lg-ahead {
  color: rgb(var(--rgb-bone) / 0.75);
}
.lg-locked {
  color: rgb(var(--rgb-steel) / 0.85);
}
.lg-closed {
  color: rgb(var(--rgb-rust) / 0.9);
}
.lg-fog {
  color: rgb(var(--rgb-bone) / 0.28);
}
</style>
