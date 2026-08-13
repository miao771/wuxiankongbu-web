// 变形金刚 · 火种源共鸣（副本段落 6）
// 挂载：scenarios.ts → transformers.resonance（该遭遇 next: 'prep' → teamwar）
// 承载：C6 兜底揭示（chuTruthKnown 必置）+ R2 接纳/质问抉择（chuConfronted / chuShielded / chuReported / 不表态）
// flag 字符串与 src/data/story.ts 的 CHU_CLUE_FLAGS 一一对应，勿另起字面量。
// 约束：C6 写成系统播报，不由旁白点破身份；四个选项均无道德评价措辞；
//       「什么都不做」是合法选项，不写惩罚性文案（后果由机制承担）。
//       demon/clone 立绘尚未产出（NEEDS_ART A-06），镜中那一个统一用 chu 立绘 + 红染文案过渡。
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

火种源亮了。 # speaker: 旁白 # side: center
不是燃烧那种亮——是判读那种亮。穹顶上几万面镜子同时转向，像几万只眼睛同时对焦，对焦的方向只有一个。 # speaker: 旁白 # side: center
光落在楚轩身上。同一瞬间，镜厅另一端，那个眼底覆着红的楚轩也被同一束光罩住。 # speaker: 旁白 # side: center
两道光的形状分毫不差。连他们抬手挡光的角度，都差不到半度。 # speaker: 你 # portrait: player # emotion: combat # side: left

~ setFlag("chuTruthKnown")

「检测到重复实例。」 # speaker: 主神 # portrait: lordgod # side: center # log: 火种源共鸣：主神播报「检测到重复实例」
「实例 A：中洲队 · 楚轩。实例 B：恶魔队 · 楚轩。」 # speaker: 主神 # portrait: lordgod # side: center
「铸造模板同源。行为路径分歧率：0.4%。」 # speaker: 主神 # portrait: lordgod # side: center
「已归档。继续执行。」 # speaker: 主神 # portrait: lordgod # side: center
播报结束了。它没有解释，也没有停顿——这一次没有。 # speaker: 旁白 # side: center

镜厅安静下来。楚轩把挡光的手放下，先看了一眼对面那个自己，然后看你。 # speaker: 旁白 # side: center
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
你没有接那句话。你只是往前走了两步，站在他和镜厅之间，把队伍的视线一并挡了下来。 # speaker: 旁白 # side: center
这个位置遮不住什么。播报所有人都听见了，镜子所有人都看见了。 # speaker: 旁白 # side: center
他在你身后停了两秒——比他平时任何一次停顿都长。 # speaker: 旁白 # side: center
这个站位没有提高存活率。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right
你没回头。有些事做了不是为了提高存活率。 # speaker: 你 # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
你抬起头，对着穹顶把那一条报了上去：中洲队编制内存在一个重复实例，请求登记。 # speaker: 你 # portrait: player # side: left
「已受理。补录完成。协助登记，结算一次。」 # speaker: 主神 # portrait: lordgod # side: center # log: 主神受理登记，一次性结算奖励点
奖励点入账的提示音很短。短得像谁在你手里塞了一样东西就走开了。 # speaker: 旁白 # side: center
楚轩看着穹顶，等提示音落完，才把视线收回来。 # speaker: 旁白 # side: center
合理。换我在你的位置，这一条也会报。 # speaker: 楚轩 # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
你没有接他的话。 # speaker: 旁白 # side: center
镜厅里的光在退，退回火种源里去。对面那个楚轩也在退，退回镜子后面，退的时候还在看你。 # speaker: 旁白 # side: center
身后的脚步声跟了上来，不快不慢，和过去每一次撤离时一样的节奏。 # speaker: 旁白 # side: center
恶魔队还在城心列阵。真相可以先放在那儿——它又不会自己走掉。 # speaker: 旁白 # side: center # ending: survive
-> END
