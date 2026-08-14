<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { OTHER_TEAMS, membersOf, TEAM_MOVIE, DUNGEONS, DEMON_CHARS } from '../data/lore'
import { findScenario } from '../data/scenarios'
import { teamIntel } from '../game/worldSim'
import { TEAM_TALK } from '../data/dialogues'
import type { DialogueLine } from '../game/types'
import DialogueBox from './DialogueBox.vue'

const game = usePlayerStore()
const unlocked = computed(() => !!game.player.flags['teamBattleWon'])

// 各真实队伍的实时世界读数（与玩家同步成长的"大家都在变强"可视化）
const intel = computed(() => game.worldTeams.map((t) => teamIntel(t)))
function intelOf(id: string) {
  return intel.value.find((i) => i.id === id)
}

// 匿名档（W-19 裁定一 (a)）：永久不可接触的纯背景队，UI 显「档案未接触」口径，不补人设
const ANON_TEAMS = new Set(['dongmei', 'ximei', 'senzhou', 'feizhou'])

// 恶魔队人设已存于 DEMON_CHARS（W-19 裁定二·特例①），archetype 沿中洲对应成员镜像
const DEMON_ARCHETYPE: Record<string, 'intel' | 'bruiser' | 'cultivation' | 'tech' | 'balanced'> = {
  d_zhengzha: 'bruiser',
  d_chuxuan: 'intel',
  d_zhaoyingkong: 'bruiser',
  d_zhangheng: 'tech',
  d_lingdian: 'bruiser'
}

// 队伍成员独立画像（天神/南炎洲已细化；恶魔队读 DEMON_CHARS；匿名四队走占位口径）
function membersFor(teamId: string) {
  const rich = membersOf(teamId)
  if (rich.length) return rich
  if (teamId === 'demon') {
    return DEMON_CHARS.filter((c) => c.team === 'demon').map((c) => ({
      id: c.id,
      team: c.team,
      name: c.name,
      role: c.role,
      personality: c.note,
      archetype: DEMON_ARCHETYPE[c.id] ?? 'balanced',
      quote: c.quote ?? ''
    }))
  }
  const t = OTHER_TEAMS.find((x) => x.id === teamId)
  return (t?.members ?? []).map((name) => ({
    id: teamId + '_' + name,
    team: teamId,
    name,
    role: '成员',
    personality: '',
    archetype: 'balanced' as const,
    quote: ''
  }))
}

// 团战入口：有主题电影且副本已实装→进入电影副本（指定电影里的指定团战）；
// 电影副本未实装时回退到直接读账本开战，避免按钮静默失效（如 demon→transformers 尚未落地）。
function launchTeamBattle(teamId: string) {
  const movie = TEAM_MOVIE[teamId]
  if (movie && findScenario(movie)) game.enterScenario(movie)
  else game.startTeamBattleVs(teamId)
}

// 主题电影团战标签：按 DUNGEONS 正典标题显示，避免写死的 starship/lotr 误标其它队伍
function movieTitle(teamId: string): string {
  const movie = TEAM_MOVIE[teamId]
  if (!movie) return ''
  return DUNGEONS.find((d) => d.id === movie)?.title ?? movie
}

// 跨队对峙台词
const dlgLines = ref<DialogueLine[] | null>(null)
function openTalk(teamId: string) {
  dlgLines.value = TEAM_TALK[teamId] ?? null
}
</script>

