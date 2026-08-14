<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSettingsStore } from '../stores/settings'
import MatrixRain from './MatrixRain.vue'
import { playPrologueDrone, stopPrologueDrone } from '../game/audio'
import { PROLOGUE_ARRIVAL } from '../data/dialogues'

const game = usePlayerStore()
const settings = useSettingsStore()

type Phase = 'ad' | 'flash' | 'space'
const phase = ref<Phase>('ad')
const adText = ref('')
const adDone = ref(false)
const broadcast = ref('')
const broadcastDone = ref(false)
const noRejected = ref(false)
const showAd = ref(false) // 代码雨先铺场，约 2.8s 后问话与按钮渐显
const showActions = ref(false) // 问句打完、余韵停留后才浮出抉择按钮

const AD_TEXT = '想明白生命的意义吗？\n想真正的……活着吗？'

// X-27：序章广播改为消费 P-29 已交付的 PROLOGUE_ARRIVAL（冰冷、占有感、非简报），
// 删除原硬代码「教程式任务简报」。沿用现有 typewrite 通道逐字浮现。
const BROADCAST = PROLOGUE_ARRIVAL.map((l) => l.text).join('\n\n')

let timer: number | undefined
function typewrite(target: { value: string }, done: { value: boolean }, full: string, speed: number) {
  let i = 0
  target.value = ''
  done.value = false
  if (timer) clearInterval(timer)
  timer = window.setInterval(() => {
    target.value = full.slice(0, i + 1)
    i++
    if (i >= full.length) {
      clearInterval(timer)
      timer = undefined
      done.value = true
    }
  }, speed)
}

const SCRAMBLE = 'ｱｲｳｴｵｶｷｸｹｺ0123456789#@%&<>/=$*+'
const REVEAL_MS = 2800 // 黑场→雨铺场→问句 的总铺场时长
const AD_CHAR_MS = 130 // 问句每字停留（慢打，有分量）
const AD_REST_MS = 1400 // 问句打完后的余韵停留

// 问句“从乱码中锁定成型”：每个字先以随机字符高频闪烁，到时“咔”地定格成真字
function typewriteScramble(full: string, speed: number) {
  adText.value = ''
  adDone.value = false
  showActions.value = false
  if (timer) clearInterval(timer)
  const start = Date.now()
  const WINDOW = 4
  timer = window.setInterval(() => {
    const t = Date.now() - start
    const locked = Math.floor(t / speed)
    if (locked >= full.length) {
      adText.value = full
      clearInterval(timer)
      timer = undefined
      adDone.value = true
      window.setTimeout(() => {
        showActions.value = true
      }, AD_REST_MS)
      return
    }
    let s = full.slice(0, locked)
    for (let k = locked; k < Math.min(full.length, locked + WINDOW); k++) {
      s += SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0]
    }
    adText.value = s
  }, 45)
}

function startAd() {
  if (settings.audioOn) playPrologueDrone()
  typewriteScramble(AD_TEXT, Math.round(AD_CHAR_MS * settings.typeScale))
}

function chooseYes() {
  noRejected.value = false
  stopPrologueDrone()
  phase.value = 'flash'
    window.setTimeout(() => {
      phase.value = 'space'
      window.setTimeout(() => typewrite(broadcast, broadcastDone, BROADCAST, Math.round(26 * settings.typeScale)), 700)
    }, 1400)
}

function chooseNo() {
  noRejected.value = true
}

function enterMission() {
  game.completePrologue()
}

onMounted(() => {
  // 先让代码瀑布从虚空渗出铺场，足够沉浸后再渐显问话
  window.setTimeout(() => {
    showAd.value = true
    startAd()
  }, REVEAL_MS)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
  stopPrologueDrone()
})

const canEnter = computed(() => broadcastDone.value)
</script>

