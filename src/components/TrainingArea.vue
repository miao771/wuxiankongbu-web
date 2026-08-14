<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { ATTR_LABELS, ATTR_BUY_COST, MAX_ATTR } from '../data/balance'
import type { AttrKey } from '../game/types'

const game = usePlayerStore()
const p = computed(() => game.player)
const attrKeys = ['str', 'int', 'agi', 'vit', 'spi', 'mag'] as AttrKey[]

const TONE: Record<AttrKey, { bar: string; text: string }> = {
  str: { bar: 'bar-hp', text: 'text-emberlit' },
  int: { bar: 'bar-psi', text: 'text-frost' },
  agi: { bar: 'bar-jade', text: 'text-jade' },
  vit: { bar: 'bar-gold', text: 'text-goldlit' },
  spi: { bar: 'bar-psi', text: 'text-psilit' },
  mag: { bar: 'bar-psi', text: 'text-psi' }
}
</script>

<template>
  <div class="panel p-4">
    <h3 class="panel-hd !mb-1">训练区</h3>
    <p class="mb-4 text-xs text-bone/55">
      在模拟环境中锤炼肉体。每次训练消耗 {{ ATTR_BUY_COST }} 奖励点，提升 1 点属性（上限
      {{ MAX_ATTR }}）。
    </p>

    <div class="grid gap-2.5 sm:grid-cols-2">
      <div
        v-for="k in attrKeys"
        :key="k"
        class="rounded-card border border-rust/60 px-3 py-2.5"
        style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.4), rgb(var(--rgb-ash) / 0.45))"
      >
        <div class="flex items-center gap-3">
          <span class="text-sm text-bone/80">{{ ATTR_LABELS[k] }}</span>
          <span class="font-display text-xl font-semibold" :class="TONE[k].text">
            {{ p.attributes[k] }}
          </span>
          <span class="text-[10px] text-bone/30">/ {{ MAX_ATTR }}</span>
          <button
            @click="game.trainAttr(k)"
            class="btn btn-sm ml-auto"
            :class="p.rewardPoints >= ATTR_BUY_COST ? 'btn-primary' : 'btn-ghost'"
          >
            训练
          </button>
        </div>
        <div class="bar mt-2 h-1.5">
          <div
            class="bar-fill"
            :class="TONE[k].bar"
            :style="{ width: Math.min(100, (p.attributes[k] / MAX_ATTR) * 100) + '%' }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>
