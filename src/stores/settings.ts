import { defineStore } from 'pinia'

export type Locale = 'zh' | 'en'
export type TextSpeed = 'slow' | 'normal' | 'fast'
const KEY = 'xianxia_settings_v1'

interface Persisted {
  audioOn: boolean
  textSpeed: TextSpeed
  locale: Locale
}

// 跨周目的 UI 偏好（与游戏存档分离，先有设置再有存档）
export const useSettingsStore = defineStore('settings', {
  state: () => ({
    audioOn: false as boolean,
    textSpeed: 'normal' as TextSpeed,
    locale: 'zh' as Locale
  }),
  getters: {
    // 打字机基准速度（ms/字）缩放：慢=1.7x，快=0.5x，正常=1x
    typeScale(state): number {
      return state.textSpeed === 'slow' ? 1.7 : state.textSpeed === 'fast' ? 0.5 : 1
    }
  },
  actions: {
    init() {
      try {
        const raw = localStorage.getItem(KEY)
        if (!raw) return
        const d = JSON.parse(raw) as Partial<Persisted>
        if (typeof d.audioOn === 'boolean') this.audioOn = d.audioOn
        if (d.textSpeed === 'slow' || d.textSpeed === 'normal' || d.textSpeed === 'fast')
          this.textSpeed = d.textSpeed
        if (d.locale === 'zh' || d.locale === 'en') this.locale = d.locale
      } catch {
        /* 忽略损坏的设置 */
      }
    },
    persist() {
      try {
        localStorage.setItem(
          KEY,
          JSON.stringify({ audioOn: this.audioOn, textSpeed: this.textSpeed, locale: this.locale })
        )
      } catch {
        /* 忽略写入失败 */
      }
    },
    toggleAudio() {
      this.audioOn = !this.audioOn
      this.persist()
    },
    setTextSpeed(s: TextSpeed) {
      this.textSpeed = s
      this.persist()
    },
    setLocale(l: Locale) {
      this.locale = l
      this.persist()
    },
    toggleLocale() {
      this.locale = this.locale === 'zh' ? 'en' : 'zh'
      this.persist()
    },
    // 仅清除游戏存档（不影响设置），并同步 game.hasSave
    resetSave() {
      try {
        localStorage.removeItem('xianxia_save_v1')
      } catch {
        /* 忽略 */
      }
    }
  }
})
