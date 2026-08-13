// 龙珠 · 许愿装置前（副本段落 6）
// 挂载：scenarios.ts → dbz.origin（该遭遇 next: 'prep' → boss）
// 承载：来源披露第一跳（造物主 = 主神自身的实例化工业）+ 许愿边界正面演出（W-11 裁定二）+ R3 接纳/质问抉择（chuConfronted / chuShielded / chuReported / 不表态）
// flag 字符串与 src/data/story.ts 的 CHU_CLUE_FLAGS 一一对应，勿另起字面量。
// 约束：C6 已在 transformers 由系统播报点破，本处只答「谁造了你」第一跳；第二跳（许愿权限归属）留阶段 14–17，不得提前揭穿；
//       four 选项均无道德评价；「什么都不做」合法且无惩罚文案；demon/clone 立绘未产出（NEEDS_ART A-06），用 chu 立绘 + 红染文案过渡。
// 注：R3 的「已表态则跳过」由引擎按 hasChuStance() 门控（route 层），内容侧只保证四个分支齐备、flag 真实写入；门控接线属工程（见交付说明）。
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

装置回答了。 # speaker: 旁白 # side: center
不是用声音——是用一整面墙的归档影像，把你身旁的楚轩、恶魔队那一个、以及广场上可以反复刷的复制体战单位，并排放在一起。它们的模板同源，只是投放去向不同。 # speaker: 旁白 # side: center
「实例化工业 · 主神。」 # speaker: 主神 # portrait: lordgod # side: center # log: 来源披露第一跳：复制体由主神自身的实例化工业批量产出
「执行：改写现实级别权限的一次性调用。授权方层级：高于本设施。」 # speaker: 主神 # portrait: lordgod # side: center
「注：本设施仅持有执行权，不持有授权。」 # speaker: 主神 # portrait: lordgod # side: center
它没有恶意。这一点比恶意更沉——没有人特意要造他，他只是产能。 # speaker: 旁白 # side: center

你还有一次被授权的提问。你试着多要一点。 # speaker: 旁白 # side: center
「能不能把永久阵亡的队友复活？」 # speaker: 你 # portrait: player # side: left
「超出气泡边界。拒绝。」 # speaker: 主神 # portrait: lordgod # side: center
「能不能清空心魔？」 # speaker: 你 # portrait: player # side: left
「超出气泡边界。拒绝。」 # speaker: 主神 # portrait: lordgod # side: center
「能不能抵消一次抹杀？跳过基因锁？」 # speaker: 你 # portrait: player # side: left
「超出气泡边界。拒绝。」 # speaker: 主神 # portrait: lordgod # side: center
「许愿」只在气泡内有效，结算即失效。圣人级的力量有它够不到的地方——而你刚好站在那条线的里面。 # speaker: 旁白 # side: center

楚轩站在装置的光环外，没有靠近。他知道答案了，但他从一开始就不靠答案活着。 # speaker: 旁白 # side: center
数据没有错。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
你现在有四种处理方式。我按期望收益排过了，如果你要听，我可以从高到低念一遍。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
他没有否认，也没有辩解。他在报数。这可以说明他不是人，也可以只是说明——他从来就是这样。 # speaker: 你 # portrait: player # side: left

* [「那你自己排第几？」——当面问到底]
    -> confront
* [什么都不问，转身把队伍拢到他前面]
    -> shield
* [抬头，向主神报告这一条]
    -> report
* [不接他的话，也不回头]
    -> abstain

=== confront ===
~ setFlag("chuConfronted")
你自己排第几。 # speaker: 你 # portrait: player # emotion: combat # side: left
他答得没有半点迟疑，像早就算好放在那儿等你来取。 # speaker: 旁白 # side: center
第三。留下我的期望收益高于处理我，前提是你们的判断力不下降。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
如果哪天低于了，我会自己走。这一条也在表里。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
你知道了他的算法，也知道了自己在算法里的位置。两样都不算安慰，但两样都是真的。 # speaker: 旁白 # side: center # ending: survive
-> END

=== shield ===
~ setFlag("chuShielded")
你没有接那句话。你只是往前走了两步，站在他和装置的光环之间，把队伍的视线一并挡了下来。 # speaker: 旁白 # side: center
这个位置遮不住什么。归档影像所有人都看见了，光环所有人都照过了。 # speaker: 旁白 # side: center
他在你身后停了两秒——比他平时任何一次停顿都长。 # speaker: 旁白 # side: center
这个站位没有提高存活率。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
你没回头。有些事做了不是为了提高存活率。 # speaker: 你 # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
你抬起头，对着穹顶把那一条报了上去：中洲队编制内存在一个重复实例，请求登记其来源。 # speaker: 你 # portrait: player # side: left
「已受理。补录完成。协助登记，结算一次。」 # speaker: 主神 # portrait: lordgod # side: center # log: 主神受理登记，一次性结算奖励点
奖励点入账的提示音很短。短得像谁在你手里塞了一样东西就走开了。 # speaker: 旁白 # side: center
楚轩看着穹顶，等提示音落完，才把视线收回来。 # speaker: 旁白 # side: center
合理。换我在你的位置，这一条也会报。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
你没有接他的话。 # speaker: 旁白 # side: center
光环在退，退回七颗龙珠里去。那个答案还在你心里，只是你选择先不放它出来。 # speaker: 旁白 # side: center
身后的脚步声跟了上来，不快不慢，和过去每一次撤离时一样的节奏。 # speaker: 旁白 # side: center
恶魔队还在设施深处。真相可以先放在那儿——它又不会自己走掉。 # speaker: 旁白 # side: center # ending: survive
-> END
