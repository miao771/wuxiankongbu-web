<script setup lang="ts">
// 更新日志弹层 —— 消费 src/data/changelog.ts（发布部维护）。
import { CHANGE_LOG } from '../data/changelog'

defineEmits<{ close: [] }>()
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-ash/80 backdrop-blur-sm"
    @click.self="$emit('close')"
  >
    <div class="panel mx-4 max-h-[78vh] w-full max-w-lg overflow-hidden rounded-xl border border-frost/20">
      <div class="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <h3 class="font-display text-sm font-semibold tracking-wide text-frost">更新日志</h3>
        <button class="text-dust transition-colors hover:text-bone" @click="$emit('close')">✕</button>
      </div>

      <div class="max-h-[62vh] overflow-y-auto px-5 py-4">
        <div v-for="entry in CHANGE_LOG" :key="entry.version" class="mb-5 last:mb-0">
          <div class="flex flex-wrap items-baseline gap-2">
            <span class="chip chip-psi">{{ entry.version }}</span>
            <span class="text-[11px] text-dust">{{ entry.date }}</span>
          </div>
          <p class="mt-1.5 text-xs font-medium text-bone/90">{{ entry.title }}</p>
          <ul class="mt-1.5 space-y-1">
            <li
              v-for="(item, i) in entry.items"
              :key="i"
              class="text-[11px] leading-relaxed text-bone/60"
            >
              · {{ item }}
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 px-5 py-2.5 text-right">
        <button class="btn btn-sm" @click="$emit('close')">关闭</button>
      </div>
    </div>
  </div>
</template>
