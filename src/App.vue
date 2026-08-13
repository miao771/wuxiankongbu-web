<script setup lang="ts">
import { computed, onMounted, watch, defineAsyncComponent } from 'vue'
import { usePlayerStore } from './stores/player'
import HudBar from './components/HudBar.vue'
import LordGodSpace from './components/LordGodSpace.vue'
import ScenarioView from './components/ScenarioView.vue'
// 战棋（boardgame.io + rot-js）与叙事（inkjs 编译器）体积较大，按需加载
const GridCombatView = defineAsyncComponent(() => import('./components/GridCombatView.vue'))
const StoryView = defineAsyncComponent(() => import('./components/StoryView.vue'))
import PrologueView from './components/PrologueView.vue'
import MenuView from './components/MenuView.vue'
import ResultView from './components/ResultView.vue'
import EndingOverlay from './components/EndingOverlay.vue'
import GeneLockFlash from './components/GeneLockFlash.vue'
import { enableAudio, disableAudio, playBgm, sfx, trackForScenario, setTension } from './game/audio'
import { useSettingsStore } from './stores/settings'
import { syncI18nLocale } from './i18n'
import type { Outcome } from './game/types'

const game = usePlayerStore()
const settings = useSettingsStore()
const scene = computed(() => game.scene)
// 主菜单 / 序章 为全屏影院式，隐藏常规顶栏与 HUD
const inGame = computed(() => !['menu', 'prologue'].includes(scene.value))
// QA-03：副本内舞台常驻信号——scenarioId 置位且当前处于 explore/combat/story 之一时，
// 探索/战棋/对话渲染进同一 canvas（HUD+行动日志常驻），不再整屏硬切。
const inScenarioStage = computed(
  () => game.scenarioId !== null && ['scenario', 'combat', 'story'].includes(scene.value)
)

// 心魔的低语（主神空间支线）结局处理：若叙事判定了抹杀/阵亡，导向结算
function onStoryDone(outcome?: Outcome) {
  if (outcome === 'erased' || outcome === 'dead') game.finishByOutcome(outcome)
  else game.toLord()
}

// 音效开关由设置仓库统一接管（跨周目持久化）
watch(
  () => settings.audioOn,
  (on) => {
    if (on) {
      enableAudio()
      // X-22：开音时按当前危险度初始化动态张力分层（AU-10 setTension）
      setTension((game.player.danger ?? 0) >= 60 ? 'tense' : 'calm')
    } else disableAudio()
  }
)

// i18n 语言随设置仓库联动（单一真相源 = settings.locale）
watch(
  () => settings.locale,
  (l) => syncI18nLocale(l)
)

function newGame() {
  const name = (window.prompt('输入你的名字（轮回者）：', '郑吒') || '郑吒').trim()
  game.newGame(name)
}

// 场景氛围：主神空间=神性幽紫，副本=锈血暗红，战斗=高热赤红，结算=灰烬
const MOODS: Record<string, { a: string; b: string; accent: string }> = {
  lord: { a: '#1d1236', b: '#08060e', accent: '122, 92, 208' },
  story: { a: '#221333', b: '#08060e', accent: '139, 110, 230' },
  scenario: { a: '#2a1010', b: '#0a0607', accent: '139, 26, 26' },
  combat: { a: '#3a0d0d', b: '#0b0505', accent: '227, 93, 67' },
  result: { a: '#181418', b: '#08070a', accent: '107, 74, 60' },
  prologue: { a: '#05060a', b: '#000000', accent: '120, 90, 200' },
  menu: { a: '#03100a', b: '#000000', accent: '54, 255, 140' }
}

function applyMood(s: string) {
  const m = MOODS[s] ?? MOODS.lord
  const r = document.documentElement.style
  r.setProperty('--mood-a', m.a)
  r.setProperty('--mood-b', m.b)
  r.setProperty('--mood-accent', m.accent)
}

