<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { DialogueLine, Emotion } from '../game/types'
import { portrait } from '../data/portraits'

const props = defineProps<{
  lines?: DialogueLine[]
  title?: string
  showChoices?: boolean
}>()
const emit = defineEmits<{ (e: 'finished'): void }>()

const idx = ref(0)
const shown = ref('')
const typing = ref(false)
let timer: number | null = null

// 结局节点可能无台词，统一兜底为空数组，避免渲染/访问崩溃
const safeLines = computed(() => props.lines ?? [])

// A-19：情绪差分一律经 portraits.ts 注册表解析，不再拼文件名。
// 注册表故意让某些情绪复用既有图（如 chu.angry → chu_combat.png），字符串拼接会去要磁盘上不存在的
// chu_angry.png → 404 → onerror 落回中立，复用意图被丢掉。这里改为「路径反查 id → portrait(id, emotion)」。
const PLAYER_NEUTRAL = portrait('player', 'neutral')
/** 由内容给定的立绘路径反查注册表 id；未收录则返回 null（未知 id 会被 portrait() 落到玩家中立立绘，用作哨兵）。 */
function registryId(path: string): string | null {
  const file = path.split('/').pop() ?? ''
  const id = file.replace(/\.png$/, '')
  if (!id) return null
  if (id !== 'player' && portrait(id, 'neutral') === PLAYER_NEUTRAL) return null
  return id
}
function portraitFor(line: DialogueLine): string {
  const base = line.portrait ?? ''
  if (!base) return ''
  if (line.emotion && line.emotion !== 'neutral' && line.emotion !== 'calm') {
    if (base.includes('/avatars/') || base.includes('/npcs/')) {
      const id = registryId(base)
      if (id) return portrait(id, line.emotion)
    }
  }
  // 注册表未收录该 id（含 ink 侧已解析成差分文件名的路径）→ 维持内容给定路径，不再造 404
  return base
}
function onImgError(e: Event, line: DialogueLine) {
  // 注册表解析出的差分图若缺文件，回退到内容给定的基础立绘
  const img = e.target as HTMLImageElement
  const base = line.portrait
  if (base && !img.src.endsWith(base)) img.src = base
}

function typeLine() {
  const line = safeLines.value[idx.value]
  if (!line) {
    emit('finished')
    return
  }
  shown.value = ''
  typing.value = true
  let i = 0
  const full = line.text
  if (timer) clearInterval(timer)
  timer = window.setInterval(() => {
    shown.value = full.slice(0, i + 1)
    i++
    if (i >= full.length) {
      if (timer) clearInterval(timer)
      typing.value = false
    }
  }, 18)
}

function advance() {
  if (typing.value) {
    // 跳过打字，直接显示整句
    if (timer) clearInterval(timer)
    shown.value = safeLines.value[idx.value]?.text ?? ''
    typing.value = false
    return
  }
  if (idx.value < safeLines.value.length - 1) {
    idx.value++
    typeLine()
  } else {
    emit('finished')
  }
}

function emotionClass(e?: Emotion): string {
  if (e === 'combat' || e === 'angry') return 'portrait-combat'
  if (e === 'hurt') return 'portrait-hurt'
  return 'portrait-idle'
}

onMounted(() => {
  if (safeLines.value.length === 0) {
    emit('finished')
    return
  }
  typeLine()
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
watch(
  () => props.lines,
  () => {
    idx.value = 0
    if (safeLines.value.length === 0) {
      emit('finished')
      return
    }
    typeLine()
  }
)
</script>

<template>
  <div class="flex h-full flex-col">
    <div
      v-if="title"
      class="flex items-center gap-2 border-b border-rust/70 px-4 py-2 font-display text-[11px] tracking-wide text-bone/40"
    >
      <span class="h-1 w-1 rounded-full bg-ember shadow-ember"></span>{{ title }}
    </div>

    <div class="flex-1 space-y-3 overflow-y-auto p-4">
      <div
        v-for="(line, i) in safeLines.slice(0, idx + 1)"
        :key="i"
        class="flex animate-riseIn items-end gap-3"
        :class="
          line.side === 'right'
            ? 'flex-row-reverse text-right'
            : line.side === 'center'
              ? 'justify-center'
              : ''
        "
      >
        <div
          v-if="line.portrait"
          class="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-rustlit/60 shadow-panel"
          :class="[emotionClass(line.emotion), i === idx && typing ? 'portrait-talking' : '']"
        >
          <img
            :src="portraitFor(line)"
            @error="onImgError($event, line)"
            class="h-full w-full object-cover"
            alt=""
          />
        </div>

        <div
          class="relative max-w-[86%] rounded-card px-3.5 py-2.5 text-sm leading-relaxed shadow-panel sm:max-w-[min(78%,42rem)]"
          :class="
            line.side === 'right'
              ? 'rounded-br-sm border border-blood/40 text-bone'
              : line.side === 'center'
                ? 'border border-psi/35 text-psilit/90'
                : 'rounded-bl-sm border border-rust/70 text-bone/90'
          "
          :style="
            line.side === 'right'
              ? 'background:linear-gradient(180deg,rgb(var(--rgb-blood) / .26),rgb(var(--rgb-ash) / .72))'
              : line.side === 'center'
                ? 'background:linear-gradient(180deg,rgb(var(--rgb-psi) / .18),rgb(var(--rgb-ash) / .7))'
                : 'background:linear-gradient(180deg,rgb(var(--rgb-steel) / .5),rgb(var(--rgb-ash) / .72))'
          "
        >
          <div
            class="mb-0.5 font-display text-[11px] tracking-wide"
            :class="line.side === 'center' ? 'text-psilit' : 'text-emberlit/85'"
          >
            {{ line.speaker }}
          </div>
          <!-- A-16：dialogue-text 让 <640px 自动升到 --fs-dialogue-m（17px），护住小屏阅读线 -->
          <span class="dialogue-text"
            >{{ i === idx ? shown : line.text
            }}<span v-if="i === idx && typing" class="cursor-blink text-ember">▌</span></span
          >
        </div>
      </div>
    </div>

    <button
      @click="advance"
      class="tap group flex items-center justify-center gap-1.5 border-t border-rust/70 px-4 py-2.5 text-xs text-bone/45 transition hover:bg-steel/30 hover:text-bone/85"
    >
      {{ typing ? '点击跳过' : idx < safeLines.length - 1 ? '继续' : '完成' }}
      <span class="transition-transform group-hover:translate-x-0.5">▸</span>
    </button>
  </div>
</template>

<style scoped>
.portrait-idle {
  animation: portraitIdle 4s ease-in-out infinite;
}
.portrait-combat {
  animation: portraitCombat 0.5s ease-in-out infinite;
}
.portrait-hurt {
  animation: portraitHurt 1.2s ease-in-out infinite;
}
/* 说话脉动：对话打字时给当前说话者立绘加轻微缩放，近似 Live2D 口型（轻量替代） */
.portrait-talking {
  animation: portraitTalking 0.26s ease-in-out infinite;
}
.portrait-calm {
  filter: saturate(0.85) brightness(1.02);
}
@keyframes portraitIdle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
@keyframes portraitCombat {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(-1px, 1px); }
  75% { transform: translate(1px, -1px); }
}
@keyframes portraitHurt {
  0%, 100% { filter: none; }
  50% { filter: hue-rotate(-20deg) brightness(1.1); }
}
@keyframes portraitTalking {
  0%, 100% { transform: scale(1, 1); }
  50% { transform: scale(1.05, 0.96); }
}
.cursor-blink {
  animation: blink 1s step-end infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}
</style>
