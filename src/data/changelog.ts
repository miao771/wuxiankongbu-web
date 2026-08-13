// 更新日志数据（changelog）—— 发布部每次发版追加一条；数据源对齐 PUBLISH_LOG.md。
// 由 9-[发布部] 维护（本文件属 engine 可写域，发布部按 release prompt 提交 dist 时顺带维护）；
// 游戏内「更新日志」弹层（ChangeLogView.vue）消费本表。
export interface ChangeLogEntry {
  version: string
  date: string
  title: string
  items: string[]
}

export const CHANGE_LOG: ChangeLogEntry[] = [
  {
    version: 'v2026.08.12.2',
    date: '2026-08-12',
    title: 'Boss 主题化威胁技战棋闭环 · 限时遭遇真实读秒',
    items: [
      'Boss 血统主题化威胁技上线：木乃伊沙爆（sandBurst）等 6 个主题技，消除"恶魔业火串味"',
      '线状技能（lineCells 立方体插值射线）+ GOAP 按 kind 泛化选技',
      '限时遭遇真实读秒：timeoutEncounter 倒计时，超时扣 35% 最大生命（保底 1HP），绝不软锁',
      '基因锁爆发分层演出（4/5 层专属）+ 副本内统一舞台视图（探索/战棋/对话原地淡入）',
      '心魔低语、第三卷 shushan/final 终章资产与终局五结局分叉音',
    ],
  },
  {
    version: 'v2026.08.12',
    date: '2026-08-12',
    title: '读档健壮性 · 发布自动化重建',
    items: [
      '读档迁移层收口：geneLock/hp/maxHp/cycles/货币/属性有限性兜底，杜绝 NaN 落盘（A-39）',
      '悔棋文案如实化：明确为「撤销上一步操作」（boardgame.io 单 move 粒度）',
      '发布自动化重建为每日 20:00 recurring；CloudStudio 静态托管上线通道恢复',
    ],
  },
  {
    version: '里程碑 08-11',
    date: '2026-08-11',
    title: '心魔引擎 · 重温规则 · 重建期',
    items: [
      '心魔系统：xinmo 字段 + 涨落 + 净化/羁绊通道 + 档位叙事（低/中/高）',
      '意志检定口径收窄（A-21）；经济门控（A-12/A-13）防无限刷',
      '重温期结局判定与写回挂起规则（S-08）；轮回后重建期主线结构（S-09）',
      '五主结局 epilogue 落幕文本',
    ],
  },
  {
    version: '里程碑 08-10',
    date: '2026-08-10',
    title: '修复舱 · 副本顺序指派 · 主菜单代码雨',
    items: [
      '主神修复舱：回主神空间自动满血；队友阵亡永久失去接线；复活舱（消耗支线剧情+奖励点）',
      '副本顺序指派：MISSION_ORDER 单卡指派，通关可重温',
      '主菜单代码雨 + 关卡重构（LEVEL_DESIGN_REDESIGN）',
      '战斗审计 M1–M6 全修',
    ],
  },
  {
    version: '里程碑 08-09',
    date: '2026-08-09',
    title: '奠基 MVP',
    items: [
      '存读档 + JSON 导入导出；六边形战术战棋（Into the Breach 式）',
      '6 个恐怖副本；基因锁 1→5 层；主神空间兑换/强化',
      '音频程序化合成基线；暗调视觉设计系统；序章强制',
    ],
  },
]
