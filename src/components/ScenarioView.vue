<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, defineAsyncComponent } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import DialogueBox from './DialogueBox.vue'
import ZoneMap from './ZoneMap.vue'
// ink 编译器体积大，剧情演出按需加载
const StoryView = defineAsyncComponent(() => import('./StoryView.vue'))
import type { Outcome, AttrKey } from '../game/types'
import { OTHER_TEAMS } from '../data/lore'
import { ATTR_LABELS } from '../data/balance'

const game = usePlayerStore()
const squad = useSquadStore()
const sc = computed(() => game.scenario)
const enc = computed(() => game.encounter)

// —— 限时遭遇真实倒计时（Encounter.timer）：进入即读秒，归零前未抉择则超时结算 ——
const timeLeft = ref(0)
let timerHandle: ReturnType<typeof setInterval> | null = null
const encTimer = computed(() => enc.value?.timer ?? 0)
function clearTimer() {
  if (timerHandle) {
    clearInterval(timerHandle)
    timerHandle = null
  }
  timeLeft.value = 0
}
function startTimer() {
  clearTimer()
  const secs = encTimer.value
  if (secs > 0 && game.scene === 'scenario') {
    timeLeft.value = secs
    timerHandle = setInterval(() => {
      timeLeft.value -= 1
      if (timeLeft.value <= 0) {
        clearTimer()
        game.timeoutEncounter()
      }
    }, 1000)
  }
}
watch(
  () => game.encounterId,
  () => {
    if (game.scene === 'scenario') startTimer()
  }
)
watch(
  () => game.scene,
  (s) => {
    if (s === 'scenario') startTimer()
    else clearTimer()
  }
)
onMounted(() => {
  if (game.scene === 'scenario') startTimer()
})
onBeforeUnmount(() => clearTimer())
// 存活队友：可指派执行"可委派"的属性检定
const aliveMembers = computed(() => squad.members.filter((m) => m.alive))
function attrLabel(k: AttrKey) {
  return ATTR_LABELS[k]
}

// 团战对手队伍名 / 是否已抹杀 / 触发入口（与 ScenarioView 的 Boss 战按钮并列）
function teamName(id: string) {
  return OTHER_TEAMS.find((t) => t.id === id)?.name ?? '对手队伍'
}
// A-13：副本内团战是剧情正战（所在遭遇为无 choices/next 的末节点，按钮即唯一出口），
// 不受世界账本 alive 拦截；已被抹杀的队伍在此只做「记忆复现」提示，按钮保持可用。
function teamErased(id: string) {
  const lt = game.worldTeams.find((t) => t.id === id)
  return lt ? !lt.alive : false
}
function launchTeamBattle() {
  const id = enc.value?.teamBattleVs
  if (id) game.startTeamBattleVs(id)
}
const npc = computed(() =>
  enc.value?.npcRef ? sc.value?.natives.find((n) => n.id === enc.value!.npcRef) : undefined
)
const dialogueDone = ref(false)
const storyDone = ref(false)

// 仅在切换遭遇时重置对话/剧情演出
watch(
  () => game.encounterId,
  () => {
    dialogueDone.value = false
    storyDone.value = false
  }
)

function onStoryDone(outcome?: Outcome) {
  // 叙事线若判定了抹杀/阵亡（如死神来了·无视征兆），直接导向结算，不再展示遭遇选项
  if (outcome === 'erased' || outcome === 'dead') {
    game.finishByOutcome(outcome)
    return
  }
  storyDone.value = true
  const enc = game.encounter
  // 剧情播完后展示该遭遇自身的选项，交由玩家推进（修复“剧情后直接结算”的问题）
  // 仅当遭遇本身没有选项时，才自动推进 / 通关结算
  if (!enc || !enc.choices || enc.choices.length === 0) {
    game.advanceAfterStory(enc?.next)
  }
}
</script>

