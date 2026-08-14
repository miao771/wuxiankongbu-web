// 程序化氛围与战斗音效（Web Audio API）——无需外部音频文件
// 说明：本环境无 AI 音乐工具，故用代码合成多套紧张 BGM + 环境垫音 + 战斗 SFX。
// 声音设计正典见 AUDIO_GUIDE.md（音轨情绪基调 / SFX 目录 / 环境音分区 / 音量口径）。
// 预留「真实音频」替换接口：
//   - setBgmSource('combat', '/sounds/combat_bgm_01.ogg') 让任意音轨改用文件播放（Suno / CC0 素材均可）；
//   - playVoiceover('/sounds/zhao_line_01.ogg') 播放旁白。
// 一旦设置文件源，playBgm 会自动改用文件播放，无缝替换程序化音效。

// —— 音轨体系（8 条）——
// lord    主神空间：冷、静、悬浮，安全区
// explore 常规副本探索：污染感、潜行张力（生化 / 异形 / 侏罗纪 / 木乃伊）
// combat  常规战斗：推进、锯齿、密集琶音
// team    团战：最不谐和、最快，队与队的绞杀
// victory 结算胜利：明亮但不欢庆（活下来≠赢）
// boss    强制战棋 Boss：比 combat 更重更慢，低频压迫
// horror  心理恐怖副本（咒怨 / 死神来了）：留白 + 不谐和，没有明确敌人
// doom    终局 / 团战顶点（lotr、恶魔队）：史诗化而非惊吓化
// final   终章收束（final 三幕）：比 doom 更空旷，带「命运落定」低吟，与 boss/doom 不冲突
export type Track = 'lord' | 'explore' | 'combat' | 'team' | 'victory' | 'boss' | 'horror' | 'doom' | 'final'

type TrackCfg = {
  root: number
  type: OscillatorType
  interval: number
  bright: number
  arp: number[]
  padGain: number
  /** 琶音单音衰减时长（秒）。horror 用长尾制造留白余韵。 */
  arpDecay?: number
  /** 第二层垫音的失谐（Hz）：与 root 极近的同频层，产生缓慢拍频=不安。0 或省略则不开第二层。 */
  detune?: number
  /** 随机刺音间隔（ms）/ 触发概率 / 波形 / 频段。省略则沿用默认（原有听感）。 */
  stingerEvery?: number
  stingerChance?: number
  stingerType?: OscillatorType
  stingerBand?: [number, number]
}

const DEFAULT_STINGER = {
  every: 4200,
  chance: 0.5,
  type: 'square' as OscillatorType,
  band: [120, 500] as [number, number]
}

const TRACK_CFG: Record<Track, TrackCfg> = {
  // —— 原有 5 条：参数保持不变，听感不回归 ——
  lord: { root: 55, type: 'sine', interval: 5200, bright: 0.02, arp: [0, 3, 7, 10], padGain: 0.05 },
  explore: { root: 49, type: 'triangle', interval: 3400, bright: 0.035, arp: [0, 2, 5, 7], padGain: 0.045 },
  combat: { root: 41, type: 'sawtooth', interval: 1900, bright: 0.06, arp: [0, 3, 5, 7, 10, 12], padGain: 0.05 },
  team: { root: 37, type: 'sawtooth', interval: 1500, bright: 0.085, arp: [0, 1, 5, 6, 10], padGain: 0.06 },
  victory: { root: 65, type: 'triangle', interval: 2600, bright: 0.05, arp: [0, 4, 7, 12], padGain: 0.05 },
  // —— 新增 3 条 ——
  // boss：根音下沉到 33Hz（近乎次声），节奏比 combat 慢 37%，琶音塞进小二度+三全音，是「压」不是「追」
  boss: {
    root: 33,
    type: 'sawtooth',
    interval: 2600,
    bright: 0.045,
    arp: [0, 1, 3, 6, 7, 13],
    padGain: 0.08,
    detune: 0.7,
    stingerEvery: 5200,
    stingerChance: 0.55,
    stingerType: 'square',
    stingerBand: [70, 180]
  },
  // horror：琶音间隔 6.4s（大量留白），长尾衰减，音程全是小二度/三全音/大七度；刺音改为高频细针（耳鸣感）
  horror: {
    root: 46,
    type: 'sine',
    interval: 6400,
    bright: 0.026,
    arp: [0, 1, 6, 11, 13],
    padGain: 0.036,
    arpDecay: 1.6,
    detune: 0.35,
    stingerEvery: 9000,
    stingerChance: 0.35,
    stingerType: 'sine',
    stingerBand: [900, 2600]
  },
  // doom：四五度叠置（史诗而非惊吓），中速稳步推进，宽拍频制造「宏大」而非「诡异」
  doom: {
    root: 44,
    type: 'sawtooth',
    interval: 2200,
    bright: 0.05,
    arp: [0, 5, 7, 12, 17, 19],
    padGain: 0.072,
    detune: 1.2,
    stingerEvery: 6000,
    stingerChance: 0.4,
    stingerType: 'triangle',
    stingerBand: [150, 420]
  },
  // final：终章收束主题。比 doom 更空旷——更慢的间隔、更稀疏开放的琶音（纯四五度/八度，无紧张半音）、更深更柔的根音（正弦而非锯齿）；
  // 带「命运落定」的低吟：极慢宽拍频（detune 0.9）像海潮般起伏；随机刺音几乎不响（沉静而非紧张，chance 0.18 / 低频 60–120Hz 的「落定」低鸣而非惊吓）。
  final: {
    root: 39,
    type: 'sine',
    interval: 3200,
    bright: 0.045,
    arp: [0, 7, 12, 19],
    padGain: 0.06,
    detune: 0.9,
    arpDecay: 1.2,
    stingerEvery: 9000,
    stingerChance: 0.18,
    stingerType: 'sine',
    stingerBand: [60, 120]
  }
}

// —— 副本 → 音轨映射（探索阶段）——
// 依据 WORLDBIBLE §3 的叙事分型：规则系/心理恐怖副本（无明确敌人）走 horror，
// 枪战污染型走 explore，战争片调性走 combat，终局走 doom。
export const SCENARIO_TRACK: Record<string, Track> = {
  re: 'explore',
  re2: 'explore',
  juon: 'horror',
  death: 'horror',
  alien: 'explore',
  alien2: 'explore',
  jurassic: 'explore',
  mummy: 'explore',
  starship: 'combat',
  lotr: 'doom',
  final: 'final',
  // —— 真相揭示三副本（2026-08-13 对账补全覆盖，此前缺条目→探索期错误回退通用 explore）——
  // 三者均以「揭示」为核，且各有专属 stinger（mirror_reveal / origin_reveal / second_leap_reveal）。
  // 战斗阶段仍按 phase 覆盖（transformers 恶魔队团战→team、dbz 造物级单体 Boss→boss），
  // 以下仅决定其探索/叙事期的基调。
  transformers: 'horror', // 复制体揭示（「检测到重复实例」）+ 恶魔队团战；探索期走 horror 比通用 explore 更贴「另一个自己」的冷惧
  dbz: 'doom', // 来源披露第一跳（实例化工业）+ 造物级单体 Boss；探索期走 doom 比 explore 更贴工业史诗的重量
  shushan: 'final', // 第二跳揭示（圣人落子）+ 虚空，纯叙事无战斗；走 final 收束调性，与终章三幕衔接
  // —— 规则系 side-content 扩展副本（X-20 / SIDE_SCENARIOS，不入 MISSION_ORDER、不触发收编与真相链）——
  // 此前缺条目 → 探索期静默回退通用 explore（与 v1.5 修复 transformers/dbz/shushan 同一类缺口）。
  // 三者均为规则系/心理向：traiter/cognito 显式改走 horror（同伴信任危机 / 认知扭曲的冷惧），不再静默吃 explore 默认值。
  maze: 'explore', // 迷宫：物理导航张力（本就等同 explore 回退，显式声明以免将来改默认时误伤）
  traiter: 'horror', // 背叛者：同伴即威胁的冷惧（social-deduction 心理不安，区别于通用 explore）
  cognito: 'horror' // 认知：认知/感知扭曲的规则系心理恐怖（与 death/juon 同族）
}

/** 副本内阶段：探索 / 强制战棋 Boss / 团战。 */
export type ScenarioPhase = 'explore' | 'boss' | 'team'

/**
 * 场景切换统一查表入口（供 UI 调用，替代散落的 playBgm 字面量）。
 * - phase='boss' → 一律 boss（强制战棋节点）
 * - phase='team' → 一律 team（团战节点）
 * - phase='explore'（默认）→ 查 SCENARIO_TRACK，未登记的副本回退 explore
 */