<template>
  <div class="prologue-root">
    <!-- 序章 · 脑波广告（黑客帝国式代码瀑布） -->
    <div v-if="phase === 'ad'" class="phase-ad">
      <MatrixRain />
      <div class="ad-veil"></div>
      <div class="ad-screen" :class="{ 'is-revealed': showAd }">
        <pre class="ad-text" :class="{ glitch: !adDone }">{{ adText }}<span v-if="!adDone" class="caret">▋</span></pre>
        <transition name="fade-up">
          <div v-if="showActions" class="ad-actions">
            <p class="ad-prompt">— 一道冰冷的意志，浸入你的脑海 —</p>
            <div class="btn-row">
              <button class="btn-yes" @click="chooseYes">YES · 我想活下去</button>
              <button class="btn-no" @click="chooseNo">NO · 我拒绝</button>
            </div>
            <transition name="fade">
              <p v-if="noRejected" class="reject-msg">……拒绝，从来不在选项之内。</p>
            </transition>
          </div>
        </transition>
      </div>
    </div>

    <!-- 序章 · 白光过渡 -->
    <transition name="flash">
      <div v-if="phase === 'flash'" class="flash-screen"></div>
    </transition>

    <!-- 序章 · 空荡的主神空间 -->
    <div v-if="phase === 'space'" class="phase-space">
      <div class="orb-wrap">
        <div class="orb-halo"></div>
        <div class="orb"></div>
      </div>
      <transition name="fade-up">
        <div v-if="broadcast.length > 0" class="broadcast-panel">
          <pre class="broadcast-text">{{ broadcast }}<span v-if="!broadcastDone" class="caret psi">▋</span></pre>
          <transition name="fade-up">
            <div v-if="canEnter" class="enter-row">
              <button class="btn-enter" @click="enterMission">进入第一个任务 · 生化危机 1</button>
            </div>
          </transition>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.prologue-root {
  position: fixed;
  inset: 0;
  z-index: 50;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #000;
}

/* ===== 脑波广告（代码瀑布） ===== */
.phase-ad {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}
.ad-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at 50% 46%, rgb(var(--rgb-void) / 0.12), rgb(var(--rgb-void) / 0.6) 82%);
}
.ad-screen {
  position: relative;
  z-index: 2;
  max-width: 640px;
  padding: 0 24px;
  text-align: center;
  opacity: 0;
  transition: opacity 1.6s ease;
}
.ad-screen.is-revealed {
  opacity: 1;
}
.ad-text {
  font-family: 'Courier New', monospace;
  font-size: clamp(20px, 4.4vw, 34px);
  line-height: 1.55;
  letter-spacing: 0.08em;
  color: var(--color-mint);
  text-shadow: 0 0 8px rgb(var(--rgb-mint) / 0.8), 0 0 22px rgb(var(--rgb-mint) / 0.4);
  white-space: pre-wrap;
  margin: 0;
  font-weight: 700;
}
.ad-text.glitch {
  animation: glitch 2.2s infinite;
}
@keyframes glitch {
  0%, 92%, 100% { transform: translate(0, 0); text-shadow: 0 0 8px rgb(var(--rgb-mint) / 0.8), 0 0 22px rgb(var(--rgb-mint) / 0.4); }
  93% { transform: translate(-2px, 1px); text-shadow: 2px 0 rgb(var(--rgb-ember) / 0.7), -2px 0 rgb(var(--rgb-psi) / 0.7); }
  96% { transform: translate(2px, -1px); text-shadow: -2px 0 rgb(var(--rgb-ember) / 0.7), 2px 0 rgb(var(--rgb-psi) / 0.7); }
}
.ad-actions {
  margin-top: 38px;
}
.ad-prompt {
  color: rgb(var(--rgb-bone) / 0.5);
  font-size: 13px;
  letter-spacing: 0.3em;
  margin-bottom: 18px;
}
.btn-row {
  display: flex;
  gap: 18px;
  justify-content: center;
}
.btn-yes,
.btn-no {
  font-family: 'Noto Serif SC', serif;
  font-size: 16px;
  letter-spacing: 0.1em;
  padding: 12px 26px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: transparent;
}
.btn-yes {
  color: var(--color-emberlit);
  border: 1px solid rgb(var(--rgb-emberlit) / 0.7);
  box-shadow: 0 0 0 1px rgb(var(--rgb-emberlit) / 0.3), 0 0 26px -4px rgb(var(--rgb-emberlit) / 0.6);
  animation: yespulse 1.8s ease-in-out infinite;
}
.btn-yes:hover {
  background: rgb(var(--rgb-emberlit) / 0.16);
  box-shadow: 0 0 0 1px rgb(var(--rgb-emberlit) / 0.6), 0 0 36px -2px rgb(var(--rgb-emberlit) / 0.85);
}
@keyframes yespulse {
  0%, 100% { box-shadow: 0 0 0 1px rgb(var(--rgb-emberlit) / 0.3), 0 0 22px -6px rgb(var(--rgb-emberlit) / 0.5); }
  50% { box-shadow: 0 0 0 1px rgb(var(--rgb-emberlit) / 0.6), 0 0 40px -2px rgb(var(--rgb-emberlit) / 0.9); }
}
.btn-no {
  color: rgb(var(--rgb-bone) / 0.55);
  border: 1px solid rgb(var(--rgb-bone) / 0.22);
}
.btn-no:hover {
  color: rgb(var(--rgb-bone) / 0.85);
  border-color: rgb(var(--rgb-bone) / 0.45);
}
.reject-msg {
  margin-top: 18px;
  color: var(--color-psilit);
  font-size: 14px;
  letter-spacing: 0.12em;
  text-shadow: 0 0 12px rgb(var(--rgb-psi) / 0.7);
}

