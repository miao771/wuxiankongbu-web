<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import { useSettingsStore } from '../stores/settings'
import { useViewport } from '../composables/useUi'
import { OUTPOST_BATTLE } from '../data/balance'
import { startAmbience, stopAmbience, LORD_ROOM_ZONE } from '../game/audio'
import ExchangeCenter from './ExchangeCenter.vue'
import PersonalRoom from './PersonalRoom.vue'
import SquadQuarters from './SquadQuarters.vue'
import SquadRooms from './SquadRooms.vue'
import MissionBoard from './MissionBoard.vue'
import TrainingArea from './TrainingArea.vue'
import ManufactureWorkshop from './ManufactureWorkshop.vue'
import BagView from './BagView.vue'
import BarView from './BarView.vue'
import OtherTeamsView from './OtherTeamsView.vue'
import SquadPanel from './SquadPanel.vue'
import RepairBay from './RepairBay.vue'
import ChangeLogView from './ChangeLogView.vue'
import DialogueBox from './DialogueBox.vue'
import { DROP_CEREMONY, SCENARIO_COLD_OPEN, PLAZA_RUMORS } from '../data/dialogues'
import type { DialogueLine } from '../game/types'
import { sfx } from '../game/audio'

const game = usePlayerStore()
const settings = useSettingsStore()
// A-16：移动态导航/返回键切换（<640px）
const { isMobile } = useViewport()
const { t } = useI18n()
type Room = 'square' | 'exchange' | 'room' | 'squad' | 'rooms' | 'bag' | 'bar' | 'other' | 'board' | 'train' | 'forge' | 'repair'
const room = ref<Room>('square')
const showChangelog = ref(false)

// X-05 E8：主神空间功能区环境垫音——切区即叠对应分区垫音（不换 BGM），独身开局队友房间更空。
// 离开主神空间（组件卸载）时停掉分区垫音，避免跨场景悬挂。
watch(
  room,
  (r) => startAmbience(LORD_ROOM_ZONE[r] ?? 'plaza', { empty: useSquadStore().members.length === 0 }),
  { immediate: true }
)
onUnmounted(() => stopAmbience())

const nav: { id: Room; key: string; icon: string }[] = [
  { id: 'square', key: 'nav.square', icon: '◉' },
  { id: 'exchange', key: 'nav.exchange', icon: '⬡' },
  { id: 'room', key: 'nav.room', icon: '⌂' },
  { id: 'squad', key: 'nav.squad', icon: '⚑' },
  { id: 'rooms', key: 'nav.rooms', icon: '🚪' },
  { id: 'bag', key: 'nav.bag', icon: '💍' },
  { id: 'bar', key: 'nav.bar', icon: '🍺' },
  { id: 'other', key: 'nav.other', icon: '🌐' },
  { id: 'board', key: 'nav.board', icon: '☰' },
  { id: 'repair', key: 'nav.repair', icon: '✚' },
  { id: 'train', key: 'nav.train', icon: '⚔' },
  { id: 'forge', key: 'nav.forge', icon: '⚙' }
]

// 前哨战（团战/复制体）首胜与否：正典允许反复挑战，但复胜只折算线索性微额（A-12），
// 这里如实告知玩家，避免奖励被静默削减。
const demonWon = computed(() => game.player.flags['teamBattleWon'] === true)
const cloneWon = computed(() => game.player.flags['cloneBattleWon'] === true)
const repeatPct = Math.round(OUTPOST_BATTLE.repeatPointsRate * 100)

// 以副本内最高威胁值推算危险等级，用于卡片配色与骷髅标记
function dangerOf(id: string): number {
  const s = game.scenarioList.find((x) => x.id === id)
  if (!s) return 0
  return Math.max(0, ...s.natives.map((n) => n.threat))
}
function dangerLabel(t: number) {
  if (t >= 90) return { text: '极危', cls: 'chip-ember', skulls: 5 }
  if (t >= 75) return { text: '高危', cls: 'chip-ember', skulls: 4 }
  if (t >= 55) return { text: '危险', cls: 'chip-gold', skulls: 3 }
  return { text: '警戒', cls: 'chip', skulls: 2 }
}
const assigned = computed(() => game.nextMission)
const assignedDanger = computed(() => (assigned.value ? dangerLabel(dangerOf(assigned.value.id)) : null))

