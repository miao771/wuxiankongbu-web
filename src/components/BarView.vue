<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import { adjustTrust, adjustLoyalty } from '../game/social'
import { OTHER_TEAM_REPS } from '../data/lore'
import { teamIntel } from '../game/worldSim'
import type { DialogueLine } from '../game/types'
import DialogueBox from './DialogueBox.vue'

const game = usePlayerStore()
const squad = useSquadStore()
const chat = ref<DialogueLine[]>([])
const chatTitle = ref('')

// 已解锁对手队伍的实时世界读数（与玩家同步成长）
const intel = computed(() =>
  game.player.flags['teamBattleWon'] ? game.worldTeams.map((t) => teamIntel(t)) : []
)

function tradeIntel(rep: (typeof OTHER_TEAM_REPS)[number]) {
  if (game.player.rewardPoints < rep.intelCost) {
    game.flash('奖励点不足，无法交换情报')
    return
  }
  game.player.rewardPoints -= rep.intelCost
  chatTitle.value = `与 ${rep.name} 的密谈`
  chat.value = [
    { speaker: rep.name, portrait: rep.portrait, emotion: 'neutral', text: rep.hint, side: 'left' },
    {
      speaker: game.player.name,
      emotion: 'calm',
      text: `（你递出 ${rep.intelCost} 点奖励，换来一段关于对手队伍的情报。）`,
      side: 'right'
    }
  ]
}

function chatMate(id: string) {
  const m = squad.members.find((x) => x.id === id)
  if (!m) return
  adjustTrust(m, 5)
  adjustLoyalty(m, 3)
  game.flash(`与 ${m.name} 小酌，信任 +5 / 忠诚 +3`)
  chatTitle.value = `与 ${m.name} 小酌`
  chat.value = [
    {
      speaker: m.name,
      portrait: m.avatar,
      emotion: 'calm',
      text: `（${m.name}举起一杯主神空间合成的烈酒）${m.personality}`,
      side: 'right'
    }
  ]
}

const aliveMates = computed(() => squad.members.filter((m) => m.alive))
</script>

<template>
  <div class="space-y-4">
    <div class="panel panel-psi p-4">
      <h3 class="panel-hd panel-hd-psi">酒吧 · 情报交易所</h3>
      <p class="mt-1 text-xs leading-relaxed text-bone/55">
        休整期的喧嚣之地。用奖励点向其它队伍的<b class="text-psi/80">幻影 NPC</b> 换取情报，或与队友小酌增进信任与忠诚。
        情报会暗示后续副本的弱点与支线。
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <!-- 左：幻影 NPC 情报交易 -->
      <div class="panel p-4">
        <h3 class="panel-hd">幻影情报商</h3>
        <div class="mt-2 space-y-2">
          <div
            v-for="rep in OTHER_TEAM_REPS"
            :key="rep.id"
            class="lift rounded-card border border-rust/70 p-3"
            style="background: linear-gradient(180deg, rgb(var(--rgb-steel) / 0.34), rgb(var(--rgb-ash) / 0.5))"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="truncate font-display font-semibold text-bone">{{ rep.name }}</div>
                <div class="text-[11px] text-emberlit/70">{{ rep.desc }}</div>
              </div>
              <button
                class="btn btn-sm shrink-0"
                :class="game.player.rewardPoints >= rep.intelCost ? 'btn-psi' : 'btn-ghost'"
                @click="tradeIntel(rep)"
              >
                换情报 · {{ rep.intelCost }}点
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 右：与队友小酌 -->
      <div class="panel p-4">
        <h3 class="panel-hd">与队友小酌</h3>
        <p v-if="!aliveMates.length" class="mt-2 text-[11px] leading-relaxed text-bone/40">
          吧台边只有你一个人。<span class="text-emberlit/70">酒保是主神造的幻影，不会陪你喝。</span>
          等你从恐怖片里带回活人，这张桌子才会坐满。
        </p>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <button
            v-for="m in aliveMates"
            :key="m.id"
            class="btn btn-sm btn-ghost"
            @click="chatMate(m.id)"
          >
            {{ m.name }}
          </button>
        </div>
        <div class="mt-3 overflow-hidden rounded-lg border border-rust/70">
          <DialogueBox
            v-if="chat.length"
            :lines="chat"
            :title="chatTitle"
            :show-choices="false"
          />
          <div
            v-else
            class="flex h-40 flex-col items-center justify-center gap-2 p-6 text-center text-sm text-bone/35"
          >
            <span class="text-2xl opacity-40">🍺</span>
            选择一位情报商换情报，或找队友小酌
          </div>
        </div>
      </div>

      <!-- 对手实力实时情报（"大家都在变强"） -->
      <div class="panel panel-danger p-4 lg:col-span-2">
        <h3 class="panel-hd panel-hd-danger">对手实力 · 实时情报</h3>
        <p class="mt-1 text-xs leading-relaxed text-bone/55">
          每当你完成一次副本投放，其它队伍也各自在主神空间里经历副本、兑换强化。
          它们的成长与你同步——团战不再是无脑碾压，而是<b class="text-emberlit">同世代的对决</b>。
        </p>
        <div v-if="intel.length" class="mt-3 grid gap-2 sm:grid-cols-2">
          <div
            v-for="t in intel"
            :key="t.id"
            class="rounded-lg border border-rust/50 bg-scrim-panel p-2.5"
          >
            <div class="flex items-center justify-between">
              <span class="font-display text-bone">{{ t.name }}</span>
              <span v-if="!t.alive" class="text-[10px] text-blood">已抹杀</span>
            </div>
            <div class="mt-1 flex flex-wrap gap-x-3 text-[11px] text-bone/70">
              <span>基因锁 <b class="text-emberlit">{{ t.geneLock }}</b></span>
              <span>血统 <b class="text-jade/80">{{ t.bloodline }}</b></span>
              <span>战力 <b class="text-frost/80">{{ t.power }}</b></span>
            </div>
          </div>
        </div>
        <p v-else class="mt-3 text-[11px] text-bone/40">
          赢得首场团战（恶魔队）后，这里将显示各对手队伍的实时估算战力。
        </p>
      </div>
    </div>
  </div>
</template>