// 场景化 BGM：主神空间/探索/战斗/团战/胜利 各自曲风，并触发战斗/胜负 SFX
watch(scene, (s) => {
  applyMood(s)
  if (!settings.audioOn) return
  if (s === 'lord' || s === 'story' || s === 'prologue' || s === 'menu') playBgm('lord')
  else if (s === 'scenario') playBgm(trackForScenario(game.scenarioId, 'explore')) // X-05 E1：副本探索按正典查表
  else if (s === 'combat') {
    // X-05 E1：副本内强制战棋走 boss 轨，团战走 team 轨，退出战斗回到 scenario 自然切回探索轨
    playBgm(trackForScenario(game.scenarioId, game.combatSetup?.kind === '副本' ? 'boss' : 'team'))
    sfx('stinger')
  } else if (s === 'result') {
    // X-05 E4：抹杀与阵亡听感必须可分（§1.7 惩罚梯度），erased 不再复用 defeat
    const o = game.result?.outcome
    sfx(o === 'survive' ? 'win' : o === 'erased' ? 'erased' : 'defeat')
  }
})

// X-23 + X-22：危险度压迫演出与动态张力分层（均驱动自同一 danger 信号）
// danger≥80 → 画面边缘暗红 vignette + 轻微抖动（纯 CSS，见 template/style）；
// danger≥60 → 叠 AU-10 失谐层（setTension 'tense'），否则回撤 'calm'。
// 注：combat 轨由上方 scene watch 按 X-05 选 boss/team，此处不调 setTension('combat') 以免覆盖。
const dangerHigh = computed(() => (game.player.danger ?? 0) >= 80)
watch(
  () => game.player.danger,
  (d) => {
    if (!settings.audioOn) return
    setTension(d >= 60 ? 'tense' : 'calm')
  }
)

// 启动即进入主菜单（不再自动续档）；继续游戏由玩家在主菜单主动选择
onMounted(() => {
  settings.init()
  syncI18nLocale(settings.locale)
  if (settings.audioOn) enableAudio()
  applyMood('menu')
  game.hasSave = game.hasSaveNow()
  game.scene = 'menu'
  // 站点访问统计（不蒜子，第三方免费服务，免注册）：渲染到
  // <span id="busuanzi_value_site_pv">（主神空间「今日回归」chip）。动态注入避免污染 index.html。
  const s = document.createElement('script')
  s.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js'
  s.async = true
  s.onerror = () => {
    const el = document.getElementById('busuanzi_value_site_pv')
    if (el) el.textContent = '—'
  }
  document.head.appendChild(s)
})
</script>