export function trackForScenario(scenarioId: string | undefined | null, phase: ScenarioPhase = 'explore'): Track {
  if (phase === 'boss') return 'boss'
  if (phase === 'team') return 'team'
  if (!scenarioId) return 'explore'
  return SCENARIO_TRACK[scenarioId] ?? 'explore'
}

let ctx: AudioContext | null = null
let master: GainNode | null = null
let enabled = false
let currentTrack: Track | null = null
let padOsc: OscillatorNode | null = null
let padOsc2: OscillatorNode | null = null
let padGain: GainNode | null = null
let padFilter: BiquadFilterNode | null = null
let arpTimer: number | null = null
let stingerTimer: number | null = null
let fileAudio: HTMLAudioElement | null = null
/** 程序化音轨是否真的在发声（区别于 currentTrack «记忆的音轨»）。修复「关音效再开音效不出声」。 */
let playing = false

// —— 动态张力分层（AU-10 · 沉浸感增强包 v1 · 动态张力）——
// 三层：calm（平静，默认） → tense（danger≥60，叠失谐层） → combat（切到 combat 轨）。
// 复用现有 9 Track，不新增 Track 文件；失谐层是叠在当前播放轨 root 之上的「不安层」，跟随切轨重铺。
export type TensionLayer = 'calm' | 'tense' | 'combat'
let tensionLayer: TensionLayer = 'calm'
let tensionBaseTrack: Track | null = null // 进入 combat 前的平静轨，calm 时回退用
let tensionOscs: OscillatorNode[] = []
let tensionGain: GainNode | null = null
let tensionFilter: BiquadFilterNode | null = null

// 切轨淡入淡出（防爆音）
const PAD_FADE_IN = 1.2
const PAD_FADE_OUT = 0.45

// 真实音频文件源（Suno / CC0 素材等）：track -> url
const bgmFiles: Record<string, string> = {}
// 旁白缓存（ElevenLabs 等）
let voiceAudio: HTMLAudioElement | null = null

export function setBgmSource(track: string, url: string) {
  bgmFiles[track] = url
}
export function setVoiceoverSource(url: string) {
  if (voiceAudio) voiceAudio.src = url
  else {
    voiceAudio = new Audio(url)
    voiceAudio.volume = 0.9
  }
}

function ensureCtx() {
  if (ctx) return
  const AC = window.AudioContext || (window as any).webkitAudioContext
  if (!AC) return
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0.5
  master.connect(ctx.destination)
}

/** 白噪缓存（抹杀 / 队友阵亡 / 酒吧底噪共用），只建一次。 */
let noiseBuf: AudioBuffer | null = null
function noiseBuffer(): AudioBuffer | null {
  if (!ctx) return null
  if (noiseBuf) return noiseBuf
  const len = Math.floor(ctx.sampleRate * 2)
  const b = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = b.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  noiseBuf = b
  return b
}

/** 把一组振荡器与其增益/滤波节点淡出后停止并断连（防爆音 + 防节点泄漏）。 */
function fadeOutAndStop(
  nodes: Array<OscillatorNode | AudioBufferSourceNode>,
  gain: GainNode | null,
  seconds: number,
  extra: AudioNode[] = []
) {
  if (!ctx) return
  const t = ctx.currentTime
  try {
    if (gain) {
      gain.gain.cancelScheduledValues(t)
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), t)
      gain.gain.linearRampToValueAtTime(0.0001, t + seconds)
    }
  } catch {
    /* noop */
  }
  window.setTimeout(
    () => {
      nodes.forEach((n) => {
        try {
          n.stop()
        } catch {
          /* noop */
        }
        try {
          n.disconnect()
        } catch {
          /* noop */
        }
      })
      try {
        gain?.disconnect()
      } catch {
        /* noop */
      }
      extra.forEach((n) => {
        try {
          n.disconnect()
        } catch {
          /* noop */
        }
      })
    },
    Math.ceil(seconds * 1000) + 60
  )
}

function stopProcedural(fade = true) {
  if (arpTimer) clearInterval(arpTimer)
  if (stingerTimer) clearInterval(stingerTimer)
  arpTimer = null
  stingerTimer = null
  stopTensionLayer()
  const oscs: OscillatorNode[] = []
  if (padOsc) oscs.push(padOsc)
  if (padOsc2) oscs.push(padOsc2)
  if (oscs.length) fadeOutAndStop(oscs, padGain, fade ? PAD_FADE_OUT : 0.02, padFilter ? [padFilter] : [])
  padOsc = null
  padOsc2 = null
  padGain = null
  padFilter = null
  playing = false
}

function stopFile() {
  if (fileAudio) {
    fileAudio.pause()
    fileAudio = null
  }
}

function startProcedural(track: Track) {
  if (!ctx || !master) return
  const cfg = TRACK_CFG[track]
  const c = ctx
  const m = master
  // 低频垫音（持续的压迫氛围）——从 0 淡入，切轨不爆音
  padOsc = c.createOscillator()
  padOsc.type = cfg.type
  padOsc.frequency.value = cfg.root
  const filter = c.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 240
  padFilter = filter
  padGain = c.createGain()
  padGain.gain.value = 0.0001
  padOsc.connect(filter)
  // 第二层近频垫音：拍频制造「不安 / 宏大」，boss/horror/doom 专用
  if (cfg.detune) {
    padOsc2 = c.createOscillator()
    padOsc2.type = cfg.type
    padOsc2.frequency.value = cfg.root + cfg.detune
    padOsc2.connect(filter)
  }
  filter.connect(padGain)
  padGain.connect(m)
  const t0 = c.currentTime
  padGain.gain.linearRampToValueAtTime(cfg.padGain, t0 + PAD_FADE_IN)
  padOsc.start()
  padOsc2?.start()
  playing = true

  const semi = (n: number) => cfg.root * Math.pow(2, n / 12)
  const decay = cfg.arpDecay ?? 0.55

  // 琶音层：按 track 间隔推奏，营造节奏张力
  arpTimer = window.setInterval(() => {
    if (!ctx || !master) return
    const note = cfg.arp[Math.floor(Math.random() * cfg.arp.length)]
    const o = ctx.createOscillator()
    o.type = 'triangle'
    o.frequency.value = semi(note + 12)
    const g = ctx.createGain()
    o.connect(g)
    g.connect(master)
    const t = ctx.currentTime
    g.gain.linearRampToValueAtTime(cfg.bright, t + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    o.start(t)
    o.stop(t + decay + 0.05)
    o.onended = () => {
      try {
        o.disconnect()
        g.disconnect()
      } catch {
        /* noop */
      }
    }
  }, cfg.interval)

  // 随机刺音：紧张感点缀
  const sEvery = cfg.stingerEvery ?? DEFAULT_STINGER.every
  const sChance = cfg.stingerChance ?? DEFAULT_STINGER.chance
  const sType = cfg.stingerType ?? DEFAULT_STINGER.type
  const sBand = cfg.stingerBand ?? DEFAULT_STINGER.band
  stingerTimer = window.setInterval(() => {
    if (!ctx || !master) return
    if (Math.random() > sChance) return
    const o = ctx.createOscillator()
    o.type = sType
    o.frequency.value = sBand[0] + Math.random() * (sBand[1] - sBand[0])
    const g = ctx.createGain()
    o.connect(g)
    g.connect(master)
    const t = ctx.currentTime
    g.gain.linearRampToValueAtTime(0.09, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4)
    o.start(t)
    o.stop(t + 0.45)
    o.onended = () => {
      try {
        o.disconnect()
        g.disconnect()
      } catch {
        /* noop */
      }
    }
  }, sEvery)
  // AU-10：若处于「紧张」层，切换后的新轨 root 上重铺失谐层（跟随切轨）
  if (tensionLayer === 'tense') startTensionLayer()
}

function startFileBgm(track: Track) {
  const url = bgmFiles[track]
  if (!url) return
  stopFile()
  fileAudio = new Audio(url)
  fileAudio.loop = true
  fileAudio.volume = 0.6
  fileAudio.play().catch(() => {
    /* 自动播放可能被浏览器拦截，用户交互后恢复 */
  })
  playing = true
}

// —— AU-10 动态张力分层：setTension 公共 API（接线属工程 X-22，本角色只定义机制与听感）——
// tense：在当前播放轨 root 上叠失谐层（danger≥60 触发）；combat：切到 combat 轨；calm：撤层并回退。
function startTensionLayer() {
  if (!ctx || !master || !currentTrack) return
  stopTensionLayer()
  const root = TRACK_CFG[currentTrack].root
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 320
  tensionFilter = filter
  tensionGain = ctx.createGain()
  tensionGain.gain.value = 0.0001
  filter.connect(tensionGain)
  tensionGain.connect(master)
  // 失谐层：三全音（增四度，最不安）+ 小二度刺点 + 极轻失谐拍频，全部低于 BGM 垫音峰值、不与揭示 stinger 抢频段
  const freqs: Array<[number, OscillatorNode['type'], number]> = [
    [root * Math.pow(2, 6 / 12), 'sawtooth', 0.022], // 三全音
    [root * Math.pow(2, 6 / 12) + 0.5, 'sawtooth', 0.022], // 失谐拍频（±0.5Hz 缓慢拍频=不安）
    [root * Math.pow(2, 1 / 12), 'square', 0.012] // 小二度刺点
  ]
  const oscs: OscillatorNode[] = []
  freqs.forEach(([f, type, gain]) => {
    const o = ctx!.createOscillator()
    o.type = type
    o.frequency.value = f
    const g = ctx!.createGain()
    g.gain.value = gain
    o.connect(g)
    g.connect(filter)
    o.start()
    oscs.push(o)
  })
  tensionOscs = oscs
  const t0 = ctx.currentTime
  tensionGain.gain.linearRampToValueAtTime(0.045, t0 + 0.8)
}

function stopTensionLayer() {
  const oscs = tensionOscs.slice()
  const g = tensionGain
  const f = tensionFilter
  tensionOscs = []
  tensionGain = null
  tensionFilter = null
  if (!ctx) return
  if (g) {
    const t = ctx.currentTime
    try {
      g.gain.cancelScheduledValues(t)
      g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), t)
      g.gain.linearRampToValueAtTime(0.0001, t + 0.5)
    } catch {
      /* noop */
    }
  }
  window.setTimeout(() => {
    oscs.forEach((o) => {
      try {
        o.stop()
      } catch {
        /* noop */
      }
      try {
        o.disconnect()
      } catch {
        /* noop */
      }
    })
    try {
      g?.disconnect()
    } catch {
      /* noop */
    }
    try {
      f?.disconnect()
    } catch {
      /* noop */
    }
  }, 620)
}