<template>
  <div class="space-y-4">
    <div class="panel panel-danger p-4">
      <h3 class="panel-hd panel-hd-danger">其它队伍 · 镜像回廊</h3>
      <p v-if="!unlocked" class="mt-2 text-xs leading-relaxed text-bone/60">
        不同队伍分处不同的<b class="text-emberlit">主神空间</b>（不同盒子宇宙），平时无法踏入彼此的房间。
        唯有在<b class="text-emberlit">团战</b>中，主神才会临时开启通往对手队伍记忆的镜像回廊。
        先去广场匹配一场团战（恶魔队）吧。
      </p>
      <p v-else class="mt-2 text-xs leading-relaxed text-jade/80">
        团战已胜——镜像回廊开启，以下为已知对手队伍的情报档案与实时估算战力。
        它们同样在各自的主神空间里经历副本、兑换强化，与你同步变强。
      </p>
    </div>

    <div v-if="unlocked" class="grid gap-3 sm:grid-cols-2">
      <div
        v-for="t in OTHER_TEAMS"
        :key="t.id"
        class="lift rounded-card border border-rust/70 p-3"
        style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="font-display font-semibold text-bone">{{ t.name }}</div>
            <div class="mb-1 text-[11px] text-emberlit/75">{{ ANON_TEAMS.has(t.id) ? '档案未接触' : t.role }}</div>
            <span
              v-if="TEAM_MOVIE[t.id]"
              class="chip !px-1.5 !py-0 !text-[10px] chip-gold"
              >{{ movieTitle(t.id) }}主题团战</span
            >
          </div>
          <div class="flex shrink-0 flex-col gap-1">
            <button
              class="btn btn-sm btn-danger"
              :disabled="intelOf(t.id) && !intelOf(t.id)!.alive"
              @click="launchTeamBattle(t.id)"
            >
              发起团战
            </button>
            <button v-if="TEAM_TALK[t.id]" class="btn btn-sm" @click="openTalk(t.id)">
              查看对话
            </button>
          </div>
        </div>
        <p class="text-[11px] leading-relaxed text-bone/55">{{ t.desc }}</p>

        <!-- 队员画像（匿名四队显「档案未接触」口径，不补人设） -->
        <div v-if="!ANON_TEAMS.has(t.id)" class="mt-2 space-y-1.5">
          <div
            v-for="m in membersFor(t.id)"
            :key="m.id"
            class="rounded-lg border border-rust/40 bg-scrim-panel px-2 py-1.5"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-bone/90">{{ m.name }}</span>
              <span class="chip !px-1.5 !py-0 !text-[10px]">{{ m.role }}</span>
            </div>
            <div v-if="m.personality" class="mt-0.5 text-[11px] leading-relaxed text-bone/55">
              {{ m.personality }}
            </div>
          </div>
        </div>
        <div
          v-else
          class="mt-2 space-y-1 rounded-lg border border-rust/40 bg-scrim-panel px-2 py-1.5 text-[11px] leading-relaxed"
        >
          <div class="text-bone/45">仅存战力估算（见右侧读数）</div>
          <div class="text-bone/35">（不同盒子宇宙，情报不可得）</div>
        </div>

        <div
          v-if="intelOf(t.id)"
          class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-bone/70"
        >
          <span>基因锁 <b class="text-emberlit">{{ intelOf(t.id)!.geneLock }}</b> 层</span>
          <span>血统 <b class="text-jade/80">{{ intelOf(t.id)!.bloodline }}</b></span>
          <span>估算战力 <b class="text-frost/80">{{ intelOf(t.id)!.power }}</b></span>
          <span v-if="!intelOf(t.id)!.alive" class="text-blood">· 已抹杀</span>
        </div>
      </div>
    </div>

    <div v-else class="panel p-8 text-center text-sm text-bone/40">
      🔒 镜像回廊锁定中——赢得一场团战以解锁。
    </div>

    <!-- 跨队对峙台词弹层 -->
    <div
      v-if="dlgLines"
      class="fixed inset-0 z-40 flex items-center justify-center bg-scrim-strong p-4"
      @click.self="dlgLines = null"
    >
      <div
        class="lift w-full max-w-lg overflow-hidden rounded-card border border-rust/70 shadow-panel"
        style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.6), rgb(var(--rgb-ash) / 0.92))"
      >
        <DialogueBox :lines="dlgLines" @finished="dlgLines = null" />
      </div>
    </div>
  </div>
</template>