/* ===== 白光过渡 ===== */
.flash-screen {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: radial-gradient(circle at center, var(--color-bone) 0%, color-mix(in srgb, var(--color-frost) 18%, var(--color-bone)) 40%, color-mix(in srgb, var(--color-frost) 32%, var(--color-bone)) 100%);
}
.flash-enter-active { animation: flashin 0.5s ease-out forwards; }
.flash-leave-active { animation: flashout 0.9s ease-in forwards; }
@keyframes flashin { from { opacity: 0; } to { opacity: 1; } }
@keyframes flashout { from { opacity: 1; } to { opacity: 0; } }

/* ===== 空荡主神空间 ===== */
.phase-space {
  position: relative;
  width: 100%;
  min-height: 78vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  background:
    radial-gradient(circle at 50% 38%, rgb(var(--rgb-psi) / 0.16), transparent 55%),
    radial-gradient(circle at 50% 120%, color-mix(in srgb, var(--color-psi) 15%, rgb(var(--rgb-void) / 0.9)), var(--color-void) 70%);
}
.orb-wrap {
  position: relative;
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.orb {
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 34%, var(--color-bone) 0%, color-mix(in srgb, var(--color-psilit) 45%, var(--color-bone)) 18%, var(--color-psi) 52%, color-mix(in srgb, var(--color-psi) 36%, var(--color-void)) 100%);
  box-shadow:
    0 0 30px 6px rgb(var(--rgb-psilit) / 0.7),
    0 0 80px 18px rgb(var(--rgb-psi) / 0.55),
    inset -10px -12px 30px color-mix(in srgb, var(--color-psi) 18%, rgb(var(--rgb-void) / 0.7));
  animation: orbpulse 3.4s ease-in-out infinite;
}
.orb-halo {
  position: absolute;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--rgb-psi) / 0.28) 0%, transparent 62%);
  animation: halopulse 3.4s ease-in-out infinite;
  pointer-events: none;
}
@keyframes orbpulse {
  0%, 100% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.06); filter: brightness(1.18); }
}
@keyframes halopulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.12); opacity: 1; }
}
.broadcast-panel {
  max-width: 640px;
  width: calc(100% - 48px);
  padding: 22px 26px;
  border-radius: 12px;
  background: rgb(var(--rgb-ash) / 0.72);
  border: 1px solid rgb(var(--rgb-psi) / 0.4);
  box-shadow: 0 0 0 1px rgb(var(--rgb-psi) / 0.18), 0 0 36px -8px rgb(var(--rgb-psi) / 0.6);
  backdrop-filter: blur(3px);
}
.broadcast-text {
  margin: 0;
  font-family: 'Noto Serif SC', serif;
  font-size: clamp(14px, 2.4vw, 17px);
  line-height: 1.85;
  color: var(--color-bone);
  white-space: pre-wrap;
  letter-spacing: 0.02em;
  text-shadow: 0 0 14px rgb(var(--rgb-psi) / 0.35);
}
.caret {
  color: var(--color-mint);
  animation: blink 1s step-end infinite;
}
.caret.psi {
  color: var(--color-psilit);
}
@keyframes blink {
  50% { opacity: 0; }
}
.enter-row {
  margin-top: 22px;
  display: flex;
  justify-content: center;
}
.btn-enter {
  font-family: 'Noto Serif SC', serif;
  font-size: 16px;
  letter-spacing: 0.1em;
  padding: 13px 30px;
  border-radius: 8px;
  cursor: pointer;
  color: color-mix(in srgb, var(--color-psilit) 22%, var(--color-bone));
  background: linear-gradient(180deg, rgb(var(--rgb-psi) / 0.32), color-mix(in srgb, var(--color-psi) 36%, rgb(var(--rgb-void) / 0.5)));
  border: 1px solid rgb(var(--rgb-psilit) / 0.7);
  box-shadow: 0 0 0 1px rgb(var(--rgb-psi) / 0.4), 0 0 28px -4px rgb(var(--rgb-psi) / 0.7);
  transition: all 0.2s ease;
  animation: yespulse 2.2s ease-in-out infinite;
}
.btn-enter:hover {
  background: linear-gradient(180deg, rgb(var(--rgb-psi) / 0.5), color-mix(in srgb, var(--color-psi) 36%, rgb(var(--rgb-void) / 0.65)));
}

/* ===== 过渡 ===== */
.fade-up-enter-active { transition: all 0.5s cubic-bezier(0.2, 0.8, 0.3, 1); }
.fade-up-leave-active { transition: all 0.3s ease; }
.fade-up-enter-from { opacity: 0; transform: translateY(14px); }
.fade-up-leave-to { opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.35s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
