<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { findItem } from '../data/items'
import type { ItemDef, ItemInstance, ItemCategory } from '../game/types'
import ItemCard from './ItemCard.vue'

const game = usePlayerStore()
const tab = ref<ItemCategory | 'all'>('all')

const CATS: { id: ItemCategory | 'all'; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'weapon', label: '武器' },
  { id: 'consumable', label: '消耗品' },
  { id: 'serum', label: '血统药剂' },
  { id: 'skillbook', label: '技能媒介' },
  { id: 'material', label: '材料' },
  { id: 'quest', label: '剧情' }
]

interface Row {
  inst: ItemInstance
  def: ItemDef
}
const rows = computed<Row[]>(() =>
  game.player.items
    .map((inst) => ({ inst, def: findItem(inst.defId) }))
    .filter((x): x is Row => !!x.def)
)
const filtered = computed<Row[]>(() =>
  tab.value === 'all' ? rows.value : rows.value.filter((x) => x.def.category === tab.value)
)

function useItem(defId: string) {
  game.useItem(defId)
}
function discard(defId: string) {
  game.removeItem(defId, 1)
  game.flash('已丢弃')
}
</script>

<template>
  <div class="space-y-4">
    <div class="panel p-4">
      <div class="flex items-center justify-between">
        <h3 class="panel-hd">纳戒 · 储物空间</h3>
        <span class="chip">容量 {{ rows.length }} / 64</span>
      </div>
      <p class="mt-1 text-xs leading-relaxed text-bone/50">
        从兑换中心购入的武器、药剂、材料皆存于纳戒。消耗品可在战斗中使用，血统药剂与技能媒介需在兑换 / 装备处处理。
      </p>
      <div class="mt-3 flex flex-wrap gap-1.5">
        <button
          v-for="c in CATS"
          :key="c.id"
          class="btn btn-sm"
          :class="tab === c.id ? 'btn-primary' : 'btn-ghost'"
          @click="tab = c.id"
        >
          {{ c.label }}
        </button>
      </div>
    </div>

    <div v-if="filtered.length" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <ItemCard
        v-for="x in filtered"
        :key="x.inst.uid"
        :inst="x.inst"
        :def="x.def"
        @use="useItem(x.def.id)"
        @discard="discard(x.def.id)"
      />
    </div>
    <div v-else class="panel p-8 text-center text-sm text-bone/40">
      纳戒空空如也——去兑换中心搜刮吧。
    </div>
  </div>
</template>
