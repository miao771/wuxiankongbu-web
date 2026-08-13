// 开场弧光 —— 主神空间的三次回访（心魔的低语）
// 结构依据：STORYLINE.md §1「卷一 活下去 → 卷二 赢过别人 → 卷三 打赢自己」
// 与 src/data/story.ts 的 STORY.act1_intro / act2_intro / act3_intro 一一对应（ink 优先，STORY 为回退）。
// 本文件只写「卷的定调」，不写任何副本具体剧情——副本文本一律放 src/story/<副本id>.ink。
// 重构（S-04/S-05 收尾）：三卷引子统一收口到 prelude_end，cycles>=3 轮回者在此先听到 samsara 回声。

VAR geneLock = 0
VAR playerName = "轮回者"
VAR spiAttr = 0
VAR cycles = 0
// clears = 已通关副本数。inkBridge 目前尚未注入该变量，未注入时保持 0，
// 分卷判定自动退化为「按基因锁层数」——两条口径与 ACTS.expect 区间一致，不会穿帮。
VAR clears = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

「检测到精神波动异常……{playerName}，你心中之物正在苏醒。」 # speaker: 主神 # portrait: lordgod # side: center

// —— 按卷分流：三条互斥通路，玩家每一卷回到这里听见的都是同一个声音的不同音量 ——
{
    - clears >= 10 || geneLock >= 4:
        -> act3_prelude
    - clears >= 6 || geneLock >= 2:
        -> act2_prelude
    - else:
        -> act1_prelude
}

// ============ 卷一 · 生存篇：活下去 ============
=== act1_prelude ===
~ setFlag("actOnePrologue")
「任务已下发。代价已告知。不要提问。」 # speaker: 主神 # portrait: lordgod # side: center
广场空旷得能听见自己的心跳。没有人告诉你规则，因为规则不需要你同意。 # speaker: 旁白 # side: center
-> prelude_end

// ============ 卷二 · 团战篇：赢过别人 ============
=== act2_prelude ===
~ setFlag("actTwoPrologue")
「队伍评级更新。当前胜率区间：可接受。资源占比：可回收。」 # speaker: 主神 # portrait: lordgod # side: center
你从耗材变成了资产。这是升迁，也是另一种羞辱——接下来要杀的，不再是怪物。 # speaker: 旁白 # side: center
-> prelude_end

// ============ 卷三 · 终局篇：打赢自己 ============
=== act3_prelude ===
~ setFlag("actThreePrologue")
「本次指派无主线目标。去见一见你们自己。」 # speaker: 主神 # portrait: lordgod # side: center
光球表面浮出第二个倒影。它比你慢了半拍——像是在等你先动。 # speaker: 旁白 # side: center
-> prelude_end

// ============ 汇流：三卷引子公共尾段 ============
// 三卷引子的结尾统一收口到此处，再进入心魔弧光。
// cycles>=3 的轮回者（已逼近 samsara 门槛，见 STORYLINE.md §3.1 / §3.4）会先听到一层「回声」——
// 这是 samsara 结局的伏笔，仅作氛围，不进 §3 主判定链（与 §3.5 心魔增强同理：默认关闭、不污染主线）。
=== prelude_end ===
{
    - cycles >= 3:
        -> samsara_echo
    - else:
        -> heart_demon
}

// ============ 轮回者的回声（cycles>=3 专属 · 心魔专属选项）============
=== samsara_echo ===
「……你又回来了。」 # speaker: 心魔 # side: right # emotion: calm
「第三次了。主神没抹杀你，也没放你走。你卡在『差一点』里——像一段删不掉的存档。」 # speaker: 心魔 # side: right # emotion: calm

* [「这次会不一样。」]
    ~ setFlag("samsaraResolve")
    -> heart_demon
* [「……也许不会。」]
    ~ setFlag("samsaraDoubt")
    -> heart_demon

// ============ 汇流：心魔的低语（水位随卷升高）============
=== heart_demon ===
「抛弃他们。你本可以独自活下去。加入我，你便不再软弱。」 # speaker: 心魔 # side: right # emotion: angry

* [直视心魔，正面回应] -> face
* {clears >= 10 || geneLock >= 4} [【第三卷】直呼它的名字]
    ~ setFlag("heartDemonNamed")
    -> name_it
* [转身逃避，假装无事发生]
    ~ setFlag("feared")
    -> flee

=== face ===
我承认恐惧，但我不会把同伴当作筹码。 # speaker: 你 # portrait: player # emotion: combat # side: left

* {geneLock >= 3} [【基因锁≥3】以突破之姿碾压心魔]
    ~ setFlag("awakened")
    ~ gainAttr("spi", 4)
    -> ascend
* [以意志硬撑，将其压回深渊]
    ~ gainAttr("spi", 1)
    -> endure

=== ascend ===
~ award(0, 1)
心魔在基因锁的辉光中碎裂。你第一次触到了"自我"之上的领域——那不是力量，而是抉择的重量。 # speaker: 旁白 # side: center
主神默然记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== endure ===
心魔低笑着退回阴影。你活了下来，但它记住了你的裂缝——下一次，它会更响。 # speaker: 旁白 # side: center # ending: survive
-> END

=== flee ===
你背过身去。身后，队友的目光悄然冷却。活下来的代价，是某种更贵的东西。 # speaker: 旁白 # side: center # ending: survive
-> END

// —— 卷三专属：镜像抉择（呼应第三卷开卷副本「打赢自己」的主题）——
=== name_it ===
（我知道你是谁了。你不是别的东西——你是我省下来的那一半。） # speaker: 你 # portrait: player # emotion: combat # side: left

* [承认它，并把它带进副本]
    ~ setFlag("mirrorAccepted")
    ~ gainAttr("spi", 3)
    -> accept_mirror
* [否认它，把它锁回去]
    ~ setFlag("mirrorDenied")
    -> deny_mirror

=== accept_mirror ===
~ award(0, 1)
你没有战胜它，只是把它请进了门。 # speaker: 旁白 # side: center
第三卷的门槛就在这里——能打赢自己的人，从来不是那个否认自己的人。 # speaker: 旁白 # side: center # ending: survive
-> END

=== deny_mirror ===
你把它按回深处，锁扣咬合的声音清脆而空洞。 # speaker: 旁白 # side: center
它没有反抗——因为它知道，下一次不用它开口，你也会来。 # speaker: 旁白 # side: center # ending: survive
-> END