// X-21：投放仪式序列——点「投放」→ 黑屏（光球脉动特写 + W-20 倒计时文案）→ 切白
// → DROP_CEREMONY（与 AU-10 心跳同步）→ 副本专属冷开场 SCENARIO_COLD_OPEN[id] → 进入副本。
// 红线：侧线三副本走「侧线 · 你将前往」不显示 {n}；重温走「记录正在回放」。{n}=cycles+1。
// 序列 ≤10s、可跳过；纯前端演出，不碰内容数据 / WORLDBIBLE。
const SIDE_IDS = ['maze', 'traiter', 'cognito'] // 规则系扩展副本（X-20 待接线），仅用于仪式变体判定，非内容
const dropping = ref(false)
const dropStep = ref<'black' | 'white' | 'story'>('black')
const pendingDeployId = ref<string | null>(null)
const narrateStage = ref(0) // 0 = DROP_CEREMONY，1 = SCENARIO_COLD_OPEN
const ceremonyLines = ref<DialogueLine[]>([])
let dropTimers: number[] = []

function dropCountdownText(id: string): string {
  const s = game.scenarioList.find((x) => x.id === id)
  const title = s?.title ?? '未知副本'
  if (SIDE_IDS.includes(id)) return `侧线 · 你将前往：${title}`
  if (game.completedScenarios.includes(id)) return `记录正在回放：${title}`
  return `第 ${game.player.cycles + 1} 轮 · 你将前往：${title}`
}
function startDrop(id: string) {
  if (dropping.value) return
  dropping.value = true
  dropStep.value = 'black'
  pendingDeployId.value = id
  narrateStage.value = 0
  ceremonyLines.value = []
  // 黑屏 ~4.5s → 切白 ~0.6s → 叙事（脚本化总时长 ~5.2s，玩家可随时跳过）
  dropTimers.push(window.setTimeout(() => { dropStep.value = 'white' }, 4500))
  dropTimers.push(
    window.setTimeout(() => {
      dropStep.value = 'story'
      narrateStage.value = 0
      ceremonyLines.value = DROP_CEREMONY
      if (settings.audioOn) sfx('heartbeat', 2)
    }, 5200)
  )
}
function onCeremonyFinished() {
  if (narrateStage.value === 0) {
    narrateStage.value = 1
    const id = pendingDeployId.value
    ceremonyLines.value = id ? (SCENARIO_COLD_OPEN[id] ?? []) : []
    return
  }
  finalizeDrop()
}
function finalizeDrop() {
  dropTimers.forEach(clearTimeout)
  dropTimers = []
  const id = pendingDeployId.value
  dropping.value = false
  dropStep.value = 'black'
  pendingDeployId.value = null
  ceremonyLines.value = []
  if (id) game.enterScenario(id)
}
function skipDrop() {
  finalizeDrop()
}

// X-25：广场「其它轮回者」存在感——剪影 + 飘字流言（消费 PLAZA_RUMORS，零新 PNG，不挡导航菜单）
function rumorVisible(r: { gate?: string }): boolean {
  switch (r.gate) {
    case 'outpost': return true // 广场前哨入口常驻
    case 'otherTeams': return !!game.player.flags['teamBattleWon']
    case 'cleared:re': return game.completedScenarios.includes('re')
    case 'replay': return game.completedScenarios.length > 0
    case 'afterTeamBattle': return !!game.player.flags['teamBattleWon']
    default: return true
  }
}
const visibleRumors = computed(() => PLAZA_RUMORS.filter(rumorVisible))
const rumorIdx = ref(0)
const currentRumor = computed(() =>
  visibleRumors.value.length ? visibleRumors.value[rumorIdx.value % visibleRumors.value.length] : null
)
let rumorTimer: number | undefined = window.setInterval(() => { rumorIdx.value++ }, 6000)
onUnmounted(() => { if (rumorTimer) clearInterval(rumorTimer) })
</script>

