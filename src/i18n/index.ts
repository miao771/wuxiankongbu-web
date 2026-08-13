// i18n 运行时（OSS：vue-i18n@9）
// 设计铁律：缺英文一律回退中文（fallbackLocale='zh'），半翻译状态永远不会让游戏断链。
// locale 由 settings 仓库统一接管（跨周目持久化），App.onMounted 时同步到 i18n.global.locale。
import { createI18n } from 'vue-i18n'
import type { Locale } from '../stores/settings'

export const messages = {
  zh: {
    nav: {
      square: '主神广场',
      exchange: '兑换中心',
      room: '个人房间',
      squad: '队友宿舍',
      rooms: '队友房间',
      bag: '纳戒',
      bar: '酒吧情报所',
      other: '其它队伍',
      board: '任务公告板',
      repair: '修复舱',
      train: '训练区',
      forge: '制造工坊'
    },
    hub: {
      title: '主神光球',
      desc: '冰冷的机械音在颅内响起：「轮回者，你的价值由生存次数衡量。选择副本，或以奖励点强化自身。记住——失败即抹杀，这里没有第二次机会。」',
      purify: '✦ 净化心魔',
      changelog: '✦ 更新日志',
      onlineCyclers: '在线轮回者 · 3',
      lordAssign: '主神指派 · 1',
      returnToday: '今日回归',
      dropTitle: '投放副本',
      deployBtn: '接受指派 · 进入',
      allCleared: '主神已无新的指派——所有投放副本均已完成。',
      demonTitle: '团战 · 恶魔队',
      demonDesc: '你内心的黑暗面已凝聚成形。中洲队最凶险的试炼——败北则心魔翻涌上涨、不触发抹杀；胜利仅获奖励点，不复产支线剧情。',
      demonWon: '已首胜。前哨可反复挑战，但主神只为第一次试炼付账——复胜仅折算 {pct}% 奖励点，不再产支线剧情。',
      demonBtn: '⚔ 匹配团战',
      cloneTitle: '复制体战',
      cloneDesc: '主神造物——你最强队友的完美复制体。拥有本体全部力量却无恐惧，是检验小队成色的镜像宿敌。败北则心魔翻涌上涨、不触发抹杀。',
      cloneWon: '已首胜。复制体可反复匹配，但复胜仅折算 {pct}% 奖励点，不再产支线剧情。',
      cloneBtn: '⚔ 匹配复制体战'
    },
    lang: {
      toggle: '🌐 中文 / EN'
    }
  },
  en: {
    nav: {
      square: 'Lord God Square',
      exchange: 'Exchange Center',
      room: 'Personal Room',
      squad: 'Companion Quarters',
      rooms: 'Companion Rooms',
      bag: 'Storage Ring',
      bar: 'Bar intelligence Hub',
      other: 'Other Teams',
      board: 'Mission Board',
      repair: 'Repair Bay',
      train: 'Training Zone',
      forge: 'Manufactory'
    },
    hub: {
      title: 'The Lord God Orb',
      desc: 'A cold mechanical voice echoes in your skull: "Cycler, your worth is measured by how many times you survive. Choose a copy, or strengthen yourself with reward points. Remember — failure is erasure. There is no second chance here."',
      purify: '✦ Purify Inner Demon',
      changelog: '✦ Changelog',
      onlineCyclers: 'Online Cyclers · 3',
      lordAssign: 'Lord God Assign · 1',
      returnToday: 'Returns Today',
      dropTitle: 'Deploy Copy',
      deployBtn: 'Accept Assignment · Enter',
      allCleared: 'The Lord God has no new assignments — every copy has been cleared.',
      demonTitle: 'Team Battle · Demon Team',
      demonDesc: "The dark side of your heart has taken shape. The deadliest trial of the Central Continent team — defeat swells your inner demon but triggers no erasure; victory yields only reward points, no side-plot.",
      demonWon: 'First victory achieved. The outpost can be re-challenged, but the Lord God only pays for the first trial — repeats yield just {pct}% reward points and no side-plot.',
      demonBtn: '⚔ Match Team Battle',
      cloneTitle: 'Clone Battle',
      cloneDesc: "The Lord God's construct — a perfect clone of your strongest companion. It wields the original's full power yet knows no fear; a mirror rival that tests your squad's mettle. Defeat swells your inner demon but triggers no erasure.",
      cloneWon: 'First victory achieved. Clones can be re-matched, but repeats yield just {pct}% reward points and no side-plot.',
      cloneBtn: '⚔ Match Clone Battle'
    },
    lang: {
      toggle: '🌐 中文 / EN'
    }
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: 'zh' as Locale,
  fallbackLocale: 'zh',
  messages
})

// 把 settings.locale 同步到 vue-i18n（单一真相源 = settings 仓库）
export function syncI18nLocale(locale: Locale) {
  i18n.global.locale.value = locale
}
