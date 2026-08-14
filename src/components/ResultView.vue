<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'

const game = usePlayerStore()
const result = computed(() => game.result)
const isInterrupt = computed(() => game.replayInterrupt)

const META: Record<string, { title: string; sub: string; tone: string; icon: string; glow: string }> =
  {
    survive: {
      title: '副本完成',
      sub: 'MISSION CLEARED',
      tone: 'text-jade',
      icon: '✧',
      glow: '0 0 42px rgb(var(--rgb-jade) / .45)'
    },
    dead: {
      title: '你已阵亡',
      sub: 'YOU HAVE FALLEN',
      tone: 'text-emberlit',
      icon: '✖',
      glow: '0 0 42px rgb(var(--rgb-ember) / .5)'
    },
    erased: {
      title: '抹 杀',
      sub: 'ERASED',
      tone: 'text-blood',
      icon: '☠',
      glow: '0 0 52px rgb(var(--rgb-blood) / .75)'
    }
  }
const meta = computed(() => (result.value ? META[result.value.outcome] : undefined))
</script>

<template>
  <!-- X-09 附带①：重温期玩家被判抹杀/阵亡时的「回放中断」页：只读、唯一出口回主神空间、无「轮回」按钮 -->
  <div v-if="isInterrupt" class="panel relative overflow-hidden px-6 py-10">
    <div
      class="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-60"
      :style="{ background: 'radial-gradient(circle, rgb(var(--rgb-frost) / .28) 0%, transparent 68%)' }"
    ></div>

    <div class="relative">
      <div class="text-center">
        <div
          class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-frost/50 text-2xl text-frost"
          :style="{ boxShadow: '0 0 42px rgb(var(--rgb-frost) / .45)' }"
        >
          ⏸
        </div>
        <h2
          class="font-display text-3xl font-semibold tracking-[0.2em] text-frost"
          :style="{ textShadow: '0 0 42px rgb(var(--rgb-frost) / .45)' }"
        >
          记录中断
        </h2>
        <div class="mt-1 font-display text-[11px] tracking-[0.4em] text-bone/25">
          REPLAY INTERRUPTED
        </div>
      </div>

      <div class="rule mx-auto my-6 max-w-md"></div>

      <div class="mx-auto max-w-2xl space-y-2 text-sm leading-relaxed text-bone/80">
        <p
          v-for="(line, i) in result?.lines"
          :key="i"
          class="animate-riseIn whitespace-pre-line border-l border-frost/40 pl-3"
          :style="{ animationDelay: i * 70 + 'ms' }"
        >
          {{ line }}
        </p>
      </div>

      <div class="mt-8 flex justify-center gap-3">
        <button @click="game.toLord()" class="btn btn-primary px-7">返回主神空间</button>
      </div>
    </div>
  </div>

  <div v-else class="panel relative overflow-hidden px-6 py-10">
    <!-- 氛围光 -->
    <div
      class="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-60"
      :style="{
        background:
          result?.outcome === 'survive'
            ? 'radial-gradient(circle, rgb(var(--rgb-jade) / .28) 0%, transparent 68%)'
            : 'radial-gradient(circle, rgb(var(--rgb-blood) / .38) 0%, transparent 68%)'
      }"
    ></div>

    <div class="relative">
      <div class="text-center">
        <div
          class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 text-2xl"
          :class="[meta?.tone, result?.outcome === 'survive' ? 'border-jade/50' : 'border-blood/60']"
          :style="{ boxShadow: meta?.glow }"
        >
          {{ meta?.icon }}
        </div>
        <h2
          class="font-display text-3xl font-semibold tracking-[0.2em]"
          :class="meta?.tone"
          :style="{ textShadow: meta?.glow }"
        >
          {{ meta?.title }}
        </h2>
        <div class="mt-1 font-display text-[11px] tracking-[0.4em] text-bone/25">
          {{ meta?.sub }}
        </div>
      </div>

      <div class="rule mx-auto my-6 max-w-md"></div>

      <div class="mx-auto max-w-2xl space-y-2 text-sm leading-relaxed text-bone/80">
        <p
          v-for="(line, i) in result?.lines"
          :key="i"
          class="animate-riseIn whitespace-pre-line border-l border-rust/70 pl-3"
          :style="{ animationDelay: i * 70 + 'ms' }"
        >
          {{ line }}
        </p>
      </div>

      <div class="mt-8 flex justify-center gap-3">
        <button
          v-if="result?.outcome === 'survive'"
          @click="game.toLord()"
          class="btn btn-primary px-7"
        >
          返回主神空间
        </button>
        <button v-else @click="game.reincarnateNow()" class="btn btn-danger px-7">
          轮回 · 以新身份重生
        </button>
      </div>
    </div>
  </div>
</template>
