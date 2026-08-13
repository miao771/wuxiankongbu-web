<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSettingsStore } from '../stores/settings'
import MatrixRain from './MatrixRain.vue'
import { playPrologueDrone, stopPrologueDrone } from '../game/audio'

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

const BROADCAST =
  '欢迎来到主神空间，轮回者。\n\n' +
  '你眼前这颗缓缓搏动的光球，掌握着你此后每一次生死。\n\n' +
  '进入这里，便再无归途——每一次任务都是一场生死博弈，失败即被抹杀，连灵魂也一并抹去。\n\n' +
  '你的第一个任务已经为你选定：\n《生化危机 1》\n' +
  '在洋馆的激光通道与尸群之间活下来。你会在这里遇见第一个同伴，也会第一次直视死亡。\n\n' +
  '唯有活下去，才有资格询问“生命的意义”。'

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
  background: radial-gradient(circle at 50% 46%, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.6) 82%);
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
  color: #62f0c0;
  text-shadow: 0 0 8px rgba(98, 240, 192, 0.8), 0 0 22px rgba(98, 240, 192, 0.4);
  white-space: pre-wrap;
  margin: 0;
  font-weight: 700;
}
.ad-text.glitch {
  animation: glitch 2.2s infinite;
}
@keyframes glitch {
  0%, 92%, 100% { transform: translate(0, 0); text-shadow: 0 0 8px rgba(98, 240, 192, 0.8), 0 0 22px rgba(98, 240, 192, 0.4); }
  93% { transform: translate(-2px, 1px); text-shadow: 2px 0 rgba(195, 57, 43, 0.7), -2px 0 rgba(122, 92, 208, 0.7); }
  96% { transform: translate(2px, -1px); text-shadow: -2px 0 rgba(195, 57, 43, 0.7), 2px 0 rgba(122, 92, 208, 0.7); }
}
.ad-actions {
  margin-top: 38px;
}
.ad-prompt {
  color: rgba(232, 224, 232, 0.5);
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
  color: #e35d43;
  border: 1px solid rgba(227, 93, 67, 0.7);
  box-shadow: 0 0 0 1px rgba(227, 93, 67, 0.3), 0 0 26px -4px rgba(227, 93, 67, 0.6);
  animation: yespulse 1.8s ease-in-out infinite;
}
.btn-yes:hover {
  background: rgba(227, 93, 67, 0.16);
  box-shadow: 0 0 0 1px rgba(227, 93, 67, 0.6), 0 0 36px -2px rgba(227, 93, 67, 0.85);
}
@keyframes yespulse {
  0%, 100% { box-shadow: 0 0 0 1px rgba(227, 93, 67, 0.3), 0 0 22px -6px rgba(227, 93, 67, 0.5); }
  50% { box-shadow: 0 0 0 1px rgba(227, 93, 67, 0.6), 0 0 40px -2px rgba(227, 93, 67, 0.9); }
}
.btn-no {
  color: rgba(232, 224, 232, 0.55);
  border: 1px solid rgba(232, 224, 232, 0.22);
}
.btn-no:hover {
  color: rgba(232, 224, 232, 0.85);
  border-color: rgba(232, 224, 232, 0.45);
}
.reject-msg {
  margin-top: 18px;
  color: #b79cf0;
  font-size: 14px;
  letter-spacing: 0.12em;
  text-shadow: 0 0 12px rgba(122, 92, 208, 0.7);
}

/* ===== 白光过渡 ===== */
.flash-screen {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: radial-gradient(circle at center, #ffffff 0%, #eaf3ff 40%, #cfe0ff 100%);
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
    radial-gradient(circle at 50% 38%, rgba(122, 92, 208, 0.16), transparent 55%),
    radial-gradient(circle at 50% 120%, rgba(20, 12, 40, 0.9), #05040a 70%);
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
  background: radial-gradient(circle at 38% 34%, #ffffff 0%, #d8caf7 18%, #7a5cd0 52%, #2c1d5c 100%);
  box-shadow:
    0 0 30px 6px rgba(183, 156, 240, 0.7),
    0 0 80px 18px rgba(122, 92, 208, 0.55),
    inset -10px -12px 30px rgba(20, 10, 45, 0.7);
  animation: orbpulse 3.4s ease-in-out infinite;
}
.orb-halo {
  position: absolute;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(122, 92, 208, 0.28) 0%, transparent 62%);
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
  background: rgba(13, 11, 16, 0.72);
  border: 1px solid rgba(122, 92, 208, 0.4);
  box-shadow: 0 0 0 1px rgba(122, 92, 208, 0.18), 0 0 36px -8px rgba(122, 92, 208, 0.6);
  backdrop-filter: blur(3px);
}
.broadcast-text {
  margin: 0;
  font-family: 'Noto Serif SC', serif;
  font-size: clamp(14px, 2.4vw, 17px);
  line-height: 1.85;
  color: #e8e0e8;
  white-space: pre-wrap;
  letter-spacing: 0.02em;
  text-shadow: 0 0 14px rgba(122, 92, 208, 0.35);
}
.caret {
  color: #62f0c0;
  animation: blink 1s step-end infinite;
}
.caret.psi {
  color: #b79cf0;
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
  color: #f0e9ff;
  background: linear-gradient(180deg, rgba(122, 92, 208, 0.32), rgba(44, 29, 92, 0.5));
  border: 1px solid rgba(183, 156, 240, 0.7);
  box-shadow: 0 0 0 1px rgba(122, 92, 208, 0.4), 0 0 28px -4px rgba(122, 92, 208, 0.7);
  transition: all 0.2s ease;
  animation: yespulse 2.2s ease-in-out infinite;
}
.btn-enter:hover {
  background: linear-gradient(180deg, rgba(122, 92, 208, 0.5), rgba(44, 29, 92, 0.65));
}

/* ===== 过渡 ===== */
.fade-up-enter-active { transition: all 0.5s cubic-bezier(0.2, 0.8, 0.3, 1); }
.fade-up-leave-active { transition: all 0.3s ease; }
.fade-up-enter-from { opacity: 0; transform: translateY(14px); }
.fade-up-leave-to { opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.35s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
