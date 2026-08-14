<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import type { Companion } from '../game/types'

const game = usePlayerStore()
const squad = useSquadStore()

const dead = computed(() => squad.members.filter((m) => !m.alive))

function costOf(m: Companion): number {
  const total = Object.values(m.attributes).reduce((a, b) => a + b, 0)
  return 800 + total * 15
}
</script>

<template>
  <div class="panel p-4">
    <h3 class="panel-hd">主神修复舱</h3>

    <!-- 自身修复：回主神自动满血（免费） -->
    <div class="mb-4 rounded-card border border-jade/40 bg-jade/5 p-3">
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-sm font-medium text-jade">自身修复</div>
          <div class="text-[11px] text-bone/55">回到主神空间，身体自动修复至满（免费）。</div>
        </div>
        <div class="text-right">
          <div class="text-lg font-semibold text-bone">{{ game.player.hp }}/{{ game.player.maxHp }}</div>
          <div class="text-[11px] text-jade">● 完好</div>
        </div>
      </div>
    </div>

    <!-- 队友复活：1 支线 + 奖励点 -->
    <div>
      <div class="mb-2 text-sm font-medium text-emberlit">队友复活</div>
      <p class="mb-3 text-xs leading-relaxed text-bone/55">
        让主神将一名阵亡队友从虚无中拉回，需消耗
        <span class="text-goldlit">1 支线剧情</span> +
        <span class="text-emberlit">随对方实力递增的奖励点</span>。
      </p>

      <div v-if="dead.length" class="space-y-2">
        <div
          v-for="m in dead"
          :key="m.id"
          class="flex items-center justify-between gap-3 rounded-lg border border-rust/50 bg-ash/40 px-3 py-2"
        >
          <div class="min-w-0">
            <div class="truncate text-sm font-medium text-bone/85">{{ m.name }}</div>
            <div class="text-[11px] text-bone/45">费用：1 支线 + {{ costOf(m) }} 奖励点</div>
          </div>
          <button
            class="btn btn-sm btn-danger shrink-0"
            :disabled="game.player.branchPoints < 1 || game.player.rewardPoints < costOf(m)"
            @click="game.reviveCompanion(m.id)"
          >
            复活
          </button>
        </div>
      </div>
      <div v-else class="rounded-lg border border-jade/30 bg-jade/5 p-3 text-sm text-jade">
        当前没有阵亡的队友。愿这平静延续得久一些。
      </div>
    </div>
  </div>
</template>
