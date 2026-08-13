// 蜀山 · 第二跳（副本段落 7：棋局守卫溃散之后）
// 挂载：scenarios.ts → shushan.leap（该遭遇 next: 'prep' → teamwar）
// 承载：真相链阶段 14「第二跳」——许愿权限是圣人落子时留下的**工具**，主神只是**执行者**。
// 与 dbz 第一跳的严格衔接：dbz_origin.ink 已由主神自报「本设施仅持有执行权，不持有授权」；
//   本篇只回答那句话的后半截「授权方是谁」，绝不推翻第一跳（复制体仍由主神的实例化工业产出）。
// 纪律：① 主神播报不带情绪、不认错、不辩解——它是执行层，被越过时也只报层级；
//       ② 楚轩台词维持期望收益口吻，不作道德评价（其表态点 R1/R2/R3 已在别处用尽，本篇不新增表态）；
//       ③ 不提前揭穿终局形态（盒子嵌套/执棋者资格留 final 三幕）；
//       ④ 立绘只用已注册 id（player / chu / lordgod）。
// A-05：mag 门槛 22 / spi 门槛 20（第 13 副本累计收入足以支撑单维 +10 级），且各配**无门槛**等价出口
//       （以伤换读数 / 基因锁共鸣），属性绝非唯一通道；award(0,1) 三条路都能拿到。
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

守卫溃散的方式和它出现的方式一样安静——没有惨叫，没有残骸，只是从「在」变回「不在」。 # speaker: 旁白 # side: center
它站过的那块地面亮起来，露出底下的东西：不是石，不是土，是一格。 # speaker: 旁白 # side: center
一格棋盘。 # speaker: 旁白 # side: center
你抬头。云海退开，整座修真界在你眼前摊平成一张盘——仙山、剑冢、碑林、你脚下这一格，全是盘上的位置。 # speaker: 旁白 # side: center
盘上有落子的痕迹。落得很久了，久到子都长出了自己的城池、自己的门派、自己的飞升传说。 # speaker: 旁白 # side: center
可落子的那只手，不在盘上。 # speaker: 你 # portrait: player # emotion: combat # side: left

* {magAttr >= 22} [【法力≥22】把法力探进那道刻痕，读它的来路]
    -> trace
* [空手按上刻痕，让它反噬着灼过一遍掌心]
    ~ damage(14)
    -> trace
* {geneCheck() >= 3} [【基因锁≥3层】不去读它，让基因锁与它共鸣]
    -> resonate
* {spiAttr >= 20} [【精神≥20】先不碰盘，抬头向主神发问]
    -> ask

=== trace ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
刻痕的走势你认得。 # speaker: 你 # portrait: player # emotion: combat # side: left
不是像——是同一道。龙珠那座设施里，许愿装置的权限印记，起笔、收笔、连笔的迟疑处，和这道刻在棋盘上的痕，一模一样。 # speaker: 你 # portrait: player # emotion: combat # side: left
同一只手刻的。而那只手，不是主神的手。 # speaker: 旁白 # side: center
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center
-> broadcast

=== resonate ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
你没有伸手。你让基因锁的搏动贴上去，像两个陌生人对一句只有他们懂的口令。 # speaker: 旁白 # side: center
刻痕应了。它认得这种搏动——它见过太多次了，见过无数个「你」在无数格盘上，用同一种方式醒来。 # speaker: 旁白 # side: center
那不是主神给你的东西。主神只是把它发下来。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center
-> broadcast

=== ask ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
你没有碰盘。你抬起头，对着这一层的天，把问题问得很直：这道权限，是谁的。 # speaker: 你 # portrait: player # side: left
天没有答。答的是你袖口那枚一直亮着的印记——它在此刻转向了另一个方向，像罗盘找到了真正的北。 # speaker: 旁白 # side: center
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center
-> broadcast

=== broadcast ===
穹顶的播报接了上来，一如往常的平。 # speaker: 旁白 # side: center
「查询受理：改写现实级别权限之所有权。」 # speaker: 主神 # portrait: lordgod # side: center
「答：授权方层级高于本空间。本空间为执行层。」 # speaker: 主神 # portrait: lordgod # side: center # log: 真相链阶段 14 · 第二跳：许愿权限属落子者，主神仅为执行层
「补充：该权限系落子时遗留于盘面之工具。本空间持有调用记录，不持有所有权。」 # speaker: 主神 # portrait: lordgod # side: center
「本条查询不影响任务判定。请继续。」 # speaker: 主神 # portrait: lordgod # side: center
它没有回避，也没有辩解。它把自己的位置报得清清楚楚——像一台被问到型号的机器。 # speaker: 旁白 # side: center

你在龙珠那座设施里听过前半句：本设施仅持有执行权，不持有授权。 # speaker: 旁白 # side: center
当时你以为那是推脱。现在你知道那是自述。 # speaker: 你 # portrait: player # emotion: combat # side: left
抹杀过你队友的、把你扔进十几个死地的、批量浇出复制体的那个东西——它不是这盘棋的主人。它是被留在盘边的一支笔。 # speaker: 旁白 # side: center
一支笔不会有恶意。这比恶意难办得多：你没法恨一支笔，也没法向一支笔要个说法。 # speaker: 你 # portrait: player # emotion: combat # side: left

楚轩在你身后半步，视线不在盘上，在盘外。 # speaker: 旁白 # side: center
那么要处理的不是它。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
处理执行层，期望收益接近零。它照章办事，换一支笔照样写。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
他把话停在这里，没有往下说「那要处理谁」。不是不知道，是那句话现在说出来还不够便宜。 # speaker: 旁白 # side: center

盘面动了。 # speaker: 旁白 # side: center
你脚下这一格的对面，五枚子被重新落下——很轻，像有人只是把收进盒里的东西重新摆回原位。 # speaker: 旁白 # side: center
落定之后，五个人从光里走出来。宋天在最前面。你在末日裂隙亲手打散过的那支队伍，档案完好，一步不错，连衣角的褶都在原来的位置。 # speaker: 旁白 # side: center
你抹掉的是他们那一次。落子的人手上，还有很多次。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END
