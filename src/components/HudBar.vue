<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import { ATTR_LABELS, XINMO } from '../data/balance'
import { portrait } from '../data/portraits'
import { xinmoTier } from '../game/coreLoop'
import { useIdle, useViewport } from '../composables/useUi'
import type { AttrKey } from '../game/types'

// A-15：focus=true 时进入沉浸微条（story/combat/scenario 场景由 App.vue 传入）
const props = withDefaults(defineProps<{ focus?: boolean }>(), { focus: false })

const game = usePlayerStore()
const p = computed(() => game.player)
const scene = computed(() => game.scene)
const inScenario = computed(() => scene.value === 'scenario')

// ===== A-15 / A-16：微条 + 抽屉 =====
const { isMobile } = useViewport()
// 微条模式：沉浸场景（A-15）或移动端（A-16 移动态默认即收起）
const micro = computed(() => props.focus || isMobile.value)
const drawerOpen = ref(false)
const { idle } = useIdle(3000) // --hud-auto-hide-ms
// 自动淡出仅在「桌面沉浸态」生效：触屏无 mousemove，永久淡出会让信息不可达（A-16 #3）
const dormant = computed(
  () => micro.value && !isMobile.value && idle.value && !drawerOpen.value && !game.hint
)

// 六维属性：各配一个图形符号与色相，避免纯文字堆砌
const META: Record<AttrKey, { icon: string; tone: string }> = {
  str: { icon: '⚔', tone: 'text-emberlit' },
  int: { icon: '◈', tone: 'text-frost' },
  agi: { icon: '➤', tone: 'text-jade' },
  vit: { icon: '❖', tone: 'text-goldlit' },
  spi: { icon: '✦', tone: 'text-psilit' },
  mag: { icon: '☾', tone: 'text-psi' }
}
const keys: AttrKey[] = ['str', 'int', 'agi', 'vit', 'spi', 'mag']
const attrs = computed(() =>
  keys.map((k) => ({ key: k, label: ATTR_LABELS[k], val: p.value.attributes[k], ...META[k] }))
)

const hpPct = computed(() => Math.max(0, Math.min(100, (p.value.hp / p.value.maxHp) * 100)))
const low = computed(() => hpPct.value <= 30)
// 危险度（副本压力）：0-100
const danger = computed(() => Math.max(0, Math.min(100, p.value.danger)))
const dangerHot = computed(() => danger.value >= 70)
// 心魔（Inner Demon）状态量 0-100，与 danger 同层级（WORLDBIBLE §2.6）：低/中/高三档联动
const xinmo = computed(() => Math.max(0, Math.min(100, p.value.xinmo)))
const xinmoTierName = computed(() => {
  const t = xinmoTier(p.value.xinmo)
  return t === 'high' ? '高' : t === 'mid' ? '中' : '低'
})
const xinmoBar = computed(() =>
  xinmoTier(p.value.xinmo) === 'high' ? 'bar-danger' : xinmoTier(p.value.xinmo) === 'mid' ? 'bar-gold' : 'bar-jade'
)
const xinmoTone = computed(() =>
  xinmoTier(p.value.xinmo) === 'high' ? 'text-emberlit' : xinmoTier(p.value.xinmo) === 'mid' ? 'text-goldlit' : 'text-jade'
)
// 第三层门槛提示（A-23）：心魔需已点燃（≥ XINMO.fuelThreshold）才能觉醒第三层；未满则明确告知，避免静默卡在二层
const showLayer3Hint = computed(() => p.value.geneLock < 3 && p.value.xinmo < XINMO.fuelThreshold)
// 基因锁 5 层刻度
const geneCells = computed(() => [1, 2, 3, 4, 5].map((i) => i <= p.value.geneLock))
</script>

