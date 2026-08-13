// boardgame.io 客户端的薄封装（vanilla Client，无 React）
// 只负责：创建 client、订阅状态到 Vue ref、暴露 moves/undo/redo
import { shallowRef, type ShallowRef } from 'vue'
import { Client } from 'boardgame.io/client'
import type { HexCombatState, HexCoord } from './types'
import { createHexGame, type CombatSetup } from './combatGame'

export interface CombatController {
  state: ShallowRef<HexCombatState | null>
  select(unitId: string): void
  move(unitId: string, to: HexCoord): void
  ability(unitId: string, abilityId: string, target: HexCoord): void
  useCombatItem(unitId: string, heal: number): void
  endTurn(): void
  setAutoAlly(v: boolean): void
  undo(): void
  stop(): void
}

export function useCombat(setup: CombatSetup): CombatController {
  const state = shallowRef<HexCombatState | null>(null)
  const client = Client({
    game: createHexGame(setup),
    numPlayers: 1,
    debug: false
  })

  const sync = () => {
    const s = client.getState()
    if (s) {
      // 浅引用替换以触发 Vue 更新（boardgame.io 每次 move 都产生新的 G）
      state.value = s.G as HexCombatState
    }
  }

  client.subscribe(sync)
  client.start()
  sync()

  return {
    state,
    select: (unitId) => {
      client.moves.selectUnit(unitId)
    },
    move: (unitId, to) => {
      client.moves.moveUnit(unitId, to)
    },
    ability: (unitId, abilityId, target) => {
      client.moves.useAbility(unitId, abilityId, target)
    },
    endTurn: () => {
      client.moves.endTurn()
    },
    setAutoAlly: (v: boolean) => {
      client.moves.setAutoAlly(v)
    },
    useCombatItem: (unitId: string, heal: number) => {
      client.moves.useCombatItem(unitId, heal)
    },
    undo: () => {
      client.undo()
    },
    stop: () => {
      client.stop()
    }
  }
}
