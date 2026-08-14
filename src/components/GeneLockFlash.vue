<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'

const game = usePlayerStore()
const text = computed(() => game.geneFlash)
const level = computed(() => game.player.geneLock)
</script>

<template>
  <transition name="gene">
    <div v-if="text" class="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden">
      <!-- 底幕 -->
      <div class="absolute inset-0 bg-scrim-strong" style="animation: flicker 0.4s infinite"></div>
      <!-- 血色爆闪 -->
      <div
        class="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style="
          background: radial-gradient(circle, rgb(var(--rgb-ember) / 0.55) 0%, transparent 62%);
          animation: geneBurst 1.6s ease-out infinite;
        "
      ></div>
      <!-- 扩散冲击环 -->
      <span
        v-for="n in 3"
        :key="n"
        class="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-ember/60"
        :style="{
          width: '160px',
          height: '160px',
          marginLeft: '-80px',
          marginTop: '-80px',
          animation: `geneRing 2.2s cubic-bezier(.2,.7,.3,1) ${n * 0.45}s infinite`
        }"
      ></span>

      <div class="relative mx-6 max-w-lg text-center">
        <div class="mb-2 font-display text-xs tracking-[0.55em] text-blood">G E N E L O C K</div>

        <!-- 层级刻度 -->
        <div class="mb-4 flex justify-center gap-1.5">
          <i
            v-for="i in 5"
            :key="i"
            class="block h-1.5 w-8 rounded-full"
            :class="i <= level ? 'bg-ember shadow-ember' : 'bg-indicator-off'"
          ></i>
        </div>

        <div
          class="font-display text-4xl font-semibold tracking-[0.14em] text-ember"
          style="animation: bloodPulse 1.2s infinite; text-shadow: 0 0 34px rgb(var(--rgb-ember) / 0.85)"
        >
          基因锁突破
        </div>
        <div class="mt-1.5 font-display text-sm tracking-[0.3em] text-emberlit/70">
          第 {{ level }} 层
        </div>

        <p class="mt-5 text-base leading-loose text-bone/90">{{ text }}</p>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.gene-enter-active {
  transition: opacity 0.35s;
}
.gene-leave-active {
  transition: opacity 0.55s;
}
.gene-enter-from,
.gene-leave-to {
  opacity: 0;
}
@keyframes geneBurst {
  0% {
    opacity: 0.25;
    transform: translate(-50%, -50%) scale(0.6);
  }
  55% {
    opacity: 0.85;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0.25;
    transform: translate(-50%, -50%) scale(0.6);
  }
}
@keyframes geneRing {
  0% {
    opacity: 0.85;
    transform: scale(0.25);
  }
  100% {
    opacity: 0;
    transform: scale(4.2);
  }
}
</style>