/**
 * 切换动态张力层（供工程按 danger / 副本阶段调用，不破坏现有 9 Track 基线）。
 * - 'calm'：撤除失谐层；若此前在 combat 则回退到进入前的平静轨。
 * - 'tense'：在当前播放轨之上叠失谐不安层（danger≥60）。
 * - 'combat'：切到 combat 轨并撤层（复用现有 Track，不新增文件）。
 */
export function setTension(layer: TensionLayer) {
  if (layer === tensionLayer) return
  if (layer === 'combat') {
    if (currentTrack && currentTrack !== 'combat') tensionBaseTrack = currentTrack
    else if (!tensionBaseTrack) tensionBaseTrack = 'explore'
    tensionLayer = 'combat'
    stopTensionLayer()
    playBgm('combat')
    return
  }
  if (layer === 'tense') {
    tensionLayer = 'tense'
    if (currentTrack && playing) startTensionLayer()
    return
  }
  // calm：撤层；若此前在 combat，回退到平静轨
  tensionLayer = 'calm'
  stopTensionLayer()
  if (currentTrack === 'combat') playBgm(tensionBaseTrack ?? 'explore')
}

export function currentTensionLayer(): TensionLayer {
  return tensionLayer
}

export function playBgm(track: Track) {
  ensureCtx()
  if (!ctx) return
  // 只有「同一音轨且确实在响」才跳过；否则（如刚开音效）必须重新起播
  if (currentTrack === track && playing && enabled) return
  currentTrack = track
  stopProcedural()
  stopFile()
  if (!enabled) return
  if (bgmFiles[track]) startFileBgm(track)
  else startProcedural(track)
}

export function enableAudio() {
  ensureCtx()
  if (!ctx) return
  if (ctx.state === 'suspended') ctx.resume()
  enabled = true
  if (currentTrack) playBgm(currentTrack)
  else playBgm('lord')
  // 静音期间请求过的环境分区，开音效后补上
  if (pendingZone) {
    const z = pendingZone
    const e = pendingZoneEmpty
    pendingZone = null
    startAmbience(z, { empty: e })
  }
}

export function disableAudio() {
  enabled = false
  const zone = currentAmbienceZone()
  stopProcedural(false)
  stopFile()
  stopPrologueDrone()
  stopAmbience()
  // 记住所在功能区：重新开音效时回到同一分区垫音（静音期间不发声）
  pendingZone = zone
}

// —— 序章低频环境嗡鸣（问句氛围，受音效开关控制）——
let droneOscs: OscillatorNode[] = []
let droneGain: GainNode | null = null
let droneLfo: OscillatorNode | null = null

export function playPrologueDrone() {
  ensureCtx()
  if (!ctx || !master || !enabled) return
  if (droneGain) return // 已在播放
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 200
  droneGain = ctx.createGain()
  droneGain.gain.value = 0
  filter.connect(droneGain)
  droneGain.connect(master)
  // 两层近乎同频的正弦制造缓慢拍频 + 低五度铺底，构成压迫感
  const freqs = [41, 41.4, 55, 82]
  droneOscs = freqs.map((f, idx) => {
    const o = ctx!.createOscillator()
    o.type = idx < 2 ? 'sine' : 'triangle'
    o.frequency.value = f
    const og = ctx!.createGain()
    og.gain.value = idx < 2 ? 0.5 : 0.28
    o.connect(og)
    og.connect(filter)
    o.start()
    return o
  })
  // 约 2.6s 渐强到峰值，与主神问话“降临”同步
  const t = ctx.currentTime
  droneGain.gain.linearRampToValueAtTime(0.14, t + 2.6)
  // 极慢呼吸 LFO（~11s 周期）调制总增益，制造起伏的压迫
  droneLfo = ctx.createOscillator()
  droneLfo.frequency.value = 0.09
  const lfoGain = ctx.createGain()
  lfoGain.gain.value = 0.04
  droneLfo.connect(lfoGain)
  lfoGain.connect(droneGain.gain)
  droneLfo.start()
}

export function stopPrologueDrone() {
  const oscs = droneOscs
  const lfo = droneLfo
  const g = droneGain
  droneOscs = []
  droneGain = null
  droneLfo = null
  if (!ctx) return
  const t = ctx.currentTime
  try {
    if (g) {
      g.gain.cancelScheduledValues(t)
      g.gain.setValueAtTime(g.gain.value, t)
      g.gain.linearRampToValueAtTime(0.0001, t + 0.6)
    }
  } catch {
    /* noop */
  }
  window.setTimeout(() => {
    oscs.forEach((o) => {
      try {
        o.stop()
      } catch {
        /* noop */
      }
    })
    try {
      lfo?.stop()
    } catch {
      /* noop */
    }
  }, 700)
}

// —— 战斗 / 界面 / 系统 SFX ——
// 设计口径见 AUDIO_GUIDE.md §3：全部 ≤0.8s（erased 放宽到 1.2s），峰值不得盖过 BGM。
export type SfxType =
  | 'hit'
  | 'heal'
  | 'card'
  | 'gene'
  | 'defeat'
  | 'win'
  | 'stinger'
  | 'click'
  // —— 关键系统时刻（WORLDBIBLE §1.7 惩罚梯度 / §1.9 压力系统）——
  | 'erased'
  | 'reincarnate'
  | 'ally_down'
  | 'danger_warn'
  | 'check_pass'
  | 'check_fail'
  // —— 身份揭示 / 来源披露（WORLDBIBLE §1.11 系统复制体 / dbz C6 来源披露）——
  | 'mirror_reveal'
  | 'origin_reveal'
  // —— 基因锁第 4/5 层专属突破（AU-07，区别于 1–3 层共用的 sfx('gene')）——
  // 层 4「自我锚点」：错开的声部忽然归位（与 mirror_reveal 的「同频错位」正好相反）
  // 层 5「基因锁定」：环境被瞬间抽走后的极低频回填（削减而非增益，毫不庆祝）
  | 'gene_anchor'
  | 'gene_lock'
  // —— 终章揭示 / 收束（AU-08 / AU-09）——
  // 第二跳揭示：许愿权限属于圣人、主神只是执行者（比 origin_reveal 更「高」，落高频水晶带，与既有揭示音物理隔离）
  | 'second_leap_reveal'
  // 五结局分叉：sfx('ending_fork', n) 的 n=1..5 对齐 MAIN_ENDINGS 序（erased/samsara/lone_survivor/team_ascend/box_breaker），各变体频段均与揭示音物理隔离
  | 'ending_fork'
  // 投放仪式心跳（AU-10）：低频脉冲渐强 → 闷响收束，~6s，复用原著投放前生理紧张 / 窒息感
  | 'heartbeat'

