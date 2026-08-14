<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { BLOODLINES, SKILLS, ITEMS } from '../data/exchanges'
import { ATTR_LABELS, ATTR_BUY_COST } from '../data/balance'
import type { AttrKey } from '../game/types'

const game = usePlayerStore()
const tab = ref<'attr' | 'blood' | 'skill' | 'item'>('attr')
const p = computed(() => game.player)
const attrKeys = ['str', 'int', 'agi', 'vit', 'spi', 'mag'] as AttrKey[]

const TABS = [
  { id: 'attr', label: '属性强化', icon: '◆' },
  { id: 'blood', label: '血统', icon: '❂' },
  { id: 'skill', label: '技能', icon: '✦' },
  { id: 'item', label: '道具', icon: '⬡' }
] as const

const ATTR_TONE: Record<AttrKey, string> = {
  str: 'text-emberlit',
  int: 'text-frost',
  agi: 'text-jade',
  vit: 'text-goldlit',
  spi: 'text-psilit',
  mag: 'text-psi'
}
function afford(points: number, branch: number) {
  return p.value.rewardPoints >= points && p.value.branchPoints >= branch
}
</script>

<template>
  <div class="panel panel-psi p-4">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h3 class="panel-hd panel-hd-psi !mb-0">兑换中心 · 主神光球</h3>
      <div class="flex gap-2">
        <span class="chip chip-ember">奖励点 {{ p.rewardPoints }}</span>
        <span class="chip chip-gold">支线 {{ p.branchPoints }}</span>
      </div>
    </div>

    <!-- 分类 -->
    <div class="mb-4 flex flex-wrap gap-1.5">
      <button
        v-for="t in TABS"
        :key="t.id"
        @click="tab = t.id"
        class="btn btn-sm"
        :class="tab === t.id ? 'btn-psi' : 'btn-ghost'"
      >
        <i class="not-italic opacity-70">{{ t.icon }}</i> {{ t.label }}
      </button>
    </div>

    <!-- 属性强化 -->
    <div v-if="tab === 'attr'" class="grid gap-2 sm:grid-cols-2">
      <div
        v-for="k in attrKeys"
        :key="k"
        class="flex items-center gap-3 rounded-lg border border-rust/60 px-3 py-2.5"
        style="background: linear-gradient(90deg, rgb(var(--rgb-steel) / 0.4), rgb(var(--rgb-ash) / 0.4))"
      >
        <span class="w-14 text-sm text-bone/80">{{ ATTR_LABELS[k] }}</span>
        <span class="font-display text-xl font-semibold" :class="ATTR_TONE[k]">
          {{ p.attributes[k] }}
        </span>
        <button
          @click="game.buyAttr(k)"
          class="btn btn-sm ml-auto"
          :class="p.rewardPoints >= ATTR_BUY_COST ? 'btn-primary' : 'btn-ghost'"
        >
          强化 · {{ ATTR_BUY_COST }}点
        </button>
      </div>
    </div>

    <!-- 血统 -->
    <div v-else-if="tab === 'blood'" class="grid gap-2.5 sm:grid-cols-2">
      <div
        v-for="b in BLOODLINES"
        :key="b.id"
        class="lift rounded-card border p-3"
        :class="p.bloodline === b.id ? 'border-psi/70 shadow-psi' : 'border-rust/70'"
        style="background: linear-gradient(180deg, rgb(var(--rgb-psi) / 0.1), rgb(var(--rgb-ash) / 0.5))"
      >
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-psilit">{{ b.name }}</span>
          <span v-if="p.bloodline === b.id" class="chip chip-jade">已拥有</span>
        </div>
        <p class="mt-1.5 min-h-[34px] text-xs leading-relaxed text-bone/60">{{ b.desc }}</p>
        <div class="mt-2 flex items-center gap-2">
          <span class="chip chip-gold">{{ b.cost.points }}点 / {{ b.cost.branch }}支线</span>
          <button
            v-if="p.bloodline !== b.id"
            @click="game.buyBloodline(b.id)"
            class="btn btn-sm ml-auto"
            :class="afford(b.cost.points, b.cost.branch) ? 'btn-psi' : 'btn-ghost'"
          >
            兑换
          </button>
        </div>
      </div>
    </div>

    <!-- 技能 -->
    <div v-else-if="tab === 'skill'" class="grid gap-2.5 sm:grid-cols-2">
      <div
        v-for="s in SKILLS"
        :key="s.id"
        class="lift rounded-card border p-3"
        :class="p.skills.includes(s.id) ? 'border-gold/60 shadow-gold' : 'border-rust/70'"
        style="background: linear-gradient(180deg, rgb(var(--rgb-gold) / 0.08), rgb(var(--rgb-ash) / 0.5))"
      >
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-goldlit">{{ s.name }}</span>
          <span v-if="p.skills.includes(s.id)" class="chip chip-jade">已掌握</span>
        </div>
        <p class="mt-1.5 min-h-[34px] text-xs leading-relaxed text-bone/60">{{ s.desc }}</p>
        <div class="mt-2 flex items-center gap-2">
          <span class="chip chip-gold">{{ s.cost.points }}点 / {{ s.cost.branch }}支线</span>
          <button
            v-if="!p.skills.includes(s.id)"
            @click="game.buySkill(s.id)"
            class="btn btn-sm ml-auto"
            :class="afford(s.cost.points, s.cost.branch) ? 'btn-primary' : 'btn-ghost'"
          >
            兑换
          </button>
        </div>
      </div>
    </div>

    <!-- 道具 -->
    <div v-else class="grid gap-2.5 sm:grid-cols-2">
      <div
        v-for="i in ITEMS"
        :key="i.id"
        class="lift rounded-card border p-3"
        :class="p.items.some((x) => x.defId === i.id) ? 'border-frost/50' : 'border-rust/70'"
        style="background: linear-gradient(180deg, rgb(var(--rgb-frost) / 0.08), rgb(var(--rgb-ash) / 0.5))"
      >
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-frost">{{ i.name }}</span>
          <span v-if="p.items.some((x) => x.defId === i.id)" class="chip chip-jade">已持有</span>
        </div>
        <p class="mt-1.5 min-h-[34px] text-xs leading-relaxed text-bone/60">{{ i.desc }}</p>
        <div class="mt-2 flex items-center gap-2">
          <span class="chip chip-gold">{{ i.cost.points }}点 / {{ i.cost.branch }}支线</span>
          <button
            v-if="!p.items.some((x) => x.defId === i.id)"
            @click="game.buyItem(i.id)"
            class="btn btn-sm ml-auto"
            :class="afford(i.cost.points, i.cost.branch) ? 'btn-primary' : 'btn-ghost'"
          >
            兑换
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