<template>
  <!-- 超宽屏（≥1536px）给枢纽一个内容上限并居中：全宽布局下若任其拉满 4K，卡片会散成一排孤岛 -->
  <div class="grid gap-4 lg:grid-cols-[214px_1fr] 2xl:mx-auto 2xl:w-full 2xl:max-w-[1840px]">
    <!-- ================= 左：区域导航 =================
         A-16 #6：移动态进入次级房间时导航整体让位（内容全屏），改由内容区顶部「返回广场」回退 -->
    <aside v-if="!isMobile || room === 'square'" class="panel self-start p-3 lg:sticky lg:top-4">
      <div class="mb-3 flex items-center gap-2 px-1">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-psi opacity-70"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-psilit"></span>
        </span>
        <span class="font-display text-[11px] tracking-[0.28em] text-bone/40">主 神 空 间</span>
      </div>

      <nav class="space-y-1">
        <button
          v-for="n in nav"
          :key="n.id"
          @click="room = n.id"
          class="tap group relative block w-full overflow-hidden rounded-lg px-3 py-2 text-left text-sm transition-all duration-200"
          :class="
            room === n.id
              ? 'text-bone shadow-ember'
              : 'text-bone/60 hover:bg-steel/40 hover:text-bone/90'
          "
          :style="
            room === n.id
              ? 'background:linear-gradient(90deg,rgb(var(--rgb-ember) / .85),rgb(var(--rgb-blooddeep) / .55))'
              : ''
          "
        >
          <span
            v-if="room === n.id"
            class="absolute left-0 top-0 h-full w-[3px] bg-emberlit"
          ></span>
          <i class="mr-2 not-italic opacity-70">{{ n.icon }}</i>{{ t(n.key) }}
        </button>
      </nav>

      <div class="rule my-3"></div>

      <button
        @click="game.purifyXinmo()"
        class="btn btn-sm w-full border border-psi/50 text-psilit hover:bg-psi/15"
      >
        {{ t('hub.purify') }}
      </button>

      <button
        @click="settings.toggleLocale()"
        class="btn btn-sm w-full border border-frost/40 text-frost/80 hover:bg-frost/10"
      >
        {{ t('lang.toggle') }}
      </button>
    </aside>

    <!-- ================= 右：内容区 ================= -->
    <div>
      <!-- A-16 #6：移动态次级页返回键常驻左上 -->
      <button
        v-if="isMobile && room !== 'square'"
        class="tap mb-3 flex items-center gap-1.5 rounded-btn border border-soft px-3 text-xs text-bone/70 transition hover:border-ember/60 hover:text-emberlit"
        @click="room = 'square'"
      >
        ◂ 返回广场
      </button>
      <!-- ---------- 广场 ---------- -->
      <div v-if="room === 'square'" class="space-y-4">
        <!-- 主神光球 -->
        <div class="panel panel-psi relative overflow-hidden px-6 py-7">
          <div class="pointer-events-none absolute inset-0 opacity-60">
            <div
              class="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style="background: radial-gradient(circle, rgb(var(--rgb-psi) / .30) 0%, transparent 62%)"
            ></div>
          </div>

          <div class="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <!-- 光球本体 -->
            <div class="relative h-28 w-28 shrink-0">
              <div
                class="absolute inset-0 rounded-full animate-spinSlow"
                style="
                  background: conic-gradient(from 0deg, transparent, rgb(var(--rgb-psilit) / .75), transparent 55%);
                  mask: radial-gradient(circle, transparent 60%, #000 62%);
                  -webkit-mask: radial-gradient(circle, transparent 60%, #000 62%);
                "
              ></div>
              <div
                class="absolute inset-2 rounded-full animate-spinRev"
                style="
                  background: conic-gradient(from 180deg, transparent, rgb(var(--rgb-emberlit) / .55), transparent 50%);
                  mask: radial-gradient(circle, transparent 66%, #000 68%);
                  -webkit-mask: radial-gradient(circle, transparent 66%, #000 68%);
                "
              ></div>
              <div
                class="absolute inset-[22%] rounded-full animate-pulseGlow"
                style="
                  background: radial-gradient(circle at 38% 34%, var(--color-bone) 0%, color-mix(in srgb, var(--color-psilit) 55%, var(--color-bone)) 22%, var(--color-psi) 58%, color-mix(in srgb, var(--color-psi) 32%, var(--color-void)) 100%);
                  box-shadow: 0 0 46px rgb(var(--rgb-psi) / .85), inset 0 0 22px rgb(var(--rgb-bone) / .5);
                "
              ></div>
            </div>

            <div class="min-w-0 text-center sm:text-left">
              <h2 class="font-display text-xl font-semibold tracking-wide text-psilit">
                {{ t('hub.title') }}
              </h2>
              <p class="mt-1.5 max-w-xl text-xs leading-relaxed text-bone/60">
                {{ t('hub.desc') }}
              </p>
              <div class="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span class="chip chip-psi">{{ t('hub.onlineCyclers') }}</span>
                <span class="chip">{{ t('hub.lordAssign') }}</span>
                <span class="chip" title="不蒜子站点访问统计（第三方免费服务）">
                  {{ t('hub.returnToday') }} · <span id="busuanzi_value_site_pv">—</span>
                </span>
                <button class="chip chip-psi cursor-pointer transition-colors hover:border-frost/60" @click="showChangelog = true">
                  {{ t('hub.changelog') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid gap-4 lg:grid-cols-3">
          <div class="space-y-4 lg:col-span-2">
            <!-- 副本列表：仅显示主神当前指派（不可自选） -->
            <div class="panel p-4">
              <h3 class="panel-hd">{{ t('hub.dropTitle') }}</h3>
              <div
                v-if="assigned"
                class="lift group relative overflow-hidden rounded-card border border-rust/70"
              >
                <!-- 封面 -->
                <div
                  class="h-28 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105 lg:h-36 2xl:h-44"
                  :style="assigned.bg ? { backgroundImage: `url(${assigned.bg})` } : { background: 'color-mix(in srgb, var(--color-coal) 78%, var(--color-rust))' }"
                ></div>
                <div
                  class="pointer-events-none absolute inset-0"
                  style="background: linear-gradient(180deg, rgb(var(--rgb-ash) / .15) 0%, rgb(var(--rgb-ash) / .82) 62%, var(--color-ash) 100%)"
                ></div>

                <div class="relative -mt-12 p-3">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="truncate font-display text-base font-semibold text-emberlit">
                        {{ assigned.title }}
                      </div>
                      <div class="truncate text-[11px] text-bone/55">{{ assigned.theme }}</div>
                    </div>
                    <span class="chip shrink-0" :class="assignedDanger?.cls">{{ assignedDanger?.text }}</span>
                  </div>

                  <div class="mt-1.5 text-[11px] text-bone/45">
                    <span class="text-blood/90">{{ '☠'.repeat(assignedDanger?.skulls ?? 0) }}</span>
                    <span class="ml-2">支线：{{ assigned.sideTask }}</span>
                  </div>

                  <button
                    @click="startDrop(assigned.id)"
                    class="btn btn-sm btn-primary mt-2.5 w-full"
                  >
                    {{ t('hub.deployBtn') }} {{ assigned.mainTask }}
                  </button>
                </div>
              </div>
              <div v-else class="rounded-lg border border-jade/40 bg-jade/5 p-3 text-sm text-jade">
                {{ t('hub.allCleared') }}
              </div>
            </div>

            <!-- 危险区：团战 / 复制体 -->
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="panel panel-danger animate-dangerPulse p-4">
                <h3 class="panel-hd panel-hd-danger !mb-1.5">{{ t('hub.demonTitle') }}</h3>
                <p class="text-xs leading-relaxed text-bone/60">
                  {{ t('hub.demonDesc') }}
                </p>
                <p v-if="demonWon" class="mt-2 text-[11px] leading-relaxed text-goldlit/70">
                  {{ t('hub.demonWon', { pct: repeatPct }) }}
                </p>
                <button @click="game.startTeamBattle()" class="btn btn-sm btn-danger mt-3 w-full">
                  {{ t('hub.demonBtn') }}
                </button>
              </div>

              <div class="panel panel-danger p-4">
                <h3 class="panel-hd panel-hd-danger !mb-1.5">{{ t('hub.cloneTitle') }}</h3>
                <p class="text-xs leading-relaxed text-bone/60">
                  {{ t('hub.cloneDesc') }}
                </p>
                <p v-if="cloneWon" class="mt-2 text-[11px] leading-relaxed text-goldlit/70">
                  {{ t('hub.cloneWon', { pct: repeatPct }) }}
                </p>
                <button @click="game.startCloneBattle()" class="btn btn-sm btn-danger mt-3 w-full">
                  {{ t('hub.cloneBtn') }}
                </button>
              </div>
            </div>
          </div>

            <SquadPanel />
          </div>

          <!-- X-25：广场「其它轮回者」存在感——剪影 + 飘字流言（消费 PLAZA_RUMORS，零新 PNG，不挡导航） -->
          <div class="plaza-life" aria-hidden="true">
            <div class="plaza-silhouettes">
              <span class="sil" v-for="n in 5" :key="n" :style="{ animationDelay: n * 0.55 + 's' }"></span>
            </div>
            <div v-if="currentRumor" class="plaza-rumor" :key="rumorIdx">
              <span class="plaza-rumor-text">{{ currentRumor.text }}</span>
            </div>
          </div>
        </div>

      <ExchangeCenter v-else-if="room === 'exchange'" />
      <PersonalRoom v-else-if="room === 'room'" />
      <SquadQuarters v-else-if="room === 'squad'" />
      <SquadRooms v-else-if="room === 'rooms'" />
      <BagView v-else-if="room === 'bag'" />
      <BarView v-else-if="room === 'bar'" />
      <OtherTeamsView v-else-if="room === 'other'" />
      <MissionBoard v-else-if="room === 'board'" />
      <RepairBay v-else-if="room === 'repair'" />
      <TrainingArea v-else-if="room === 'train'" />
      <ManufactureWorkshop v-else-if="room === 'forge'" />
    </div>

    <ChangeLogView v-if="showChangelog" @close="showChangelog = false" />

    <!-- X-21 投放仪式序列覆盖层：黑屏（光球脉动 + W-20 倒计时）→ 切白 → 叙事（DROP_CEREMONY → SCENARIO_COLD_OPEN） -->
    <transition name="dc-fade">
      <div v-if="dropping" class="drop-ceremony" @click="skipDrop">
        <template v-if="dropStep === 'black'">
          <div class="dc-orb-wrap">
            <div class="dc-orb-halo"></div>
            <div class="dc-orb"></div>
          </div>
          <div class="dc-count">{{ dropCountdownText(pendingDeployId || '') }}</div>
          <div class="dc-hint">点击任意处跳过仪式</div>
        </template>
        <div v-else-if="dropStep === 'white'" class="dc-white"></div>
        <div v-else class="dc-story" @click.stop>
          <DialogueBox :lines="ceremonyLines" @finished="onCeremonyFinished" />
          <button class="dc-skip" @click="skipDrop">跳过 ▸</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.drop-ceremony {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  background: #000;
  overflow: hidden;
  cursor: pointer;
}
/* 黑屏：光球脉动特写 */
.dc-orb-wrap {
  position: relative;
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dc-orb {
  position: relative;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 34%, var(--color-bone) 0%, color-mix(in srgb, var(--color-psilit) 45%, var(--color-bone)) 18%, var(--color-psi) 52%, color-mix(in srgb, var(--color-psi) 36%, var(--color-void)) 100%);
  box-shadow:
    0 0 34px 8px rgb(var(--rgb-psilit) / 0.75),
    0 0 90px 20px rgb(var(--rgb-psi) / 0.55),
    inset -10px -12px 30px color-mix(in srgb, var(--color-psi) 18%, rgb(var(--rgb-void) / 0.7));
  animation: dcOrbPulse 2.4s ease-in-out infinite;
}
.dc-orb-halo {
  position: absolute;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--rgb-psi) / 0.3) 0%, transparent 62%);
  animation: dcHaloPulse 2.4s ease-in-out infinite;
  pointer-events: none;
}
@keyframes dcOrbPulse {
  0%, 100% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.07); filter: brightness(1.2); }
}
@keyframes dcHaloPulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.14); opacity: 1; }
}
.dc-count {
  max-width: min(90vw, 720px);
  padding: 0 20px;
  text-align: center;
  font-family: 'Noto Serif SC', serif;
  font-size: clamp(15px, 3vw, 22px);
  letter-spacing: 0.12em;
  color: var(--color-psilit);
  text-shadow: 0 0 16px rgb(var(--rgb-psi) / 0.6);
  animation: dcCountGlow 2s ease-in-out infinite;
}
@keyframes dcCountGlow {
  0%, 100% { opacity: 0.78; }
  50% { opacity: 1; text-shadow: 0 0 24px rgb(var(--rgb-psi) / 0.9); }
}
.dc-hint {
  position: absolute;
  bottom: 26px;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: rgb(var(--rgb-bone) / 0.32);
}
/* 切白 */
.dc-white {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, var(--color-bone) 0%, color-mix(in srgb, var(--color-frost) 18%, var(--color-bone)) 40%, color-mix(in srgb, var(--color-frost) 32%, var(--color-bone)) 100%);
  animation: dcWhite 0.55s ease-out forwards;
}
@keyframes dcWhite { from { opacity: 0; } to { opacity: 1; } }
/* 叙事面板 */
.dc-story {
  width: calc(100% - 48px);
  max-width: 680px;
  height: min(72vh, 560px);
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: rgb(var(--rgb-ash) / 0.92);
  border: 1px solid rgb(var(--rgb-psi) / 0.4);
  box-shadow: 0 0 0 1px rgb(var(--rgb-psi) / 0.18), 0 0 40px -8px rgb(var(--rgb-psi) / 0.6);
  overflow: hidden;
  cursor: default;
}
.dc-skip {
  position: absolute;
  right: 22px;
  bottom: 22px;
  padding: 6px 14px;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: rgb(var(--rgb-bone) / 0.6);
  border: 1px solid rgb(var(--rgb-bone) / 0.24);
  border-radius: 8px;
  background: rgb(var(--rgb-ash) / 0.6);
  cursor: pointer;
  transition: all 0.2s ease;
}
.dc-skip:hover { color: var(--color-bone); border-color: rgb(var(--rgb-bone) / 0.5); }
/* 覆盖层淡入淡出 */
.dc-fade-enter-active { transition: opacity 0.4s ease; }
.dc-fade-leave-active { transition: opacity 0.35s ease; }
.dc-fade-enter-from, .dc-fade-leave-to { opacity: 0; }

