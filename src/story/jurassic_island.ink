// 侏罗纪公园 · 岛屿的真相（副本首遇）
// A-05：int 62→18（第 5 副本累计约 3900 点，单维 +6 级可达）；另设无门槛的「以伤换视野」通路，
// 支线奖励改由 track 结点统一发放，不再被属性独占。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：侏罗纪公园。基因公司的造物已脱离控制。主线：摧毁主控室并撤离。注意——它们靠群体狩猎。」 # speaker: 主神 # portrait: lordgod # side: center
"欢迎来到侏罗纪公园……警告：捕食者已突破外围围栏。"电流杂音里，一声嘶鸣刺破夜色。 # speaker: 公园广播 # side: right

* {intAttr >= 18} [【智力≥18】从监控推断迅猛龙群动向]
    ~ setFlag("mapped")
    -> track
* [爬上断电的瞭望塔，用眼睛把兽群的走位数完]
    ~ damage(12)
    ~ setFlag("mapped")
    -> track
* [抄起铁棍，正面迎敌]
    ~ damage(10)
    -> melee
* [躲进吉普车，猛踩油门]
    ~ damage(6)
    -> drive

=== track ===
~ award(0, 1)
你在监控里画出猎杀阵型，抢在兽群合围前找到缺口。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== melee ===
铁棍与利爪交击，你浑身是血地杀出重围，却也彻底激怒了兽群。 # speaker: 旁白 # side: center # ending: survive
-> END

=== drive ===
吉普车撞翻护栏冲下山坡，你灰头土脸，但暂时甩开了追兵。 # speaker: 旁白 # side: center # ending: survive
-> END