/** 一次性单音，自动断连（内部工具）。 */
function tone(opts: {
  f: number
  to?: number
  type: OscillatorType
  dur: number
  vol: number
  delay?: number
  glideExp?: boolean
}) {
  if (!ctx || !master) return
  const c = ctx
  const o = c.createOscillator()
  const g = c.createGain()
  o.connect(g)
  g.connect(master)
  const t = c.currentTime + (opts.delay ?? 0)
  o.type = opts.type
  o.frequency.setValueAtTime(opts.f, t)
  if (opts.to && opts.to > 0) {
    if (opts.glideExp === false) o.frequency.linearRampToValueAtTime(opts.to, t + opts.dur)
    else o.frequency.exponentialRampToValueAtTime(Math.max(opts.to, 0.01), t + opts.dur)
  }
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(opts.vol, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur)
  o.start(t)
  o.stop(t + opts.dur + 0.05)
  o.onended = () => {
    try {
      o.disconnect()
      g.disconnect()
    } catch {
      /* noop */
    }
  }
}

/** 一次性噪声段（断裂 / 抽真空 / 杯盏），自动断连（内部工具）。 */
function noiseBurst(opts: {
  dur: number
  vol: number
  delay?: number
  filter?: BiquadFilterType
  f0?: number
  f1?: number
  q?: number
  attack?: number
}) {
  if (!ctx || !master) return
  const buf = noiseBuffer()
  if (!buf) return
  const c = ctx
  const src = c.createBufferSource()
  src.buffer = buf
  const g = c.createGain()
  const t = c.currentTime + (opts.delay ?? 0)
  let node: AudioNode = src
  if (opts.filter) {
    const bf = c.createBiquadFilter()
    bf.type = opts.filter
    bf.frequency.setValueAtTime(opts.f0 ?? 800, t)
    if (opts.f1) bf.frequency.linearRampToValueAtTime(opts.f1, t + opts.dur)
    if (opts.q) bf.Q.value = opts.q
    src.connect(bf)
    node = bf
  }
  node.connect(g)
  g.connect(master)
  const atk = opts.attack ?? 0.01
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(opts.vol, t + atk)
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur)
  src.start(t)
  src.stop(t + opts.dur + 0.05)
  src.onended = () => {
    try {
      src.disconnect()
      g.disconnect()
    } catch {
      /* noop */
    }
  }
}

// 抹杀：骤然抽真空（噪声被高通「吸」走）→ 一声极低频闷响 → 死寂。总长约 1.15s。
// 必须比 defeat 更绝望：defeat 是「你输了」，erased 是「你不再存在」。
function sfxErased() {
  noiseBurst({ dur: 0.34, vol: 0.085, filter: 'highpass', f0: 220, f1: 4200, attack: 0.3 })
  tone({ f: 36, to: 21, type: 'sine', dur: 0.62, vol: 0.22, delay: 0.36, glideExp: false })
  tone({ f: 54, to: 30, type: 'triangle', dur: 0.5, vol: 0.07, delay: 0.37, glideExp: false })
}

// 轮回：上行音阶（重来一次的错觉）→ 骤然归零的下坠。冷，不悲。总长约 0.72s。
function sfxReincarnate() {
  const steps = [220, 277, 330, 415, 494]
  steps.forEach((f, i) => tone({ f, type: 'triangle', dur: 0.09, vol: 0.055, delay: i * 0.062 }))
  tone({ f: 660, to: 62, type: 'sine', dur: 0.32, vol: 0.085, delay: 0.36 })
}

// 队友阵亡：短促断裂（高通噪声）+ 一记低沉余韵。克制，不煽情。总长约 0.6s。
function sfxAllyDown() {
  noiseBurst({ dur: 0.055, vol: 0.11, filter: 'highpass', f0: 1400, attack: 0.004 })
  tone({ f: 196, to: 148, type: 'triangle', dur: 0.5, vol: 0.075, delay: 0.035, glideExp: false })
}

// 压力警戒：level<2（danger 跨 75）= 一声心跳式低鼓；level>=2（danger 达 100）= 急促三连。
function sfxDangerWarn(level: number) {
  if (level >= 2) {
    ;[0, 0.17, 0.34].forEach((d, i) =>
      tone({ f: 70 + i * 9, to: 46 + i * 6, type: 'sine', dur: 0.15, vol: 0.15, delay: d, glideExp: false })
    )
    return
  }
  tone({ f: 62, to: 44, type: 'sine', dur: 0.24, vol: 0.14, glideExp: false })
  tone({ f: 96, to: 70, type: 'triangle', dur: 0.16, vol: 0.05, delay: 0.02, glideExp: false })
}

// 基因锁：按层数 1→5 递进，呼应 GENE_LOCK_FLAVOR 的五级文案。
// 层数越高 → 基频越高、泛音越多、时长越长；3 层起加入低频「心魔」底鼓。
function sfxGene(level: number) {
  const L = Math.max(1, Math.min(5, Math.round(level || 1)))
  const base = 600 + (L - 1) * 90 // 600 / 690 / 780 / 870 / 960
  const dur = 0.34 + L * 0.09 // 0.43 → 0.79（≤0.8s 上限）
  const ratios = [1, 1.5, 2, 2.5, 3].slice(0, L)
  ratios.forEach((r, i) => {
    tone({
      f: base * r,
      to: base * r * 1.6,
      type: i === 0 ? 'sawtooth' : 'triangle',
      dur: dur - i * 0.03,
      vol: 0.095 / Math.sqrt(L) / (i === 0 ? 1 : 1.7),
      delay: i * 0.018
    })
  })
  if (L >= 3) tone({ f: 58, to: 40, type: 'sine', dur: 0.42, vol: 0.1, glideExp: false })
  if (L >= 5) tone({ f: 1480, to: 2400, type: 'sine', dur: 0.3, vol: 0.035, delay: 0.1 })
}

// 镜像揭示：主神播报「检测到重复实例」（transformers C6 / 火种源共鸣）。
// 听感命题——「你听见了另一个自己」：冷、准、不煽情，不是惊吓 stinger。
// 结构：A 判读齿音 → B 双声部同频错位（错开 14ms + 失谐 0.6Hz，梳状抵消＝重影而非和声）
//       → C 低八度镜像（实例 A / 实例 B）→ D 归档下折扫频 → E 长尾。
// 频段全部落在 520–3400Hz，与 doom 音轨（44Hz 根音、琶音上限 ~264Hz、刺音带 150–420Hz）**零重叠**，
// 二者可同时发声互不遮蔽——这是「不抢 BGM」的物理保证，不是靠压音量。
// 总长：硬起 ≈1.6s / 软起 ≈1.95s，均 ≤2s；尾音足够让后面三句播报念完。
function sfxMirrorReveal(level: number) {
  // level>=2：软起（0.3s 渐入），供压在第一句台词**之前**使用；level=1（默认）与台词同帧硬起。
  const soft = level >= 2
  const base = 1046.5 // C6：金属/电子质感的落点，避开人声基频区
  // A) 判读齿音：一记窄带金属咬合，宣告「正在被读取」
  noiseBurst({
    dur: soft ? 0.42 : 0.1,
    vol: soft ? 0.05 : 0.075,
    filter: 'bandpass',
    f0: 2200,
    f1: 3400,
    q: 7,
    attack: soft ? 0.3 : 0.004
  })
  const t0 = soft ? 0.3 : 0.02
  // B) 双声部同频错位：同一音高的两份，一份晚 14ms 且高 0.6Hz。
  //    这是「分歧率 0.4%」的听觉隐喻——几乎一样，但你听得出有两个。
  tone({ f: base, type: 'square', dur: 0.9, vol: 0.038, delay: t0 })
  tone({ f: base + 0.6, type: 'square', dur: 0.9, vol: 0.038, delay: t0 + 0.014 })
  // C) 低八度镜像：把同一份再往下折一次（实例 A / 实例 B，同源不同位）
  tone({ f: base / 2, type: 'triangle', dur: 1.15, vol: 0.03, delay: t0 + 0.05 })
  tone({ f: base / 2 + 0.4, type: 'triangle', dur: 1.15, vol: 0.03, delay: t0 + 0.064 })
  // D) 归档：一次冷静的下折扫频，收在 C5 —— 对应「已归档。继续执行。」
  tone({ f: base, to: 523.25, type: 'sine', dur: 0.7, vol: 0.05, delay: t0 + 0.26 })
  // E) 长尾：极缓的失谐余韵 + 一层稀薄五度泛光，让后面三句在余韵里念完。
  //    软起多花了 0.28s 在渐入上，故尾音相应收短，保证两种起法都 ≤2s。
  const tail = soft ? 0.98 : 1.25
  tone({ f: 523.25, to: 519, type: 'sine', dur: tail, vol: 0.026, delay: t0 + 0.62, glideExp: false })
  tone({ f: 784, type: 'sine', dur: tail - 0.1, vol: 0.014, delay: t0 + 0.7 })
}

