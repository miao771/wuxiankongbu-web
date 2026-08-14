<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSettingsStore } from '../stores/settings'
import MatrixRain from './MatrixRain.vue'

const game = usePlayerStore()
const settings = useSettingsStore()

const name = ref('郑吒')
const showSettings = ref(false)
const showExit = ref(false)

const canContinue = computed(() => game.hasSaveNow())

function startNew() {
  if (canContinue.value) {
    if (!window.confirm('将覆盖当前存档，确定开始新游戏？')) return
  }
  game.newGame(name.value && name.value.trim() ? name.value.trim() : '郑吒')
}

function continueGame() {
  if (!game.loadGame()) {
    game.flash('没有可用的存档')
    return
  }
  game.scene = game.prologueDone ? 'lord' : 'prologue'
}

function resetSave() {
  if (!window.confirm('确定要删除当前存档吗？此操作不可撤销。')) return
  settings.resetSave()
  game.hasSave = false
  game.flash('存档已删除')
  showSettings.value = false
}

function exitGame() {
  // 浏览器无法强制关闭用户标签页，尽力尝试后给出离场提示
  try {
    window.close()
  } catch {
    /* ignore */
  }
  showExit.value = true
}
</script>

<template>
  <div class="menu-root">
    <MatrixRain :dim="true" />
    <div class="menu-veil"></div>

    <div class="menu-inner">
      <h1 class="menu-title title-glow">无限恐怖</h1>
      <p class="menu-sub">主 神 空 间</p>

      <div class="menu-buttons">
        <button class="menu-btn menu-btn-primary" @click="startNew">新游戏</button>
        <button class="menu-btn" :disabled="!canContinue" @click="continueGame">
          继续游戏
          <span v-if="!canContinue" class="menu-btn-hint">（无存档）</span>
        </button>
        <button class="menu-btn" @click="showSettings = true">设置</button>
        <button class="menu-btn menu-btn-danger" @click="exitGame">退出</button>
      </div>

      <p class="menu-foot">名字（新游戏）：</p>
      <input v-model="name" class="menu-name" maxlength="12" placeholder="郑吒" />
    </div>

    <!-- 设置面板 -->
    <transition name="fade">
      <div v-if="showSettings" class="overlay" @click.self="showSettings = false">
        <div class="panel settings-panel">
          <h3 class="panel-hd">设置</h3>

          <div class="set-row">
            <span class="set-label">氛围音效</span>
            <button
              class="btn btn-sm"
              :class="settings.audioOn ? 'btn-primary' : 'btn-ghost'"
              @click="settings.toggleAudio()"
            >
              {{ settings.audioOn ? '开启' : '关闭' }}
            </button>
          </div>

          <div class="set-row">
            <span class="set-label">文字速度</span>
            <div class="set-seg">
              <button
                class="seg"
                :class="{ on: settings.textSpeed === 'slow' }"
                @click="settings.setTextSpeed('slow')"
              >
                慢
              </button>
              <button
                class="seg"
                :class="{ on: settings.textSpeed === 'normal' }"
                @click="settings.setTextSpeed('normal')"
              >
                正常
              </button>
              <button
                class="seg"
                :class="{ on: settings.textSpeed === 'fast' }"
                @click="settings.setTextSpeed('fast')"
              >
                快
              </button>
            </div>
          </div>

          <div class="set-row set-row-danger">
            <span class="set-label">存档</span>
            <button class="btn btn-sm btn-danger" @click="resetSave">删除存档</button>
          </div>

          <button class="btn btn-sm btn-ghost mt-3 w-full" @click="showSettings = false">
            关闭
          </button>
        </div>
      </div>
    </transition>

    <!-- 退出离场遮罩 -->
    <transition name="fade">
      <div v-if="showExit" class="overlay">
        <div class="exit-card">
          <div class="exit-glyph">∞</div>
          <h2 class="exit-title">感谢游玩</h2>
          <p class="exit-text">轮回已暂停。你可以安全地关闭此标签页。</p>
          <button class="btn btn-sm btn-ghost" @click="showExit = false">返回主菜单</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.menu-root {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #000;
}
.menu-veil {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, rgb(var(--rgb-neon) / 0.06), transparent 60%),
    linear-gradient(180deg, rgb(var(--rgb-void) / 0.55), rgb(var(--rgb-void) / 0.85));
  pointer-events: none;
}
.menu-inner {
  position: relative;
  z-index: 2;
  width: min(420px, 90vw);
  text-align: center;
}
.menu-title {
  font-size: clamp(40px, 9vw, 64px);
  letter-spacing: 0.18em;
  color: var(--color-bone);
}
.menu-sub {
  margin-top: 6px;
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.5em;
  font-size: 13px;
  color: rgb(var(--rgb-neon) / 0.7);
  text-indent: 0.5em;
}
.menu-buttons {
  margin-top: 42px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.menu-btn {
  font-family: 'Noto Serif SC', serif;
  font-size: 17px;
  letter-spacing: 0.16em;
  padding: 14px 0;
  border-radius: 10px;
  cursor: pointer;
  color: var(--color-bone);
  background: rgb(var(--rgb-ash) / 0.6);
  border: 1px solid rgb(var(--rgb-neon) / 0.28);
  transition: all 0.2s ease;
}
.menu-btn:hover:not(:disabled) {
  background: rgb(var(--rgb-neon) / 0.12);
  border-color: rgb(var(--rgb-neon) / 0.6);
  box-shadow: 0 0 28px -6px rgb(var(--rgb-neon) / 0.6);
}
.menu-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.menu-btn-primary {
  color: color-mix(in srgb, var(--color-neon) 12%, var(--color-bone));
  border-color: rgb(var(--rgb-neon) / 0.7);
  background: linear-gradient(180deg, rgb(var(--rgb-neon) / 0.18), color-mix(in srgb, var(--color-neon) 14%, rgb(var(--rgb-void) / 0.4)));
  box-shadow: 0 0 30px -8px rgb(var(--rgb-neon) / 0.7);
}
.menu-btn-danger {
  color: rgb(var(--rgb-bone) / 0.7);
  border-color: rgb(var(--rgb-bone) / 0.18);
}
.menu-btn-hint {
  font-size: 12px;
  letter-spacing: 0;
  opacity: 0.7;
}
.menu-foot {
  margin-top: 26px;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: rgb(var(--rgb-bone) / 0.5);
}
.menu-name {
  margin-top: 8px;
  width: 100%;
  text-align: center;
  font-family: 'Noto Serif SC', serif;
  font-size: 16px;
  letter-spacing: 0.1em;
  padding: 10px 0;
  border-radius: 8px;
  background: rgb(var(--rgb-void) / 0.5);
  border: 1px solid rgb(var(--rgb-neon) / 0.25);
  color: var(--color-bone);
  outline: none;
}
.menu-name:focus {
  border-color: rgb(var(--rgb-neon) / 0.6);
}

/* 设置 / 退出 遮罩 */
.overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(var(--rgb-void) / 0.72);
  backdrop-filter: blur(3px);
}
.settings-panel {
  width: min(400px, 92vw);
  padding: 22px 24px;
}
.set-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid rgb(var(--rgb-bone) / 0.08);
}
.set-row-danger {
  border-bottom: none;
}
.set-label {
  font-size: 14px;
  color: rgb(var(--rgb-bone) / 0.8);
  letter-spacing: 0.08em;
}
.set-seg {
  display: flex;
  gap: 6px;
}
.seg {
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 7px;
  cursor: pointer;
  color: rgb(var(--rgb-bone) / 0.65);
  background: rgb(var(--rgb-ash) / 0.6);
  border: 1px solid rgb(var(--rgb-neon) / 0.22);
  transition: all 0.18s ease;
}
.seg.on {
  color: color-mix(in srgb, var(--color-neon) 12%, var(--color-bone));
  border-color: rgb(var(--rgb-neon) / 0.7);
  background: rgb(var(--rgb-neon) / 0.16);
}

.exit-card {
  width: min(380px, 90vw);
  text-align: center;
  padding: 36px 28px;
  border-radius: 14px;
  background: rgb(var(--rgb-ash) / 0.9);
  border: 1px solid rgb(var(--rgb-neon) / 0.3);
}
.exit-glyph {
  font-size: 40px;
  color: rgb(var(--rgb-neon) / 0.8);
  text-shadow: 0 0 20px rgb(var(--rgb-neon) / 0.6);
}
.exit-title {
  margin-top: 10px;
  font-family: 'Noto Serif SC', serif;
  font-size: 26px;
  letter-spacing: 0.16em;
  color: var(--color-bone);
}
.exit-text {
  margin: 14px 0 22px;
  font-size: 13px;
  line-height: 1.7;
  color: rgb(var(--rgb-bone) / 0.6);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.28s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
