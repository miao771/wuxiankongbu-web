<script setup lang="ts">
import { computed } from 'vue'
import { useSquadStore } from '../stores/squad'

const squad = useSquadStore()
const members = computed(() => squad.members)
const aliveCount = computed(() => members.value.filter((m) => m.alive).length)
</script>

<template>
  <div class="panel self-start p-4">
    <div class="mb-3 flex items-center justify-between">
      <h3 class="panel-hd !mb-0">队友 · 中洲队</h3>
      <span class="chip">{{ aliveCount }} / {{ members.length }} 存活</span>
    </div>

    <div v-if="members.length" class="space-y-2.5">
      <div
        v-for="m in members"
        :key="m.id"
        class="lift relative overflow-hidden rounded-card border p-3"
        :class="m.alive ? 'border-rust/70' : 'border-faint opacity-40 grayscale'"
        style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
      >
        <div class="flex items-center gap-3">
          <div class="relative shrink-0">
            <div
              class="h-12 w-12 overflow-hidden rounded-full border-2 border-rustlit/60 bg-scrim-dock"
              :class="m.alive ? 'portrait-idle' : ''"
            >
              <img v-if="m.avatar" :src="m.avatar" alt="" class="h-full w-full object-cover" />
              <div v-else class="flex h-full w-full items-center justify-center text-bone/35">?</div>
            </div>
            <span
              v-if="!m.alive"
              class="absolute inset-0 flex items-center justify-center rounded-full bg-scrim-strong text-sm text-blood"
              >✖</span
            >
          </div>

          <div class="min-w-0 flex-1">
            <div class="truncate font-display font-semibold text-bone">{{ m.name }}</div>
            <div class="truncate text-[11px] text-emberlit/75">{{ m.archetype }}</div>
          </div>
        </div>

        <p class="mt-2 line-clamp-2 text-[11px] leading-relaxed text-bone/50">{{ m.personality }}</p>

        <div class="mt-2 space-y-1.5">
          <div class="flex items-center gap-2 text-[10px]">
            <span class="w-8 shrink-0 text-bone/45">忠诚</span>
            <div class="bar h-1.5 flex-1">
              <div class="bar-fill bar-hp" :style="{ width: m.loyalty + '%' }"></div>
            </div>
            <span class="w-6 text-right text-bone/45">{{ m.loyalty }}</span>
          </div>
          <div class="flex items-center gap-2 text-[10px]">
            <span class="w-8 shrink-0 text-bone/45">信任</span>
            <div class="bar h-1.5 flex-1">
              <div class="bar-fill bar-gold" :style="{ width: m.trust + '%' }"></div>
            </div>
            <span class="w-6 text-right text-bone/45">{{ m.trust }}</span>
          </div>
        </div>

        <div class="mt-2 flex flex-wrap gap-1">
          <span v-for="t in m.traits" :key="t" class="chip !px-1.5 !py-0 !text-[10px]">{{ t }}</span>
        </div>
      </div>
    </div>

    <p v-else class="rounded-card border border-dashed border-bone/15 px-3 py-6 text-center text-xs leading-relaxed text-bone/45">
      你尚是<b class="text-emberlit">孤身一人</b>。<br />主神空间中无人与你同行——去副本里结识并收编同伴吧。
    </p>
  </div>
</template>