/* X-25：广场「其它轮回者」存在感（剪影 + 飘字流言，零新 PNG，不挡导航） */
.plaza-life {
  pointer-events: none;
  user-select: none;
  margin-top: 2px;
  padding: 16px 4px 8px;
  border-top: 1px dashed rgb(var(--rgb-psilit) / 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.plaza-silhouettes {
  display: flex;
  gap: 24px;
  align-items: flex-end;
  height: 46px;
}
.plaza-silhouettes .sil {
  position: relative;
  width: 15px;
  height: 38px;
  border-radius: 8px 8px 5px 5px;
  background: linear-gradient(180deg, rgb(var(--rgb-psilit) / 0.30), rgb(var(--rgb-psi) / 0.08));
  opacity: 0.5;
  animation: silBob 4s ease-in-out infinite;
}
.plaza-silhouettes .sil::before {
  content: '';
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(180deg, rgb(var(--rgb-psilit) / 0.32), rgb(var(--rgb-psi) / 0.10));
}
@keyframes silBob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
.plaza-rumor {
  height: 22px;
  overflow: hidden;
}
.plaza-rumor-text {
  display: inline-block;
  max-width: 92vw;
  text-align: center;
  font-size: 12px;
  letter-spacing: 0.06em;
  color: rgb(var(--rgb-bone) / 0.5);
  text-shadow: 0 0 10px rgb(var(--rgb-psi) / 0.25);
  animation: rumorFloat 6s ease-in-out;
}
@keyframes rumorFloat {
  0% { opacity: 0; transform: translateY(10px); }
  15% { opacity: 0.85; transform: translateY(0); }
  82% { opacity: 0.85; transform: translateY(-3px); }
  100% { opacity: 0; transform: translateY(-10px); }
}
</style>