// 来源披露：主神播报「实例化工业 · 主神」「本设施仅持有执行权，不持有授权」（dbz 来源披露第一跳，dbz_origin.ink:13-15）。
// 听感命题——「你听见了谁握着那支笔」：比 mirror_reveal **更沉**。
// mirror_reveal 是「确认你是复制体」（冷、准、双声部同频错位）；origin_reveal 是「确认谁造了你」（更重、更暗、下行）。
// 结构：A 低频重击（重量感，单一极短，不与 doom 抢夺）→ B 工业金属咬合（带通噪声下落，重型闸机合拢）
//       → C 小二度不谐和簇（「造物」的冷硬，不是生命）→ D 下行收敛到小三度（宿命、无情绪）→ E 低通工业尾音 + 极淡微光泛音。
// 频段：主体落 330–1300Hz，仅 A 一记 ~58Hz 极短重击；与 doom（44Hz 根音 / 琶音≤264 / 刺音 150–420）仅在 A 一点极短交汇，
//       靠「单次极短、低音量」规避，余部零重叠——二者可共存。总长 ≈1.4s，≤2s；尾音足够让三句播报念完。
function sfxOriginReveal(level: number) {
  const soft = level >= 2
  const t0 = soft ? 0.25 : 0.0
  // A) 重量感：一记极短低频重击（约 58Hz），宣告「有什么被落下了」
  tone({ f: 58, to: 41, type: 'sine', dur: 0.18, vol: 0.17, delay: t0, glideExp: false })
  // B) 工业金属咬合：带通噪声从 520 落向 180Hz，像重型闸机合拢
  noiseBurst({ dur: soft ? 0.5 : 0.26, vol: soft ? 0.04 : 0.06, filter: 'bandpass', f0: 520, f1: 180, q: 5, attack: soft ? 0.22 : 0.006 })
  // C) 不谐和簇：小二度（440 / 466Hz）两份冷硬叠在一起——「造物」不是「生命」
  tone({ f: 440, type: 'square', dur: 0.7, vol: 0.03, delay: t0 + 0.06 })
  tone({ f: 466.16, type: 'square', dur: 0.7, vol: 0.03, delay: t0 + 0.06 })
  // D) 下行收敛：D5(587) 滑到 G4(392) 小三度落定——宿命、不悲不喜，对应「本设施仅持有执行权，不持有授权」
  tone({ f: 587.33, to: 392, type: 'sine', dur: 0.62, vol: 0.05, delay: t0 + 0.2 })
  // E) 工业尾音：低通噪声「设施嗡鸣」，缓缓收住；极淡 1568Hz 微光泛音（七龙珠微光）若隐若现
  noiseBurst({ dur: soft ? 1.2 : 1.4, vol: soft ? 0.018 : 0.026, filter: 'lowpass', f0: 240, f1: 120, attack: soft ? 0.22 : 0.1 })
  tone({ f: 1568, type: 'sine', dur: soft ? 0.9 : 1.1, vol: 0.01, delay: t0 + 0.3 })
}

// 基因锁第 4 层「自我锚点」：与 1–3 层共用的 sfx('gene') 分离（AU-07）。
// 听感命题——「错开的声部忽然归位」。这是 mirror_reveal「同频错位」的**反向**：
//   mirror_reveal 是「几乎一样、却听得出有两个」（错开），gene_anchor 是「原本两个、合成一个」（归位）。
// 结构：A 两份错开的声部（±14Hz 拍频）滑向同度（440Hz）→ B 干净的同度长音（齐）→ C 一记低锚（110Hz）由远「回收到中心」→ 干净收束（无长尾）。
// 频段：主体落 **420–520Hz**（doom 刺音 150–420 / mirror_reveal 520+ / origin_reveal 330–1300 三者之间的空档），低锚 110Hz 在 doom 刺音带下方；
//       与三条揭示 stinger 物理隔离，可共存不遮蔽。总长硬起≈1.05s / 软起≈1.27s，≤1.5s。
function sfxGeneAnchor(level: number) {
  const soft = level >= 2
  const t0 = soft ? 0.22 : 0
  // A) 错开 → 归位：两个声部从 ±14Hz 拍频滑入同度 440Hz（拍频渐止＝「对齐」）
  tone({ f: 426, to: 440, type: 'sine', dur: 0.55, vol: 0.05, delay: t0, glideExp: false })
  tone({ f: 454, to: 440, type: 'sine', dur: 0.55, vol: 0.05, delay: t0, glideExp: false })
  // B) 干净同度：纯正弦长音，无颤音、无泛音堆叠——「成为」而非「使用」身体
  tone({ f: 440, type: 'sine', dur: 0.5, vol: 0.062, delay: t0 + 0.5 })
  // C) 低锚：一记柔和的 110Hz 由疏到密地「回收到中心」（心跳质感，但不做真实心跳律动以免煽情）
  tone({ f: 110, type: 'sine', dur: 0.7, vol: 0.034, delay: t0 + 0.3 })
  // 无尾音：tone() 自带指数衰减，到时即断——对应「尾音干净收束」
}

// 基因锁第 5 层「基因锁定」：与 1–3 层共用的 sfx('gene') 分离（AU-07）。
// 听感命题——「削减，而非增益」。第五层最后一行文本是「没有播报，没有嘉奖」，音效**不替它庆祝**。
// 结构：A 环境层被瞬间抽走（带通噪声从 3000→150Hz 沉降，约 0.3s，极轻）→ B 0.4s 近乎无声的空白 → C 极低频回填（34→38Hz 次声，单声部、无音程、无上扬）。
// 频段：C 全部落在 **34–38Hz 次声区**（低于 doom 根音 44Hz 与所有揭示 stinger，独占空档）；A 是瞬态宽带沉降、音量极低、不持续，不与 mirror_reveal/origin_reveal 争频段。
//       全程不给任何胜利性的上扬音程——对应「没有嘉奖」。总长硬起≈1.05s / 软起≈1.25s，≤1.5s。
function sfxGeneLock(level: number) {
  const soft = level >= 2
  const t0 = soft ? 0.2 : 0
  // A) 环境被抽走：宽带噪声「沉降」下去（带通 3000→150Hz），极轻，是「东西正在退场」而非「爆发」
  noiseBurst({ dur: 0.3, vol: 0.045, filter: 'bandpass', f0: 3000, f1: 150, q: 1.2, attack: 0.01 })
  // B) 近乎无声的空白（0.4s）——什么也不播。留白即台词。
  // C) 极低频回填：34→38Hz 次声，单声部、无音程、只做极小的「落定」，绝不向上扬
  tone({ f: 34, to: 38, type: 'sine', dur: 0.72, vol: 0.13, delay: t0 + 0.32, glideExp: false })
}

