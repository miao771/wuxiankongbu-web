<script setup lang="ts">
import { computed } from 'vue'
import type { Attributes, AttrKey } from '../game/types'
import { ATTR_LABELS } from '../data/balance'
import { findSkill } from '../data/exchanges'

const props = defineProps<{
  name: string
  attributes: Attributes
  bloodline?: string
  geneLock?: number
  skills?: string[]
  loyalty?: number
  trust?: number
  traits?: string[]
  alive?: boolean
  subtitle?: string
}>()

const order: AttrKey[] = ['str', 'int', 'agi', 'vit', 'spi', 'mag']
const skillName = (s: string) => findSkill(s)?.name ?? s
const hasRel = computed(() => props.loyalty !== undefined || props.trust !== undefined)
</script>

<template>
  <div class="panel p-4">
    <div class="mb-3 flex items-center gap-2">
      <h3 class="panel-hd !mb-0">{{ name }}</h3>
      <span v-if="subtitle" class="text-[11px] text-bone/45">{{ subtitle }}</span>
    </div>

    <!-- 六维属性 -->
    <div class="grid grid-cols-3 gap-2">
      <div v-for="k in order" :key="k" class="stat-cell !items-start !px-3">
        <span class="text-[10px] text-bone/45">{{ ATTR_LABELS[k] }}</span>
        <span class="font-display text-sm text-emberlit">{{ attributes[k] }}</span>
      </div>
    </div>

    <!-- 血统 / 基因锁 -->
    <div v-if="geneLock !== undefined || bloodline" class="mt-2 flex flex-wrap gap-1.5">
      <span v-if="geneLock !== undefined" class="chip chip-ember">基因锁 {{ geneLock }} 层</span>
      <span v-if="bloodline" class="chip chip-psi">{{ '' }}{{ bloodline }}</span>
    </div>

    <!-- 技能 / 血统能力 -->
    <div v-if="skills && skills.length" class="mt-2">
      <div class="mb-1 text-[10px] text-bone/45">技能 / 血统能力</div>
      <div class="flex flex-wrap gap-1">
        <span v-for="s in skills" :key="s" class="chip !px-1.5 !py-0 !text-[10px]">{{ skillName(s) }}</span>
      </div>
    </div>

    <!-- 羁绊 -->
    <div v-if="hasRel" class="mt-3 space-y-1.5">
      <div v-if="loyalty !== undefined" class="flex items-center gap-2 text-[10px]">
        <span class="w-8 shrink-0 text-bone/45">忠诚</span>
        <div class="bar h-1.5 flex-1">
          <div class="bar-fill bar-hp" :style="{ width: loyalty + '%' }"></div>
        </div>
        <span class="w-6 text-right text-bone/45">{{ loyalty }}</span>
      </div>
      <div v-if="trust !== undefined" class="flex items-center gap-2 text-[10px]">
        <span class="w-8 shrink-0 text-bone/45">信任</span>
        <div class="bar h-1.5 flex-1">
          <div class="bar-fill bar-gold" :style="{ width: trust + '%' }"></div>
        </div>
        <span class="w-6 text-right text-bone/45">{{ trust }}</span>
      </div>
    </div>

    <!-- 行为标签 -->
    <div v-if="traits && traits.length" class="mt-2 flex flex-wrap gap-1">
      <span v-for="t in traits" :key="t" class="chip !px-1.5 !py-0 !text-[10px]">{{ t }}</span>
    </div>

    <div v-if="alive === false" class="mt-2 text-[11px] font-semibold tracking-wide text-blood">
      ✖ 已阵亡 · 不可召回
    </div>
  </div>
</template>
