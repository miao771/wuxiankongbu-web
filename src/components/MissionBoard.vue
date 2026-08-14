<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import { rebuildChecklist, rebuildRosterFull } from '../data/story'
import { findCompanionTemplate } from '../data/companions'
import { findScenario, SIDE_SCENARIOS } from '../data/scenarios'

const game = usePlayerStore()
const squad = useSquadStore()
const assigned = computed(() => game.nextMission)
const cleared = computed(() => game.clearedMissions)
const showCleared = ref(false)

// S-11：轮回后重建清单卡（顺序安全，数据源用 rebuildChecklist 而非裸 REBUILD_STATIONS）
// 可见期长于重建期：只要队伍未收齐就可见，否则玩家退出重建期后只剩 2 名队友且失去唯一指引。
const aliveIds = computed(() => squad.members.filter((m) => m.alive).map((m) => m.id))
const showRebuild = computed(() => game.player.cycles >= 1 && !rebuildRosterFull(aliveIds.value))
const rebuildList = computed(() =>
  rebuildChecklist(game.completedScenarios, aliveIds.value).map((st) => ({
    id: st.id,
    title: findScenario(st.id)?.title ?? st.id,
    done: st.done,
    recruits: st.recruits.map((rid) => ({
      name: findCompanionTemplate(rid)?.name ?? rid,
      got: !st.missing.includes(rid)
    }))
  }))
)

// X-20：规则系扩展副本入口（P-25/P-26/P-27，硬前置已落 0b993e8）。
// 不入 MISSION_ORDER、不触发收编链/真相链；仅外挂独立访问入口，复用现有 enterScenario 路由。
// 危险度按副本地表最高威胁值推算，用于卡片配色与骷髅标记（与 LordGodSpace 口径一致）。
function sideDangerLabel(t: number) {
  if (t >= 90) return { text: '极危', cls: 'chip-ember', skulls: 5 }
  if (t >= 75) return { text: '高危', cls: 'chip-ember', skulls: 4 }
  if (t >= 55) return { text: '危险', cls: 'chip-gold', skulls: 3 }
  return { text: '警戒', cls: 'chip', skulls: 2 }
}
const sideList = computed(() =>
  SIDE_SCENARIOS.map((id) => {
    const s = findScenario(id)
    if (!s) return null
    const maxThreat = s.natives.length ? Math.max(...s.natives.map((n) => n.threat)) : 0
    const dl = sideDangerLabel(maxThreat)
    return {
      id: s.id,
      title: s.title,
      theme: s.theme,
      mainTask: s.mainTask,
      reward: s.reward,
      dangerText: dl.text,
      dangerCls: dl.cls,
      skulls: dl.skulls
    }
  }).filter((x): x is NonNullable<typeof x> => x !== null)
)
</script>