<template>
  <div class="mx-auto flex min-h-full max-w-6xl flex-col gap-4 px-4 pb-10 pt-5">
    <!-- ===== 品牌头部（仅游戏内场景显示） ===== -->
    <template v-if="inGame">
      <header class="relative">
        <div class="flex flex-wrap items-end gap-x-4 gap-y-2">
          <div class="relative">
            <h1 class="title-glow text-2xl leading-none sm:text-[26px]">无限恐怖 · 主神空间</h1>
            <div class="mt-1.5 flex items-center gap-2">
              <span class="h-px w-8 bg-gradient-to-r from-ember to-transparent"></span>
              <span class="font-display text-[11px] tracking-[0.3em] text-bone/35">
                INFINITE HORROR
              </span>
            </div>
          </div>

          <div class="ml-auto flex items-center gap-2">
            <button
              @click="settings.toggleAudio()"
              class="btn btn-sm btn-ghost"
              :class="settings.audioOn ? 'border-jade/60 text-jade' : ''"
            >
              <span class="text-[13px] leading-none">{{ settings.audioOn ? '🔊' : '🔇' }}</span>
              {{ settings.audioOn ? '音效开' : '氛围音效' }}
            </button>
            <button @click="newGame" class="btn btn-sm btn-ghost">
              <span class="text-[13px] leading-none">⟳</span> 新游戏
            </button>
          </div>
        </div>
        <div class="rule mt-3"></div>
      </header>

      <HudBar />
    </template>

    <!-- ===== 主内容 ===== -->
    <main class="flex-1">
      <transition name="scene" mode="out-in">
        <PrologueView v-if="scene === 'prologue'" key="prologue" />

        <LordGodSpace v-else-if="scene === 'lord'" key="lord" />

        <!-- 副本内舞台（QA-03）：explore / combat / story 同 canvas，HUD+行动日志常驻，中央视图原地交叉淡入 -->
        <div v-else-if="inScenarioStage" key="stage" class="grid gap-4 lg:grid-cols-3">
          <div class="scenario-stage relative min-h-[640px] overflow-y-auto lg:col-span-2">
            <transition name="stage">
              <ScenarioView v-if="scene === 'scenario'" key="explore" />
              <GridCombatView
                v-else-if="scene === 'combat' && game.combatSetup"
                key="combat"
              />
              <StoryView
                v-else-if="scene === 'story'"
                key="story"
                story-id="start"
                title="支线剧情 · 心魔的低语"
                @done="onStoryDone"
              />
            </transition>
          </div>
          <div class="panel h-fit p-4">
            <h3 class="panel-hd">行动日志</h3>
            <div
              class="h-[440px] space-y-1.5 overflow-y-auto pr-1 text-xs leading-relaxed text-bone/70"
            >
              <p
                v-for="(l, i) in game.log"
                :key="i"
                class="whitespace-pre-line border-l border-rust/60 pl-2.5"
              >
                {{ l }}
              </p>
            </div>
          </div>
        </div>

        <ResultView v-else-if="scene === 'result'" key="result" />
        <!-- 广场团战 / 主神空间心魔的低语：无副本上下文，维持独立整屏 -->
        <GridCombatView
          v-else-if="scene === 'combat' && game.combatSetup"
          key="combat-standalone"
        />
        <StoryView
          v-else-if="scene === 'story'"
          key="story-standalone"
          story-id="start"
          title="支线剧情 · 心魔的低语"
          @done="onStoryDone"
        />
      </transition>
    </main>

    <!-- 主菜单（全屏覆盖，独立于场景过渡） -->
    <MenuView v-if="scene === 'menu'" />

    <!-- 主线结局幕布（压在任何场景之上；处置方式由 story.ts 的 resolution 决定） -->
    <EndingOverlay />

    <!-- ===== 提示 Toast ===== -->
    <transition name="toast">
      <div
        v-if="game.hint"
        class="pointer-events-none fixed bottom-8 left-1/2 z-[60] -translate-x-1/2"
      >
        <div
          class="flex items-center gap-2 rounded-lg border border-ember/60 px-5 py-2.5 text-sm text-bone shadow-ember backdrop-blur"
          style="background: linear-gradient(180deg, rgba(139, 26, 26, 0.92), rgba(50, 8, 8, 0.94))"
        >
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-emberlit shadow-ember"></span>
          {{ game.hint }}
        </div>
      </div>
    </transition>

    <GeneLockFlash />

    <!-- X-23：危险度压迫演出——danger≥80 画面边缘渗暗红 vignette + 轻微抖动（纯 CSS，零新图） -->
    <transition name="fade">
      <div v-if="dangerHigh" class="danger-vignette danger-shake" aria-hidden="true"></div>
    </transition>
  </div>
</template>

<style scoped>
.toast-enter-active {
  transition: all 0.32s cubic-bezier(0.2, 0.8, 0.3, 1);
}
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px) scale(0.96);
}

/* ===== X-23 危险度压迫演出：danger≥80 边缘暗红 vignette + 轻微抖动 ===== */
.danger-vignette {
  position: fixed;
  inset: 0;
  z-index: 55;
  pointer-events: none;
  background: radial-gradient(
    circle at center,
    transparent 50%,
    rgba(139, 26, 26, 0.42) 82%,
    rgba(74, 12, 12, 0.66) 100%
  );
  animation: danger-pulse 1.9s ease-in-out infinite;
}
.danger-shake {
  animation: danger-pulse 1.9s ease-in-out infinite, danger-shake 0.55s linear infinite;
}
@keyframes danger-pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 0.92; }
}
@keyframes danger-shake {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(-2px, 1px); }
  50% { transform: translate(2px, -1px); }
  75% { transform: translate(-1px, -1px); }
}
</style>
