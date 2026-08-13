import { defineStore } from 'pinia'
import type { Companion } from '../game/types'

export const useSquadStore = defineStore('squad', {
  state: () => ({
    members: [] as Companion[],
    feed: [] as string[]
  }),
  getters: {
    alive: (s) => s.members.filter((m) => m.alive)
  },
  actions: {
    initSquad() {
      // 独身开局：玩家初入主神空间时尚无队友，中洲队成员在后续副本中逐步收编
      this.members = []
      this.feed = []
    },
    addCompanion(c: Companion) {
      if (!this.members.find((m) => m.id === c.id)) this.members.push(c)
    },
    member(id?: string) {
      return id ? this.members.find((m) => m.id === id) : undefined
    }
  }
})
