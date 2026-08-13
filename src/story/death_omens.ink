// 死神来了 · 死兆（副本首遇；漠视征兆 = 抹杀，展示 ink 多结局与硬判定）
// A-05：int 60→16、agi 65→16（第 3 副本累计约 2100 点，单维 +4 级可达）；
// 支线出口原由「基因锁≥2」独占（首卷几乎不可能），改为基因锁≥1 或「以伤换时间差」的无门槛通路。
VAR geneLock = 0
VAR intAttr = 0
VAR agiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

「副本载入：死神来了。主线：于连环巧合中活到天亮。注意——死亡会从最寻常处降临。」 # speaker: 主神 # portrait: lordgod # side: center
"刚才那根钢筋……差点就砸中我了。这地方邪门。"他抹了把冷汗。 # speaker: 同事 # side: right

* {intAttr >= 16} [【智力≥16】察觉"死亡预兆"的规律]
    ~ setFlag("sawPattern")
    -> pattern
* [不去想为什么，只把每一次意外的先后顺序背下来]
    ~ setFlag("sawPattern")
    -> pattern
* [拉起同事，立刻撤离公路] -> flee_road
* [漠视，继续赶路]
    ~ damage(10)
    -> ignore

=== pattern ===
（每一次意外都像被编排好的……是"它"在按顺序收人。） # speaker: 你 # portrait: player # emotion: combat # side: left

* {geneLock >= 1} [【基因锁已开】以预知般的直觉打断连锁]
    ~ setFlag("defied")
    -> foresee
* [把自己塞进死亡轨迹里换那半秒时间差]
    ~ damage(16)
    ~ setFlag("defied")
    -> foresee
* [按图索骥，逐个排除陷阱]
    ~ gainAttr("int", 2)
    -> disarm

=== foresee ===
~ award(0, 1)
你在钢筋坠地的刹那侧身，顺手将同事拽离死亡轨迹。死神第一次扑空。 # speaker: 旁白 # side: center
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== disarm ===
你拆掉了沿途的连锁陷阱，惊险地活到了天亮。恐惧让你更敏锐了。 # speaker: 旁白 # side: center # ending: survive
-> END

=== flee_road ===
"别回头，跑！"你们冲进岔路——身后爆出刺耳的金属撕裂声。 # speaker: 你 # portrait: player # side: left

* {agiAttr >= 16} [【敏捷≥16】在坍塌前翻滚避险]
    ~ gainAttr("agi", 1)
    -> survive_road
* [硬扛冲击波]
    ~ damage(14)
    -> survive_road

=== survive_road ===
烟尘散去，你们喘着粗气活了下来。同事看你像看怪物——你刚才好像提前知道了什么。 # speaker: 旁白 # side: center # ending: survive
-> END

=== ignore ===
你忽视了征兆。车子在桥上诡异地熄火，护栏正一寸寸松动…… # speaker: 旁白 # side: center
主神冷冷判定：抹杀。 # speaker: 主神 # portrait: lordgod # side: center # ending: erased
-> END