<template>
  <!-- ===== A-15 沉浸微条：只留 HP · 基因锁 · 双货币，其余进 ≡ 抽屉 ===== -->
  <div
    v-if="micro"
    class="panel hud-bar-collapsed flex items-center gap-3 px-3 py-2"
    :class="dormant ? 'hud-dormant' : 'hud-awake'"
  >
    <!-- HP -->
    <div class="min-w-0 flex-1">
      <div class="mb-1 flex items-baseline justify-between text-[11px]">
        <span class="tracking-wide text-bone/45">生命</span>
        <span :class="low ? 'font-semibold text-emberlit' : 'text-bone/60'">
          {{ p.hp }} / {{ p.maxHp }}
        </span>
      </div>
      <div class="bar h-2">
        <div class="bar-fill" :class="low ? 'bar-hp-low' : 'bar-hp'" :style="{ width: hpPct + '%' }"></div>
      </div>
    </div>

    <!-- 基因锁层数 -->
    <div class="flex shrink-0 items-center gap-1.5">
      <span class="flex gap-[3px]">
        <i
          v-for="(on, i) in geneCells"
          :key="i"
          class="block h-2.5 w-[6px] rounded-[2px] transition-all"
          :class="on ? 'bg-ember shadow-ember' : 'bg-indicator-off'"
        ></i>
      </span>
      <span class="text-[11px] font-semibold text-emberlit">Lv.{{ p.geneLock }}</span>
    </div>

    <!-- 双货币 -->
    <div class="flex shrink-0 gap-1.5">
      <span class="chip chip-ember px-2 py-0.5">
        <b class="font-display text-xs">{{ p.rewardPoints }}</b>
      </span>
      <span class="chip chip-gold px-2 py-0.5">
        <b class="font-display text-xs">{{ p.branchPoints }}</b>
      </span>
    </div>

    <!-- 抽屉入口（44px touch） -->
    <button
      class="tap flex shrink-0 items-center justify-center rounded-btn border border-soft px-2 text-bone/70 transition hover:border-ember/60 hover:text-emberlit"
      title="状态详情（六维 / 危险度 / 心魔）"
      aria-label="状态详情"
      @click="drawerOpen = true"
    >
      ≡
    </button>
  </div>

  <!-- ===== 完整态（主神空间 hub / 桌面非沉浸场景）：与改前一致 ===== -->
  <div v-else class="panel px-4 py-3">
    <div class="flex flex-col gap-3 md:flex-row md:items-center">
      <!-- 头像 + 身份 -->
      <div class="flex items-center gap-3">
        <div class="relative shrink-0">
          <div
            class="h-14 w-14 overflow-hidden rounded-lg border border-rustlit/70 bg-scrim-dock shadow-panel"
            :class="low ? 'portrait-hurt' : 'portrait-idle'"
          >
            <img
              :src="portrait('player', low ? 'hurt' : 'neutral')"
              alt=""
              class="h-full w-full object-cover"
              @error="($event.target as HTMLImageElement).style.display = 'none'"
            />
          </div>
          <span
            class="absolute -bottom-1.5 -right-1.5 rounded bg-ash px-1 text-[10px] font-semibold text-goldlit ring-1 ring-gold/50"
            >第{{ p.cycles + 1 }}世</span
          >
        </div>

        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="truncate font-display text-lg font-semibold text-bone">{{ p.name }}</span>
            <span v-if="p.bloodline" class="chip chip-psi">血统 · {{ p.bloodline }}</span>
          </div>

          <!-- 基因锁刻度 -->
          <div class="mt-1.5 flex items-center gap-1.5">
            <span class="text-[11px] tracking-wide text-bone/45">基因锁</span>
            <span class="flex gap-[3px]">
              <i
                v-for="(on, i) in geneCells"
                :key="i"
                class="block h-3 w-[7px] rounded-[2px] transition-all"
                :class="on ? 'bg-ember shadow-ember' : 'bg-indicator-off'"
              ></i>
            </span>
            <span class="text-[11px] font-semibold text-emberlit">Lv.{{ p.geneLock }}</span>
          </div>
        </div>
      </div>

      <!-- 生命条 -->
      <div class="min-w-0 flex-1 md:mx-4">
        <div class="mb-1 flex items-baseline justify-between text-[11px]">
          <span class="tracking-wide text-bone/45">生命</span>
          <span :class="low ? 'font-semibold text-emberlit' : 'text-bone/60'">
            {{ p.hp }} / {{ p.maxHp }}
          </span>
        </div>
        <div class="bar h-2.5">
          <div
            class="bar-fill"
            :class="low ? 'bar-hp-low' : 'bar-hp'"
            :style="{ width: hpPct + '%' }"
          ></div>
        </div>
        <!-- 危险度（仅副本内可见）：随抉择累积，满格触发强制遭遇 -->
        <template v-if="inScenario">
          <div class="mb-0.5 mt-2 flex items-baseline justify-between text-[11px]">
            <span class="tracking-wide text-bone/45">危险度</span>
            <span :class="dangerHot ? 'font-semibold text-emberlit' : 'text-bone/60'">{{ danger }}/100</span>
          </div>
          <div class="bar h-1.5">
            <div
              class="bar-fill bar-danger"
              :class="{ 'animate-dangerPulse': dangerHot }"
              :style="{ width: danger + '%' }"
            ></div>
          </div>
        </template>
        <!-- 心魔（常驻显示，与危险度同级）：档位色随 xinmoTier 联动 -->
        <div class="mb-0.5 mt-2 flex items-baseline justify-between text-[11px]">
          <span class="tracking-wide text-bone/45">心魔</span>
          <span :class="xinmoTone">{{ xinmoTierName }} · {{ xinmo }}/100</span>
        </div>
        <div class="bar h-1.5">
          <div class="bar-fill" :class="xinmoBar" :style="{ width: xinmo + '%' }"></div>
        </div>
        <p v-if="showLayer3Hint" class="mt-1 text-[10px] tracking-wide text-bone/40">
          开三层需心魔已点燃（≥{{ XINMO.fuelThreshold }}）
        </p>
      </div>

      <!-- 货币 -->
      <div class="flex shrink-0 gap-2">
        <div class="chip chip-ember px-2.5 py-1">
          <span class="opacity-70">奖励点</span>
          <b class="font-display text-sm">{{ p.rewardPoints }}</b>
        </div>
        <div class="chip chip-gold px-2.5 py-1">
          <span class="opacity-70">支线</span>
          <b class="font-display text-sm">{{ p.branchPoints }}</b>
        </div>
      </div>
    </div>

    <!-- 六维属性 -->
    <div class="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
      <div v-for="a in attrs" :key="a.key" class="stat-cell">
        <span class="text-[10px] tracking-wide text-bone/45">
          <i class="mr-0.5 not-italic" :class="a.tone">{{ a.icon }}</i>{{ a.label }}
        </span>
        <span class="font-display text-base font-semibold leading-tight" :class="a.tone">
          {{ a.val }}
        </span>
      </div>
    </div>
  </div>

  <!-- ===== 状态详情抽屉（A-15 #1）：六维 / 危险度 / 心魔 / 身份 ===== -->
  <Teleport to="body">
    <div v-if="drawerOpen" class="fixed inset-0 z-[70] flex justify-end">
      <div class="absolute inset-0 bg-scrim-strong backdrop-blur-sm" @click="drawerOpen = false"></div>
      <aside class="focus-drawer relative h-full overflow-y-auto border-l border-soft bg-ash p-4">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="panel-hd mb-0">状态详情</h3>
          <button
            class="tap flex items-center justify-center rounded-btn border border-soft px-2 text-bone/70 transition hover:border-ember/60 hover:text-emberlit"
            aria-label="关闭"
            @click="drawerOpen = false"
          >
            ✕
          </button>
        </div>

        <!-- 身份 -->
        <div class="mb-4 flex items-center gap-3">
          <div class="h-12 w-12 shrink-0 overflow-hidden rounded-panel border border-rustlit/70 bg-scrim-dock">
            <img
              :src="portrait('player', low ? 'hurt' : 'neutral')"
              alt=""
              class="h-full w-full object-cover"
              @error="($event.target as HTMLImageElement).style.display = 'none'"
            />
          </div>
          <div class="min-w-0">
            <p class="truncate font-display text-base font-semibold text-bone">{{ p.name }}</p>
            <p class="text-[11px] text-bone/50">
              第{{ p.cycles + 1 }}世 · 基因锁 Lv.{{ p.geneLock }}
              <span v-if="p.bloodline"> · {{ p.bloodline }}</span>
            </p>
          </div>
        </div>

        <!-- 六维 -->
        <div class="mb-4 grid grid-cols-3 gap-1.5">
          <div v-for="a in attrs" :key="a.key" class="stat-cell">
            <span class="text-[10px] tracking-wide text-bone/45">
              <i class="mr-0.5 not-italic" :class="a.tone">{{ a.icon }}</i>{{ a.label }}
            </span>
            <span class="font-display text-base font-semibold leading-tight" :class="a.tone">
              {{ a.val }}
            </span>
          </div>
        </div>

        <!-- 危险度 -->
        <div v-if="inScenario" class="mb-3">
          <div class="mb-1 flex items-baseline justify-between text-[11px]">
            <span class="tracking-wide text-bone/45">危险度</span>
            <span :class="dangerHot ? 'font-semibold text-emberlit' : 'text-bone/60'">{{ danger }}/100</span>
          </div>
          <div class="bar h-1.5">
            <div
              class="bar-fill bar-danger"
              :class="{ 'animate-dangerPulse': dangerHot }"
              :style="{ width: danger + '%' }"
            ></div>
          </div>
        </div>

        <!-- 心魔 -->
        <div class="mb-3">
          <div class="mb-1 flex items-baseline justify-between text-[11px]">
            <span class="tracking-wide text-bone/45">心魔</span>
            <span :class="xinmoTone">{{ xinmoTierName }} · {{ xinmo }}/100</span>
          </div>
          <div class="bar h-1.5">
            <div class="bar-fill" :class="xinmoBar" :style="{ width: xinmo + '%' }"></div>
          </div>
          <p v-if="showLayer3Hint" class="mt-1 text-[10px] tracking-wide text-bone/40">
            开三层需心魔已点燃（≥{{ XINMO.fuelThreshold }}）
          </p>
        </div>

        <!-- 双货币 -->
        <div class="flex gap-2">
          <div class="chip chip-ember px-2.5 py-1">
            <span class="opacity-70">奖励点</span>
            <b class="font-display text-sm">{{ p.rewardPoints }}</b>
          </div>
          <div class="chip chip-gold px-2.5 py-1">
            <span class="opacity-70">支线</span>
            <b class="font-display text-sm">{{ p.branchPoints }}</b>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
