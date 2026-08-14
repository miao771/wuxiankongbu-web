<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSquadStore } from '../stores/squad'
import { usePlayerStore } from '../stores/player'
import { COMPANION_TALK } from '../data/dialogues'
import type { Companion, DialogueLine } from '../game/types'
import DialogueBox from './DialogueBox.vue'
import CharacterPanel from './CharacterPanel.vue'

const squad = useSquadStore()
const game = usePlayerStore()
const openId = ref<string | null>(null)
const active = computed(() => squad.members.find((m) => m.id === openId.value) ?? null)

function linesFor(m: Companion): DialogueLine[] {
  const preset = COMPANION_TALK[m.id]
  if (preset) return preset
  return [{ speaker: m.name, portrait: m.avatar, emotion: 'neutral', text: m.personality, side: 'right' }]
}
</script>

<template>
  <div class="space-y-4">
    <div class="panel p-4">
      <h3 class="panel-hd">队友房间区 · 中洲队宿舍</h3>
      <p class="mt-1 text-xs leading-relaxed text-bone/55">
        长廊两侧是每个队友的独立房间。推门而入，可查看其<b class="text-bone/80">属性面板</b>，或坐下闲聊、刷信任与忠诚。
      </p>
      <p
        v-if="!squad.members.length"
        class="mt-3 rounded-card border border-dashed border-faint p-6 text-center text-[12px] leading-relaxed text-bone/45"
      >
        长廊尽头一片漆黑，所有房门都还锁着。<br />
        <span class="text-emberlit/80">你是中洲队唯一的成员。</span>
        只有把人从恐怖片里活着带出来，主神才会为他们开一扇门。
      </p>
      <div v-else class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="m in squad.members"
          :key="m.id"
          class="lift cursor-pointer rounded-card border p-3 transition-all"
          :class="[
            m.alive ? 'border-rust/70' : 'border-faint opacity-40 grayscale',
            openId === m.id ? '!border-ember/80 shadow-ember' : 'hover:border-ember/40'
          ]"
          style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
          @click="openId = m.id"
        >
          <div class="flex items-center gap-3">
            <div class="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-rustlit/60 portrait-idle">
              <img v-if="m.avatar" :src="m.avatar" class="h-full w-full object-cover" alt="" />
            </div>
            <div class="min-w-0">
              <div class="truncate font-display font-semibold text-bone">{{ m.name }}</div>
              <div class="truncate text-[11px] text-emberlit/75">{{ m.archetype }}</div>
            </div>
          </div>
          <p class="mt-2 truncate text-[11px] text-bone/50">{{ m.personality }}</p>
          <div class="mt-2 flex gap-2">
            <button class="btn btn-sm btn-ghost flex-1" @click.stop="openId = m.id">进入房间</button>
            <button
              class="btn btn-sm btn-psi flex-1"
              :disabled="!m.alive"
              @click.stop="game.bondReliefWith(m.id)"
            >
              闲聊 · 缓释心魔
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="active" class="grid gap-4 lg:grid-cols-2">
      <CharacterPanel
        :name="active.name"
        :attributes="active.attributes"
        :bloodline="active.bloodline"
        :loyalty="active.loyalty"
        :trust="active.trust"
        :traits="active.traits"
        :alive="active.alive"
        :subtitle="active.archetype"
      />
      <div class="panel overflow-hidden p-0">
        <DialogueBox :lines="linesFor(active)" :title="`与 ${active.name} 的对话`" :show-choices="false" />
      </div>
    </div>
  </div>
</template>
