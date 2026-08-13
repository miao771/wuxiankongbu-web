// 神鬼传奇 · 亡灵的契约（副本首遇）
// A-05：spi 60→19（第 6 副本累计约 4750 点，单维 +7 级可达）；
// 支线出口另开「以贪念作赌」的无门槛通路，属性只是更体面的那条路。
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：神鬼传奇。亡灵古城自黄沙下苏醒。主线：取走黄金面具并生还。注意——贪婪会唤醒守墓人。」 # speaker: 主神 # portrait: lordgod # side: center
"凡触碰面具者，将以魂魄偿守墓之责……你，准备好了么？"沙粒凝成一道人形，挡在门前。 # speaker: 守墓人残魂 # emotion: angry # side: right

* {spiAttr >= 19} [【精神≥19】以镇魂之心安抚残魂]
    ~ setFlag("soothed")
    -> calm
* [把手伸进沙傀儡的胸腔，让它自己读你想要什么]
    ~ damage(14)
    ~ setFlag("soothed")
    -> calm
* [劈开沙傀儡，硬闯墓室]
    ~ damage(12)
    -> break_in
* [低声念诵夺来的咒文]
    ~ damage(8)
    -> chant

=== calm ===
~ award(0, 1)
你以毫无贪念的眼神望进残魂的空洞眼眶，它缓缓退开。 # speaker: 你 # portrait: player # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== break_in ===
沙傀儡碎裂，却引出墓室深处更古老的脚步声——守墓人，醒了。 # speaker: 旁白 # side: center # ending: survive
-> END

=== chant ===
咒文在墓室回荡，黄金面具微微震颤。你听不懂自己在念什么，但某种东西听到了。 # speaker: 旁白 # side: center # ending: survive
-> END