<template>
  <div class="panel p-4">
    <h3 class="panel-hd">任务公告板</h3>
    <p class="mb-3 text-xs leading-relaxed text-bone/55">
      副本由主神逐一指派，不可自选。完成当前指派后，主神将投放下一部恐怖片。
    </p>

    <!-- 重建清单（轮回后重建中洲队指引，S-11） -->
    <template v-if="showRebuild">
      <div
        class="lift relative overflow-hidden rounded-card border border-jade/70 p-4"
        style="background: linear-gradient(180deg, color-mix(in srgb, var(--color-jade) 16%, rgb(var(--rgb-void) / 0.4)), rgb(var(--rgb-ash) / 0.6))"
      >
        <div
          class="mb-2 inline-block rounded-md border border-jade/60 bg-jade/10 px-2 py-0.5 text-[11px] tracking-widest text-jade"
        >
          重建清单 · 轮回后重聚中洲队
        </div>
        <p class="mb-3 text-xs leading-relaxed text-bone/60">
          你已轮回 {{ game.player.cycles }} 次。清走首站即脱离重建期，其余队友须由你从下方「已通关副本」重温收编。
        </p>
        <ul class="space-y-2">
          <li
            v-for="st in rebuildList"
            :key="st.id"
            class="flex items-start justify-between gap-2 rounded-lg border border-rust/40 bg-ash/40 px-3 py-2"
          >
            <div class="min-w-0">
              <div class="truncate text-sm font-medium text-bone/85">{{ st.title }}</div>
              <div class="truncate text-[11px] text-bone/45">
                待收编：{{ st.recruits.filter((r) => !r.got).map((r) => r.name).join('、') || '—' }}
              </div>
            </div>
            <span
              class="chip shrink-0 mt-0.5 !py-0 !text-[10px]"
              :class="st.done ? 'chip-jade' : 'chip-ember'"
            >
              {{ st.done ? '已收编' : '未收编' }}
            </span>
          </li>
        </ul>
      </div>
    </template>

    <!-- 当前主神指派 -->
    <template v-if="assigned">
      <div
        class="lift relative overflow-hidden rounded-card border border-ember/70 p-4"
        style="background: linear-gradient(180deg, rgb(var(--rgb-blooddeep) / 0.4), rgb(var(--rgb-ash) / 0.6))"
      >
        <div
          class="mb-2 inline-block rounded-md border border-ember/60 bg-ember/10 px-2 py-0.5 text-[11px] tracking-widest text-emberlit"
        >
          主神当前指派
        </div>
        <div class="flex items-start gap-3">
          <div
            class="h-16 w-16 shrink-0 rounded-lg border border-rust/70 bg-cover bg-center"
            :style="assigned.bg ? { backgroundImage: `url(${assigned.bg})` } : {}"
          ></div>
          <div class="min-w-0">
            <div class="truncate font-display text-lg font-semibold text-emberlit">{{ assigned.title }}</div>
            <div class="truncate text-[11px] text-bone/50">{{ assigned.theme }}</div>
          </div>
        </div>

        <div class="mt-3 space-y-1.5 text-sm">
          <div class="flex items-start gap-2">
            <span class="chip chip-ember mt-0.5 shrink-0 !py-0 !text-[10px]">主线</span>
            <span class="text-bone/85">{{ assigned.mainTask }}</span>
          </div>
          <div v-if="assigned.sideTask" class="flex items-start gap-2">
            <span class="chip chip-gold mt-0.5 shrink-0 !py-0 !text-[10px]">支线</span>
            <span class="text-bone/85">{{ assigned.sideTask }}</span>
          </div>
        </div>

        <div class="rule my-3"></div>

        <div class="flex items-center gap-3 text-[11px] text-bone/50">
          <span class="text-emberlit">◆ {{ assigned.reward.points }}</span> 奖励点
          <span class="ml-2 text-goldlit">◆ {{ assigned.reward.branch }}</span> 支线剧情
        </div>

        <button @click="game.enterScenario(assigned.id)" class="btn btn-sm btn-primary mt-3 w-full">
          接受指派 · 投放此副本
        </button>
      </div>
    </template>

    <div v-else class="rounded-card border border-jade/40 bg-jade/5 p-4 text-sm text-jade">
      所有主神指派副本均已完成。你已遍历轮回投放的每一部恐怖片——余下仅有重温，与无尽的团战。
    </div>

    <!-- 规则系扩展副本（P-25/P-26/P-27，X-20 入口；不入 MISSION_ORDER、不触发收编链） -->
    <div v-if="sideList.length" class="mt-4">
      <div
        class="mb-2 inline-block rounded-md border border-psi/50 bg-psi/10 px-2 py-0.5 text-[11px] tracking-widest text-psilit"
      >
        规则系扩展副本 · 主线之外的手法试炼
      </div>
      <div class="grid gap-2 md:grid-cols-2">
        <div
          v-for="s in sideList"
          :key="s.id"
          class="lift relative overflow-hidden rounded-card border border-psi/60 p-3"
          style="background: linear-gradient(180deg, color-mix(in srgb, var(--color-psi) 20%, rgb(var(--rgb-void) / 0.4)), rgb(var(--rgb-ash) / 0.6))"
        >
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="truncate font-display text-sm font-semibold text-psilit">{{ s.title }}</div>
              <div class="truncate text-[11px] text-bone/50">{{ s.theme }}</div>
            </div>
            <span class="chip shrink-0 !py-0 !text-[10px]" :class="s.dangerCls">{{ s.dangerText }}</span>
          </div>
          <div class="mt-1.5 flex items-start gap-2 text-[11px]">
            <span class="chip chip-psi mt-0.5 shrink-0 !py-0 !text-[10px]">手法</span>
            <span class="text-bone/75">{{ s.mainTask }}</span>
          </div>
          <div class="mt-2 flex items-center gap-3 text-[11px] text-bone/50">
            <span class="text-emberlit">◆ {{ s.reward.points }}</span> 奖励点
            <span class="ml-2 text-goldlit">◆ {{ s.reward.branch }}</span> 支线剧情
          </div>
          <button @click="game.enterScenario(s.id)" class="btn btn-sm btn-primary mt-2.5 w-full">
            投放此规则系副本
          </button>
        </div>
      </div>
    </div>

    <!-- 已通关副本（可重温） -->
    <div v-if="cleared.length" class="mt-4">
      <button
        class="flex w-full items-center justify-between rounded-lg border border-rust/50 px-3 py-2 text-sm text-bone/75 hover:bg-steel/40"
        @click="showCleared = !showCleared"
      >
        <span>已通关副本（可重温）· {{ cleared.length }}</span>
        <span class="text-bone/50">{{ showCleared ? '▲' : '▼' }}</span>
      </button>

      <div v-if="showCleared" class="mt-2 grid gap-2 md:grid-cols-2">
        <div
          v-for="s in cleared"
          :key="s.id"
          class="flex items-center justify-between gap-2 rounded-lg border border-rust/40 bg-ash/40 px-3 py-2"
        >
          <div class="min-w-0">
            <div class="truncate text-sm font-medium text-bone/85">{{ s.title }}</div>
            <div class="truncate text-[11px] text-bone/45">{{ s.theme }}</div>
          </div>
          <button @click="game.enterScenario(s.id)" class="btn btn-sm btn-ghost shrink-0">重温</button>
        </div>
      </div>
    </div>
  </div>
</template>
