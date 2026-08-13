// 变形金刚 · 降临（副本段落 1 / 开场：主神首次不给主线目标）
// 挂载：scenarios.ts → transformers.arrive。世界观切片：铸造之城（WORLDBIBLE §3 第 11 行）
// 约束：C6 之前不得由旁白点破楚轩身份，本篇只做「双关」——所见皆可解释成他只是冷血。
//       demon/clone 立绘尚未产出（NEEDS_ART A-06），镜像一律以「红染」文案过渡，只用已注册立绘。
// A-05：int 门槛 24（第 11 副本累计收入约 9700 点，单维 +12 级可达）；另设无门槛的「以伤换读数」等价出口。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：变形金刚。」 # speaker: 主神 # portrait: lordgod # side: center
「主线任务——」 # speaker: 主神 # portrait: lordgod # side: center
播报在这里停住了。不是断线，是停顿——你从未听过主神停顿。 # speaker: 旁白 # side: center
「……去见一见你们自己。失败——抹杀。」 # speaker: 主神 # portrait: lordgod # side: center
金属都市在脚下铺开，一直铺到视野的尽头。没有生长的痕迹，没有风化的裂纹，每一栋建筑都干净得像刚出模。 # speaker: 旁白 # side: center
往常这时候会有一行冷冰冰的条件：生存至某时、摧毁某物、护送某人。这一次什么都没有。指派卡上那一栏是空的。 # speaker: 旁白 # side: center

* {intAttr >= 24} [【智力≥24】蹲下去，读墙根那道细线]
    -> cast
* [徒手掰下一块炉渣结晶，让它在掌心烫出读数]
    ~ damage(12)
    -> cast
* [把耳朵贴上地面，听这座城的节律]
    ~ setFlag("tf_heard_pulse")
    -> pulse
* [不看城，先看人——清点队伍，确认每一张脸]
    -> roster

=== cast ===
~ setFlag("tf_read_city")
~ award(0, 1)
墙根那道细线是合模线。整条街的合模线在同一个高度，同一个角度，同一道毛刺方向。 # speaker: 你 # portrait: player # emotion: combat # side: left
这座城不是建起来的，是浇出来的。同一副模具，压了几万次。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== pulse ===
地面在震。不是余震那种没规律的抖，是节律——一下，停，一下，停，间隔精确得让人牙酸。 # speaker: 旁白 # side: center
像心跳，可心跳不会这么准。 # speaker: 你 # portrait: player # side: left

* [继续听，把间隔数完]
    -> pulse_deep
* [起身，不再听]
    -> pulse_stop

=== pulse_deep ===
你数到第四十七下才明白自己在数什么：那是浇铸的节拍。每一下，这座城下面就有一批新的东西被灌满、冷却、唤醒。 # speaker: 你 # portrait: player # emotion: combat # side: left
它们出生的间隔，和它们彼此之间的差别一样整齐。 # speaker: 旁白 # side: center # ending: survive
-> END

=== pulse_stop ===
你把耳朵从地面上收回来，掌心还留着那股规律的余震。有些东西一旦听清就不能装作没听见，所以你选择只听到一半。 # speaker: 旁白 # side: center # ending: survive
-> END

=== roster ===
你回头点人。一张脸，一张脸，一张脸——都在，都是你认识的那几个。 # speaker: 你 # portrait: player # side: left
这个动作你在每个副本开场都做，从来没觉得它有什么特别。今天它花的时间比平常长了一点。 # speaker: 旁白 # side: center

* [在楚轩身上多停了半秒]
    -> roster_chu
* [没有在谁身上多停]
    -> roster_plain

=== roster_chu ===
他察觉到了，转过来看你，眼神里没有被打量的不适，也没有别的什么。 # speaker: 旁白 # side: center
清点是有必要的。人数决定火力分配，火力分配决定伤亡预期。你想说的是这个吧。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
他说得没错。他一向说得没错。 # speaker: 你 # portrait: player # side: left # ending: survive
-> END

=== roster_plain ===
人齐了。你把手一挥，队伍散开成推进队形，没有人问这次要做什么——因为没人知道。 # speaker: 旁白 # side: center # ending: survive
-> END
