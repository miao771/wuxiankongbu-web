<script setup lang="ts">
// 主线结局幕布：非空 game.ending 时全屏接管，压在任何场景之上。
// 处置方式（terminate / force_reincarnate / lock_and_continue）由 story.ts 的 MainEnding.resolution 决定，
// 此处只按 resolution 给出唯一出口，不在视图层重新发明结局规则。
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'

const game = usePlayerStore()
const ending = computed(() => game.ending)

// A-TK-CONV：结局色调全部走 tokens.css（血=抹杀 / 霜=轮回 / 金=飞升 / 紫=真结局）
const TONE: Record<string, { color: string; glow: string; icon: string; sub: string }> = {
  bad: { color: 'var(--color-blood)', glow: 'rgb(var(--rgb-blood) / .75)', icon: '☠', sub: 'ENDING · ERASURE' },
  grey: { color: 'var(--color-frost)', glow: 'rgb(var(--rgb-frost) / .55)', icon: '↻', sub: 'ENDING · GREY' },
  good: { color: 'var(--color-goldlit)', glow: 'rgb(var(--rgb-goldlit) / .55)', icon: '✦', sub: 'ENDING · ASCENT' },
  true: { color: 'var(--color-psilit)', glow: 'rgb(var(--rgb-psilit) / .6)', icon: '❖', sub: 'ENDING · TRUE' }
}
const tone = computed(() => TONE[ending.value?.def.tone ?? 'grey'] ?? TONE.grey)
</script>

<template>
  <transition name="ending">
    <div
      v-if="ending"
      class="fixed inset-0 z-[80] flex items-center justify-center px-4 py-8"
      style="background: radial-gradient(circle at 50% 30%, rgb(var(--rgb-ash) / 0.94), rgb(var(--rgb-void) / 0.985))"
    >
      <div class="panel relative w-full max-w-2xl overflow-hidden px-6 py-9">
        <div
          class="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-70"
          :style="{ background: `radial-gradient(circle, ${tone.glow} 0%, transparent 68%)` }"
        ></div>

        <div class="relative text-center">
          <div
            class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 text-2xl"
            :style="{ color: tone.color, borderColor: tone.color, boxShadow: `0 0 46px ${tone.glow}` }"
          >
            {{ tone.icon }}
          </div>
          <h2
            class="font-display text-3xl font-semibold tracking-[0.22em]"
            :style="{ color: tone.color, textShadow: `0 0 42px ${tone.glow}` }"
          >
            {{ ending.def.title }}
          </h2>
          <div class="mt-1 font-display text-[11px] tracking-[0.4em] text-bone/25">{{ tone.sub }}</div>
        </div>

        <div class="rule mx-auto my-6 max-w-md"></div>

        <div class="mx-auto max-w-xl space-y-2.5 text-sm leading-relaxed text-bone/80">
          <p
            v-for="(line, i) in ending.lines"
            :key="i"
            class="animate-riseIn whitespace-pre-line border-l pl-3"
            :style="{ animationDelay: i * 90 + 'ms', borderColor: tone.color }"
          >
            {{ line }}
          </p>
        </div>

        <div class="mt-8 flex justify-center gap-3">
          <button
            v-if="ending.def.resolution === 'terminate'"
            @click="game.endingRestart()"
            class="btn btn-danger px-7"
          >
            以新的身份重新走进主神空间
          </button>
          <button
            v-else-if="ending.def.resolution === 'force_reincarnate'"
            @click="game.reincarnateNow()"
            class="btn btn-danger px-7"
          >
            轮回 · 再来一次
          </button>
          <button v-else @click="game.dismissEnding()" class="btn btn-primary px-7">
            记住它，然后继续
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.ending-enter-active {
  transition: opacity 0.6s ease;
}
.ending-leave-active {
  transition: opacity 0.35s ease;
}
.ending-enter-from,
.ending-leave-to {
  opacity: 0;
}
</style>