<template>
  <div class="panel overflow-hidden p-0">
    <!-- 遭遇挂载的剧情线（ink 式分支） -->
    <div v-if="enc?.story && !storyDone" class="relative border-b border-rust/70">
      <StoryView :key="enc.story" :story-id="enc.story" :title="enc.title" @done="onStoryDone" />
    </div>

    <!-- 普通遭遇内容 -->
    <div v-if="!enc?.story || storyDone">
      <!-- 场景头图（宽屏加高：全宽布局下矮头图会显得像一条色带） -->
      <div
        class="relative h-48 w-full bg-cover bg-center lg:h-60 2xl:h-72"
        :style="sc?.bg ? { backgroundImage: `url(${sc.bg})` } : {}"
      >
        <div
          class="absolute inset-0"
          style="background: linear-gradient(180deg, rgb(var(--rgb-ash) / .25) 0%, rgb(var(--rgb-ash) / .78) 60%, var(--color-ash) 100%)"
        ></div>
        <!-- 顶部危险条纹 -->
        <div
          class="absolute inset-x-0 top-0 h-[3px]"
          style="background: linear-gradient(90deg, transparent, var(--color-blood) 30%, var(--color-emberlit) 50%, var(--color-blood) 70%, transparent)"
        ></div>

        <div class="absolute bottom-3 left-4 right-4">
          <div class="flex items-center gap-2">
            <span class="chip chip-ember">{{ sc?.title }}</span>
            <span v-if="enc?.zone" class="chip">{{ enc.zone }}</span>
            <span class="text-[11px] text-bone/50">{{ sc?.theme }}</span>
          </div>
          <div class="mt-1 font-display text-xl font-semibold tracking-wide text-bone drop-shadow">
            {{ enc?.title }}
          </div>
        </div>
      </div>

      <!-- 副本地图：encounters 有向图解出的空间拓扑，常驻一条轨 + 可展开全图 -->
      <ZoneMap />

      <!-- 内容列：全宽布局下仍锁住行长（阅读舒适行宽 ~70 字），超宽屏居中而非拉满 -->
      <div class="mx-auto w-full max-w-[900px] p-4 2xl:max-w-[1040px]">
        <!-- 限时遭遇真实倒计时：归零前未做出选择 → 超时结算（带惩罚，但不软锁） -->
        <div
          v-if="timeLeft > 0"
          class="mb-3 flex items-center gap-3 rounded-lg border border-blood/50 bg-blood/10 px-3 py-2"
        >
          <span class="chip chip-ember shrink-0 animate-dangerPulse">主线倒计时</span>
          <div class="h-2 flex-1 overflow-hidden rounded bg-scrim-dock">
            <div
              class="h-full bg-blood transition-[width] duration-1000 ease-linear"
              :style="{ width: (timeLeft / encTimer) * 100 + '%' }"
            />
          </div>
          <span class="font-mono text-lg font-bold tabular-nums text-emberlit">{{ timeLeft }}s</span>
        </div>
        <!-- 原生 NPC -->
        <div
          v-if="npc"
          class="mb-4 flex items-center gap-3 rounded-card border p-3"
          :class="
            npc.kind === 'threat'
              ? 'border-blood/60 animate-dangerPulse'
              : npc.kind === 'ally'
                ? 'border-jade/45'
                : 'border-rust/70'
          "
          :style="
            npc.kind === 'threat'
              ? 'background:linear-gradient(90deg,rgb(var(--rgb-blood) / .22),rgb(var(--rgb-ash) / .5))'
              : 'background:linear-gradient(90deg,rgb(var(--rgb-steel) / .38),rgb(var(--rgb-ash) / .5))'
          "
        >
          <div
            class="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 shadow-panel portrait-idle"
            :class="npc.kind === 'threat' ? 'border-blood' : 'border-rustlit/70'"
          >
            <img v-if="npc.image" :src="npc.image" class="h-full w-full object-cover" alt="" />
            <div v-else class="flex h-full w-full items-center justify-center text-xl text-blood/60">
              ☠
            </div>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span
                class="font-display font-semibold"
                :class="npc.kind === 'threat' ? 'text-emberlit' : 'text-bone'"
                >{{ npc.name }}</span
              >
              <span
                class="chip"
                :class="
                  npc.kind === 'threat'
                    ? 'chip-ember'
                    : npc.kind === 'ally'
                      ? 'chip-jade'
                      : ''
                "
              >
                {{ npc.kind === 'threat' ? '威胁' : npc.kind === 'ally' ? '可结盟' : '中立' }}
              </span>
              <span v-if="npc.kind === 'threat'" class="text-[11px] text-blood/80"
                >威胁度 {{ npc.threat }}</span
              >
            </div>
            <div class="mt-1 text-xs leading-relaxed text-bone/65">{{ npc.desc }}</div>
          </div>
        </div>

        <!-- 对话演出 -->
        <div
          v-if="enc?.dialogue && !dialogueDone"
          class="mb-4 overflow-hidden rounded-card border border-rust/70 bg-scrim-panel"
        >
          <DialogueBox :lines="enc.dialogue" @finished="dialogueDone = true" :show-choices="false" />
        </div>

        <!-- 旁白文本 -->
        <p
          v-if="dialogueDone || !enc?.dialogue"
          class="mb-4 whitespace-pre-line border-l-2 border-rust/80 pl-3.5 text-sm leading-loose text-bone/85"
        >
          {{ enc?.text }}
        </p>

        <!-- 选项 -->
        <div v-if="dialogueDone || !enc?.dialogue" class="space-y-2">
          <!-- Boss 遭遇：文字选项降级为"战前布置"，无论成败都会踏上战场 -->
          <div
            v-if="enc?.combat"
            class="mb-2 flex items-center gap-2 rounded-lg border border-blood/40 bg-blood/10 px-3 py-2"
          >
            <span class="chip chip-ember shrink-0">战前布置</span>
            <span class="text-[11px] leading-relaxed text-bone/70"
              >这一战无法用言语绕开。以下抉择只决定你以怎样的姿态站上战场——检定成功削弱它，失败则你带伤迎敌。</span
            >
          </div>

          <div v-for="(c, i) in enc?.choices" :key="i" class="space-y-1">
            <button @click="game.choose(i)" class="choice">
              {{ c.label }}
            </button>
            <!-- 可指派队友：用队友属性执行该检定；成功加信任、失败受伤掉忠诚（独身时无此选项） -->
            <div
              v-if="c.check && c.delegatable && aliveMembers.length"
              class="flex flex-wrap items-center gap-1.5 pl-6"
            >
              <span class="text-[10px] text-bone/35">指派队友：</span>
              <button
                v-for="m in aliveMembers"
                :key="m.id"
                @click="game.choose(i, { delegate: m.id })"
                class="rounded border border-jade/40 bg-jade/10 px-2 py-0.5 text-[11px] text-jade transition hover:bg-jade/20"
              >
                {{ m.name }}（{{ attrLabel(c.check.attr) }} {{ m.attributes[c.check.attr] }}）
              </button>
            </div>
          </div>

          <button
            v-if="enc?.combat"
            @click="game.startCombat(enc.combat)"
            class="btn btn-danger mt-3 w-full animate-dangerPulse"
          >
            ⚔ 不做布置，直接迎战 {{ npc?.name ?? '强敌' }}
          </button>

          <button
            v-if="enc?.teamBattleVs"
            @click="launchTeamBattle()"
            class="btn btn-danger mt-3 w-full animate-dangerPulse"
          >
            ⚔ 进入团战 · 对阵 {{ teamName(enc.teamBattleVs) }}
          </button>
          <p
            v-if="enc?.teamBattleVs && teamErased(enc.teamBattleVs)"
            class="mt-1.5 text-[11px] text-bone/40"
          >
            该队已在世界线中被抹杀——此战为主神回放的记忆复现，不再改写世界档案。
          </p>
        </div>

        <button
          v-if="dialogueDone || !enc?.dialogue"
          @click="game.randomEvent()"
          :disabled="game.exploreLeft <= 0"
          class="mt-3 w-full rounded-lg border border-dashed px-3 py-2 text-xs transition"
          :class="
            game.exploreLeft > 0
              ? 'border-bone/15 text-bone/45 hover:border-bone/30 hover:text-bone/75'
              : 'border-bone/10 text-bone/25'
          "
        >
          ⌕ 探查环境（危险度 +10 · 剩余 {{ game.exploreLeft }} 次）
        </button>
      </div>
    </div>
  </div>
</template>
