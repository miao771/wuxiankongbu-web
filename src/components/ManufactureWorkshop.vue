<script setup lang="ts">
import { usePlayerStore } from '../stores/player'
import { MANUFACTURES, type ManufactureOption } from '../game/manufacture'
import { findItem } from '../data/exchanges'

const game = usePlayerStore()

function matHave(needId: string): number {
  return game.player.items.find((i) => i.defId === needId)?.qty ?? 0
}
function optionReady(m: ManufactureOption): boolean {
  const p = game.player
  if (p.rewardPoints < m.cost.points || p.branchPoints < m.cost.branch) return false
  return (m.materials ?? []).every((need) => matHave(need.id) >= need.qty)
}
function matLabel(needId: string): string {
  return findItem(needId)?.name ?? needId
}
</script>

<template>
  <div class="panel p-4">
    <h3 class="panel-hd panel-hd-gold !mb-1">制造工坊</h3>
    <p class="mb-4 text-xs text-bone/55">
      主神的造物功能：消耗奖励点 / 支线剧情与纳戒材料，创造无自我的随从为你作战。
    </p>

    <div class="grid gap-2.5 sm:grid-cols-2">
      <div
        v-for="m in MANUFACTURES"
        :key="m.id"
        class="lift relative overflow-hidden rounded-card border border-rust/70 p-3"
        style="background: linear-gradient(180deg, rgb(var(--rgb-gold) / 0.08), rgb(var(--rgb-ash) / 0.5))"
      >
        <span
          class="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rotate-45 opacity-[0.07]"
          style="background: repeating-linear-gradient(45deg, var(--color-goldlit) 0 4px, transparent 4px 8px)"
        ></span>

        <div class="flex items-center gap-2">
          <span class="text-base">⚙</span>
          <span class="font-display font-semibold text-goldlit">{{ m.name }}</span>
        </div>
        <p class="mt-1.5 min-h-[34px] text-xs leading-relaxed text-bone/60">{{ m.desc }}</p>

        <div class="mt-2 flex flex-wrap items-center gap-1.5">
          <span class="chip chip-gold">{{ m.cost.points }}点 / {{ m.cost.branch }}支线</span>
          <span
            v-for="need in m.materials ?? []"
            :key="need.id"
            class="chip"
            :class="matHave(need.id) >= need.qty ? 'chip-jade' : 'chip-ember'"
            :title="`纳戒持有：${matHave(need.id)} / ${need.qty}`"
          >
            材料 {{ matLabel(need.id) }} ×{{ need.qty }}
          </span>
          <button
            @click="game.manufacture(m.id)"
            class="btn btn-sm btn-primary ml-auto"
            :disabled="!optionReady(m)"
            :class="{ 'opacity-40 cursor-not-allowed': !optionReady(m) }"
          >
            制造
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
