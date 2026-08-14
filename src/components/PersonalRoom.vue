<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { LORD_GOD_BROADCAST } from '../data/dialogues'
import { portrait } from '../data/portraits'
import DialogueBox from './DialogueBox.vue'

const game = usePlayerStore()
const p = computed(() => game.player)
// 个人房间：主神播报（休整/记忆）
const lines = LORD_GOD_BROADCAST

function fmt(ts?: number): string {
  if (!ts) return '（无）'
  const d = new Date(ts)
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
const savedAt = computed(() => {
  const raw = localStorage.getItem('xianxia_save_v1')
  if (!raw) return '（无存档）'
  try {
    const d = JSON.parse(raw)
    return fmt(d.savedAt)
  } catch {
    return '（存档异常）'
  }
})
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <div class="panel p-4">
      <h3 class="panel-hd">个人房间</h3>

      <div
        class="flex items-center gap-3 rounded-card border border-rust/70 p-3"
        style="background: linear-gradient(90deg, rgb(var(--rgb-steel) / 0.42), rgb(var(--rgb-ash) / 0.45))"
      >
        <div
          class="h-16 w-16 shrink-0 overflow-hidden rounded-card border-2 border-rustlit/70 shadow-panel portrait-idle"
        >
          <img :src="portrait('player', 'neutral')" class="h-full w-full object-cover" alt="" />
        </div>
        <div class="min-w-0">
          <div class="font-display text-lg font-semibold text-bone">{{ p.name }}</div>
          <div class="mt-1 flex flex-wrap gap-1.5">
            <span class="chip chip-gold">第 {{ p.cycles + 1 }} 世</span>
            <span class="chip chip-ember">基因锁 {{ p.geneLock }} 层</span>
          </div>
        </div>
      </div>

      <div class="mt-3 grid grid-cols-2 gap-1.5">
        <div class="stat-cell !items-start !px-3">
          <span class="text-[10px] text-bone/45">生命</span>
          <span class="font-display text-sm text-emberlit">{{ p.hp }} / {{ p.maxHp }}</span>
        </div>
        <div class="stat-cell !items-start !px-3">
          <span class="text-[10px] text-bone/45">奖励点</span>
          <span class="font-display text-sm text-emberlit">{{ p.rewardPoints }}</span>
        </div>
        <div class="stat-cell !items-start !px-3">
          <span class="text-[10px] text-bone/45">支线剧情</span>
          <span class="font-display text-sm text-goldlit">{{ p.branchPoints }}</span>
        </div>
        <div class="stat-cell !items-start !px-3">
          <span class="text-[10px] text-bone/45">血统</span>
          <span class="font-display text-sm text-psilit">{{ p.bloodline ?? '无' }}</span>
        </div>
      </div>

      <p class="mt-3 text-xs leading-relaxed text-bone/50">
        这里是你的私人房间。主神在每个副本间隙把你送回此处休整，记忆与强化会被保留，伤势亦在此复原。
      </p>

      <!-- 存档系统 -->
      <div class="panel panel-danger mt-4 p-3">
        <div class="mb-2.5 flex items-center justify-between">
          <span class="panel-hd panel-hd-danger !mb-0 !text-xs">存档 · 轮回印记</span>
          <span class="text-[10px] text-bone/40">上次存档：{{ savedAt }}</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button @click="game.saveGame()" class="btn btn-sm btn-primary">立即存档</button>
          <button @click="game.loadGame()" class="btn btn-sm btn-ghost">读取存档</button>
          <button @click="game.exportSave()" class="btn btn-sm btn-ghost">导出 JSON</button>
          <button @click="game.importSaveFromFile()" class="btn btn-sm btn-ghost">导入 JSON</button>
        </div>
        <p class="mt-2 text-[10px] leading-relaxed text-bone/35">
          仅在主神空间手动存档，免费、不耗资源；副本与战棋内无法保存，刷新将回到上次枢纽存档。导出可备份或迁移。
        </p>
      </div>
    </div>

    <div class="panel overflow-hidden p-0">
      <DialogueBox :lines="lines" title="主神播报" :show-choices="false" />
    </div>
  </div>
</template>