// 第二跳揭示：蜀山段「许愿权限不属于主神，是圣人落子时留下的工具，主神只是执行者」（AU-08，WORLDBIBLE §3 第 13 行 / 阶段 14 第二跳）。
// 听感命题——「你听见了圣人落子的那一手」：优雅而冰冷。比 origin_reveal（更沉、下行）更「高」，是对阶段 13 第一跳（dbz 工业重击）的升华。
// 结构：A 一记纯净高频水晶和弦（3960Hz 基频 + 纯五度 5940Hz，柔起、零低频暖意）→ B 高四度 5280Hz 迟 0.6s 落下，像「落子」后棋盘被点亮。
// 频段：主体落 **3600–6000Hz**（高于 mirror_reveal 的 3400Hz 上限 → 零重叠），与 doom（≤420）/ origin_reveal（330–1300+58）/ gene_anchor（420–520）/ gene_lock（34–38）全部物理隔离；
//       二者可共存不遮蔽。总长硬起≈2.1s / 软起≈2.4s，≤2.5s；尾音长（空旷厅堂回响），对应「优雅而冰冷」。
function sfxSecondLeapReveal(level: number) {
  const soft = level >= 2
  const t0 = soft ? 0.3 : 0.0
  const v = soft ? 0.7 : 1 // 软起整体压低，供压在台词之前
  // A) 优雅的水晶和弦：基频 3960Hz（避开人声基频区且位于 mirror 之上）+ 纯五度 5940Hz；低频暖意为零（冰冷）
  tone({ f: 3960, type: 'sine', dur: 1.9, vol: 0.05 * v, delay: t0, glideExp: false })
  tone({ f: 5940, type: 'sine', dur: 1.7, vol: 0.03 * v, delay: t0 + 0.05, glideExp: false })
  // B) 落子：高四度 5280Hz 迟 0.6s 落下，像棋盘被点亮——「优雅」来自纯音程，「冰冷」来自空旷长尾
  tone({ f: 5280, type: 'sine', dur: 1.5, vol: 0.038 * v, delay: t0 + 0.6, glideExp: false })
}

// 五结局分叉 stinger（AU-09，WORLDBIBLE §1.10 / story.ts MAIN_ENDINGS）。
// 调用：sfx('ending_fork', n)，n=1..5 对齐 MAIN_ENDINGS 数组序：
//   1 erased(寂灭) / 2 samsara(轮回) / 3 lone_survivor(孤独) / 4 team_ascend(升格) / 5 box_breaker(执棋)。
// 各变体频段均与揭示音（doom≤420 / mirror 520–3400 / origin 330–1300+58 / gene_anchor 420–520 / gene_lock 34–38）物理隔离，
//   互不相同、互不遮蔽；五者皆为程序化合成（等同 CC0），未引入外部文件。
function sfxEndingFork(level: number) {
  const n = Math.max(1, Math.min(5, Math.round(level || 1)))
  switch (n) {
    case 1: // erased 寂灭：极低频「缺席」单音，无和声、无余韵——你不再存在（24Hz，低于 gene_lock 34–38）
      tone({ f: 24, to: 18, type: 'sine', dur: 1.5, vol: 0.14, glideExp: false })
      break
    case 2: {
      // samsara 轮回：96Hz 两音循环×3（无限复用），节奏规律——「沉默的大多数」的轮回
      const notes: Array<[number, number]> = [
        [96, 0],
        [128, 0.23]
      ]
      for (let i = 0; i < 3; i++) {
        notes.forEach(([f, d]) => tone({ f, type: 'sine', dur: 0.42, vol: f === 96 ? 0.05 : 0.038, delay: i * 0.46 + d }))
      }
      break
    }
    case 3: // lone_survivor 孤独：138Hz 单一长音、无和声——「独自活着」（112–150 空档，低于 doom 刺音 150）
      tone({ f: 138, type: 'sine', dur: 1.7, vol: 0.06, glideExp: false })
      break
    case 4: // team_ascend 升格：高频水晶上行琶音（3960→5280→6600），「登上盒内天花板」（>3400，与 mirror 零重叠）
      ;[3960, 5280, 6600].forEach((f, i) => tone({ f, type: 'sine', dur: 0.7, vol: 0.045, delay: i * 0.2 }))
      break
    case 5: // box_breaker 执棋：低位「落子」（124/136 相邻两子，112–150 空档）+ 极淡高位棋盘揭示（4400Hz），「取得执棋资格」
      tone({ f: 124, type: 'sine', dur: 1.0, vol: 0.05 })
      tone({ f: 136, type: 'sine', dur: 1.0, vol: 0.04, delay: 0.12 })
      tone({ f: 4400, type: 'sine', dur: 1.3, vol: 0.02, delay: 0.4 })
      break
  }
}

// 投放仪式心跳（AU-10，WORLDBIBLE §1.9 压力系统 / 原著多写投放前的生理紧张与窒息感）。
// 听感命题——「你听见自己被推下去之前的心跳」：低频 lub-dub 脉冲随逼近渐强、间隔收紧（心动过速），
//   尾段闷响收束（呼吸被压住、命运落定前的窒息）。全程克制，不煽情、不惊吓 stinger。
// 频段：全部落 **24–58Hz 极低频区**（低于 doom 根音 44Hz 与所有揭示 stinger，独占空档），可共存不遮蔽。
//   总长硬起≈5.5s / 软起≈5.8s，≤6s；尾音闷响收束。
function sfxHeartbeat(level: number) {
  const soft = level >= 2
  const t0 = soft ? 0.3 : 0.0
  // 5 次心跳：音量随逼近渐强、间隔随逼近收紧（心动过速）
  const beats: Array<[number, number]> = [
    [t0 + 0.0, 0.1],
    [t0 + 1.0, 0.12],
    [t0 + 1.85, 0.15],
    [t0 + 2.6, 0.18],
    [t0 + 3.3, 0.2]
  ]
  beats.forEach(([t, v]) => {
    // lub：低频重击（近次声，被推下去的生理感）
    tone({ f: 58, to: 40, type: 'sine', dur: 0.26, vol: v, delay: t, glideExp: false })
    // dub：略低的回弹，构成 lub-dub（心室舒张）
    tone({ f: 44, to: 32, type: 'sine', dur: 0.32, vol: v * 0.7, delay: t + 0.16, glideExp: false })
  })
  // 闷响收束：极低频填充（落定） + 带通噪声沉降（呼吸被压住），心跳止、窒息起
  tone({ f: 38, to: 22, type: 'sine', dur: 1.5, vol: 0.16, delay: t0 + 3.9, glideExp: false })
  noiseBurst({ dur: 1.6, vol: 0.05, filter: 'lowpass', f0: 180, f1: 60, attack: 0.9, delay: t0 + 3.9 })
}

/**
 * 播放音效。
 * @param type 音效类型（原 8 种行为完全不变）
 * @param level 可选层级：`gene` 传基因锁层数 1–5（4/5 层自动改走 `gene_anchor` / `gene_lock` 专属 stinger，AU-07）；`danger_warn` 传 1（75 警戒）或 2（100 强制遭遇）；
 *              `mirror_reveal` / `origin_reveal` / `second_leap_reveal` / `gene_anchor` / `gene_lock` 传 2 表示软起（0.2–0.3s 淡入，压在台词/演出之前），缺省 1 为与演出同帧硬起。
 *              `ending_fork` 传 1..5 选五结局变体（对齐 MAIN_ENDINGS 序：1 erased / 2 samsara / 3 lone_survivor / 4 team_ascend / 5 box_breaker）。
 */
export function sfx(type: SfxType, level = 1) {
  if (!enabled || !ctx || !master) return
  // 已登记真实文件源的事件优先播文件（未登记则原样走程序化合成，默认零行为变化）
  const file = sfxFiles[type]
  if (file) return playSfxFile(file)
  switch (type) {
    case 'erased':
      return sfxErased()
    case 'mirror_reveal':
      return sfxMirrorReveal(level)
    case 'origin_reveal':
      return sfxOriginReveal(level)
    case 'second_leap_reveal':
      return sfxSecondLeapReveal(level)
    case 'ending_fork':
      return sfxEndingFork(level)
    case 'heartbeat':
      return sfxHeartbeat(level)
    case 'reincarnate':
      return sfxReincarnate()
    case 'ally_down':
      return sfxAllyDown()
    case 'danger_warn':
      return sfxDangerWarn(level)
    case 'gene':
      // 1–3 层走共用递进音；4/5 层改走专属 stinger（AU-07），与 1–3 层可区分
      return level >= 5 ? sfxGeneLock(level) : level >= 4 ? sfxGeneAnchor(level) : sfxGene(level)
    case 'gene_anchor':
      return sfxGeneAnchor(level)
    case 'gene_lock':
      return sfxGeneLock(level)
    case 'check_pass':
      // 极短清亮上挑，不抢戏
      return tone({ f: 880, to: 1320, type: 'sine', dur: 0.13, vol: 0.055 })
    case 'check_fail':
      // 极短下坠，闷
      return tone({ f: 400, to: 232, type: 'triangle', dur: 0.19, vol: 0.065 })
    default:
      break
  }
  // —— 原有 8 种：保持原实现路径与参数，行为不变 ——
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.connect(g)
  g.connect(master)
  const t = ctx.currentTime
  const map: Record<string, { f: number; type: OscillatorType; dur: number; vol: number }> = {
    hit: { f: 90, type: 'square', dur: 0.25, vol: 0.12 },
    heal: { f: 520, type: 'sine', dur: 0.4, vol: 0.1 },
    card: { f: 300, type: 'triangle', dur: 0.12, vol: 0.07 },
    defeat: { f: 70, type: 'sawtooth', dur: 0.8, vol: 0.14 },
    win: { f: 720, type: 'triangle', dur: 0.6, vol: 0.12 },
    stinger: { f: 110, type: 'square', dur: 0.5, vol: 0.12 },
    click: { f: 420, type: 'sine', dur: 0.06, vol: 0.05 }
  }
  const c = map[type] ?? map.click
  o.type = c.type
  o.frequency.setValueAtTime(c.f, t)
  if (type === 'win' || type === 'heal') {
    o.frequency.exponentialRampToValueAtTime(c.f * 1.6, t + c.dur)
  }
  g.gain.linearRampToValueAtTime(c.vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + c.dur)
  o.start(t)
  o.stop(t + c.dur + 0.05)
  o.onended = () => {
    try {
      o.disconnect()
      g.disconnect()
    } catch {
      /* noop */
    }
  }
}

