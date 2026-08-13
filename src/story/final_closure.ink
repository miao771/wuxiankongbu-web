// 最终战 · 中幕（副本段落 2：圣人棋局收束）
// 挂载：scenarios.ts → final.converge（next: 'throne'）
// 承载：真相链阶段 16「洪荒圣人棋局收束」（落子者=洪荒圣人，权限是落子时留下的工具，主神只是执行者，衔接 shushan 第二跳）
//       + 阶段 17「盒子真相闭合」末尾点题（不另起场景）。
// 纪律：① 主神播报平；② 不重复 shushan 已揭的「主神=执行者」（本篇只补「落子者=圣人」与「资格」）；
//       ③ 楚轩线在此收束：写「他也是被落下的那枚」（chuTruthKnown 已在 transformers/dbz 落位），不新增表态点（R1/R2/R3 已用尽）；
//       ④ 立绘只用已注册 id（player / chu / lordgod）。
// A-05：本篇无支线奖励硬门槛（纯叙事收束），末段 take 路径无门槛 award(0,1)，属性非守门。

EXTERNAL award(points, branch)

落子的那只手，不在盘上，也不在你的视野里。 # speaker: 旁白 # side: center
但它落子时留下的东西，你看见了：一道「资格」——改写现实的权限，被他当成工具，留在了盘面。 # speaker: 旁白 # side: center
主神只是被留在盘边的一支笔。 # speaker: 你 # portrait: player # emotion: combat # side: left

楚轩在你身后半步。 # speaker: 旁白 # side: center
他也是被「落下」的那一枚。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
（他没说是谁落的。不是不知道，是那句话现在说出来，还不够便宜——和蜀山那次一样。） # speaker: 旁白 # side: center

* [握紧那道「资格」的微光，看清它的形状]
    -> take
* [不去碰，让楚轩先说下去]
    -> listen

=== take ===
你伸手，让资格的光在掌心显形：它不是武器，是一把钥匙——开向那只在盘外落子的手，留下的「下一手」的权限。 # speaker: 旁白 # side: center
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center
~ award(0, 1)
-> close

=== listen ===
你没有碰。楚轩的站位没有动——他仍是那个并肩的，无论他是被谁浇出来的。 # speaker: 旁白 # side: center
「处理执行层，期望收益接近零。」他说过。真正要处理的，在盘外。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
-> close

=== close ===
穹顶的播报接了上来。 # speaker: 旁白 # side: center
「查询受理：落子者身份与执棋者资格。」 # speaker: 主神 # portrait: lordgod # side: center
「答：落子者层级高于本空间，其身份不在本空间查询权限内。执棋者资格，由其落子时设定，可由通关者承接或放弃。」 # speaker: 主神 # portrait: lordgod # side: center # log: 真相链阶段 16·17 · 圣人棋局收束 + 盒子真相闭合：落子者=洪荒圣人，资格可承接/放弃
「本条查询不影响任务判定。请继续。」 # speaker: 主神 # portrait: lordgod # side: center
你终于看清了整件事的形状：你打赢的每一个副本、每一次绝境，都只是被摆好的棋局里，一格的挣扎。 # speaker: 旁白 # side: center
而格子的外面，那只手还在。 # speaker: 你 # portrait: player # emotion: combat # side: left
-> END
