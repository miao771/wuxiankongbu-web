// 生化危机 · 实验体的低语（副本首遇 / 序章强制首通）
// A-05：门槛按「起始六维 12 / 每级 120 奖励点」核算 —— 首个副本可支配 500 点，int 14 = +2 级，真实可达。
// 支线出口不再由属性独占：另设「以伤换情报」的无门槛通路，同样发放 award(0,1)。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

「副本载入：生化危机。保护伞的造物正在苏醒。记住——病毒会放大你心中的兽性。」 # speaker: 主神 # portrait: lordgod # side: center
"T 病毒不只改造肉体……它让被感染者'想吃'的渴望盖过一切。别变成它们。" # speaker: 研究员日志 # side: right

* {intAttr >= 14} [【智力≥14】冷静分析病毒机制，规划撤离]
    ~ setFlag("analysed")
    ~ gainAttr("int", 2)
    -> plan
* [趴在还在放电的终端上硬读，任电弧灼手]
    ~ damage(12)
    ~ setFlag("analysed")
    -> plan
* [一把火烧了实验室，断其后路]
    ~ damage(10)
    -> burn
* [贪婪搜刮，多拿一份样本]
    ~ damage(6)
    ~ setFlag("greedy")
    -> grab

=== plan ===
~ award(0, 1)
你用终端推演出暴君的巡逻节律，撤离路线在脑中清晰起来。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== burn ===
火舌吞没实验台，也惊醒了更深的休眠舱。你夺路而逃，背后传来金属撕裂的巨响。 # speaker: 旁白 # side: center # ending: survive
-> END

=== grab ===
你多抓了一份样本，却也因此慢了半拍——走廊尽头，某种高大之物睁开了眼。 # speaker: 旁白 # side: center # ending: survive
-> END
