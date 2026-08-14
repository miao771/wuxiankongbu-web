<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ItemDef, ItemInstance, Rarity } from '../game/types'

const props = defineProps<{ inst: ItemInstance; def: ItemDef }>()
const emit = defineEmits<{ (e: 'use'): void; (e: 'discard'): void }>()

const rarityClass: Record<Rarity, string> = {
  common: 'chip',
  rare: 'chip-frost',
  epic: 'chip-psi',
  legendary: 'chip-gold'
}
const catLabel: Record<string, string> = {
  weapon: '武器',
  consumable: '消耗品',
  serum: '血统药剂',
  skillbook: '技能媒介',
  material: '材料',
  quest: '剧情'
}
// 哪些物品在"使用"按钮上有意义（治疗/复活/属性），其余提示去兑换处处理
const canUse = !!(props.def.combatUsable || props.def.effectKind === 'heal' || props.def.effectKind === 'revive' || props.def.effectKind === 'attr')

// 图标加载失败（缺图）回退文字布局，不留白块
const imgOk = ref(true)
watch(
  () => props.def.id,
  () => { imgOk.value = true }
)
</script>

<template>
  <div
    class="lift rounded-card border border-rust/70 p-3"
    style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
  >
    <div class="flex items-start gap-3">
      <img
        v-if="def.icon && imgOk"
        :src="def.icon"
        :alt="def.name"
        class="h-12 w-12 shrink-0 rounded-lg border border-rust/50 object-cover"
        @error="imgOk = false"
      />
      <div
        v-else
        class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-rust/50 bg-scrim-panel font-display text-lg text-bone/60"
      >
        {{ def.name.charAt(0) }}
      </div>
      <div class="min-w-0 flex-1">
        <div class="truncate font-display font-semibold text-bone">
          {{ def.name }}<span v-if="inst.qty > 1" class="ml-1 text-[11px] text-bone/50">×{{ inst.qty }}</span>
        </div>
        <div class="mt-1 flex flex-wrap gap-1">
          <span class="chip !px-1.5 !py-0 !text-[10px]" :class="rarityClass[def.rarity ?? 'common']">{{
            def.rarity ?? 'common'
          }}</span>
          <span class="chip !px-1.5 !py-0 !text-[10px]">{{ catLabel[def.category ?? ''] ?? def.category }}</span>
          <span v-if="def.combatUsable" class="chip chip-jade !px-1.5 !py-0 !text-[10px]">战斗可用</span>
        </div>
      </div>
    </div>
    <p class="mt-2 text-[11px] leading-relaxed text-bone/55">{{ def.desc }}</p>
    <div class="mt-2 flex gap-2">
      <button v-if="canUse" class="btn btn-sm btn-primary flex-1" @click="emit('use')">使用</button>
      <button class="btn btn-sm btn-ghost" @click="emit('discard')">丢弃</button>
    </div>
  </div>
</template>
