<script setup lang="ts">
import { ref, computed, shallowRef } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useSquadStore } from '../stores/squad'
import { useSettingsStore } from '../stores/settings'
import { StoryRunner } from '../game/narrative'
import { InkRunner, inkSource } from '../game/inkBridge'
import DialogueBox from './DialogueBox.vue'
import type { Outcome, AttrKey } from '../game/types'

// A-15 #2：immersive=true 时去掉 max-w-3xl 居中卡片框 → 满铺背景 + 底部锚定对话框
const props = withDefaults(defineProps<{ storyId?: string; title?: string; immersive?: boolean }>(), {
  immersive: false
})
const emit = defineEmits<{ (e: 'done', outcome?: Outcome): void }>()

const game = usePlayerStore()
const squad = useSquadStore()
const settings = useSettingsStore()
const id = props.storyId ?? 'start'

// —— 叙事运行时：优先 ink（src/story/*.ink），缺失则回退自研节点图 ——
// locale 来自 settings：英文模式自动加载 <id>.en.ink，缺失回退中文（见 inkBridge.inkSource）
const src = inkSource(id, settings.locale)
const ink = shallowRef<InkRunner | null>(null)
const inkError = ref('')
if (src) {
  try {
    ink.value = new InkRunner(src, {
      player: game.player,
      onAward: (points, branch) => {
        game.player.rewardPoints += points
        game.player.branchPoints += branch
      },
      onFlag: (name) => {
        game.player.flags[name] = true
      },
      onDamage: (n) => {
        game.player.hp = Math.max(0, game.player.hp - n)
      },
      onAttr: (k, n) => {
        const key = k as AttrKey
        if (game.player.attributes[key] !== undefined) game.player.attributes[key] += n
      },
      onLog: (t) => game.log.push(t)
    })
  } catch (e) {
    inkError.value = String(e)
  }
}

const legacy = ink.value
  ? null
  : new StoryRunner(id, { player: game.player, squad: squad.members, flags: game.player.flags })

const tick = ref(0)
const finished = ref(false)

// 回退安全态：ink 编译失败且 legacy 无对应节点（如仅 ink 投放的剧情 id 无 STORY 节点）时，
// legacy.current() 为 undefined，须守卫避免 `undefined.lines` 渲染崩溃（A-56）
const legacyBroken = computed(() => !!legacy && !legacy.current())

const lines = computed(() => {
  tick.value
  return ink.value ? ink.value.lines : (legacy?.current()?.lines ?? [])
})
const choices = computed(() => {
  tick.value
  if (ink.value) return ink.value.choices.map((c) => ({ label: c.label }))
  return legacy?.availableChoices() ?? []
})
const ended = computed(() => {
  tick.value
  return ink.value ? ink.value.ended : !!legacy?.ended
})
const endingText = computed(() => {
  tick.value
  return ink.value ? '' : (legacy?.endingText ?? '')
})

function onFinished() {
  finished.value = true
}
function choose(i: number) {
  if (ink.value) ink.value.choose(i)
  else legacy?.choose(i)
  finished.value = false
  tick.value++
}
function done() {
  const outcome = ink.value ? ink.value.outcome : legacy?.ctx.outcome
  emit('done', outcome === 'survive' ? undefined : outcome)
}
</script>

<template>
  <div
    class="panel panel-psi overflow-hidden"
    :class="
      immersive
        ? 'story-immersive mx-auto flex w-full max-w-[1160px] flex-col'
        : 'mx-auto max-w-3xl'
    "
  >
    <p v-if="inkError" class="border-b border-blood/50 px-4 py-2 text-[11px] text-blood">
      ink 脚本编译失败，已回退：{{ inkError }}
    </p>

    <p v-if="legacyBroken" class="border-b border-blood/50 px-4 py-2 text-[11px] text-blood">
      ⚠ 该剧情缺少回退数据（无对应 STORY 节点），已安全跳过以防卡死。
    </p>

    <!-- 沉浸态：对话区自动吃满剩余高度，选项/结局锚定底部 -->
    <div :class="immersive ? 'flex min-h-0 flex-1 flex-col' : ''">
      <DialogueBox :key="tick" :lines="lines" :title="title ?? '支线剧情'" @finished="onFinished" />
    </div>

    <div v-if="legacyBroken && !ended" class="border-t border-rust/70 p-4">
      <button @click="done" class="btn btn-psi w-full">继续</button>
    </div>

    <div v-if="finished && !ended" class="space-y-2 border-t border-rust/70 p-4">
      <button v-for="(c, i) in choices" :key="i" @click="choose(i)" class="choice">
        {{ c.label }}
      </button>
    </div>

    <div v-if="ended && finished" class="border-t border-rust/70 p-4">
      <div class="mb-2 flex items-center gap-2">
        <span class="h-1 w-1 rounded-full bg-psilit shadow-psi"></span>
        <span class="font-display text-[11px] tracking-[0.3em] text-psilit/70">结 局</span>
        <span class="rule flex-1"></span>
      </div>
      <p
        v-if="endingText"
        class="mb-4 whitespace-pre-line border-l-2 border-psi/50 pl-3.5 text-sm leading-loose text-bone/85"
      >
        {{ endingText }}
      </p>
      <button @click="done" class="btn btn-psi w-full">继续</button>
    </div>
  </div>
</template>

<style scoped>
/* A-15 #2：沉浸剧情满铺——对话区吃满高度、选项与结局锚定底部（不再是窄卡片） */
.story-immersive {
  min-height: min(78vh, 720px);
}
/* A-16 #4：移动态满铺，底部对话/选项区约占 38% 屏高 */
@media (max-width: 639px) {
  .story-immersive {
    min-height: calc(100vh - var(--hud-collapsed-h) - 88px);
  }
}
</style>
