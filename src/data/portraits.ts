// 立绘注册表：角色 id → 各情绪差分图路径（唯一真相源，集中管理，避免散落 40+ 处硬编码）
// 运行时通过 portrait(id, emotion) 查询；缺失时按 fallback 链回退，保证缺图也不崩（UI 另有 @error 兜底）。
import type { Emotion } from '../game/types'

type PortraitMap = Partial<Record<Emotion, string>>

const REGISTRY: Record<string, PortraitMap> = {
  // —— 玩家 ——
  player: {
    neutral: '/assets/avatars/player.png',
    combat: '/assets/avatars/player_combat.png',
    hurt: '/assets/avatars/player_hurt.png',
    angry: '/assets/avatars/player_combat.png',
    calm: '/assets/avatars/player.png'
  },
  // —— 中洲队队友 ——
  chu: {
    neutral: '/assets/avatars/chu.png',
    combat: '/assets/avatars/chu_combat.png',
    hurt: '/assets/avatars/chu_hurt.png',
    angry: '/assets/avatars/chu_combat.png',
    calm: '/assets/avatars/chu.png'
  },
  zhao: {
    neutral: '/assets/avatars/zhao.png',
    combat: '/assets/avatars/zhao_combat.png',
    hurt: '/assets/avatars/zhao_hurt.png',
    angry: '/assets/avatars/zhao_combat.png',
    calm: '/assets/avatars/zhao.png'
  },
  zhang: {
    neutral: '/assets/avatars/zhang.png',
    combat: '/assets/avatars/zhang_combat.png',
    hurt: '/assets/avatars/zhang_hurt.png',
    angry: '/assets/avatars/zhang_combat.png',
    calm: '/assets/avatars/zhang.png'
  },
  // 零点（独立立绘已生成 #89；曾与张恒共享，现已区分）
  lingdian: {
    neutral: '/assets/avatars/lingdian.png',
    combat: '/assets/avatars/lingdian_combat.png',
    hurt: '/assets/avatars/lingdian_combat.png',
    angry: '/assets/avatars/lingdian_combat.png',
    calm: '/assets/avatars/lingdian.png'
  },
  // 詹岚（独立立绘已生成 #89；曾与玩家共享，现已区分）
  zhanlan: {
    neutral: '/assets/avatars/zhanlan.png',
    combat: '/assets/avatars/zhanlan_combat.png',
    hurt: '/assets/avatars/zhanlan_combat.png',
    angry: '/assets/avatars/zhanlan_combat.png',
    calm: '/assets/avatars/zhanlan.png'
  },
  // —— 其它队伍成员（团战 / OtherTeamsView）——
  t_songtian: { neutral: '/assets/avatars/team/t_songtian.png', combat: '/assets/avatars/team/t_songtian.png' },
  t_adam: { neutral: '/assets/avatars/team/t_adam.png', combat: '/assets/avatars/team/t_adam.png' },
  t_luoyinglong: { neutral: '/assets/avatars/team/t_luoyinglong.png', combat: '/assets/avatars/team/t_luoyinglong.png' },
  t_niepan: { neutral: '/assets/avatars/team/t_niepan.png', combat: '/assets/avatars/team/t_niepan.png' },
  t_haotian: { neutral: '/assets/avatars/team/t_haotian.png', combat: '/assets/avatars/team/t_haotian.png' },
  n_nios: { neutral: '/assets/avatars/team/n_nios.png', combat: '/assets/avatars/team/n_nios.png' },
  n_imhotep: { neutral: '/assets/avatars/team/n_imhotep.png', combat: '/assets/avatars/team/n_imhotep.png' },
  n_firemage: { neutral: '/assets/avatars/team/n_firemage.png', combat: '/assets/avatars/team/n_firemage.png' },
  // —— 北冰洲队代表单位（A-14，comfy-local-t2i，寒地/冰系，冷色调）——
  beibingzhou_unit: {
    neutral: '/assets/npcs/beibingzhou_unit.png',
    combat: '/assets/npcs/beibingzhou_unit.png',
    calm: '/assets/npcs/beibingzhou_unit.png'
  },
  // —— 副本原生 / 敌对 NPC ——
  kayako: {
    neutral: '/assets/npcs/kayako.png',
    combat: '/assets/npcs/kayako_combat.png',
    angry: '/assets/npcs/kayako_angry.png',
    calm: '/assets/npcs/kayako.png'
  },
  tyrant: { neutral: '/assets/npcs/tyrant.png', combat: '/assets/npcs/tyrant.png' },
  alien: { neutral: '/assets/npcs/alien.png', combat: '/assets/npcs/alien.png' },
  raptor: { neutral: '/assets/npcs/raptor.png', combat: '/assets/npcs/raptor.png' },
  mummy: { neutral: '/assets/npcs/mummy.png', combat: '/assets/npcs/mummy.png' },
  nemesis: { neutral: '/assets/npcs/nemesis.png', combat: '/assets/npcs/nemesis.png' },
  queen: { neutral: '/assets/npcs/queen.png', combat: '/assets/npcs/queen.png' },
  zombie: { neutral: '/assets/npcs/zombie.png', combat: '/assets/npcs/zombie.png' },
  death: { neutral: '/assets/npcs/death.png', combat: '/assets/npcs/death.png' },
  bug: { neutral: '/assets/npcs/bug.png', combat: '/assets/npcs/bug.png' },
  ent: { neutral: '/assets/npcs/ent.png', combat: '/assets/npcs/ent.png' },
  orc: { neutral: '/assets/npcs/orc.png', combat: '/assets/npcs/orc.png' },
  wraith: { neutral: '/assets/npcs/wraith.png', combat: '/assets/npcs/wraith.png' },
  lordgod: { neutral: '/assets/npcs/lordgod.png', combat: '/assets/npcs/lordgod.png' },
  // —— 恶魔队 / 复制体（transformers 团战 + dbz） ——
  clone_chu: { neutral: '/assets/npcs/clone_chu.png', combat: '/assets/npcs/clone_chu.png' },
  demon_unit: { neutral: '/assets/npcs/demon_unit.png', combat: '/assets/npcs/demon_unit.png' },
  wishborn: { neutral: '/assets/npcs/dbz_wishborn.png', combat: '/assets/npcs/dbz_wishborn.png' },
  phantom_unbound: { neutral: '/assets/npcs/phantom_unbound.png', combat: '/assets/npcs/phantom_unbound.png' },
  // —— 第三卷高潮副本背景 / Boss（A-11/A-12/A-13，comfy-local-t2i）——
  shushan_bg: { neutral: '/assets/bg/shushan_bg.png' },
  final_bg: { neutral: '/assets/bg/final_bg.png' },
  final_bg_2: { neutral: '/assets/bg/final_bg_2.png' },
  final_bg_3: { neutral: '/assets/bg/final_bg_3.png' },
  shushan_guard: { neutral: '/assets/npcs/shushan_guard.png', combat: '/assets/npcs/shushan_guard.png' },
  // —— 规则系副本背景（A-17/A-18/A-19，comfy-local-t2i，冷色调诡异）——
  maze_bg: { neutral: '/assets/bg/maze_bg.png' },
  traiter_bg: { neutral: '/assets/bg/traiter_bg.png' },
  cognito_bg: { neutral: '/assets/bg/cognito_bg.png' }
}

// 情绪回退链：请求的情绪缺失时，依次尝试更中性的情绪，最后落到玩家中立立绘
const FALLBACK: Record<Emotion, Emotion[]> = {
  neutral: ['neutral'],
  combat: ['combat', 'neutral'],
  hurt: ['hurt', 'combat', 'neutral'],
  angry: ['angry', 'combat', 'neutral'],
  calm: ['calm', 'neutral']
}

const DEFAULT = '/assets/avatars/player.png'

export function portrait(id: string, emotion: Emotion = 'neutral'): string {
  const m = REGISTRY[id]
  if (m) {
    for (const e of FALLBACK[emotion]) {
      const p = m[e]
      if (p) return p
    }
  }
  // 未知 id 或该情绪全缺 → 落到玩家中立立绘
  return REGISTRY.player?.neutral ?? DEFAULT
}
