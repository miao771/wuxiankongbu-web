<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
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

const game = usePlayerStore()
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

const nav: { id: Room; label: string; icon: string }[] = [
  { id: 'square', label: '主神广场', icon: '◉' },
  { id: 'exchange', label: '兑换中心', icon: '⬡' },
  { id: 'room', label: '个人房间', icon: '⌂' },
  { id: 'squad', label: '队友宿舍', icon: '⚑' },
  { id: 'rooms', label: '队友房间', icon: '🚪' },
  { id: 'bag', label: '纳戒', icon: '💍' },
  { id: 'bar', label: '酒吧情报所', icon: '🍺' },
  { id: 'other', label: '其它队伍', icon: '🌐' },
  { id: 'board', label: '任务公告板', icon: '☰' },
  { id: 'repair', label: '修复舱', icon: '✚' },
  { id: 'train', label: '训练区', icon: '⚔' },
  { id: 'forge', label: '制造工坊', icon: '⚙' }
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
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[214px_1fr]">
    <!-- ================= 左：区域导航 ================= -->
    <aside class="panel self-start p-3 lg:sticky lg:top-4">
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
          class="group relative block w-full overflow-hidden rounded-lg px-3 py-2 text-left text-sm transition-all duration-200"
          :class="
            room === n.id
              ? 'text-bone shadow-ember'
              : 'text-bone/60 hover:bg-steel/40 hover:text-bone/90'
          "
          :style="
            room === n.id
              ? 'background:linear-gradient(90deg,rgba(192,57,43,.85),rgba(74,12,12,.55))'
              : ''
          "
        >
          <span
            v-if="room === n.id"
            class="absolute left-0 top-0 h-full w-[3px] bg-emberlit"
          ></span>
          <i class="mr-2 not-italic opacity-70">{{ n.icon }}</i>{{ n.label }}
        </button>
      </nav>

      <div class="rule my-3"></div>

      <button
        @click="game.purifyXinmo()"
        class="btn btn-sm w-full border border-psi/50 text-psilit hover:bg-psi/15"
      >
        ✦ 净化心魔
      </button>
    </aside>

    <!-- ================= 右：内容区 ================= -->
    <div>
      <!-- ---------- 广场 ---------- -->
      <div v-if="room === 'square'" class="space-y-4">
        <!-- 主神光球 -->
        <div class="panel panel-psi relative overflow-hidden px-6 py-7">
          <div class="pointer-events-none absolute inset-0 opacity-60">
            <div
              class="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style="background: radial-gradient(circle, rgba(122,92,208,.30) 0%, transparent 62%)"
            ></div>
          </div>

          <div class="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <!-- 光球本体 -->
            <div class="relative h-28 w-28 shrink-0">
              <div
                class="absolute inset-0 rounded-full animate-spinSlow"
                style="
                  background: conic-gradient(from 0deg, transparent, rgba(183,156,240,.75), transparent 55%);
                  mask: radial-gradient(circle, transparent 60%, #000 62%);
                  -webkit-mask: radial-gradient(circle, transparent 60%, #000 62%);
                "
              ></div>
              <div
                class="absolute inset-2 rounded-full animate-spinRev"
                style="
                  background: conic-gradient(from 180deg, transparent, rgba(227,93,67,.55), transparent 50%);
                  mask: radial-gradient(circle, transparent 66%, #000 68%);
                  -webkit-mask: radial-gradient(circle, transparent 66%, #000 68%);
                "
              ></div>
              <div
                class="absolute inset-[22%] rounded-full animate-pulseGlow"
                style="
                  background: radial-gradient(circle at 38% 34%, #ffffff 0%, #cfc0ff 22%, #7a5cd0 58%, #2a1a52 100%);
                  box-shadow: 0 0 46px rgba(122,92,208,.85), inset 0 0 22px rgba(255,255,255,.5);
                "
              ></div>
            </div>

            <div class="min-w-0 text-center sm:text-left">
              <h2 class="font-display text-xl font-semibold tracking-wide text-psilit">
                主神光球
              </h2>
              <p class="mt-1.5 max-w-xl text-xs leading-relaxed text-bone/60">
                冰冷的机械音在颅内响起：「轮回者，你的价值由生存次数衡量。选择副本，或以奖励点强化自身。
                记住——失败即抹杀，这里没有第二次机会。」
              </p>
              <div class="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span class="chip chip-psi">在线轮回者 · 3</span>
                <span class="chip">主神指派 · 1</span>
                <span class="chip" title="不蒜子站点访问统计（第三方免费服务）">
                  今日回归 · <span id="busuanzi_value_site_pv">—</span>
                </span>
                <button class="chip chip-psi cursor-pointer transition-colors hover:border-frost/60" @click="showChangelog = true">
                  ✦ 更新日志
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid gap-4 lg:grid-cols-3">
          <div class="space-y-4 lg:col-span-2">
            <!-- 副本列表：仅显示主神当前指派（不可自选） -->
            <div class="panel p-4">
              <h3 class="panel-hd">投放副本</h3>
              <div
                v-if="assigned"
                class="lift group relative overflow-hidden rounded-xl border border-rust/70"
              >
                <!-- 封面 -->
                <div
                  class="h-28 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  :style="assigned.bg ? { backgroundImage: `url(${assigned.bg})` } : { background: '#1a1218' }"
                ></div>
                <div
                  class="pointer-events-none absolute inset-0"
                  style="background: linear-gradient(180deg, rgba(13,11,16,.15) 0%, rgba(13,11,16,.82) 62%, #0d0b10 100%)"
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
                    @click="game.enterScenario(assigned.id)"
                    class="btn btn-sm btn-primary mt-2.5 w-full"
                  >
                    接受指派 · 进入 {{ assigned.mainTask }}
                  </button>
                </div>
              </div>
              <div v-else class="rounded-lg border border-jade/40 bg-jade/5 p-3 text-sm text-jade">
                主神已无新的指派——所有投放副本均已完成。
              </div>
            </div>

            <!-- 危险区：团战 / 复制体 -->
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="panel panel-danger animate-dangerPulse p-4">
                <h3 class="panel-hd panel-hd-danger !mb-1.5">团战 · 恶魔队</h3>
                <p class="text-xs leading-relaxed text-bone/60">
                  你内心的黑暗面已凝聚成形。中洲队最凶险的试炼——败北则心魔翻涌上涨、不触发抹杀；胜利仅获奖励点，不复产支线剧情。
                </p>
                <p v-if="demonWon" class="mt-2 text-[11px] leading-relaxed text-goldlit/70">
                  已首胜。前哨可反复挑战，但主神只为第一次试炼付账——复胜仅折算 {{ repeatPct }}% 奖励点，不再产支线剧情。
                </p>
                <button @click="game.startTeamBattle()" class="btn btn-sm btn-danger mt-3 w-full">
                  ⚔ 匹配团战
                </button>
              </div>

              <div class="panel panel-danger p-4">
                <h3 class="panel-hd panel-hd-danger !mb-1.5">复制体战</h3>
                <p class="text-xs leading-relaxed text-bone/60">
                  主神造物——你最强队友的完美复制体。拥有本体全部力量却无恐惧，是检验小队成色的镜像宿敌。败北则心魔翻涌上涨、不触发抹杀。
                </p>
                <p v-if="cloneWon" class="mt-2 text-[11px] leading-relaxed text-goldlit/70">
                  已首胜。复制体可反复匹配，但复胜仅折算 {{ repeatPct }}% 奖励点，不再产支线剧情。
                </p>
                <button @click="game.startCloneBattle()" class="btn btn-sm btn-danger mt-3 w-full">
                  ⚔ 匹配复制体战
                </button>
              </div>
            </div>
          </div>

          <SquadPanel />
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
  </div>
</template>
