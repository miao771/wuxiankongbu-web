// 生化危机2 · 燃烧的浣熊市（副本首遇 / 开场）
// 挂载：scenarios.ts → re2.street。世界观切片：燃烧的浣熊市（WORLDBIBLE §3）
// A-05：agi 60→20（第 7 副本累计约 5650 点，单维 +8 级可达）；支线出口另开无门槛的「以伤换街区图」通路。
VAR agiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：生化危机2。浣熊市在火海中崩塌。主线任务：取得 G 病毒样本并撤离。失败——抹杀。」 # speaker: 主神 # portrait: lordgod # side: center
碎纸与灰烬在热浪里打旋，远处重型脚步踏碎路面的声音越来越近——有什么东西在"追踪"穿制服的人。 # speaker: 旁白 # side: center

* {agiAttr >= 20} [【敏捷≥20】贴着废墟阴影潜行，抢在尸群合拢前摸清街区]
    ~ setFlag("re2_scouted")
    -> scout
* [从燃烧的巴士顶上横穿街区，宁可被燎也不绕路]
    ~ damage(12)
    ~ setFlag("re2_scouted")
    -> scout
* [钻进一间尚完好的便利店，翻找可用物资]
    ~ damage(6)
    ~ setFlag("re2_supplies")
    -> store
* [循着警局的信标方向，直奔警察局]
    ~ damage(10)
    -> push_pd

=== scout ===
~ award(0, 1)
你贴着倒塌的巴士挪动，在尸群合拢前看清了三条出城的路——它们最终都汇向警察局的方向。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== store ===
货架早被洗劫一空，但你还是摸到了半盒没受潮的绷带和一把汽车钥匙。你记下了钥匙对应的那辆装甲车——或许撤离时用得上。 # speaker: 旁白 # side: center # ending: survive
-> END

=== push_pd ===
你逆着人流冲向警局，火光在背后追。你比计划更早撞上了那道朝内架起的街垒。 # speaker: 旁白 # side: center # ending: survive
-> END