// —— 真实音频资产清单（`sounds/`）——
// 铁律：**只登记 sounds/ 下确实存在的文件**。缺一个就不写一行，绝不指向不存在的路径。
// 全部为 CC0 / 公有领域或本仓库程序化合成（等同公域），登记见 `sounds/CREDITS.md`。
//
// ⚠️ 默认**不自动启用**。原因：`*_bgm_01.wav` 是 `scripts/gen_sfx.py` 合成的 4s 单声道基线占位，
// 听感**不如**现有的实时程序化音轨（后者有随机琶音/刺音/拍频，不会 4 秒一循环）。
// 自动接管等于降级。工程侧要启用某项时显式调用 `setBgmSource` / `setSfxSource`，或一次性 `useFileAssets()`。
export const SOUND_ASSETS = {
  /** BGM 音轨 → 文件（基线占位，质感低于实时合成，慎用）。
   *  2026-08-13 对账补全：9 条 Track 现已全部有 swap-in 落点（lord/explore/combat/team/victory/final 为新增基线）。
   *  默认仍不自动启用（见上方降级说明）；工程侧要启用某项时显式调用 setBgmSource。 */
  bgm: {
    lord: '/sounds/lord_bgm_01.wav',
    explore: '/sounds/explore_bgm_01.wav',
    combat: '/sounds/combat_bgm_01.wav',
    team: '/sounds/team_bgm_01.wav',
    victory: '/sounds/victory_bgm_01.wav',
    boss: '/sounds/boss_bgm_01.wav',
    horror: '/sounds/horror_bgm_01.wav',
    doom: '/sounds/doom_bgm_01.wav',
    final: '/sounds/final_bgm_01.wav'
  } as Partial<Record<Track, string>>,
  /** SFX 事件 → 文件（这几项文件版**优于**合成版，建议启用） */
  sfx: {
    click: '/sounds/ui_click_01.mp3',
    danger_warn: '/sounds/danger_warn_sfx_01.mp3',
    erased: '/sounds/erased_sfx_01.wav',
    mirror_reveal: '/sounds/mirror_reveal_sfx_01.wav'
  } as Partial<Record<SfxType, string>>,
  /** 主神空间分区 → 常驻循环垫音文件 */
  ambience: {
    bar: '/sounds/bar_ambience_01.wav'
  } as Partial<Record<AmbienceZone, string>>,
  /** 主神空间分区 → 点缀音文件（非常驻，替代 ZONE_CFG 的合成 blip） */
  blip: {
    exchange: '/sounds/exchange_blip_01.mp3',
    board: '/sounds/board_blip_01.mp3',
    workshop: '/sounds/workshop_stamp_01.mp3'
  } as Partial<Record<AmbienceZone, string>>,
  /** 副本探索环境垫音（真实空间感，20s 立体声循环） */
  scenario: {
    re: '/sounds/basement_ambience_01.flac',
    re2: '/sounds/basement_ambience_01.flac',
    mummy: '/sounds/basement_ambience_01.flac',
    juon: '/sounds/basement_ambience_01.flac'
  } as Record<string, string>,
  /** 可叠加层：`mirror_reveal` 的「已归档」下折备选，需要更硬的电子味时叠在 stinger 上 */
  layer: {
    archiveDown: '/sounds/archive_down_01.mp3'
  }
} as const

// SFX 文件源（与 bgmFiles 同族）：设置后 sfx() 优先播文件，未设置则走程序化合成。
const sfxFiles: Partial<Record<SfxType, string>> = {}
const sfxCache: Record<string, HTMLAudioElement> = {}

export function setSfxSource(type: SfxType, url: string) {
  sfxFiles[type] = url
}

/** 一次性启用清单里「文件版优于合成版」的项（只接 SFX，不动 BGM——见上方降级说明）。 */
export function useFileAssets() {
  ;(Object.keys(SOUND_ASSETS.sfx) as SfxType[]).forEach((k) => {
    const u = SOUND_ASSETS.sfx[k]
    if (u) setSfxSource(k, u)
  })
}

function playSfxFile(url: string, vol = 0.7) {
  try {
    let base = sfxCache[url]
    if (!base) {
      base = new Audio(url)
      base.preload = 'auto'
      sfxCache[url] = base
    }
    // clone 一份播放，允许同一音效重叠触发（战棋连击 / 检定连响）
    const node = base.cloneNode() as HTMLAudioElement
    node.volume = vol
    node.play().catch(() => {
      /* 自动播放可能被拦截 */
    })
  } catch {
    /* noop */
  }
}

// ElevenLabs 旁白播放接口（预留）
export function playVoiceover(url: string) {
  try {
    if (voiceAudio) {
      voiceAudio.src = url
    } else {
      voiceAudio = new Audio(url)
    }
    voiceAudio.volume = 0.9
    voiceAudio.play().catch(() => {
      /* 自动播放可能被拦截 */
    })
  } catch {
    /* noop */
  }
}

// —— 主神空间环境音分区（AU-03）——
// BGM 仍是 lord，这里只叠「垫音层」，用分区差异让 9+ 个功能区听起来不是同一个房间。
// 硬约束：同时最多 2 层常驻振荡器（点缀音是一次性短节点，播完即释放）；切区交叉淡入淡出 340ms。
export type AmbienceZone =
  | 'plaza' // 广场：空旷回响、远处低语
  | 'exchange' // 兑换中心：清冷电子提示
  | 'ring' // 纳戒：同族清冷，更稀疏
  | 'room' // 个人房间：极静低鸣
  | 'squad' // 队友房间：呼吸级底噪（独身时更空）
  | 'board' // 任务公告板：规律的系统提示
  | 'training' // 训练区：金属规律节拍
  | 'workshop' // 制造工坊：机械低频冲压
  | 'bar' // 酒吧情报所：模糊人声底噪 + 杯盏轻响
  | 'teams' // 其它队伍：冷峻、远处金属
  | 'dbz_facility' // dbz 设施：非人工业底噪 + 七龙珠微光悬浮感
  | 'shushan_void' // 蜀山虚空：盒子宇宙虚空 + 极淡棋盘共振（AU-08）

export const AMBIENCE_ZONES: AmbienceZone[] = [
  'plaza',
  'exchange',
  'ring',
  'room',
  'squad',
  'board',
  'training',
  'workshop',
  'bar',
  'teams',
  'dbz_facility',
  'shushan_void'
]

type ZoneCfg = {
  /** 常驻振荡器（最多 2 个）：[频率, 波形, 增益] */
  drones: Array<[number, OscillatorType, number]>
  /** 低通截止，决定「远/近」 */
  lp: number
  /** 常驻底噪增益（0 = 不开）。底噪与 drones 合计常驻源仍 ≤2。 */
  noise?: number
  noiseLp?: number
  /** 点缀音：间隔(ms) / 频段 / 波形 / 音量 / 是否规律（false=随机跳过一半） */
  blipEvery?: number
  blipBand?: [number, number]
  blipType?: OscillatorType
  blipVol?: number
  blipRegular?: boolean
}

