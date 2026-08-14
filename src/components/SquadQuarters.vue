<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSquadStore } from '../stores/squad'
import { COMPANION_TALK } from '../data/dialogues'
import type { Companion } from '../game/types'
import DialogueBox from './DialogueBox.vue'

const squad = useSquadStore()
const members = computed(() => squad.members)
const active = ref<Companion | null>(null)

function talk(m: Companion) {
  active.value = m
}

const talkLines = computed(() => {
  if (!active.value) return []
  const preset = COMPANION_TALK[active.value.id]
  if (preset) return preset
  return [{ speaker: active.value.name, portrait: active.value.avatar, emotion: 'neutral' as const, text: active.value.personality, side: 'right' as const }]
})
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <div class="panel p-4">
      <h3 class="panel-hd">队友宿舍 · 中洲队</h3>

      <p
        v-if="!members.length"
        class="rounded-card border border-dashed border-faint p-5 text-center text-[12px] leading-relaxed text-bone/45"
      >
        宿舍空着。<br />
        中洲队此刻<span class="text-emberlit/80">只有你一个人</span>——房门是主神按人头分配的，
        你还没有把任何人从恐怖片里带回来。
      </p>

      <div v-else class="space-y-2.5">
        <div
          v-for="m in members"
          :key="m.id"
          class="lift rounded-card border p-3 transition-all"
          :class="[
            m.alive ? 'border-rust/70' : 'border-faint opacity-40 grayscale',
            active?.id === m.id ? '!border-ember/80 shadow-ember' : ''
          ]"
          style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
        >
          <div class="flex items-center gap-3">
            <div
              class="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-rustlit/60 portrait-idle"
            >
              <img v-if="m.avatar" :src="m.avatar" class="h-full w-full object-cover" alt="" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate font-display font-semibold text-bone">{{ m.name }}</div>
              <div class="truncate text-[11px] text-emberlit/75">{{ m.archetype }}</div>
            </div>
            <button @click="talk(m)" class="btn btn-sm btn-ghost shrink-0">闲聊</button>
          </div>

          <p class="mt-2 text-[11px] leading-relaxed text-bone/50">{{ m.personality }}</p>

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
          <div v-if="!m.alive" class="mt-1.5 text-[10px] font-semibold tracking-wide text-blood">
            ✖ 已阵亡 · 不可召回
          </div>
        </div>
      </div>
    </div>

    <div class="panel self-start overflow-hidden p-0">
      <DialogueBox
        v-if="active"
        :lines="talkLines"
        :title="`与 ${active.name} 的对话`"
        :show-choices="false"
      />
      <div
        v-else
        class="flex h-full min-h-[280px] flex-col items-center justify-center gap-2 p-8 text-sm text-bone/35"
      >
        <span class="text-2xl opacity-40">✉</span>
        选择一名队友，点击「闲聊」开始对话
      </div>
    </div>
  </div>
</template>
