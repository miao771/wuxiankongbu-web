// 最终战 · 上幕（副本段落 1：盒子结构揭示）
// 挂载：scenarios.ts → final.rift（next: 'converge'）
// 承载：真相链阶段 15「盒子宇宙结构揭示」——主神/盒子只是执行层，盒子外面还有盒子。
// 纪律：① 主神播报平、不辩解；② 不抢 final_closure 的「圣人棋局」收束（本篇只揭结构，不揭落子者）；
//       ③ 立绘只用已注册 id（player / lordgod / chu）。
// A-05：mag 门槛 20 / spi 门槛 18（同期可达），各配无门槛等价出口（以伤换视野 / geneCheck 共鸣），奖励非硬门槛守门。
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

你站到了棋盘的「外面」。 # speaker: 旁白 # side: center
从这里看回去，主神空间、你走过的每一个死地、每一次被扔进去又爬出来的副本——全都是一只盒子里的内容。 # speaker: 旁白 # side: center
而那只盒子，外面还套着一只。 # speaker: 你 # portrait: player # emotion: combat # side: left

* {magAttr >= 20} [【法力≥20】以法力拓开视野，看清盒子的层数]
    -> see
* [空手去摸盒壁，让它的棱角灼过掌心]
    ~ damage(12)
    -> see
* {geneCheck() >= 3} [【基因锁≥3层】不去看层，让基因锁与盒壁的震颤共鸣]
    -> feel
* {spiAttr >= 18} [【精神≥18】先不碰，向主神发问盒子的边界]
    -> ask

=== see ===
盒子的层数在你眼前展开：不止两层。 # speaker: 旁白 # side: center
每一层都摆着同样的棋盘，每一枚子上都长着自己的城池、自己的文明、自己的「飞升传说」——和蜀山那盘，一模一样。 # speaker: 旁白 # side: center
你只是其中一格里的，一个。 # speaker: 你 # portrait: player # emotion: combat # side: left
-> reveal

=== feel ===
你没有用眼睛。你让基因锁的搏动贴上去，像在无数个盒子里认出了无数个「自己」。 # speaker: 旁白 # side: center
它们都在同一刻醒来，用同一种方式。 # speaker: 旁白 # side: center
那不是主神给你的。主神只是把它发下来。 # speaker: 你 # portrait: player # emotion: combat # side: left
-> reveal

=== ask ===
你没有碰盒壁。你抬起头，对着这一层的天，问盒子的边界在哪里。 # speaker: 旁白 # side: center
天没有答。答的是你袖口那枚一直亮着的印记——它在此刻转向了更外的方向，像罗盘找到了更远的北。 # speaker: 旁白 # side: center
-> reveal

=== reveal ===
~ setFlag("boxSeen")
~ award(0, 1)
主神的播报接了上来，一如往常的平。 # speaker: 旁白 # side: center
「查询受理：本空间之层级与边界。」 # speaker: 主神 # portrait: lordgod # side: center
「答：本空间为嵌套结构之一层。外层之存在，已确认；外层之权限，本空间无权查询。」 # speaker: 主神 # portrait: lordgod # side: center # log: 真相链阶段 15 · 盒子宇宙结构揭示：主神仅为一层之执行层，盒外有盒
「本条查询不影响任务判定。请继续。」 # speaker: 主神 # portrait: lordgod # side: center
它没有回避。它只是再次报清了自己的位置——一支笔，写在一层纸上。 # speaker: 旁白 # side: center
-> END