const ZONE_CFG: Record<AmbienceZone, ZoneCfg> = {
  plaza: { drones: [[58, 'sine', 0.03], [58.7, 'sine', 0.022]], lp: 320, blipEvery: 7200, blipBand: [180, 420], blipType: 'sine', blipVol: 0.022 },
  exchange: { drones: [[174, 'sine', 0.013]], lp: 900, blipEvery: 2600, blipBand: [1200, 2400], blipType: 'sine', blipVol: 0.032 },
  ring: { drones: [[196, 'sine', 0.011]], lp: 1100, blipEvery: 3600, blipBand: [1600, 2800], blipType: 'sine', blipVol: 0.026 },
  room: { drones: [[50, 'sine', 0.017]], lp: 260 },
  squad: { drones: [[46, 'sine', 0.013]], lp: 200, noise: 0.012, noiseLp: 300 },
  board: { drones: [[64, 'triangle', 0.016]], lp: 400, blipEvery: 4200, blipBand: [700, 900], blipType: 'sine', blipVol: 0.02, blipRegular: true },
  training: { drones: [[41, 'triangle', 0.03]], lp: 340, blipEvery: 900, blipBand: [180, 260], blipType: 'square', blipVol: 0.04, blipRegular: true },
  workshop: { drones: [[44, 'sawtooth', 0.027], [44.9, 'sawtooth', 0.018]], lp: 300, blipEvery: 1150, blipBand: [90, 150], blipType: 'square', blipVol: 0.045, blipRegular: true },
  bar: { drones: [[92, 'triangle', 0.014]], lp: 700, noise: 0.024, noiseLp: 620, blipEvery: 3200, blipBand: [2200, 3800], blipType: 'sine', blipVol: 0.026 },
  teams: { drones: [[62, 'triangle', 0.021], [61.4, 'sine', 0.014]], lp: 380, blipEvery: 5200, blipBand: [300, 520], blipType: 'triangle', blipVol: 0.028 },
  // dbz 设施：非人工业底噪（70Hz 三角波低频嗡鸣）+ 七龙珠微光悬浮感（1200Hz 极淡正弦）。
  // lp 1500 让微光层透出；点缀音为不规则重型机械咬合（150–300Hz），与 doom 不抢。常驻源 2（≤2 约束满足）。
  dbz_facility: { drones: [[70, 'triangle', 0.022], [1200, 'sine', 0.009]], lp: 1500, blipEvery: 3400, blipBand: [150, 300], blipType: 'square', blipVol: 0.03 },
  // 蜀山虚空：盒子宇宙虚空 + 极淡棋盘共振（AU-08，WORLDBIBLE §3 第 13 行入册 / 阶段 14 第二跳）。
  // 两层常驻：31Hz 极淡正弦（低于 doom 根音 44，「空得没有内容」的虚空）+ 1260Hz 纯正弦极淡微光（有序、crystalline，像棋盘格子的微光）。
  // lp 1900 让高位棋盘微光透出；点缀音为极偶尔的「落子」清响（窄带、规律，orderly 而非工业），与 dbz_facility 的杂乱机械咬合区分。常驻源 2（≤2 约束满足）。
  shushan_void: { drones: [[31, 'sine', 0.013], [1260, 'sine', 0.0055]], lp: 1900, blipEvery: 6000, blipBand: [980, 1040], blipType: 'sine', blipVol: 0.012, blipRegular: true }
}

/**
 * 主神空间导航 id（`LordGodSpace.vue` 的 `Room`）→ 环境分区。
 * 工程侧接线只需一行：`startAmbience(LORD_ROOM_ZONE[room] ?? 'plaza', { empty: squad.members.length === 0 })`
 */
export const LORD_ROOM_ZONE: Record<string, AmbienceZone> = {
  square: 'plaza',
  exchange: 'exchange',
  room: 'room',
  squad: 'squad', // 队友宿舍（SquadPanel）
  rooms: 'squad', // 队友房间（SquadRooms）
  bag: 'ring',
  bar: 'bar',
  other: 'teams',
  board: 'board',
  train: 'training',
  forge: 'workshop',
  repair: 'exchange' // 修复舱：清冷医疗电子，与兑换中心同族
}

const AMB_FADE = 0.34 // 交叉淡入淡出 340ms（≥300ms 要求）

type AmbienceLayer = {
  zone: AmbienceZone
  gain: GainNode
  sources: Array<OscillatorNode | AudioBufferSourceNode>
  /** 中间节点（滤波/分增益）：离开分区时一并断连，杜绝悬挂 */
  nodes: AudioNode[]
  timer: number | null
}

let ambience: AmbienceLayer | null = null
let pendingZone: AmbienceZone | null = null
let pendingZoneEmpty = false

/**
 * 切换主神空间功能区的环境垫音层（不换 BGM）。
 * @param zone 功能区；省略则用 'plaza'
 * @param opts.empty 独身开局（无队友）时传 true —— 队友房间会更「空」，这是叙事信息不只是氛围
 */
export function startAmbience(zone: AmbienceZone = 'plaza', opts?: { empty?: boolean }) {
  ensureCtx()
  const empty = !!opts?.empty
  if (!enabled || !ctx || !master) {
    // 静音期间记住诉求，enableAudio 时补播；静音必须真静音
    pendingZone = zone
    pendingZoneEmpty = empty
    return
  }
  if (ambience && ambience.zone === zone) return
  stopAmbience()
  const c = ctx
  const m = master
  const cfg = ZONE_CFG[zone]
  const thin = empty && zone === 'squad' ? 0.45 : 1 // 独身：队友房间垫音再削 55%

  const g = c.createGain()
  g.gain.value = 0.0001
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = cfg.lp
  lp.connect(g)
  g.connect(m)

  const sources: Array<OscillatorNode | AudioBufferSourceNode> = []
  const nodes: AudioNode[] = [lp]
  // 常驻源：drones + 可选底噪，合计 ≤2
  const drones = cfg.noise ? cfg.drones.slice(0, 1) : cfg.drones.slice(0, 2)
  drones.forEach(([f, type, gain]) => {
    const o = c.createOscillator()
    o.type = type
    o.frequency.value = f
    const og = c.createGain()
    og.gain.value = gain * thin
    o.connect(og)
    og.connect(lp)
    o.start()
    sources.push(o)
    nodes.push(og)
  })
  if (cfg.noise) {
    const buf = noiseBuffer()
    if (buf) {
      const src = c.createBufferSource()
      src.buffer = buf
      src.loop = true
      const nf = c.createBiquadFilter()
      nf.type = 'lowpass'
      nf.frequency.value = cfg.noiseLp ?? 500
      const ng = c.createGain()
      ng.gain.value = cfg.noise * thin
      src.connect(nf)
      nf.connect(ng)
      ng.connect(lp)
      src.start()
      sources.push(src)
      nodes.push(nf, ng)
    }
  }

  // 点缀音：一次性短节点，播完即 disconnect（不计入常驻数）
  let timer: number | null = null
  const blipVol = (cfg.blipVol ?? 0) * thin
  if (cfg.blipEvery && cfg.blipBand && blipVol > 0 && !(empty && zone === 'squad')) {
    const band = cfg.blipBand
    const btype = cfg.blipType ?? 'sine'
    const regular = !!cfg.blipRegular
    timer = window.setInterval(() => {
      if (!ctx || !master || !enabled) return
      if (!regular && Math.random() > 0.55) return
      const f = regular ? band[0] + (band[1] - band[0]) * 0.5 : band[0] + Math.random() * (band[1] - band[0])
      tone({ f, type: btype, dur: regular ? 0.08 : 0.22, vol: blipVol })
    }, cfg.blipEvery)
  }

  const t = c.currentTime
  g.gain.linearRampToValueAtTime(0.9, t + AMB_FADE)
  ambience = { zone, gain: g, sources, nodes, timer }
}

/** 离开功能区：淡出并彻底释放节点（防泄漏）。 */
export function stopAmbience() {
  pendingZone = null
  const layer = ambience
  ambience = null
  if (!layer) return
  if (layer.timer) clearInterval(layer.timer)
  fadeOutAndStop(layer.sources, layer.gain, AMB_FADE, layer.nodes)
}

/** 当前所在环境分区（无则 null）。 */
export function currentAmbienceZone(): AmbienceZone | null {
  return ambience?.zone ?? pendingZone
}

/** 自查用：当前常驻音频源计数（环境垫音 + BGM 垫音 + 序章嗡鸣）。快速切区 20 次后应保持恒定。 */
export function audioDebugInfo() {
  return {
    enabled,
    playing,
    track: currentTrack,
    ambienceZone: ambience?.zone ?? null,
    ambienceSources: ambience?.sources.length ?? 0,
    bgmPadSources: (padOsc ? 1 : 0) + (padOsc2 ? 1 : 0),
    droneSources: droneOscs.length,
    tensionLayer,
    tensionSources: tensionOscs.length,
    ctxState: ctx?.state ?? 'none'
  }
}
