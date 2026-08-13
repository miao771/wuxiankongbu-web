// 咒怨 · 怨念的开端（副本首遇）
// A-05：spi 门槛由 58 下调至 15（第 2 副本累计收入约 1300 点，+3 级可达）；
// 并新增基因锁门控的等价出口，支线奖励不再由单一属性把守。
VAR geneLock = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：咒怨。诅咒之家的怨气已锁定你。注意——它从你最深的恐惧里长出来。」 # speaker: 主神 # portrait: lordgod # side: center
「……为什么要进我的家？」女人的声音从地板下传来，温柔得发毛。 # speaker: 伽椰子 # portrait: kayako # emotion: angry # side: right

* {spiAttr >= 15} [【精神≥15】以意志压住恐惧，不被怨念牵着走]
    ~ setFlag("resisted")
    -> hold
* {geneLock >= 1} [【基因锁已开】让绝境里那点冷意替你听完这句话]
    ~ setFlag("resisted")
    -> hold
* [任怨气钻进颅骨，硬记住它说话的方位]
    ~ damage(14)
    ~ setFlag("resisted")
    -> hold
* [拔腿狂奔，先离开这间屋]
    ~ damage(8)
    -> flee_house
* [出言挑衅，逼它现身]
    ~ damage(12)
    -> provoke

=== hold ===
~ award(0, 1)
你死死攥住理智，怨气如潮水般退去一寸。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：你在诅咒中守住了自我——支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== flee_house ===
你撞开纸门冲进雨里，身后传来婴儿般的呜咽。你活下来了，但那声音记住了你。 # speaker: 旁白 # side: center # ending: survive
-> END

=== provoke ===
黑发从天花板垂落，缠上你的脚踝。你挣脱时已被割出数道血口——这下，它彻底盯上你了。 # speaker: 旁白 # side: center # ending: survive
-> END
