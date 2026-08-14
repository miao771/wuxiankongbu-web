var Bt=Object.defineProperty;var Mt=(l,e,t)=>e in l?Bt(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var Ce=(l,e,t)=>Mt(l,typeof e!="symbol"?e+"":e,t);import{S as ht,Q as jt,R as $t,p as qt,U as Xt,d as Yt,u as Ht,V as Kt,W as Ut,b as Se,e as _e,t as ut,k as Ge,i as Re,Y as zt,D as Jt,j as _t,F as Qt,l as Zt,s as en,r as ct,E as He,_ as tn}from"./index-qu7H7d7T.js";function At(l,e){const t=e.player;for(const n of l??[])switch(n.kind){case"points":t.rewardPoints+=n.value??0;break;case"branch":t.branchPoints+=n.value??0;break;case"attr":n.attr&&(t.attributes[n.attr]=Math.min(100,t.attributes[n.attr]+(n.value??0)));break;case"geneLock":{const r=jt(t.geneLock,$t(t.hp,t.maxHp),t.xinmo);r.unlocked&&(t.geneLock=r.newLevel);break}case"loyalty":e.squad.forEach(r=>r.loyalty=Math.max(0,Math.min(100,r.loyalty+(n.value??0))));break;case"erased":e.outcome="erased";break;case"dead":e.outcome="dead";break}}class nn{constructor(e,t){Ce(this,"nodeId");Ce(this,"ctx");Ce(this,"ended",!1);Ce(this,"endingText");this.nodeId=e,this.ctx=t,this.enterNode(e)}current(){return ht[this.nodeId]}availableChoices(){const e=this.current();return e?(e.choices??[]).filter(t=>!t.cond||t.cond(this.ctx.player)):[]}enterNode(e){this.nodeId=e;const t=ht[e];if(!t){this.ended=!0;return}t.onEnter&&At(t.onEnter,this.ctx),t.ending&&(this.ended=!0,this.endingText=t.ending)}choose(e){if(this.ended)return;const n=this.availableChoices()[e];n&&(n.effects&&At(n.effects,this.ctx),n.setFlags&&n.setFlags.forEach(r=>this.ctx.flags[r]=!0),n.next&&(ht[n.next]?this.enterNode(n.next):this.ended=!0))}canContinue(){var e,t;return!this.ended&&!!((t=(e=this.current())==null?void 0:e.choices)!=null&&t.length)}}const rn=`// Aliens · The Colonial Harvest Platform (first encounter / opening)
// Mounted: scenarios.ts → alien2.dock. World slice: space colony world · the Hive (WORLDBIBLE §3)
// Zhang Heng is already on the squad here (recruited at alien clear), but his dedicated lines live in optional branches with neutral narration fallback (teammate may have died).
// A-05: int 58→21 (8th copy, ~6700 pts cumulative, +9 levels on one attr reachable); side-plot exit also opens an attribute-free "trade wounds for schematic" path.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Aliens. LV-426's harvest platform has been swallowed by the Hive. Main mission: destroy the Hive, escort the marines out." # speaker: Lord God # portrait: lordgod # side: center
The conveyor is eaten through by acid; strings of egg sacs hang between the steel frames — the colonists' hard hats still hang on the hooks, but the people are gone. # speaker: Narrator # side: center

* {intAttr >= 21} [【INT≥21】Crack the platform schematic first, bypass the Hive's front]
    ~ setFlag("alien2_mapped")
    -> map
* [Press your hand onto the acid-corroded port to force-extract data, let the acid gnaw your palm]
    ~ damage(12)
    ~ setFlag("alien2_mapped")
    -> map
* [Slink along the steel frames, avoid the egg-sac drips]
    ~ damage(6)
    -> sneak
* [Hand the vanguard to the sharpest-eyed on the squad, you take the rear]
    ~ setFlag("alien2_bond")
    -> cover

=== map ===
~ award(0, 1)
You strip the full platform schematic from the terminal; the Hive's pulse is clear beneath the layers. The escape route is shorter than you thought. Lord God records: Side-plot +1. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== sneak ===
You hug the acid-eaten frames and move; the egg sac behind your shoulder contracts gently, but does not burst — it has not yet counted "you" as prey. # speaker: Narrator # side: center # ending: survive
-> END

=== cover ===
(If someone on the squad speaks, they pin down the egg-sac side for you; if no one answers, you alone yield the vanguard to the sound deep in the vents.) You note the Hive's breathing rhythm, and who is still beside you. # speaker: Narrator # side: center # ending: survive
-> END
`,sn=`// 异形2 · 殖民采集平台（副本首遇 / 开场）
// 挂载：scenarios.ts → alien2.dock。世界观切片：太空殖民星·母巢（WORLDBIBLE §3）
// 张恒此时已在队（alien 收编），但其专属台词放进可选分支并以中性叙述兜底（队友可能已阵亡）。
// A-05：int 58→21（第 8 副本累计约 6700 点，单维 +9 级可达）；支线出口另开无门槛的「以伤拷结构图」通路。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：异形2。LV-426 的采集平台已被母巢吞没。主线：摧毁母巢，护送陆战队员撤离。」 # speaker: 主神 # portrait: lordgod # side: center
传送带被酸液蚀穿，钢架间垂着成串的卵囊——殖民地工人的安全帽还挂在钩子上，人却不知所踪。 # speaker: 旁白 # side: center

* {intAttr >= 21} [【智力≥21】先拷下平台结构图，绕过母巢正面]
    ~ setFlag("alien2_mapped")
    -> map
* [把手按在酸蚀的接口上强行取数，任腐蚀液啃过掌心]
    ~ damage(12)
    ~ setFlag("alien2_mapped")
    -> map
* [沿钢架潜行，避开卵囊滴液]
    ~ damage(6)
    -> sneak
* [把先锋交给队里眼最尖的人，你断后]
    ~ setFlag("alien2_bond")
    -> cover

=== map ===
~ award(0, 1)
你从终端扒下整座平台的结构图，母巢的搏动声在图层下清晰可辨。撤离路线比你想象的更短。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== sneak ===
你贴着酸蚀的钢架挪动，卵囊在你肩后轻轻收缩，却没有破裂——它还没把"你"算进猎物。 # speaker: 旁白 # side: center # ending: survive
-> END

=== cover ===
（若队中有人开口，他会替你压住卵囊滴液的那一侧；若无人应答，你便独自把先锋位让给了通风管深处的声响。）你记下了母巢的呼吸频率，也记下了身边还留着谁。 # speaker: 旁白 # side: center # ending: survive
-> END
`,an=`// Alien · The Rusting Cargo Hold (first encounter / opening)
// Mounted: scenarios.ts → alien.dock. World slice: space colony ship · bio-hunt (WORLDBIBLE §3)
// A-05: int 55→17 (4th copy, ~3050 pts cumulative, +5 levels on one attr reachable); side-plot exit also opens an attribute-free "trade wounds for schematic" path.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Alien. The salvage ship's cargo hold lost power long ago; a wet, crawling sound is closing in along the vents." # speaker: Lord God # portrait: lordgod # side: center
Emergency lights flicker in the floating dust. Row upon row of cryo-pods have been pried open from the inside, and the walls are sticky with semi-transparent egg sacs — it has lived in this ship for a long time. # speaker: Narrator # side: center

* {intAttr >= 17} [【INT≥17】Decode the ship's terminal, map the nest first]
    ~ setFlag("alien_mapped")
    -> map
* [Pry open the terminal's backup battery bay, bridge the two poles by hand for ten seconds of footage]
    ~ damage(10)
    ~ setFlag("alien_mapped")
    -> map
* [Grip the alloy rod, stalk along the seam of the pods]
    ~ damage(6)
    -> stalk
* [Hold your breath and stay still, wait for it to finish this patrol before you move]
    ~ setFlag("alien_patient")
    -> wait

=== map ===
~ award(0, 1)
The terminal spills the last crewman's log and the structural map — at the end he wrote the same line over and over: "Don't let them land." The escape route snaps into focus in your mind. Lord God records: Side-plot +1. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== stalk ===
You edge along the pried-open pods; the corrosive drip from an egg sac brushes your boot — but the real danger is deeper in the vents. # speaker: Narrator # side: center # ending: survive
-> END

=== wait ===
You press your breathing almost to a stop. The crawl sound slides past three inches from your side, then recedes. You memorize its patrol rhythm — this thing hunts by heartbeat. # speaker: Narrator # side: center # ending: survive
-> END
`,on=`// 异形 · 锈蚀货舱（副本首遇 / 开场）
// 挂载：scenarios.ts → alien.dock。世界观切片：太空殖民船·生化猎杀（WORLDBIBLE §3）
// A-05：int 55→17（第 4 副本累计约 3050 点，单维 +5 级可达）；支线出口另开无门槛的「以伤换结构图」通路。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：异形。这艘打捞船的货舱早已断电，某种湿润的爬行声正顺着通风管逼近。」 # speaker: 主神 # portrait: lordgod # side: center
应急灯在浮尘里明灭，成排的冷冻眠舱被人从内部撬开，舱壁黏着半透明卵囊——它已经在这艘船里住了很久。 # speaker: 旁白 # side: center

* {intAttr >= 17} [【智力≥17】拆读船载终端，先搞清巢穴结构]
    ~ setFlag("alien_mapped")
    -> map
* [撬开终端的备用电池仓，用手接通两极换十秒画面]
    ~ damage(10)
    ~ setFlag("alien_mapped")
    -> map
* [攥紧合金杆，沿眠舱缝潜行]
    ~ damage(6)
    -> stalk
* [屏息不动，等它巡完这一圈再动]
    ~ setFlag("alien_patient")
    -> wait

=== map ===
~ award(0, 1)
终端里滚着最后一名船员的航行日志与结构图——他在末尾反复写着同一句："别让它们登陆"。撤离路线在你脑中清晰起来。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== stalk ===
你踩着撬开的眠舱边缘挪动，卵囊滴落的腐蚀液擦过靴面——但真正的危险还在通风管更深处。 # speaker: 旁白 # side: center # ending: survive
-> END

=== wait ===
你把呼吸压到几乎停止。爬行声从你身侧三寸处掠过，又远去。你记下它的巡路节奏——这种东西循着心跳找人。 # speaker: 旁白 # side: center # ending: survive
-> END
`,ln=`// Dragon Ball · Before the Wish Device (copy segment 6)
// Mounted: scenarios.ts → dbz.origin (this encounter's next: 'prep' → boss)
// Carries: the first leap of source disclosure (the Creator = the Lord God's own instance-industrial complex) + the positive staging of wish-boundary (W-11 ruling two) + the R3 accept/confront choice (chuConfronted / chuShielded / chuReported / no stance)
// flag strings correspond one-to-one with CHU_CLUE_FLAGS in src/data/story.ts; do not invent literals.
// Constraint: C6 was already broken by a system broadcast in transformers; here answer only the first leap of "who made you"; the second leap (wish-permission ownership) stays at stages 14–17, must not be pre-spoiled;
//       all four choices carry no moral judgment; "do nothing" is valid and has no punishing text; demon/clone portraits not yet produced (NEEDS_ART A-06), use chu portrait + red-tint narration as transition.
// Note: R3's "skip if already stated" is gated by engine via hasChuStance() (route layer); content side only guarantees the four branches are complete and flags truly written; gating wiring belongs to engine (see delivery note).
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

The device answered. # speaker: Narrator # side: center
Not with sound — with a wall of archived footage, setting the Chu Xuan beside you, that one from the Demon Team, and the clone battle-units you can repeatedly farm in the Plaza side by side. Their templates share a single origin, differing only in where they were dropped. # speaker: Narrator # side: center
"Instance-industrial complex · the Lord God." # speaker: Lord God # portrait: lordgod # side: center # log: Source disclosure, first leap: clones mass-produced by the Lord God's own instance-industrial complex
"Execution: a one-time call of reality-rewriting-level permission. Authorizing tier: above this facility." # speaker: Lord God # portrait: lordgod # side: center
"Note: this facility holds execution rights only, not authorization." # speaker: Lord God # portrait: lordgod # side: center
It bore no malice. That is heavier than malice — no one specifically meant to make him; he is simply capacity. # speaker: Narrator # side: center

You have one more authorized question. You try to ask for a little more. # speaker: Narrator # side: center
"Can a permanently dead teammate be revived?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Can the inner demon be cleansed?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Can one erasure be offset? Skip the gene lock?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Wishing" is valid only inside the bubble; it lapses the moment settlement closes. Even Sage-tier power has somewhere it cannot reach — and you happen to be standing just inside that line. # speaker: Narrator # side: center

Chu Xuan stands outside the device's halo, not approaching. He already knows the answer, but he never lived by answers to begin with. # speaker: Narrator # side: center
The data is not wrong. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You now have four ways to handle this. I ranked them by expected value; if you want, I can read them top to bottom. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He neither denied nor excused. He was counting. That can show he is not human, or it can merely show — he has always been this way. # speaker: You # portrait: player # side: left

* ["Then where do you rank yourself?" — ask it to his face]
    -> confront
* [Ask nothing; turn and gather the team in front of him]
    -> shield
* [Look up and report this line to the Lord God]
    -> report
* [Neither take his bait nor turn back]
    -> abstain

=== confront ===
~ setFlag("chuConfronted")
Where do I rank myself. # speaker: You # portrait: player # emotion: combat # side: left
He answered without the slightest hesitation, as if it had long been calculated and set there for you to come take. # speaker: Narrator # side: center
Third. My expected value of staying exceeds the value of disposing of me, provided your judgment does not decline. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
The day it drops below that, I will walk off on my own. That line is in the table too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You learned his algorithm, and your place within it. Neither is much comfort, but both are true. # speaker: Narrator # side: center # ending: survive
-> END

=== shield ===
~ setFlag("chuShielded")
You did not take that sentence. You simply stepped forward two paces, standing between him and the device's halo, blocking the team's line of sight along with it. # speaker: Narrator # side: center
This position shields nothing. Everyone saw the archived footage; everyone was lit by the halo. # speaker: Narrator # side: center
He paused two seconds behind you — longer than any of his usual pauses. # speaker: Narrator # side: center
This stance does not raise survival rate. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You did not turn back. Some things are done not to raise survival rate. # speaker: You # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
You look up and report that line to the dome: a duplicate instance exists within the Zhongzhou Team's roster; request registration of its source. # speaker: You # portrait: player # side: left
"Received. Supplementary entry complete. Assisting registration, settled once." # speaker: Lord God # portrait: lordgod # side: center # log: Lord God accepts the registration, one-time reward-point settlement
The reward-point credit chime is very short. Short like someone pressing something into your hand and walking away. # speaker: Narrator # side: center
Chu Xuan watches the dome and only收回 his gaze after the chime ends. # speaker: Narrator # side: center
Rational. In your position, I would report this line too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
You did not take his bait. # speaker: Narrator # side: center
The halo recedes, back into the seven Dragon Balls. That answer remains in your heart; you simply choose not to let it out yet. # speaker: Narrator # side: center
Footsteps behind you keep pace — neither fast nor slow, the same rhythm as every evacuation before. # speaker: Narrator # side: center
The Demon Team is still deep in the facility. The truth can wait there — it isn't going to walk off on its own. # speaker: Narrator # side: center # ending: survive
-> END
`,hn=`// 龙珠 · 许愿装置前（副本段落 6）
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
`,un=`// Final Destination · The Omen (first encounter; ignoring the signs = erasure — showcases ink multi-endings and hard checks)
// A-05: int 60→16, agi 65→16 (3rd copy, ~2100 pts cumulative, +4 levels on one attr reachable);
// side-plot exit was gated by "gene lock ≥2" (near-impossible in Vol.1) — now opens via gene lock ≥1 or an attribute-free "trade wounds for a beat of time".
VAR intAttr = 0
VAR agiAttr = 0
VAR geneLock = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Copy loaded: Final Destination. Main mission: survive the chain of coincidences until dawn. Note — death arrives from the most ordinary places." # speaker: Lord God # portrait: lordgod # side: center
"That rebar just now… nearly took my head off. This place is wrong." He wiped the cold sweat from his brow. # speaker: Colleague # side: right

* {intAttr >= 16} [【INT≥16】Notice the pattern behind the "death omens"]
    ~ setFlag("sawPattern")
    -> pattern
* [Stop asking why; just memorize the order in which each accident struck]
    ~ setFlag("sawPattern")
    -> pattern
* [Grab your colleague and abandon the highway at once] -> flee_road
* [Ignore it and keep driving]
    ~ damage(10)
    -> ignore

=== pattern ===
(Every accident feels scripted… "It" is collecting people in order.) # speaker: You # portrait: player # emotion: combat # side: left

* {geneLock >= 1} [【GENE LOCK OPEN】Cut the chain with a premonition-like instinct]
    ~ setFlag("defied")
    -> foresee
* [Throw yourself into death's path to buy half a second of lead]
    ~ damage(16)
    ~ setFlag("defied")
    -> foresee
* [Follow the map, disarm the traps one by one]
    ~ gainAttr("int", 2)
    -> disarm

=== foresee ===
~ award(0, 1)
You sidestep the instant the rebar falls and haul your colleague clear of death's trajectory. Death misses for the first time. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== disarm ===
You dismantle the chain of traps along the way and survive, by a hair, until dawn. Fear has sharpened your senses. # speaker: Narrator # side: center # ending: survive
-> END

=== flee_road ===
"Don't look back — run!" You break into the side road — behind you, a shrill rending of metal explodes. # speaker: You # portrait: player # side: left

* {agiAttr >= 16} [【AGI≥16】Roll clear before the collapse]
    ~ gainAttr("agi", 1)
    -> survive_road
* [Tank the shockwave head-on]
    ~ damage(14)
    -> survive_road

=== survive_road ===
The dust settles; you and your colleague are alive, gasping. He looks at you like you're a monster — like you knew something was coming. # speaker: Narrator # side: center # ending: survive
-> END

=== ignore ===
You ignored the signs. The car dies on the bridge for no reason, and the guardrail loosens inch by inch… # speaker: Narrator # side: center
Lord God's cold verdict: Erased. # speaker: Lord God # portrait: lordgod # side: center # ending: erased
-> END
`,cn=`// 死神来了 · 死兆（副本首遇；漠视征兆 = 抹杀，展示 ink 多结局与硬判定）
// A-05：int 60→16、agi 65→16（第 3 副本累计约 2100 点，单维 +4 级可达）；
// 支线出口原由「基因锁≥2」独占（首卷几乎不可能），改为基因锁≥1 或「以伤换时间差」的无门槛通路。
VAR geneLock = 0
VAR intAttr = 0
VAR agiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

「副本载入：死神来了。主线：于连环巧合中活到天亮。注意——死亡会从最寻常处降临。」 # speaker: 主神 # portrait: lordgod # side: center
"刚才那根钢筋……差点就砸中我了。这地方邪门。"他抹了把冷汗。 # speaker: 同事 # side: right

* {intAttr >= 16} [【智力≥16】察觉"死亡预兆"的规律]
    ~ setFlag("sawPattern")
    -> pattern
* [不去想为什么，只把每一次意外的先后顺序背下来]
    ~ setFlag("sawPattern")
    -> pattern
* [拉起同事，立刻撤离公路] -> flee_road
* [漠视，继续赶路]
    ~ damage(10)
    -> ignore

=== pattern ===
（每一次意外都像被编排好的……是"它"在按顺序收人。） # speaker: 你 # portrait: player # emotion: combat # side: left

* {geneLock >= 1} [【基因锁已开】以预知般的直觉打断连锁]
    ~ setFlag("defied")
    -> foresee
* [把自己塞进死亡轨迹里换那半秒时间差]
    ~ damage(16)
    ~ setFlag("defied")
    -> foresee
* [按图索骥，逐个排除陷阱]
    ~ gainAttr("int", 2)
    -> disarm

=== foresee ===
~ award(0, 1)
你在钢筋坠地的刹那侧身，顺手将同事拽离死亡轨迹。死神第一次扑空。 # speaker: 旁白 # side: center
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== disarm ===
你拆掉了沿途的连锁陷阱，惊险地活到了天亮。恐惧让你更敏锐了。 # speaker: 旁白 # side: center # ending: survive
-> END

=== flee_road ===
"别回头，跑！"你们冲进岔路——身后爆出刺耳的金属撕裂声。 # speaker: 你 # portrait: player # side: left

* {agiAttr >= 16} [【敏捷≥16】在坍塌前翻滚避险]
    ~ gainAttr("agi", 1)
    -> survive_road
* [硬扛冲击波]
    ~ damage(14)
    -> survive_road

=== survive_road ===
烟尘散去，你们喘着粗气活了下来。同事看你像看怪物——你刚才好像提前知道了什么。 # speaker: 旁白 # side: center # ending: survive
-> END

=== ignore ===
你忽视了征兆。车子在桥上诡异地熄火，护栏正一寸寸松动…… # speaker: 旁白 # side: center
主神冷冷判定：抹杀。 # speaker: 主神 # portrait: lordgod # side: center # ending: erased
-> END
`,dn=`// Final Battle · Middle Act (copy segment 2: Sage's chess-game resolution)
// Mounted: scenarios.ts → final.converge (next: 'throne')
// Carries: truth-chain stage 16 "Hong Huang Sage's chess-game resolution" (the piece-placer = the Hong Huang Sage; permission is the tool left when placing, the Lord God only the executor, linking to Shu Mountain's second leap)
//       + stage 17 "box-truth closure" end-point theme (no separate scene).
// Discipline: ① Lord God broadcasts flat; ② do not repeat Shu Mountain's already-revealed "Lord God = executor" (this piece only adds "piece-placer = Sage" and "qualification");
//       ③ Chu Xuan's line resolves here: write "he too is a piece that was placed" (chuTruthKnown already landed in transformers/dbz), add no new stance points (R1/R2/R3 exhausted);
//       ④ portraits use only registered ids (player / chu / lordgod).
// A-05: this piece has no hard side-plot reward gate (pure narrative resolution); the terminal take path has an attribute-free award(0,1); attributes are not the gatekeeper.

EXTERNAL award(points, branch)

The hand that placed the pieces is not on the board, nor in your view. # speaker: Narrator # side: center
But what it left when placing — you saw it: a "qualification" — the permission to rewrite reality, treated by him as a tool, left on the board's surface. # speaker: Narrator # side: center
The Lord God is only a pen left at the board's edge. # speaker: You # portrait: player # emotion: combat # side: left

Chu Xuan is half a step behind you. # speaker: Narrator # side: center
He too is a piece that was "placed." # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
(He did not say who placed him. Not that he doesn't know — but that sentence isn't cheap enough to say yet. Same as at Shu Mountain.) # speaker: Narrator # side: center

* [Clutch the faint light of that "qualification", see its shape]
    -> take
* [Don't touch it; let Chu Xuan go on first]
    -> listen

=== take ===
You reach out and let the qualification's light take form in your palm: it is not a weapon, but a key — opening toward the "next move" permission left by the hand that placed pieces outside the board. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
~ award(0, 1)
-> close

=== listen ===
You did not touch it. Chu Xuan's stance did not move — he is still the one fighting beside you, no matter who poured him out. # speaker: Narrator # side: center
"Disposing of the execution layer has near-zero expected value." He said it. What truly needs disposing of is outside the board. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
-> close

=== close ===
The dome's broadcast picks up. # speaker: Narrator # side: center
"Query received: identity of the piece-placer and the qualifier's资格." # speaker: Lord God # portrait: lordgod # side: center
"Answer: the piece-placer's tier is above this space; its identity is outside this space's query authority. The qualifier's资格 is set when he placed the pieces, and may be inherited or relinquished by the clearer." # speaker: Lord God # portrait: lordgod # side: center # log: Truth chain stage 16·17 · Sage chess-game resolution + box-truth closure: piece-placer = Hong Huang Sage, qualification may be inherited/relinquished
"This query does not affect mission judgment. Please continue." # speaker: Lord God # portrait: lordgod # side: center
You finally see the shape of the whole thing: every copy you won, every brink you survived, was only the struggle of one square within a board already laid out. # speaker: Narrator # side: center
And outside the square, that hand still lingers. # speaker: You # portrait: player # emotion: combat # side: left
-> END
`,pn=`// 最终战 · 中幕（副本段落 2：圣人棋局收束）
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
`,gn=`// Final Battle · Upper Act (copy segment 1: box-structure revelation)
// Mounted: scenarios.ts → final.rift (next: 'converge')
// Carries: truth-chain stage 15 "box-universe structure revelation" — the Lord God / box is only the execution layer; outside the box is another box.
// Discipline: ① Lord God broadcasts flat, no defense; ② do not steal final_closure's "Sage's chess game" resolution (this piece only reveals structure, not who placed the pieces);
//       ③ portraits use only registered ids (player / lordgod / chu).
// A-05: mag threshold 20 / spi threshold 18 (reachable同期), each with an attribute-free equivalent exit (trade wounds for vision / geneCheck resonance); reward not hard-gated.
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

You step to the "outside" of the board. # speaker: Narrator # side: center
Looking back from here, the Lord God Space, every death-ground you walked, every copy you were thrown into and crawled out of — all of it is the contents of a single box. # speaker: Narrator # side: center
And that box has another box nested around it. # speaker: You # portrait: player # emotion: combat # side: left

* {magAttr >= 20} [【MAG≥20】Pry the视野 open with magic, see the box's layers]
    -> see
* [Reach bare-handed for the box wall, let its edges sear your palm]
    ~ damage(12)
    -> see
* {geneCheck() >= 3} [【GENE LOCK≥3】Don't look at the layers; let the gene lock resonate with the box wall's tremor]
    -> feel
* {spiAttr >= 18} [【SPI≥18】First don't touch; ask the Lord God where the box ends]
    -> ask

=== see ===
The box's layers unfold before your eyes: not just two. # speaker: Narrator # side: center
On every layer sits the same board; on every piece grows its own city, its own civilization, its own "ascension legend" — exactly like Shu Mountain's game. # speaker: Narrator # side: center
You are only one, in one of the squares. # speaker: You # portrait: player # emotion: combat # side: left
-> reveal

=== feel ===
You did not use your eyes. You pressed the gene lock's pulse against it, as if recognizing countless "selves" across countless boxes. # speaker: Narrator # side: center
They all wake at the same instant, in the same way. # speaker: Narrator # side: center
That was not given to you by the Lord God. The Lord God only handed it down. # speaker: You # portrait: player # emotion: combat # side: left
-> reveal

=== ask ===
You did not touch the box wall. You looked up, toward this layer's sky, and asked where the box ends. # speaker: Narrator # side: center
The sky did not answer. What answered was the ever-lit mark on your cuff — at this moment it turns toward a farther direction, like a compass finding a remoter north. # speaker: Narrator # side: center
-> reveal

=== reveal ===
~ setFlag("boxSeen")
~ award(0, 1)
The Lord God's broadcast picks up, flat as ever. # speaker: Narrator # side: center
"Query received: the tier and boundary of this space." # speaker: Lord God # portrait: lordgod # side: center
"Answer: this space is one layer of a nested structure. The existence of outer layers is confirmed; this space has no authority to query outer-layer permissions." # speaker: Lord God # portrait: lordgod # side: center # log: Truth chain stage 15 · box-universe structure revelation: the Lord God is only one layer's execution layer, box outside box
"This query does not affect mission judgment. Please continue." # speaker: Lord God # portrait: lordgod # side: center
It did not evade. It simply reported its own position once more — a pen, writing on one layer of paper. # speaker: Narrator # side: center
-> END
`,mn=`// 最终战 · 上幕（副本段落 1：盒子结构揭示）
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
`,fn=`// Ju-On · The Birth of Resentment (first encounter)
// A-05: spi threshold lowered from 58 to 15 (2nd copy, ~1300 pts cumulative, +3 levels reachable);
// added a gene-lock-gated equivalent exit; side-plot reward no longer held by a single attribute.
VAR geneLock = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Ju-On. The curse-house has locked onto you. Note — it grows from your deepest fear." # speaker: Lord God # portrait: lordgod # side: center
"…why did you come into my home?" A woman's voice drifts up from beneath the floor — gentle to the point of dread. # speaker: Kayako # portrait: kayako # emotion: angry # side: right

* {spiAttr >= 15} [【SPI≥15】Hold fear down with will, refuse to be led by the resentment]
    ~ setFlag("resisted")
    -> hold
* {geneLock >= 1} [【GENE LOCK OPEN】Let the cold edge in the brink finish hearing that sentence for you]
    ~ setFlag("resisted")
    -> hold
* [Let the resentment crawl into your skull; hard-memorize which way it spoke from]
    ~ damage(14)
    ~ setFlag("resisted")
    -> hold
* [Turn and bolt — get out of this room first]
    ~ damage(8)
    -> flee_house
* [Snarl a provocation, force it to show itself]
    ~ damage(12)
    -> provoke

=== hold ===
~ award(0, 1)
You clench your reason tight; the resentment recedes like a tide, an inch at a time. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: you held onto yourself within the curse — Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== flee_house ===
You burst through the paper door into the rain; behind you trails an infant's whimper. You survived — but the sound has remembered you. # speaker: Narrator # side: center # ending: survive
-> END

=== provoke ===
Black hair spills from the ceiling and winds around your ankle. You tear free, already cut in several places — now it has truly set its eyes on you. # speaker: Narrator # side: center # ending: survive
-> END
`,vn=`// 咒怨 · 怨念的开端（副本首遇）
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
`,yn=`// Jurassic Park · The Island's Truth (first encounter)
// A-05: int 62→18 (5th copy, ~3900 pts cumulative, +6 levels on one attr reachable); added an attribute-free "trade wounds for vision" path;
// side-plot reward now issued uniformly at the track node, no longer held by an attribute.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Jurassic Park. The gene company's creations have slipped their leash. Main mission: destroy the control room and evacuate. Note — they hunt in packs." # speaker: Lord God # portrait: lordgod # side: center
"Welcome to Jurassic Park… warning: predators have breached the outer fence." Through the static, a screech tears the night. # speaker: Park Broadcast # side: right

* {intAttr >= 18} [【INT≥18】Read the raptor pack's movements from the surveillance]
    ~ setFlag("mapped")
    -> track
* [Climb the dead watchtower, count the beasts' footwork with your own eyes]
    ~ damage(12)
    ~ setFlag("mapped")
    -> track
* [Grab the iron bar and meet them head-on]
    ~ damage(10)
    -> melee
* [Dive into the jeep and floor it]
    ~ damage(6)
    -> drive

=== track ===
~ award(0, 1)
You sketch the kill formation from the feed and find the gap before the pack can close its ring. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== melee ===
Iron bar meets claw; you break out of the encirclement covered in blood — and thoroughly enrage the pack. # speaker: Narrator # side: center # ending: survive
-> END

=== drive ===
The jeep flips the guardrail and tumbles down the slope. You're battered and filthy, but you've temporarily shaken your pursuers. # speaker: Narrator # side: center # ending: survive
-> END
`,bn=`// 侏罗纪公园 · 岛屿的真相（副本首遇）
// A-05：int 62→18（第 5 副本累计约 3900 点，单维 +6 级可达）；另设无门槛的「以伤换视野」通路，
// 支线奖励改由 track 结点统一发放，不再被属性独占。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：侏罗纪公园。基因公司的造物已脱离控制。主线：摧毁主控室并撤离。注意——它们靠群体狩猎。」 # speaker: 主神 # portrait: lordgod # side: center
"欢迎来到侏罗纪公园……警告：捕食者已突破外围围栏。"电流杂音里，一声嘶鸣刺破夜色。 # speaker: 公园广播 # side: right

* {intAttr >= 18} [【智力≥18】从监控推断迅猛龙群动向]
    ~ setFlag("mapped")
    -> track
* [爬上断电的瞭望塔，用眼睛把兽群的走位数完]
    ~ damage(12)
    ~ setFlag("mapped")
    -> track
* [抄起铁棍，正面迎敌]
    ~ damage(10)
    -> melee
* [躲进吉普车，猛踩油门]
    ~ damage(6)
    -> drive

=== track ===
~ award(0, 1)
你在监控里画出猎杀阵型，抢在兽群合围前找到缺口。 # speaker: 你 # portrait: player # emotion: combat # side: left
主神记录：支线剧情 +1。 # speaker: 主神 # portrait: lordgod # side: center # ending: survive
-> END

=== melee ===
铁棍与利爪交击，你浑身是血地杀出重围，却也彻底激怒了兽群。 # speaker: 旁白 # side: center # ending: survive
-> END

=== drive ===
吉普车撞翻护栏冲下山坡，你灰头土脸，但暂时甩开了追兵。 # speaker: 旁白 # side: center # ending: survive
-> END
`,Cn=`// The Lord of the Rings · Rivendell (first encounter / prelude to team battle)
// Mounted: scenarios.ts → lotr.shrine. World slice: Middle-earth · the Rift of Doom (WORLDBIBLE §3 / TEAM_MOVIE tianshen)
// Constraint: establish the uncanny dissonance of a high-magic battlefield "inside a movie", then let the Tianshen Team's presence tear the mood open; do not defeat the Tianshen Team here.
// A-05: spi 60→23 (10th copy, ~8500 pts cumulative, +11 levels on one attr reachable); added gene-lock gating and a "trade wounds for erosion" equivalent exit.
// A-07: cleaned up unused intAttr and gainAttr declarations.
VAR geneLock = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: The Lord of the Rings. Middle-earth, the Rift of Doom. Escort the Ring to its destruction, and note — the Tianshen Team was dropped in the same window; they are公认 the strongest." # speaker: Lord God # portrait: lordgod # side: center
The elven lamps sway over the river valley as Lord Elrond entrusts the Ring's fate to you. Yet a "non-Middle-earth" presence is closing in: its formation is too neat, not like Middle-earth's warriors. # speaker: Narrator # side: center

* {spiAttr >= 23} [【SPI≥23】Shield the Ring with your mind, crush the gnawing urge to claim it]
    ~ setFlag("lotr_shielded")
    -> ward
* {geneLock >= 2} [【GENE LOCK≥2】Catch the Ring's whisper with the blankness honed in the brink]
    ~ setFlag("lotr_shielded")
    -> ward
* [Clutch the Ring in your palm, let it bite you first]
    ~ damage(16)
    ~ setFlag("lotr_shielded")
    -> ward
* [Study the inscription; first learn the unmaking incantation]
    ~ damage(4)
    -> lore
* [Face that presence directly; first count how many of them there are]
    ~ setFlag("lotr_sized")
    -> face

=== ward ===
~ award(0, 1)
You press the Ring's gravity into your heart, and see the shape of that presence: five figures ring you in, the foremost standing with hands behind his back, as if measuring your odds of winning. Lord God records: Side-plot +1. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== lore ===
The ancient script assembles the unmaking incantation in your mind — yet that presence, following your chanting, has found your position too. # speaker: Narrator # side: center # ending: survive
-> END

=== face ===
You look up to meet that gaze. It hides its killing intent without hurry — like a hunter confirming prey, not a warrior seeking a fight. # speaker: Narrator # side: center # ending: survive
-> END
`,wn=`// 魔戒 · 瑞文戴尔（副本首遇 / 团战前奏）
// 挂载：scenarios.ts → lotr.shrine。世界观切片：中土·末日裂隙（WORLDBIBLE §3 / TEAM_MOVIE tianshen）
// 约束：建立"这是电影世界"的高魔战场违和感，再让天神队的存在撕开氛围；不得在此击败天神队。
// A-05：spi 60→23（第 10 副本累计约 8500 点，单维 +11 级可达）；另设基因锁门控与「以伤扛侵蚀」两条等价出口。
// A-07：清理未使用的 intAttr 与 gainAttr 声明。
VAR geneLock = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：魔戒。中土，末日裂隙。护送魔戒销毁，并注意——同期投放的天神队，公认最强。」 # speaker: 主神 # portrait: lordgod # side: center
精灵的灯火在河谷摇曳，爱隆王将魔戒的宿命交予你。可一股"非中洲"的强大气息正悄然逼近：它的站位太整齐，不像中土的武士。 # speaker: 旁白 # side: center

* {spiAttr >= 23} [【精神≥23】以心神共鸣护住魔戒，压下被侵蚀的渴望]
    ~ setFlag("lotr_shielded")
    -> ward
* {geneLock >= 2} [【基因锁≥2】用绝境里练出的那份空白，接住魔戒的低语]
    ~ setFlag("lotr_shielded")
    -> ward
* [把魔戒攥进掌心，让它先啃你一口再说]
    ~ damage(16)
    ~ setFlag("lotr_shielded")
    -> ward
* [研读铭文，先搞清销毁咒文]
    ~ damage(4)
    -> lore
* [直面那股气息，先看清它有多少人]
    ~ setFlag("lotr_sized")
    -> face

=== ward ===
~ award(0, 1)
你把魔戒的引力压进心底，也看清了那股气息的轮廓：五道身影环峙，最前的那人负手而立，像在丈量你的胜率。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== lore ===
古文字在脑中拼出销毁的咒文，可那股气息也循着你的诵念，找到了你的位置。 # speaker: 旁白 # side: center # ending: survive
-> END

=== face ===
你抬头迎向那道视线。它毫不掩饰杀意，却也不急——像猎人确认猎物，而非战士求战。 # speaker: 旁白 # side: center # ending: survive
-> END
`,Sn=`// The Mummy · The Contract of the Dead (first encounter)
// A-05: spi 60→19 (6th copy, ~4750 pts cumulative, +7 levels on one attr reachable);
// side-plot exit also opens an attribute-free "gamble with greed" path; the attribute is merely the more dignified road.
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: The Mummy. The dead city wakes beneath the yellow sands. Main mission: take the golden mask and survive. Note — greed awakens the tomb guardian." # speaker: Lord God # portrait: lordgod # side: center
"Whoever touches the mask shall repay the duty of the tomb with their soul… are you ready?" Sand coalesces into a human shape, blocking the door. # speaker: Tomb Guardian # emotion: angry # side: right

* {spiAttr >= 19} [【SPI≥19】Soothe the remnant with a soul unburdened by greed]
    ~ setFlag("soothed")
    -> calm
* [Reach into the sand puppet's chest, let it read what you want]
    ~ damage(14)
    ~ setFlag("soothed")
    -> calm
* [Split the sand puppet and force your way into the burial chamber]
    ~ damage(12)
    -> break_in
* [Whisper the stolen incantation under your breath]
    ~ damage(8)
    -> chant

=== calm ===
~ award(0, 1)
You meet the remnant's hollow eye-sockets with a gaze free of all greed, and it slowly withdraws. # speaker: You # portrait: player # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== break_in ===
The sand puppet shatters — yet from deep in the chamber comes the tread of something far older: the tomb guardian has woken. # speaker: Narrator # side: center # ending: survive
-> END

=== chant ===
The incantation echoes through the burial chamber; the golden mask trembles faintly. You do not understand what you are chanting, but something does. # speaker: Narrator # side: center # ending: survive
-> END
`,En=`// 神鬼传奇 · 亡灵的契约（副本首遇）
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
`,kn=`// Resident Evil 2 · Burning Raccoon City (first encounter / opening)
// Mounted: scenarios.ts → re2.street. World slice: burning Raccoon City (WORLDBIBLE §3)
// A-05: agi 60→20 (7th copy, ~5650 pts cumulative, +8 levels on one attr reachable); side-plot exit also opens an attribute-free "trade wounds for district map" path.
VAR agiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Resident Evil 2. Raccoon City collapses in a sea of fire. Main mission: retrieve the G-virus sample and evacuate. Failure — erased." # speaker: Lord God # portrait: lordgod # side: center
Shreds of paper and ash swirl in the heat; the sound of heavy footsteps crushing the pavement draws nearer — something is "tracking" anyone in uniform. # speaker: Narrator # side: center

* {agiAttr >= 20} [【AGI≥20】Stalk along the ruins' shadows, map the block before the horde closes]
    ~ setFlag("re2_scouted")
    -> scout
* [Cross the block over the roof of a burning bus, rather be scorched than detour]
    ~ damage(12)
    ~ setFlag("re2_scouted")
    -> scout
* [Slip into an intact convenience store, scavenge for supplies]
    ~ damage(6)
    ~ setFlag("re2_supplies")
    -> store
* [Follow the beacon toward the precinct, head straight for the police station]
    ~ damage(10)
    -> push_pd

=== scout ===
~ award(0, 1)
You hug the toppled bus and see three ways out of the city before the horde closes — all of them converging on the precinct. Lord God records: Side-plot +1. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== store ===
The shelves were long stripped, but you still find half a box of dry bandages and a car key. You note which armored car the key fits — it may come in handy on the way out. # speaker: Narrator # side: center # ending: survive
-> END

=== push_pd ===
You charge the precinct against the flow, firelight chasing your back. You hit the inward-facing barricade sooner than planned. # speaker: Narrator # side: center # ending: survive
-> END
`,_n=`// 生化危机2 · 燃烧的浣熊市（副本首遇 / 开场）
// 挂载：scenarios.ts → re2.street。世界观切片：燃烧的浣熊市（WORLDBIBLE §3）
// A-05：agi 60→20（第 7 副本累计约 5650 点，单维 +8 级可达）；支线出口另开无门槛的「以伤换街区图」通路。
VAR agiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：生化危机2。浣熊市在火海中崩塌。主线任务：取得 G 病毒样本并撤离。失败——抹杀。」 # speaker: 主神 # portrait: lordgod # side: center
碎纸与灰烬在热浪里打旋，远处重型脚步踏碎路面的声音越来越近——有什么东西在"追踪"穿制服的人。 # speaker: 旁白 # side: center

* {agiAttr >= 20} [【敏捷≥20】贴着废墟阴影潜行，抢在尸群合拢前摸清街区]
    ~ setFlag("re2_scouted")
    -> scout
* [从燃烧的巴士顶上横穿街区，宁可被燎也不绕路]
    ~ damage(12)
    ~ setFlag("re2_scouted")
    -> scout
* [钻进一间尚完好的便利店，翻找可用物资]
    ~ damage(6)
    ~ setFlag("re2_supplies")
    -> store
* [循着警局的信标方向，直奔警察局]
    ~ damage(10)
    -> push_pd

=== scout ===
~ award(0, 1)
你贴着倒塌的巴士挪动，在尸群合拢前看清了三条出城的路——它们最终都汇向警察局的方向。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== store ===
货架早被洗劫一空，但你还是摸到了半盒没受潮的绷带和一把汽车钥匙。你记下了钥匙对应的那辆装甲车——或许撤离时用得上。 # speaker: 旁白 # side: center # ending: survive
-> END

=== push_pd ===
你逆着人流冲向警局，火光在背后追。你比计划更早撞上了那道朝内架起的街垒。 # speaker: 旁白 # side: center # ending: survive
-> END
`,An=`// Resident Evil · Whispers of the Test Subject (first encounter / prologue forced clear)
// A-05: threshold per "base six-attr 12 / 120 reward points per level" — first copy grants 500 points, int 14 = +2 levels, genuinely reachable.
// Side-plot exit no longer gated by attributes alone: an attribute-free "trade wounds for intel" path also grants award(0,1).
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Copy loaded: Resident Evil. Umbrella's creations are waking. Remember — the virus amplifies the beast within." # speaker: Lord God # portrait: lordgod # side: center
"The T-virus doesn't just rewrite the body… it drowns every other urge beneath the infected's hunger to feed. Don't become one of them." # speaker: Researcher's Log # side: right

* {intAttr >= 14} [【INT≥14】Calmly analyze the viral mechanism and plan an exit]
    ~ setFlag("analysed")
    ~ gainAttr("int", 2)
    -> plan
* [Press against the still-sparking terminal and read by force, letting the arcs sear your hands]
    ~ damage(12)
    ~ setFlag("analysed")
    -> plan
* [Burn the lab down to cut off pursuit]
    ~ damage(10)
    -> burn
* [Greedily scavenge, grabbing an extra sample]
    ~ damage(6)
    ~ setFlag("greedy")
    -> grab

=== plan ===
~ award(0, 1)
Using the terminal, you deduce the Tyrant's patrol rhythm; the escape route snaps into focus in your mind. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== burn ===
Flames swallow the lab bench — and rouse something deeper from its hibernation pod. You flee for your life as metal tears apart behind you. # speaker: Narrator # side: center # ending: survive
-> END

=== grab ===
You grab an extra sample, but hesitate half a beat too long — at the end of the corridor, something tall opens its eyes. # speaker: Narrator # side: center # ending: survive
-> END
`,Tn=`// 生化危机 · 实验体的低语（副本首遇 / 序章强制首通）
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
`,Nn=`// Shu Mountain · The Second Leap (copy segment 7: after the chess-guardian scatters)
// Mounted: scenarios.ts → shushan.leap (this encounter's next: 'prep' → teamwar)
// Carries: truth-chain stage 14 "the Second Leap" — the wish permission is a tool left by the Sage when placing pieces; the Lord God is only the executor.
// Strict linkage with dbz's first leap: dbz_origin.ink already had the Lord God self-report "this facility holds execution rights only, not authorization";
//   this piece only answers the second half of that sentence — "who is the authorizer" — and must never overturn the first leap (clones are still produced by the Lord God's instance-industrial complex).
// Discipline: ① Lord God broadcasts without emotion, admits no fault, offers no excuse — it is the execution layer, and even when overstepped only reports its tier;
//       ② Chu Xuan keeps the expected-value tone, passes no moral judgment (his stance points R1/R2/R3 are exhausted elsewhere, this piece adds none);
//       ③ do not pre-spoil the final form (box nesting / qualifier资格 left to final's three acts);
//       ④ portraits use only registered ids (player / chu / lordgod).
// A-05: mag threshold 22 / spi threshold 20 (13th copy's cumulative income supports +10 levels on one attr), and each has an attribute-free equivalent exit
//       (trade wounds for reading / gene-lock resonance); attribute is by no means the only path; award(0,1) reachable on all three routes.
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

The guardian scatters the way it appeared — no scream, no debris, only from "being" back to "not being." # speaker: Narrator # side: center
The ground where it stood lights up, revealing what lies beneath: not stone, not earth, a square. # speaker: Narrator # side: center
A chessboard square. # speaker: Narrator # side: center
You look up. The sea of clouds withdraws; the entire cultivation world flattens before your eyes into one board — immortal peaks, sword-graves, stele forests, the square beneath your feet, all positions on the board. # speaker: Narrator # side: center
On the board are traces of placed pieces. Placed so long ago the pieces have grown their own cities, their own sects, their own ascension legends. # speaker: Narrator # side: center
But the hand that placed the pieces is not on the board. # speaker: You # portrait: player # emotion: combat # side: left

* {magAttr >= 22} [【MAG≥22】Send magic into that engraving, read where it came from]
    -> trace
* [Press bare-handed on the engraving, let it sear your palm in recoil]
    ~ damage(14)
    -> trace
* {geneCheck() >= 3} [【GENE LOCK≥3】Don't read it; let the gene lock resonate with it]
    -> resonate
* {spiAttr >= 20} [【SPI≥20】First don't touch the board; look up and ask the Lord God]
    -> ask

=== trace ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You recognize the engraving's trajectory. # speaker: You # portrait: player # emotion: combat # side: left
Not similar — the same. In that Dragon Balls facility, the permission mark of the wish device, its pen-stroke, its ending stroke, the hesitation in its connecting stroke — identical to this engraving on the board. # speaker: You # portrait: player # emotion: combat # side: left
Carved by the same hand. And that hand is not the Lord God's. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== resonate ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You did not reach out. You pressed the gene lock's pulse against it, like two strangers answering a password only they understand. # speaker: Narrator # side: center
The engraving answered. It knows this pulse — it has seen it too many times, seen countless "yous" on countless squares wake in the same way. # speaker: Narrator # side: center
That was not given to you by the Lord God. The Lord God only handed it down. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== ask ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You did not touch the board. You looked up, toward this layer's sky, and asked plainly: whose is this permission. # speaker: You # portrait: player # side: left
The sky did not answer. What answered was the ever-lit mark on your cuff — at this moment it turns toward another direction, like a compass finding its true north. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== broadcast ===
The dome's broadcast picks up, flat as ever. # speaker: Narrator # side: center
"Query received: ownership of reality-rewriting-level permission." # speaker: Lord God # portrait: lordgod # side: center
"Answer: the authorizer's tier is above this space. This space is the execution layer." # speaker: Lord God # portrait: lordgod # side: center # log: Truth chain stage 14 · Second Leap: wish permission belongs to the piece-placer, the Lord God is only the execution layer
"Supplement: that permission is a tool the piece-placer left on the board. This space holds the call log, not the ownership." # speaker: Lord God # portrait: lordgod # side: center
"This query does not affect mission judgment. Please continue." # speaker: Lord God # portrait: lordgod # side: center
It neither evaded nor excused. It reported its position clearly — like a machine asked for its model. # speaker: Narrator # side: center

You heard the first half of that sentence in the Dragon Balls facility: this facility holds execution rights only, not authorization. # speaker: Narrator # side: center
Then you thought it was evasion. Now you know it was self-description. # speaker: You # portrait: player # emotion: combat # side: left
The thing that erased your teammates, threw you into a dozen death-grounds, mass-poured out the clones — it is not the master of this board. It is a pen left at the board's edge. # speaker: Narrator # side: center
A pen holds no malice. That is far harder than malice: you cannot hate a pen, nor demand an account from one. # speaker: You # portrait: player # emotion: combat # side: left

Chu Xuan is half a step behind you, his gaze not on the board but beyond it. # speaker: Narrator # side: center
Then what needs disposing of is not it. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
Disposing of the execution layer has near-zero expected value. It follows the rules; swap in another pen and it writes just the same. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He stops the sentence there, without going on to "then who to dispose of." Not that he doesn't know — but that sentence isn't cheap enough to say yet. # speaker: Narrator # side: center

The board moves. # speaker: Narrator # side: center
Opposite the square beneath your feet, five pieces are placed anew — very lightly, like someone merely setting back what had been put away in the box. # speaker: Narrator # side: center
Once placed, five figures walk out of the light. Song Tian leads. The team you scattered with your own hands at the Rift of Doom — its file intact, not a step wrong, even the fold in its clothes in the original place. # speaker: Narrator # side: center
What you erased was that one time of theirs. In the hand that placed the pieces, there are many more times. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END
`,xn=`// 蜀山 · 第二跳（副本段落 7：棋局守卫溃散之后）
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
`,In=`// Starship Troopers · The Drop Zone (first encounter / prelude to team battle)
// Mounted: scenarios.ts → starship.drop. World slice: planet Klendathu · the bug swarm (WORLDBIBLE §3 / TEAM_MOVIE yinzhou)
// Constraint: Chu Xuan has not joined yet (he is recruited at this copy's clear), so no Chu Xuan perspective at opening; do not defeat the Yinzhou Team here.
// A-05: int 60→22 (9th copy, ~7700 pts cumulative, +10 levels on one attr reachable); side-plot exit also opens an attribute-free "trade wounds for the high ground" path.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Starship Troopers. Planet Klendathu, the bug tide like a black tsunami. Note — another cycle team was dropped in the same window." # speaker: Lord God # portrait: lordgod # side: center
The drop pod slams into crimson earth. This is a war film: gunpowder, steel helmets, tidy ranks. Yet your scanner catches another "cycle-team" energy signature — not written into this movie's script. # speaker: Narrator # side: center

* {intAttr >= 22} [【INT≥22】Take the ridge first, bring both the swarm and that team into your firing arc]
    ~ setFlag("starship_highground")
    -> ridge
* [Crawl the ridge under the bugs' acid, buy the firing arc with your blood]
    ~ damage(14)
    ~ setFlag("starship_highground")
    -> ridge
* [Follow the acid stench of the hive straight for the core]
    ~ damage(8)
    -> thrust
* [Hold your breath and observe; first confirm whether that team is friend or foe]
    ~ setFlag("starship_observed")
    -> watch

=== ridge ===
~ award(0, 1)
You seize the ridge before the bug tide and set up a crossfire. The energy signature in the distance stops too — it is assessing you, as you assess it. Lord God records: Side-plot +1. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== thrust ===
You tear through the swarm and drive straight for the nest, leaving that team behind for now. But you know it still watches you somewhere, coldly. # speaker: Narrator # side: center # ending: survive
-> END

=== watch ===
You crouch behind the rock through three scan cycles: that team is small in number, yet its formation is like a calculation — not characters from this film. A nameless hostility thickens the air. # speaker: Narrator # side: center # ending: survive
-> END
`,Pn=`// 星河战队 · 空降场（副本首遇 / 团战前奏）
// 挂载：scenarios.ts → starship.drop。世界观切片：克兰达夫行星·虫海（WORLDBIBLE §3 / TEAM_MOVIE yinzhou）
// 约束：楚轩尚未入队（他是本副本 recruitOnClear），开场不得出现楚轩视角；不得在此击败印洲队。
// A-05：int 60→22（第 9 副本累计约 7700 点，单维 +10 级可达）；支线出口另开无门槛的「以伤抢高地」通路。
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

「副本载入：星河战队。克兰达夫行星，虫潮如黑色海啸。注意——同期有另一支轮回队伍被投放。」 # speaker: 主神 # portrait: lordgod # side: center
登陆舱砸进猩红的土地。这是一部电影里的战争片：火药、钢盔、整齐的阵列。可你的探测器捕捉到另一股"轮回者"的能量签名——不在这部电影的剧本里。 # speaker: 旁白 # side: center

* {intAttr >= 22} [【智力≥22】先占住岩脊，把虫潮与那支队伍都纳入射界]
    ~ setFlag("starship_highground")
    -> ridge
* [顶着虫群的酸液爬上岩脊，用血把射界买下来]
    ~ damage(14)
    ~ setFlag("starship_highground")
    -> ridge
* [循着虫巢的酸腥味，直插核心]
    ~ damage(8)
    -> thrust
* [屏息观察，先确认那支队伍是敌是友]
    ~ setFlag("starship_observed")
    -> watch

=== ridge ===
~ award(0, 1)
你抢在虫潮前占住岩脊，架起交叉火力。远处那股能量签名也停下了——它在评估你，正如你在评估它。主神记录：支线剧情 +1。 # speaker: 你 # portrait: player # emotion: combat # side: left # ending: survive
-> END

=== thrust ===
你撕开虫群径直突向巢穴，把那支队伍暂时甩在身后。但你知道，它还在某处冷冷地注视着你。 # speaker: 旁白 # side: center # ending: survive
-> END

=== watch ===
你伏在岩后数完三轮扫描：那支队伍成员不多，站位却像经过推演——不是这部电影里的角色。空气里多了一种说不清的敌意。 # speaker: 旁白 # side: center # ending: survive
-> END
`,On=`// Prologue arc — the Lord God's space, revisited three times (the whisper of the heart demon)
// Structure per STORYLINE.md §1 "Act I Survive → Act II Outwit Others → Act III Defeat Yourself"
// Maps 1:1 to src/data/story.ts STORY.act1_intro / act2_intro / act3_intro (ink-first, STORY fallback).
// This file only sets the "tone of each act" — no copy-specific plot; copy text lives in src/story/<copyid>.ink.
// Refactor (S-04/S-05): the three act preludes converge to prelude_end; cycles>=3 veterans hear the samsara echo first.

VAR geneLock = 0
VAR playerName = "Reincarnator"
VAR spiAttr = 0
VAR cycles = 0
// clears = number of cleared copies. inkBridge does not yet inject this var; defaults to 0,
// act-routing degrades gracefully to "by gene-lock tier" — both paths match ACTS.expect ranges, no break.
VAR clears = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Anomalous mental fluctuation detected… {playerName}, the thing within you is awakening." # speaker: Lord God # portrait: lordgod # side: center

// —— Route by act: three mutually exclusive paths; each return visit, you hear the same voice at a different volume ——
{
    - clears >= 10 || geneLock >= 4:
        -> act3_prelude
    - clears >= 6 || geneLock >= 2:
        -> act2_prelude
    - else:
        -> act1_prelude
}

// ============ Act I · Survival: Stay Alive ============
=== act1_prelude ===
~ setFlag("actOnePrologue")
"Mission dispatched. Cost disclosed. Do not ask." # speaker: Lord God # portrait: lordgod # side: center
The plaza is so empty you can hear your own heartbeat. No one tells you the rules, because the rules never asked for your consent. # speaker: Narrator # side: center
-> prelude_end

// ============ Act II · Team Battle: Outwit Others ============
=== act2_prelude ===
~ setFlag("actTwoPrologue")
"Team rating updated. Current win-rate band: acceptable. Resource share: recoverable." # speaker: Lord God # portrait: lordgod # side: center
You have gone from expendable to asset. It is a promotion, and another kind of humiliation — what you must kill next is no longer a monster. # speaker: Narrator # side: center
-> prelude_end

// ============ Act III · Endgame: Defeat Yourself ============
=== act3_prelude ===
~ setFlag("actThreePrologue")
"No main objective for this dispatch. Go meet yourselves." # speaker: Lord God # portrait: lordgod # side: center
A second reflection surfaces on the orb's surface. It lags half a beat behind you — as if waiting for you to move first. # speaker: Narrator # side: center
-> prelude_end

// ============ Confluence: shared tail of the three act preludes ============
// The three act preludes converge here before entering the heart-demon arc.
// cycles>=3 veterans (approaching the samsara threshold, see STORYLINE.md §3.1 / §3.4) hear a layer of "echo" first —
// a foreshadowing of the samsara ending; atmosphere only, not in the §3 main judgment chain (like §3.5 heart-demon boost: off by default, does not pollute the main line).
=== prelude_end ===
{
    - cycles >= 3:
        -> samsara_echo
    - else:
        -> heart_demon
}

// ============ Echo of the Reincarnator (cycles>=3 only · heart-demon exclusive choice) ============
=== samsara_echo ===
"…You came back again." # speaker: Heart Demon # side: right # emotion: calm
"Third time. The Lord God neither erased you nor let you go. You are stuck in 'almost' — like a save file that won't delete." # speaker: Heart Demon # side: right # emotion: calm

* ["This time will be different."]
    ~ setFlag("samsaraResolve")
    -> heart_demon
* ["…Maybe it won't."]
    ~ setFlag("samsaraDoubt")
    -> heart_demon

// ============ Confluence: the whisper of the heart demon (water level rises with the act) ============
=== heart_demon ===
"Abandon them. You could have survived alone. Join me, and you will be weak no longer." # speaker: Heart Demon # side: right # emotion: angry

* [Face the heart demon, answer it head-on] -> face
* {clears >= 10 || geneLock >= 4} [【Act III】Call it by its name]
    ~ setFlag("heartDemonNamed")
    -> name_it
* [Turn and flee, pretend nothing happened]
    ~ setFlag("feared")
    -> flee

=== face ===
I admit my fear, but I will not use my companions as bargaining chips. # speaker: You # portrait: player # emotion: combat # side: left

* {geneLock >= 3} [【Gene Lock ≥3】Crush the heart demon with the force of breakthrough]
    ~ setFlag("awakened")
    ~ gainAttr("spi", 4)
    -> ascend
* [Hold on by sheer will, press it back into the abyss]
    ~ gainAttr("spi", 1)
    -> endure

=== ascend ===
~ award(0, 1)
The heart demon shatters in the radiance of the Gene Lock. For the first time you touch a realm above "self" — not power, but the weight of choice. # speaker: Narrator # side: center
Lord God records in silence: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== endure ===
The heart demon retreats into the shadows with a low laugh. You survived, but it remembered your fracture — next time, it will be louder. # speaker: Narrator # side: center # ending: survive
-> END

=== flee ===
You turn your back. Behind you, your teammates' gazes quietly cool. The price of survival is something dearer. # speaker: Narrator # side: center # ending: survive
-> END

// —— Act III exclusive: mirror choice (echoes the Act III opening copy "defeat yourself") ——
=== name_it ===
(I know who you are now. You are not something else — you are the half of me I saved.) # speaker: You # portrait: player # emotion: combat # side: left

* [Accept it, and bring it into the copy]
    ~ setFlag("mirrorAccepted")
    ~ gainAttr("spi", 3)
    -> accept_mirror
* [Deny it, lock it back away]
    ~ setFlag("mirrorDenied")
    -> deny_mirror

=== accept_mirror ===
~ award(0, 1)
You did not defeat it; you merely invited it in through the door. # speaker: Narrator # side: center
The threshold of Act III is right here — those who can defeat themselves were never the ones who deny themselves. # speaker: Narrator # side: center # ending: survive
-> END

=== deny_mirror ===
You press it back into the depths; the sound of the lock clicking shut is crisp and hollow. # speaker: Narrator # side: center
It did not resist — because it knows that next time, without it ever speaking, you will come. # speaker: Narrator # side: center # ending: survive
-> END
`,Fn=`// 开场弧光 —— 主神空间的三次回访（心魔的低语）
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
`,Rn=`// Transformers · AllSpark Resonance (copy segment 6)
// Mounted: scenarios.ts → transformers.resonance (this encounter's next: 'prep' → teamwar)
// Carries: C6 fallback reveal (chuTruthKnown must be set) + R2 accept/confront choice (chuConfronted / chuShielded / chuReported / no stance)
// flag strings correspond one-to-one with CHU_CLUE_FLAGS in src/data/story.ts; do not invent literals.
// Constraint: C6 written as a system broadcast, not broken by narration; all four choices carry no moral-judgment wording;
//       "do nothing" is a valid option, no punishing text (consequences borne by the mechanics).
//       demon/clone portraits not yet produced (NEEDS_ART A-06); that one in the mirror uniformly uses chu portrait + red-tint narration as transition.
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

The AllSpark lit up. # speaker: Narrator # side: center
Not a burning light — a reading light. Tens of thousands of mirrors on the dome turn at once, like tens of thousands of eyes focusing together, all on one direction. # speaker: Narrator # side: center
The light falls on Chu Xuan. In the same instant, at the hall's other end, that Chu Xuan with red under his eyes is also caught in the same beam. # speaker: Narrator # side: center
The two beams are identical in shape. Even the angle at which they raise a hand to block the light is within half a degree. # speaker: You # portrait: player # emotion: combat # side: left

~ setFlag("chuTruthKnown")

"Duplicate instance detected." # speaker: Lord God # portrait: lordgod # side: center # log: AllSpark resonance: Lord God broadcasts "duplicate instance detected"
"Instance A: Zhongzhou Team · Chu Xuan. Instance B: Demon Team · Chu Xuan." # speaker: Lord God # portrait: lordgod # side: center
"Casting templates share a single origin. Behavioral divergence rate: 0.4%." # speaker: Lord God # portrait: lordgod # side: center
"Archived. Continue execution." # speaker: Lord God # portrait: lordgod # side: center
The broadcast ended. It explained nothing, paused for nothing — this time it did not. # speaker: Narrator # side: center

The mirror hall quiets. Chu Xuan lowers the hand blocking the light, first glances at that other self across the way, then at you. # speaker: Narrator # side: center
The data is not wrong. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You now have four ways to handle this. I ranked them by expected value; if you want, I can read them top to bottom. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He neither denied nor excused. He was counting. That can show he is not human, or it can merely show — he has always been this way. # speaker: You # portrait: player # side: left

* ["Then where do you rank yourself?" — ask it to his face]
    -> confront
* [Ask nothing; turn and gather the team in front of him]
    -> shield
* [Look up and report this line to the Lord God]
    -> report
* [Neither take his bait nor turn back]
    -> abstain

=== confront ===
~ setFlag("chuConfronted")
Where do I rank myself. # speaker: You # portrait: player # emotion: combat # side: left
He answered without the slightest hesitation, as if it had long been calculated and set there for you to come take. # speaker: Narrator # side: center
Third. My expected value of staying exceeds the value of disposing of me, provided your judgment does not decline. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
The day it drops below that, I will walk off on my own. That line is in the table too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You learned his algorithm, and your place within it. Neither is much comfort, but both are true. # speaker: Narrator # side: center # ending: survive
-> END

=== shield ===
~ setFlag("chuShielded")
You did not take that sentence. You simply stepped forward two paces, standing between him and the mirror hall, blocking the team's line of sight along with it. # speaker: Narrator # side: center
This position shields nothing. Everyone heard the broadcast; everyone saw the mirrors. # speaker: Narrator # side: center
He paused two seconds behind you — longer than any of his usual pauses. # speaker: Narrator # side: center
This stance does not raise survival rate. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You did not turn back. Some things are done not to raise survival rate. # speaker: You # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
You look up and report that line to the dome: a duplicate instance exists within the Zhongzhou Team's roster; request registration. # speaker: You # portrait: player # side: left
"Received. Supplementary entry complete. Assisting registration, settled once." # speaker: Lord God # portrait: lordgod # side: center # log: Lord God accepts the registration, one-time reward-point settlement
The reward-point credit chime is very short. Short like someone pressing something into your hand and walking away. # speaker: Narrator # side: center
Chu Xuan watches the dome and only收回 his gaze after the chime ends. # speaker: Narrator # side: center
Rational. In your position, I would report this line too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
You did not take his bait. # speaker: Narrator # side: center
The light in the mirror hall recedes, back into the AllSpark. That Chu Xuan across the way recedes too, back behind the mirror, still watching you as he goes. # speaker: Narrator # side: center
Footsteps behind you keep pace — neither fast nor slow, the same rhythm as every evacuation before. # speaker: Narrator # side: center
The Demon Team still arrays at the city's heart. The truth can wait there — it isn't going to walk off on its own. # speaker: Narrator # side: center # ending: survive
-> END
`,Ln=`// 变形金刚 · 火种源共鸣（副本段落 6）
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
`,Wn=`// Transformers · The Descent (copy segment 1 / opening: the Lord God gives no main mission for the first time)
// Mounted: scenarios.ts → transformers.arrive. World slice: the Foundry City (WORLDBIBLE §3, line 11)
// Constraint: before C6, narration must not break Chu Xuan's identity; this piece only does "double meaning" — everything seen can be explained as him merely being cold-blooded.
//       demon/clone portraits not yet produced (NEEDS_ART A-06); mirrors uniformly transition via "red-tint" narration, using only registered portraits.
// A-05: int threshold 24 (11th copy, ~9700 pts cumulative, +12 levels on one attr reachable); added an attribute-free "trade wounds for reading" equivalent exit.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Transformers." # speaker: Lord God # portrait: lordgod # side: center
"Main mission —" # speaker: Lord God # portrait: lordgod # side: center
The broadcast halts there. Not a dropped line — a pause. You have never heard the Lord God pause. # speaker: Narrator # side: center
"…go and meet yourselves. Failure — erasure." # speaker: Lord God # portrait: lordgod # side: center
The metal city spreads beneath your feet, all the way to the horizon's end. No sign of growth, no weathering cracks; every building clean as fresh from the mold. # speaker: Narrator # side: center
Usually by now there would be a line of cold conditions: survive until a time, destroy something, escort someone. This time there is nothing. That column on the assignment card is blank. # speaker: Narrator # side: center

* {intAttr >= 24} [【INT≥24】Crouch and read the fine line at the wall's base]
    -> cast
* [Tear off a lump of furnace slag bare-handed, let it brand a reading into your palm]
    ~ damage(12)
    -> cast
* [Press your ear to the ground, listen to the city's rhythm]
    ~ setFlag("tf_heard_pulse")
    -> pulse
* [Don't look at the city; look at the people first — count the squad, confirm every face]
    -> roster

=== cast ===
~ setFlag("tf_read_city")
~ award(0, 1)
The fine line at the wall's base is a mold-parting line. Every street's mold-parting line is at the same height, the same angle, the same burr direction. # speaker: You # portrait: player # emotion: combat # side: left
This city was not built — it was poured. One mold, pressed tens of thousands of times. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== pulse ===
The ground is trembling. Not the irregular shake of an aftershock, but a rhythm — one beat, pause, one beat, pause, precise enough to set your teeth on edge. # speaker: Narrator # side: center
Like a heartbeat, but a heartbeat would not be this exact. # speaker: You # portrait: player # side: left

* [Keep listening, count the intervals out]
    -> pulse_deep
* [Stand and stop listening]
    -> pulse_stop

=== pulse_deep ===
You only understood what you were counting at the forty-seventh beat: it is the casting tempo. With every beat, beneath this city, a new batch of things is filled, cooled, awakened. # speaker: You # portrait: player # emotion: combat # side: left
The interval of their birth is as neat as the difference between them. # speaker: Narrator # side: center # ending: survive
-> END

=== pulse_stop ===
You pull your ear off the ground, the regular aftershock still lingering in your palm. Once something is heard clearly, you cannot pretend you didn't; so you choose to hear only half. # speaker: Narrator # side: center # ending: survive
-> END

=== roster ===
You turn to count heads. One face, one face, one face — all present, all the ones you know. # speaker: You # portrait: player # side: left
You do this at every copy's opening; never thought it meant anything special. Today it takes a little longer than usual. # speaker: Narrator # side: center

* [Linger half a second on Chu Xuan]
    -> roster_chu
* [Don't linger on anyone]
    -> roster_plain

=== roster_chu ===
He notices, turns to look at you — in his eyes no discomfort at being scrutinized, and nothing else either. # speaker: Narrator # side: center
The count is necessary. Headcount decides fire distribution; fire distribution decides casualty expectation. That's what you meant, right? # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He is not wrong. He is never wrong. # speaker: You # portrait: player # side: left # ending: survive
-> END

=== roster_plain ===
All present. You wave a hand; the squad spreads into an advance formation. No one asks what to do this time — because no one knows. # speaker: Narrator # side: center # ending: survive
-> END
`,Dn=`// 变形金刚 · 降临（副本段落 1 / 开场：主神首次不给主线目标）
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
`;class Vn{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:null,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:null;this.sourceFilename=e,this.pluginNames=t,this.countAllVisits=n,this.errorHandler=r,this.fileHandler=s}}class Gn{constructor(e,t,n){this.length=e,this.debugMetadata=t,this.text=n}}var fe;(function(l){l[l.Author=0]="Author",l[l.Warning=1]="Warning",l[l.Error=2]="Error"})(fe||(fe={}));class Bn{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;this.identifier=e,this.isByReference=t,this.isDivertTarget=n}get typeName(){return"Argument"}}function p(l,e){return l instanceof e?Pt(l):null}function x(l,e){if(l instanceof e)return Pt(l);throw new Error(`${l} is not of type ${e}`)}function et(l){return l.hasValidName&&l.name?l:null}function dt(l){return l===void 0?null:l}function Tt(l){return typeof l=="object"&&typeof l.Equals=="function"}function Pt(l,e){return l}function ft(l){return l!=null}class G{constructor(){var e=this;this._alreadyHadError=!1,this._alreadyHadWarning=!1,this._debugMetadata=null,this._runtimeObject=null,this.content=[],this.parent=null,this.GetType=()=>this.typeName,this.AddContent=t=>{this.content===null&&(this.content=[]);const n=Array.isArray(t)?t:[t];for(const r of n)r.hasOwnProperty("parent")&&(r.parent=this),this.content.push(r);return Array.isArray(t)?void 0:t},this.InsertContent=(t,n)=>(this.content===null&&(this.content=[]),n.parent=this,this.content.splice(t,0,n),n),this.Find=t=>function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,r=p(e,t);if(r!==null&&(n===null||n(r)===!0))return r;if(e.content===null)return null;for(const s of e.content){let a=s.Find&&s.Find(t)(n);if(a)return a}return null},this.FindAll=t=>(n,r)=>{const s=Array.isArray(r)?r:[],a=p(this,t);if(a===null||n&&n(a)!==!0||s.push(a),this.content===null)return[];for(const i of this.content)i.FindAll&&i.FindAll(t)(n,s);return s},this.Warning=function(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;e.Error(t,n,!0)}}get debugMetadata(){return this._debugMetadata===null&&this.parent?this.parent.debugMetadata:this._debugMetadata}set debugMetadata(e){this._debugMetadata=e}get hasOwnDebugMetadata(){return!!this.debugMetadata}get typeName(){return"ParsedObject"}get story(){let e=this;for(;e.parent;)e=e.parent;return e}get runtimeObject(){return this._runtimeObject||(this._runtimeObject=this.GenerateRuntimeObject(),this._runtimeObject&&(this._runtimeObject.debugMetadata=this.debugMetadata)),this._runtimeObject}set runtimeObject(e){this._runtimeObject=e}get runtimePath(){if(!this.runtimeObject.path)throw new Error;return this.runtimeObject.path}get containerForCounting(){return this.runtimeObject}get ancestry(){let e=[],t=this.parent;for(;t;)e.push(t),t=t.parent;return e=e.reverse(),e}ResolveReferences(e){if(this.content!==null)for(const t of this.content)t.ResolveReferences(e)}Error(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(t===null&&(t=this),!(t._alreadyHadError&&!n||t._alreadyHadWarning&&n)){if(!this.parent)throw new Error(`No parent object to send error to: ${e}`);this.parent.Error(e,t,n),n?t._alreadyHadWarning=!0:t._alreadyHadError=!0}}}class rt extends G{constructor(e){super(),this.warningMessage=e,this.GenerateRuntimeObject=()=>(this.Warning(this.warningMessage),null)}get typeName(){return"AuthorWarning"}}let R=class Ee{constructor(){if(this._components=[],this._componentsString=null,this._isRelative=!1,typeof arguments[0]=="string"){let e=arguments[0];this.componentsString=e}else if(arguments[0]instanceof Ee.Component&&arguments[1]instanceof Ee){let e=arguments[0],t=arguments[1];this._components.push(e),this._components=this._components.concat(t._components)}else if(arguments[0]instanceof Array){let e=arguments[0],t=!!arguments[1];this._components=this._components.concat(e),this._isRelative=t}}get isRelative(){return this._isRelative}get componentCount(){return this._components.length}get head(){return this._components.length>0?this._components[0]:null}get tail(){if(this._components.length>=2){let e=this._components.slice(1,this._components.length);return new Ee(e)}return Ee.self}get length(){return this._components.length}get lastComponent(){let e=this._components.length-1;return e>=0?this._components[e]:null}get containsNamedComponent(){for(let e=0,t=this._components.length;e<t;e++)if(!this._components[e].isIndex)return!0;return!1}static get self(){let e=new Ee;return e._isRelative=!0,e}GetComponent(e){return this._components[e]}PathByAppendingPath(e){let t=new Ee,n=0;for(let r=0;r<e._components.length&&e._components[r].isParent;++r)n++;for(let r=0;r<this._components.length-n;++r)t._components.push(this._components[r]);for(let r=n;r<e._components.length;++r)t._components.push(e._components[r]);return t}get componentsString(){return this._componentsString==null&&(this._componentsString=this._components.join("."),this.isRelative&&(this._componentsString="."+this._componentsString)),this._componentsString}set componentsString(e){if(this._components.length=0,this._componentsString=e,this._componentsString==null||this._componentsString=="")return;this._componentsString[0]=="."&&(this._isRelative=!0,this._componentsString=this._componentsString.substring(1));let t=this._componentsString.split(".");for(let n of t)/^(\-|\+)?([0-9]+|Infinity)$/.test(n)?this._components.push(new Ee.Component(parseInt(n))):this._components.push(new Ee.Component(n))}toString(){return this.componentsString}Equals(e){if(e==null||e._components.length!=this._components.length||e.isRelative!=this.isRelative)return!1;for(let t=0,n=e._components.length;t<n;t++)if(!e._components[t].Equals(this._components[t]))return!1;return!0}PathByAppendingComponent(e){let t=new Ee;return t._components.push(...this._components),t._components.push(e),t}};var Ne,b,A;R.parentId="^",function(l){class e{constructor(n){this.index=-1,this.name=null,typeof n=="string"?this.name=n:this.index=n}get isIndex(){return this.index>=0}get isParent(){return this.name==l.parentId}static ToParent(){return new e(l.parentId)}toString(){return this.isIndex?this.index.toString():this.name}Equals(n){return n!=null&&n.isIndex==this.isIndex&&(this.isIndex?this.index==n.index:this.name==n.name)}}l.Component=e}(R||(R={})),function(l){function e(t,n){if(!t)throw n!==void 0&&console.warn(n),console.trace&&console.trace(),new Error("")}l.AssertType=function(t,n,r){e(t instanceof n,r)},l.Assert=e}(Ne||(Ne={}));class Mn extends Error{}function m(l){throw new Mn(`${l} is null or undefined`)}class ${constructor(){this.parent=null,this._debugMetadata=null,this._path=null}get debugMetadata(){return this._debugMetadata===null&&this.parent?this.parent.debugMetadata:this._debugMetadata}set debugMetadata(e){this._debugMetadata=e}get ownDebugMetadata(){return this._debugMetadata}DebugLineNumberOfPath(e){if(e===null)return null;let t=this.rootContentContainer;if(t){let n=t.ContentAtPath(e).obj;if(n){let r=n.debugMetadata;if(r!==null)return r.startLineNumber}}return null}get path(){if(this._path==null)if(this.parent==null)this._path=new R;else{let e=[],t=this,n=p(t.parent,f);for(;n!==null;){let r=et(t);if(r!=null&&r.hasValidName){if(r.name===null)return m("namedChild.name");e.unshift(new R.Component(r.name))}else e.unshift(new R.Component(n.content.indexOf(t)));t=n,n=p(n.parent,f)}this._path=new R(e)}return this._path}ResolvePath(e){if(e===null)return m("path");if(e.isRelative){let t=p(this,f);return t===null&&(Ne.Assert(this.parent!==null,"Can't resolve relative path because we don't have a parent"),t=p(this.parent,f),Ne.Assert(t!==null,"Expected parent to be a container"),Ne.Assert(e.GetComponent(0).isParent),e=e.tail),t===null?m("nearestContainer"):t.ContentAtPath(e)}{let t=this.rootContentContainer;return t===null?m("contentContainer"):t.ContentAtPath(e)}}ConvertPathToRelative(e){let t=this.path,n=Math.min(e.length,t.length),r=-1;for(let i=0;i<n;++i){let o=t.GetComponent(i),h=e.GetComponent(i);if(!o.Equals(h))break;r=i}if(r==-1)return e;let s=t.componentCount-1-r,a=[];for(let i=0;i<s;++i)a.push(R.Component.ToParent());for(let i=r+1;i<e.componentCount;++i)a.push(e.GetComponent(i));return new R(a,!0)}CompactPathString(e){let t=null,n=null;return e.isRelative?(n=e.componentsString,t=this.path.PathByAppendingPath(e).componentsString):(n=this.ConvertPathToRelative(e).componentsString,t=e.componentsString),n.length<t.length?n:t}get rootContentContainer(){let e=this;for(;e.parent;)e=e.parent;return p(e,f)}Copy(){throw Error("Not Implemented: Doesn't support copying")}SetChild(e,t,n){e[t]&&(e[t]=null),e[t]=n,e[t]&&(e[t].parent=this)}Equals(e){return e===this}}class se{constructor(e){e=e!==void 0?e.toString():"",this.string=e}get Length(){return this.string.length}Append(e){e!==null&&(this.string+=e)}AppendLine(e){e!==void 0&&this.Append(e),this.string+=`
`}AppendFormat(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];this.string+=e.replace(/{(\d+)}/g,(s,a)=>n[a]!==void 0?n[a]:s)}toString(){return this.string}Clear(){this.string=""}}class T{constructor(){if(this.originName=null,this.itemName=null,arguments[1]!==void 0){let e=arguments[0],t=arguments[1];this.originName=e,this.itemName=t}else if(arguments[0]){let e=arguments[0].toString().split(".");this.originName=e[0],this.itemName=e[1]}}static get Null(){return new T(null,null)}get isNull(){return this.originName==null&&this.itemName==null}get fullName(){return(this.originName!==null?this.originName:"?")+"."+this.itemName}toString(){return this.fullName}Equals(e){if(e instanceof T){let t=e;return t.itemName==this.itemName&&t.originName==this.originName}return!1}copy(){return new T(this.originName,this.itemName)}serialized(){return JSON.stringify({originName:this.originName,itemName:this.itemName})}static fromSerializedKey(e){let t=JSON.parse(e);if(!T.isLikeInkListItem(t))return T.Null;let n=t;return new T(n.originName,n.itemName)}static isLikeInkListItem(e){return typeof e=="object"&&!(!e.hasOwnProperty("originName")||!e.hasOwnProperty("itemName"))&&(typeof e.originName=="string"||typeof e.originName===null)&&(typeof e.itemName=="string"||typeof e.itemName===null)}}class _ extends Map{constructor(){if(super(arguments[0]instanceof _?arguments[0]:[]),this.origins=null,this._originNames=[],arguments[0]instanceof _){let e=arguments[0],t=e.originNames;t!==null&&(this._originNames=t.slice()),e.origins!==null&&(this.origins=e.origins.slice())}else if(typeof arguments[0]=="string"){let e=arguments[0],t=arguments[1];if(this.SetInitialOriginName(e),t.listDefinitions===null)return m("originStory.listDefinitions");let n=t.listDefinitions.TryListGetDefinition(e,null);if(!n.exists)throw new Error("InkList origin could not be found in story when constructing new list: "+e);if(n.result===null)return m("def.result");this.origins=[n.result]}else if(typeof arguments[0]=="object"&&arguments[0].hasOwnProperty("Key")&&arguments[0].hasOwnProperty("Value")){let e=arguments[0];this.Add(e.Key,e.Value)}}static FromString(e,t){var n;if(e==null||e=="")return new _;let r=(n=t.listDefinitions)===null||n===void 0?void 0:n.FindSingleItemListWithName(e);if(r)return r.value===null?m("listValue.value"):new _(r.value);throw new Error("Could not find the InkListItem from the string '"+e+"' to create an InkList because it doesn't exist in the original list definition in ink.")}AddItem(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(e instanceof T){let n=e;if(n.originName==null)return void this.AddItem(n.itemName);if(this.origins===null)return m("this.origins");for(let r of this.origins)if(r.name==n.originName){let s=r.TryGetValueForItem(n,0);if(s.exists)return void this.Add(n,s.result);throw new Error("Could not add the item "+n+" to this list because it doesn't exist in the original list definition in ink.")}throw new Error("Failed to add item to list because the item was from a new list definition that wasn't previously known to this list. Only items from previously known lists can be used, so that the int value can be found.")}if(e!==null){let n=e,r=null;if(this.origins===null)return m("this.origins");for(let s of this.origins){if(n===null)return m("itemName");if(s.ContainsItemWithName(n)){if(r!=null)throw new Error("Could not add the item "+n+" to this list because it could come from either "+s.name+" or "+r.name);r=s}}if(r==null){if(t==null)throw new Error("Could not add the item "+n+" to this list because it isn't known to any list definitions previously associated with this list.");{let s=_.FromString(n,t).orderedItems[0];this.Add(s.Key,s.Value)}}else{let s=new T(r.name,n),a=r.ValueForItem(s);this.Add(s,a)}}}ContainsItemNamed(e){for(let[t]of this)if(T.fromSerializedKey(t).itemName==e)return!0;return!1}ContainsKey(e){return this.has(e.serialized())}Add(e,t){let n=e.serialized();if(this.has(n))throw new Error(`The Map already contains an entry for ${e}`);this.set(n,t)}Remove(e){return this.delete(e.serialized())}get Count(){return this.size}get originOfMaxItem(){if(this.origins==null)return null;let e=this.maxItem.Key.originName,t=null;return this.origins.every(n=>n.name!=e||(t=n,!1)),t}get originNames(){if(this.Count>0){this._originNames==null&&this.Count>0?this._originNames=[]:(this._originNames||(this._originNames=[]),this._originNames.length=0);for(let[e]of this){let t=T.fromSerializedKey(e);if(t.originName===null)return m("item.originName");this._originNames.push(t.originName)}}return this._originNames}SetInitialOriginName(e){this._originNames=[e]}SetInitialOriginNames(e){this._originNames=e==null?null:e.slice()}get maxItem(){let e={Key:T.Null,Value:0};for(let[t,n]of this){let r=T.fromSerializedKey(t);(e.Key.isNull||n>e.Value)&&(e={Key:r,Value:n})}return e}get minItem(){let e={Key:T.Null,Value:0};for(let[t,n]of this){let r=T.fromSerializedKey(t);(e.Key.isNull||n<e.Value)&&(e={Key:r,Value:n})}return e}get inverse(){let e=new _;if(this.origins!=null)for(let t of this.origins)for(let[n,r]of t.items){let s=T.fromSerializedKey(n);this.ContainsKey(s)||e.Add(s,r)}return e}get all(){let e=new _;if(this.origins!=null)for(let t of this.origins)for(let[n,r]of t.items){let s=T.fromSerializedKey(n);e.set(s.serialized(),r)}return e}Union(e){let t=new _(this);for(let[n,r]of e)t.set(n,r);return t}Intersect(e){let t=new _;for(let[n,r]of this)e.has(n)&&t.set(n,r);return t}HasIntersection(e){for(let[t]of this)if(e.has(t))return!0;return!1}Without(e){let t=new _(this);for(let[n]of e)t.delete(n);return t}Contains(e){if(typeof e=="string")return this.ContainsItemNamed(e);const t=e;if(t.size==0||this.size==0)return!1;for(let[n]of t)if(!this.has(n))return!1;return!0}GreaterThan(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>e.maxItem.Value)}GreaterThanOrEquals(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>=e.minItem.Value&&this.maxItem.Value>=e.maxItem.Value)}LessThan(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<e.minItem.Value)}LessThanOrEquals(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<=e.maxItem.Value&&this.minItem.Value<=e.minItem.Value)}MaxAsList(){return this.Count>0?new _(this.maxItem):new _}MinAsList(){return this.Count>0?new _(this.minItem):new _}ListWithSubRange(e,t){if(this.Count==0)return new _;let n=this.orderedItems,r=0,s=Number.MAX_SAFE_INTEGER;Number.isInteger(e)?r=e:e instanceof _&&e.Count>0&&(r=e.minItem.Value),Number.isInteger(t)?s=t:t instanceof _&&t.Count>0&&(s=t.maxItem.Value);let a=new _;a.SetInitialOriginNames(this.originNames);for(let i of n)i.Value>=r&&i.Value<=s&&a.Add(i.Key,i.Value);return a}Equals(e){if(!(e instanceof _)||e.Count!=this.Count)return!1;for(let[t]of this)if(!e.has(t))return!1;return!0}get orderedItems(){let e=new Array;for(let[t,n]of this){let r=T.fromSerializedKey(t);e.push({Key:r,Value:n})}return e.sort((t,n)=>t.Key.originName===null?m("x.Key.originName"):n.Key.originName===null?m("y.Key.originName"):t.Value==n.Value?t.Key.originName.localeCompare(n.Key.originName):t.Value<n.Value?-1:t.Value>n.Value?1:0),e}get singleItem(){for(let e of this.orderedItems)return e.Key;return null}toString(){let e=this.orderedItems,t=new se;for(let n=0;n<e.length;n++){n>0&&t.Append(", ");let r=e[n].Key;if(r.itemName===null)return m("item.itemName");t.Append(r.itemName)}return t.toString()}valueOf(){return NaN}}class ae extends Error{constructor(e){super(e),this.useEndLineNumber=!1,this.message=e,this.name="StoryException"}}function pe(l,e,t){if(l===null)return{result:t,exists:!1};let n=l.get(e);return n===void 0?{result:t,exists:!1}:{result:n,exists:!0}}class vt extends ${static Create(e,t){if(t){if(t===b.Int&&Number.isInteger(Number(e)))return new S(Number(e));if(t===b.Float&&!isNaN(e))return new be(Number(e))}return typeof e=="boolean"?new Fe(!!e):typeof e=="string"?new k(String(e)):Number.isInteger(Number(e))?new S(Number(e)):isNaN(e)?e instanceof R?new ce(x(e,R)):e instanceof _?new F(x(e,_)):null:new be(Number(e))}Copy(){return x(vt.Create(this.valueObject),$)}BadCastException(e){return new ae("Can't cast "+this.valueObject+" from "+this.valueType+" to "+e)}}class N extends vt{constructor(e){super(),this.value=e}get valueObject(){return this.value}toString(){return this.value===null?m("Value.value"):this.value.toString()}}class Fe extends N{constructor(e){super(e||!1)}get isTruthy(){return!!this.value}get valueType(){return b.Bool}Cast(e){if(this.value===null)return m("Value.value");if(e==this.valueType)return this;if(e==b.Int)return new S(this.value?1:0);if(e==b.Float)return new be(this.value?1:0);if(e==b.String)return new k(this.value?"true":"false");throw this.BadCastException(e)}toString(){return this.value?"true":"false"}}class S extends N{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return b.Int}Cast(e){if(this.value===null)return m("Value.value");if(e==this.valueType)return this;if(e==b.Bool)return new Fe(this.value!==0);if(e==b.Float)return new be(this.value);if(e==b.String)return new k(""+this.value);throw this.BadCastException(e)}}class be extends N{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return b.Float}Cast(e){if(this.value===null)return m("Value.value");if(e==this.valueType)return this;if(e==b.Bool)return new Fe(this.value!==0);if(e==b.Int)return new S(this.value);if(e==b.String)return new k(""+this.value);throw this.BadCastException(e)}}class k extends N{constructor(e){if(super(e||""),this._isNewline=this.value==`
`,this._isInlineWhitespace=!0,this.value===null)return m("Value.value");this.value.length>0&&this.value.split("").every(t=>t==" "||t=="	"||(this._isInlineWhitespace=!1,!1))}get valueType(){return b.String}get isTruthy(){return this.value===null?m("Value.value"):this.value.length>0}get isNewline(){return this._isNewline}get isInlineWhitespace(){return this._isInlineWhitespace}get isNonWhitespace(){return!this.isNewline&&!this.isInlineWhitespace}Cast(e){if(e==this.valueType)return this;if(e==b.Int){let t=function(n){let r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,s=parseInt(n);return Number.isNaN(s)?{result:r,exists:!1}:{result:s,exists:!0}}(this.value);if(t.exists)return new S(t.result);throw this.BadCastException(e)}if(e==b.Float){let t=function(n){let r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,s=parseFloat(n);return Number.isNaN(s)?{result:r,exists:!1}:{result:s,exists:!0}}(this.value);if(t.exists)return new be(t.result);throw this.BadCastException(e)}throw this.BadCastException(e)}}class ce extends N{constructor(){super(arguments.length>0&&arguments[0]!==void 0?arguments[0]:null)}get valueType(){return b.DivertTarget}get targetPath(){return this.value===null?m("Value.value"):this.value}set targetPath(e){this.value=e}get isTruthy(){throw new Error("Shouldn't be checking the truthiness of a divert target")}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return"DivertTargetValue("+this.targetPath+")"}}class ve extends N{constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;super(e),this._contextIndex=t}get contextIndex(){return this._contextIndex}set contextIndex(e){this._contextIndex=e}get variableName(){return this.value===null?m("Value.value"):this.value}set variableName(e){this.value=e}get valueType(){return b.VariablePointer}get isTruthy(){throw new Error("Shouldn't be checking the truthiness of a variable pointer")}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return"VariablePointerValue("+this.variableName+")"}Copy(){return new ve(this.variableName,this.contextIndex)}}class F extends N{get isTruthy(){return this.value===null?m("this.value"):this.value.Count>0}get valueType(){return b.List}Cast(e){if(this.value===null)return m("Value.value");if(e==b.Int){let t=this.value.maxItem;return t.Key.isNull?new S(0):new S(t.Value)}if(e==b.Float){let t=this.value.maxItem;return t.Key.isNull?new be(0):new be(t.Value)}if(e==b.String){let t=this.value.maxItem;return t.Key.isNull?new k(""):new k(t.Key.toString())}if(e==this.valueType)return this;throw this.BadCastException(e)}constructor(e,t){super(null),e||t?e instanceof _?this.value=new _(e):e instanceof T&&typeof t=="number"&&(this.value=new _({Key:e,Value:t})):this.value=new _}static RetainListOriginsForAssignment(e,t){let n=p(e,F),r=p(t,F);return r&&r.value===null?m("newList.value"):n&&n.value===null?m("oldList.value"):void(n&&r&&r.value.Count==0&&r.value.SetInitialOriginNames(n.value.originNames))}}(function(l){l[l.Bool=-1]="Bool",l[l.Int=0]="Int",l[l.Float=1]="Float",l[l.List=2]="List",l[l.String=3]="String",l[l.DivertTarget=4]="DivertTarget",l[l.VariablePointer=5]="VariablePointer"})(b||(b={}));class yt{constructor(){this.obj=null,this.approximate=!1}get correctObj(){return this.approximate?null:this.obj}get container(){return this.obj instanceof f?this.obj:null}copy(){let e=new yt;return e.obj=this.obj,e.approximate=this.approximate,e}}class f extends ${constructor(){super(...arguments),this.name=null,this._content=[],this.namedContent=new Map,this.visitsShouldBeCounted=!1,this.turnIndexShouldBeCounted=!1,this.countingAtStartOnly=!1,this._pathToFirstLeafContent=null}get hasValidName(){return this.name!=null&&this.name.length>0}get content(){return this._content}set content(e){this.AddContent(e)}get namedOnlyContent(){let e=new Map;for(let[t,n]of this.namedContent){let r=x(n,$);e.set(t,r)}for(let t of this.content){let n=et(t);n!=null&&n.hasValidName&&e.delete(n.name)}return e.size==0&&(e=null),e}set namedOnlyContent(e){let t=this.namedOnlyContent;if(t!=null)for(let[n]of t)this.namedContent.delete(n);if(e!=null)for(let[,n]of e){let r=et(n);r!=null&&this.AddToNamedContentOnly(r)}}get countFlags(){let e=0;return this.visitsShouldBeCounted&&(e|=f.CountFlags.Visits),this.turnIndexShouldBeCounted&&(e|=f.CountFlags.Turns),this.countingAtStartOnly&&(e|=f.CountFlags.CountStartOnly),e==f.CountFlags.CountStartOnly&&(e=0),e}set countFlags(e){let t=e;(t&f.CountFlags.Visits)>0&&(this.visitsShouldBeCounted=!0),(t&f.CountFlags.Turns)>0&&(this.turnIndexShouldBeCounted=!0),(t&f.CountFlags.CountStartOnly)>0&&(this.countingAtStartOnly=!0)}get pathToFirstLeafContent(){return this._pathToFirstLeafContent==null&&(this._pathToFirstLeafContent=this.path.PathByAppendingPath(this.internalPathToFirstLeafContent)),this._pathToFirstLeafContent}get internalPathToFirstLeafContent(){let e=[],t=this;for(;t instanceof f;)t.content.length>0&&(e.push(new R.Component(0)),t=t.content[0]);return new R(e)}AddContent(e){if(e instanceof Array){let t=e;for(let n of t)this.AddContent(n)}else{let t=e;if(this._content.push(t),t.parent)throw new Error("content is already in "+t.parent);t.parent=this,this.TryAddNamedContent(t)}}TryAddNamedContent(e){let t=et(e);t!=null&&t.hasValidName&&this.AddToNamedContentOnly(t)}AddToNamedContentOnly(e){if(Ne.AssertType(e,$,"Can only add Runtime.Objects to a Runtime.Container"),x(e,$).parent=this,e.name===null)return m("namedContentObj.name");this.namedContent.set(e.name,e)}ContentAtPath(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;n==-1&&(n=e.length);let r=new yt;r.approximate=!1;let s=this,a=this;for(let i=t;i<n;++i){let o=e.GetComponent(i);if(s==null){r.approximate=!0;break}let h=s.ContentWithPathComponent(o);if(h==null){r.approximate=!0;break}const u=p(h,f);if(i<n-1&&u==null){r.approximate=!0;break}a=h,s=u}return r.obj=a,r}InsertContent(e,t){if(this.content.splice(t,0,e),e.parent)throw new Error("content is already in "+e.parent);e.parent=this,this.TryAddNamedContent(e)}AddContentsOfContainer(e){this.content.push(...e.content);for(let t of e.content)t.parent=this,this.TryAddNamedContent(t)}ContentWithPathComponent(e){if(e.isIndex)return e.index>=0&&e.index<this.content.length?this.content[e.index]:null;if(e.isParent)return this.parent;{if(e.name===null)return m("component.name");let t=pe(this.namedContent,e.name,null);return t.exists?x(t.result,$):null}}BuildStringOfHierarchy(){let e;if(arguments.length==0)return e=new se,this.BuildStringOfHierarchy(e,0,null),e.toString();e=arguments[0];let t=arguments[1],n=arguments[2];function r(){for(let a=0;a<4*t;++a)e.Append(" ")}r(),e.Append("["),this.hasValidName&&e.AppendFormat(" ({0})",this.name),this==n&&e.Append("  <---"),e.AppendLine(),t++;for(let a=0;a<this.content.length;++a){let i=this.content[a];i instanceof f?i.BuildStringOfHierarchy(e,t,n):(r(),i instanceof k?(e.Append('"'),e.Append(i.toString().replace(`
`,"\\n")),e.Append('"')):e.Append(i.toString())),a!=this.content.length-1&&e.Append(","),i instanceof f||i!=n||e.Append("  <---"),e.AppendLine()}let s=new Map;for(let[a,i]of this.namedContent)this.content.indexOf(x(i,$))>=0||s.set(a,i);if(s.size>0){r(),e.AppendLine("-- named: --");for(let[,a]of s)Ne.AssertType(a,f,"Can only print out named Containers"),a.BuildStringOfHierarchy(e,t,n),e.AppendLine()}t--,r(),e.Append("]")}}(function(l){var e;(e=l.CountFlags||(l.CountFlags={}))[e.Start=0]="Start",e[e.Visits=1]="Visits",e[e.Turns=2]="Turns",e[e.CountStartOnly=4]="CountStartOnly"})(f||(f={}));class d extends ${get commandType(){return this._commandType}constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:d.CommandType.NotSet;super(),this._commandType=e}Copy(){return new d(this.commandType)}static EvalStart(){return new d(d.CommandType.EvalStart)}static EvalOutput(){return new d(d.CommandType.EvalOutput)}static EvalEnd(){return new d(d.CommandType.EvalEnd)}static Duplicate(){return new d(d.CommandType.Duplicate)}static PopEvaluatedValue(){return new d(d.CommandType.PopEvaluatedValue)}static PopFunction(){return new d(d.CommandType.PopFunction)}static PopTunnel(){return new d(d.CommandType.PopTunnel)}static BeginString(){return new d(d.CommandType.BeginString)}static EndString(){return new d(d.CommandType.EndString)}static NoOp(){return new d(d.CommandType.NoOp)}static ChoiceCount(){return new d(d.CommandType.ChoiceCount)}static Turns(){return new d(d.CommandType.Turns)}static TurnsSince(){return new d(d.CommandType.TurnsSince)}static ReadCount(){return new d(d.CommandType.ReadCount)}static Random(){return new d(d.CommandType.Random)}static SeedRandom(){return new d(d.CommandType.SeedRandom)}static VisitIndex(){return new d(d.CommandType.VisitIndex)}static SequenceShuffleIndex(){return new d(d.CommandType.SequenceShuffleIndex)}static StartThread(){return new d(d.CommandType.StartThread)}static Done(){return new d(d.CommandType.Done)}static End(){return new d(d.CommandType.End)}static ListFromInt(){return new d(d.CommandType.ListFromInt)}static ListRange(){return new d(d.CommandType.ListRange)}static ListRandom(){return new d(d.CommandType.ListRandom)}static BeginTag(){return new d(d.CommandType.BeginTag)}static EndTag(){return new d(d.CommandType.EndTag)}toString(){return"ControlCommand "+this.commandType.toString()}}(function(l){var e;(e=l.CommandType||(l.CommandType={}))[e.NotSet=-1]="NotSet",e[e.EvalStart=0]="EvalStart",e[e.EvalOutput=1]="EvalOutput",e[e.EvalEnd=2]="EvalEnd",e[e.Duplicate=3]="Duplicate",e[e.PopEvaluatedValue=4]="PopEvaluatedValue",e[e.PopFunction=5]="PopFunction",e[e.PopTunnel=6]="PopTunnel",e[e.BeginString=7]="BeginString",e[e.EndString=8]="EndString",e[e.NoOp=9]="NoOp",e[e.ChoiceCount=10]="ChoiceCount",e[e.Turns=11]="Turns",e[e.TurnsSince=12]="TurnsSince",e[e.ReadCount=13]="ReadCount",e[e.Random=14]="Random",e[e.SeedRandom=15]="SeedRandom",e[e.VisitIndex=16]="VisitIndex",e[e.SequenceShuffleIndex=17]="SequenceShuffleIndex",e[e.StartThread=18]="StartThread",e[e.Done=19]="Done",e[e.End=20]="End",e[e.ListFromInt=21]="ListFromInt",e[e.ListRange=22]="ListRange",e[e.ListRandom=23]="ListRandom",e[e.BeginTag=24]="BeginTag",e[e.EndTag=25]="EndTag",e[e.TOTAL_VALUES=26]="TOTAL_VALUES"})(d||(d={}));class oe extends G{constructor(){super(...arguments),this._prototypeRuntimeConstantExpression=null,this.outputWhenComplete=!1,this.GenerateRuntimeObject=()=>{const e=new f;return e.AddContent(d.EvalStart()),this.GenerateIntoContainer(e),this.outputWhenComplete&&e.AddContent(d.EvalOutput()),e.AddContent(d.EvalEnd()),e},this.GenerateConstantIntoContainer=e=>{this._prototypeRuntimeConstantExpression===null&&(this._prototypeRuntimeConstantExpression=new f,this.GenerateIntoContainer(this._prototypeRuntimeConstantExpression));for(const t of this._prototypeRuntimeConstantExpression.content){const n=t.Copy();n&&e.AddContent(n)}},this.toString=()=>"No string value in JavaScript."}get typeName(){return"Expression"}Equals(e){return!1}}class we extends ${toString(){return"Void"}}class y extends ${static CallWithName(e){return new y(e)}static CallExistsWithName(e){return this.GenerateNativeFunctionsIfNecessary(),this._nativeFunctions.get(e)}get name(){return this._name===null?m("NativeFunctionCall._name"):this._name}set name(e){this._name=e,this._isPrototype||(y._nativeFunctions===null?m("NativeFunctionCall._nativeFunctions"):this._prototype=y._nativeFunctions.get(this._name)||null)}get numberOfParameters(){return this._prototype?this._prototype.numberOfParameters:this._numberOfParameters}set numberOfParameters(e){this._numberOfParameters=e}Call(e){if(this._prototype)return this._prototype.Call(e);if(this.numberOfParameters!=e.length)throw new Error("Unexpected number of parameters");let t=!1;for(let s of e){if(s instanceof we)throw new ae("Attempting to perform "+this.name+' on a void value. Did you forget to "return" a value from a function you called here?');s instanceof F&&(t=!0)}if(e.length==2&&t)return this.CallBinaryListOperation(e);let n=this.CoerceValuesToSingleType(e),r=n[0].valueType;return r==b.Int||r==b.Float||r==b.String||r==b.DivertTarget||r==b.List?this.CallType(n):null}CallType(e){let t=x(e[0],N),n=t.valueType,r=t,s=e.length;if(s==2||s==1){if(this._operationFuncs===null)return m("NativeFunctionCall._operationFuncs");let a=this._operationFuncs.get(n);if(!a){const i=b[n];throw new ae("Cannot perform operation "+this.name+" on "+i)}if(s==2){let i=x(e[1],N),o=a;if(r.value===null||i.value===null)return m("NativeFunctionCall.Call BinaryOp values");let h=o(r.value,i.value);return N.Create(h)}{let i=a;if(r.value===null)return m("NativeFunctionCall.Call UnaryOp value");let o=i(r.value);return this.name===y.Int?N.Create(o,b.Int):this.name===y.Float?N.Create(o,b.Float):N.Create(o,t.valueType)}}throw new Error("Unexpected number of parameters to NativeFunctionCall: "+e.length)}CallBinaryListOperation(e){if((this.name=="+"||this.name=="-")&&e[0]instanceof F&&e[1]instanceof S)return this.CallListIncrementOperation(e);let t=x(e[0],N),n=x(e[1],N);if(!(this.name!="&&"&&this.name!="||"||t.valueType==b.List&&n.valueType==b.List)){if(this._operationFuncs===null)return m("NativeFunctionCall._operationFuncs");let r=this._operationFuncs.get(b.Int);if(r===null)return m("NativeFunctionCall.CallBinaryListOperation op");let s=function(a){if(typeof a=="boolean")return a;throw new Error(`${a} is not a boolean`)}(r(t.isTruthy?1:0,n.isTruthy?1:0));return new Fe(s)}if(t.valueType==b.List&&n.valueType==b.List)return this.CallType([t,n]);throw new ae("Can not call use "+this.name+" operation on "+b[t.valueType]+" and "+b[n.valueType])}CallListIncrementOperation(e){let t=x(e[0],F),n=x(e[1],S),r=new _;if(t.value===null)return m("NativeFunctionCall.CallListIncrementOperation listVal.value");for(let[s,a]of t.value){let i=T.fromSerializedKey(s);if(this._operationFuncs===null)return m("NativeFunctionCall._operationFuncs");let o=this._operationFuncs.get(b.Int);if(n.value===null)return m("NativeFunctionCall.CallListIncrementOperation intVal.value");let h=o(a,n.value),u=null;if(t.value.origins===null)return m("NativeFunctionCall.CallListIncrementOperation listVal.value.origins");for(let c of t.value.origins)if(c.name==i.originName){u=c;break}if(u!=null){let c=u.TryGetItemWithValue(h,T.Null);c.exists&&r.Add(c.result,h)}}return new F(r)}CoerceValuesToSingleType(e){let t=b.Int,n=null;for(let s of e){let a=x(s,N);a.valueType>t&&(t=a.valueType),a.valueType==b.List&&(n=p(a,F))}let r=[];if(b[t]==b[b.List])for(let s of e){let a=x(s,N);if(a.valueType==b.List)r.push(a);else{if(a.valueType!=b.Int){const i=b[a.valueType];throw new ae("Cannot mix Lists and "+i+" values in this operation")}{let i=parseInt(a.valueObject);if(n=x(n,F),n.value===null)return m("NativeFunctionCall.CoerceValuesToSingleType specialCaseList.value");let o=n.value.originOfMaxItem;if(o===null)return m("NativeFunctionCall.CoerceValuesToSingleType list");let h=o.TryGetItemWithValue(i,T.Null);if(!h.exists)throw new ae("Could not find List item with the value "+i+" in "+o.name);{let u=new F(h.result,i);r.push(u)}}}}else for(let s of e){let a=x(s,N).Cast(t);r.push(a)}return r}constructor(){if(super(),this._name=null,this._numberOfParameters=0,this._prototype=null,this._isPrototype=!1,this._operationFuncs=null,arguments.length===0)y.GenerateNativeFunctionsIfNecessary();else if(arguments.length===1){let e=arguments[0];y.GenerateNativeFunctionsIfNecessary(),this.name=e}else if(arguments.length===2){let e=arguments[0],t=arguments[1];this._isPrototype=!0,this.name=e,this.numberOfParameters=t}}static Identity(e){return e}static GenerateNativeFunctionsIfNecessary(){if(this._nativeFunctions==null){this._nativeFunctions=new Map,this.AddIntBinaryOp(this.Add,(n,r)=>n+r),this.AddIntBinaryOp(this.Subtract,(n,r)=>n-r),this.AddIntBinaryOp(this.Multiply,(n,r)=>n*r),this.AddIntBinaryOp(this.Divide,(n,r)=>Math.floor(n/r)),this.AddIntBinaryOp(this.Mod,(n,r)=>n%r),this.AddIntUnaryOp(this.Negate,n=>-n),this.AddIntBinaryOp(this.Equal,(n,r)=>n==r),this.AddIntBinaryOp(this.Greater,(n,r)=>n>r),this.AddIntBinaryOp(this.Less,(n,r)=>n<r),this.AddIntBinaryOp(this.GreaterThanOrEquals,(n,r)=>n>=r),this.AddIntBinaryOp(this.LessThanOrEquals,(n,r)=>n<=r),this.AddIntBinaryOp(this.NotEquals,(n,r)=>n!=r),this.AddIntUnaryOp(this.Not,n=>n==0),this.AddIntBinaryOp(this.And,(n,r)=>n!=0&&r!=0),this.AddIntBinaryOp(this.Or,(n,r)=>n!=0||r!=0),this.AddIntBinaryOp(this.Max,(n,r)=>Math.max(n,r)),this.AddIntBinaryOp(this.Min,(n,r)=>Math.min(n,r)),this.AddIntBinaryOp(this.Pow,(n,r)=>Math.pow(n,r)),this.AddIntUnaryOp(this.Floor,y.Identity),this.AddIntUnaryOp(this.Ceiling,y.Identity),this.AddIntUnaryOp(this.Int,y.Identity),this.AddIntUnaryOp(this.Float,n=>n),this.AddFloatBinaryOp(this.Add,(n,r)=>n+r),this.AddFloatBinaryOp(this.Subtract,(n,r)=>n-r),this.AddFloatBinaryOp(this.Multiply,(n,r)=>n*r),this.AddFloatBinaryOp(this.Divide,(n,r)=>n/r),this.AddFloatBinaryOp(this.Mod,(n,r)=>n%r),this.AddFloatUnaryOp(this.Negate,n=>-n),this.AddFloatBinaryOp(this.Equal,(n,r)=>n==r),this.AddFloatBinaryOp(this.Greater,(n,r)=>n>r),this.AddFloatBinaryOp(this.Less,(n,r)=>n<r),this.AddFloatBinaryOp(this.GreaterThanOrEquals,(n,r)=>n>=r),this.AddFloatBinaryOp(this.LessThanOrEquals,(n,r)=>n<=r),this.AddFloatBinaryOp(this.NotEquals,(n,r)=>n!=r),this.AddFloatUnaryOp(this.Not,n=>n==0),this.AddFloatBinaryOp(this.And,(n,r)=>n!=0&&r!=0),this.AddFloatBinaryOp(this.Or,(n,r)=>n!=0||r!=0),this.AddFloatBinaryOp(this.Max,(n,r)=>Math.max(n,r)),this.AddFloatBinaryOp(this.Min,(n,r)=>Math.min(n,r)),this.AddFloatBinaryOp(this.Pow,(n,r)=>Math.pow(n,r)),this.AddFloatUnaryOp(this.Floor,n=>Math.floor(n)),this.AddFloatUnaryOp(this.Ceiling,n=>Math.ceil(n)),this.AddFloatUnaryOp(this.Int,n=>Math.floor(n)),this.AddFloatUnaryOp(this.Float,y.Identity),this.AddStringBinaryOp(this.Add,(n,r)=>n+r),this.AddStringBinaryOp(this.Equal,(n,r)=>n===r),this.AddStringBinaryOp(this.NotEquals,(n,r)=>n!==r),this.AddStringBinaryOp(this.Has,(n,r)=>n.includes(r)),this.AddStringBinaryOp(this.Hasnt,(n,r)=>!n.includes(r)),this.AddListBinaryOp(this.Add,(n,r)=>n.Union(r)),this.AddListBinaryOp(this.Subtract,(n,r)=>n.Without(r)),this.AddListBinaryOp(this.Has,(n,r)=>n.Contains(r)),this.AddListBinaryOp(this.Hasnt,(n,r)=>!n.Contains(r)),this.AddListBinaryOp(this.Intersect,(n,r)=>n.Intersect(r)),this.AddListBinaryOp(this.Equal,(n,r)=>n.Equals(r)),this.AddListBinaryOp(this.Greater,(n,r)=>n.GreaterThan(r)),this.AddListBinaryOp(this.Less,(n,r)=>n.LessThan(r)),this.AddListBinaryOp(this.GreaterThanOrEquals,(n,r)=>n.GreaterThanOrEquals(r)),this.AddListBinaryOp(this.LessThanOrEquals,(n,r)=>n.LessThanOrEquals(r)),this.AddListBinaryOp(this.NotEquals,(n,r)=>!n.Equals(r)),this.AddListBinaryOp(this.And,(n,r)=>n.Count>0&&r.Count>0),this.AddListBinaryOp(this.Or,(n,r)=>n.Count>0||r.Count>0),this.AddListUnaryOp(this.Not,n=>n.Count==0?1:0),this.AddListUnaryOp(this.Invert,n=>n.inverse),this.AddListUnaryOp(this.All,n=>n.all),this.AddListUnaryOp(this.ListMin,n=>n.MinAsList()),this.AddListUnaryOp(this.ListMax,n=>n.MaxAsList()),this.AddListUnaryOp(this.Count,n=>n.Count),this.AddListUnaryOp(this.ValueOfList,n=>n.maxItem.Value);let e=(n,r)=>n.Equals(r),t=(n,r)=>!n.Equals(r);this.AddOpToNativeFunc(this.Equal,2,b.DivertTarget,e),this.AddOpToNativeFunc(this.NotEquals,2,b.DivertTarget,t)}}AddOpFuncForType(e,t){this._operationFuncs==null&&(this._operationFuncs=new Map),this._operationFuncs.set(e,t)}static AddOpToNativeFunc(e,t,n,r){if(this._nativeFunctions===null)return m("NativeFunctionCall._nativeFunctions");let s=this._nativeFunctions.get(e);s||(s=new y(e,t),this._nativeFunctions.set(e,s)),s.AddOpFuncForType(n,r)}static AddIntBinaryOp(e,t){this.AddOpToNativeFunc(e,2,b.Int,t)}static AddIntUnaryOp(e,t){this.AddOpToNativeFunc(e,1,b.Int,t)}static AddFloatBinaryOp(e,t){this.AddOpToNativeFunc(e,2,b.Float,t)}static AddFloatUnaryOp(e,t){this.AddOpToNativeFunc(e,1,b.Float,t)}static AddStringBinaryOp(e,t){this.AddOpToNativeFunc(e,2,b.String,t)}static AddListBinaryOp(e,t){this.AddOpToNativeFunc(e,2,b.List,t)}static AddListUnaryOp(e,t){this.AddOpToNativeFunc(e,1,b.List,t)}toString(){return'Native "'+this.name+'"'}}y.Add="+",y.Subtract="-",y.Divide="/",y.Multiply="*",y.Mod="%",y.Negate="_",y.Equal="==",y.Greater=">",y.Less="<",y.GreaterThanOrEquals=">=",y.LessThanOrEquals="<=",y.NotEquals="!=",y.Not="!",y.And="&&",y.Or="||",y.Min="MIN",y.Max="MAX",y.Pow="POW",y.Floor="FLOOR",y.Ceiling="CEILING",y.Int="INT",y.Float="FLOAT",y.Has="?",y.Hasnt="!?",y.Intersect="^",y.ListMin="LIST_MIN",y.ListMax="LIST_MAX",y.All="LIST_ALL",y.Count="LIST_COUNT",y.ValueOfList="LIST_VALUE",y.Invert="LIST_INVERT",y._nativeFunctions=null;class Z extends oe{constructor(e,t){if(super(),this.isInt=()=>this.subtype=="int",this.isFloat=()=>this.subtype=="float",this.isBool=()=>this.subtype=="bool",this.GenerateIntoContainer=n=>{this.isInt()?n.AddContent(new S(this.value)):this.isFloat()?n.AddContent(new be(this.value)):this.isBool()&&n.AddContent(new Fe(this.value))},this.toString=()=>String(this.value),(typeof e!="number"||Number.isNaN(e))&&typeof e!="boolean")throw new Error("Unexpected object type in NumberExpression.");this.value=e,this.subtype=t}get typeName(){return"Number"}Equals(e){const t=p(e,Z);return!!t&&t.subtype==this.subtype&&t.value==this.value}}class it extends oe{get nativeNameForOp(){return this.op==="-"?"_":this.op==="not"?"!":this.op}constructor(e,t){super(),this.op=t,this.GenerateIntoContainer=n=>{this.innerExpression.GenerateIntoContainer(n),n.AddContent(y.CallWithName(this.nativeNameForOp))},this.toString=()=>this.nativeNameForOp+this.innerExpression,this.innerExpression=this.AddContent(e)}get typeName(){return"UnaryExpression"}}it.WithInner=(l,e)=>{const t=p(l,Z);if(t){if(e==="-"){if(t.isInt())return new Z(-t.value,"int");if(t.isFloat())return new Z(-t.value,"float")}else if(e=="!"||e=="not"){if(t.isInt())return new Z(t.value==0,"bool");if(t.isFloat())return new Z(t.value==0,"bool");if(t.isBool())return new Z(!t.value,"bool")}throw new Error("Unexpected operation or number type")}return new it(l,e)};class Ot extends oe{constructor(e,t,n){super(),this.opName=n,this.GenerateIntoContainer=r=>{this.leftExpression.GenerateIntoContainer(r),this.rightExpression.GenerateIntoContainer(r),this.opName=this.NativeNameForOp(this.opName),r.AddContent(y.CallWithName(this.opName))},this.NativeNameForOp=r=>r==="and"?"&&":r==="or"?"||":r==="mod"?"%":r==="has"?"?":r==="hasnt"?"!?":r,this.toString=()=>`(${this.leftExpression} ${this.opName} ${this.rightExpression})`,this.leftExpression=this.AddContent(e),this.rightExpression=this.AddContent(t),this.opName=n}get typeName(){return"BinaryExpression"}ResolveReferences(e){if(super.ResolveReferences(e),this.NativeNameForOp(this.opName)==="?"){const t=p(this.leftExpression,it);t===null||t.op!=="not"&&t.op!=="!"||this.Error(`Using 'not' or '!' here negates '${t.innerExpression}' rather than the result of the '?' or 'has' operator. You need to add parentheses around the (A ? B) expression.`)}}}class P{constructor(e){this.set=new Set,this.Add=t=>this.set.add(t),this.AddRange=(t,n)=>{for(let r=t.charCodeAt(0);r<=n.charCodeAt(0);++r)this.Add(String.fromCharCode(r));return this},this.AddCharacters=t=>{if(typeof t=="string"||Array.isArray(t))for(const n of t)this.Add(n);else for(const n of t.set)this.Add(n);return this},e&&this.AddCharacters(e)}}P.FromRange=(l,e)=>new P().AddRange(l,e);class he{constructor(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];if(this._start=e,this._end=t,this._correspondingCharSet=new P,this._excludes=new Set,this.ToCharacterSet=()=>{if(this._correspondingCharSet.set.size===0)for(let r,s=this.start.charCodeAt(0);s<=this.end.charCodeAt(0);s+=1)r=String.fromCharCode(s),this._excludes.has(r)||this._correspondingCharSet.AddCharacters(r);return this._correspondingCharSet},n instanceof P)this._excludes=n.set;else for(const r of n)this._excludes.add(r)}get start(){return this._start}get end(){return this._end}}he.Define=function(l,e){return new he(l,e,arguments.length>2&&arguments[2]!==void 0?arguments[2]:[])};class st extends ${constructor(){let e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];super(),this._pathOnChoice=null,this.hasCondition=!1,this.hasStartContent=!1,this.hasChoiceOnlyContent=!1,this.isInvisibleDefault=!1,this.onceOnly=!0,this.onceOnly=e}get pathOnChoice(){if(this._pathOnChoice!=null&&this._pathOnChoice.isRelative){let e=this.choiceTarget;e&&(this._pathOnChoice=e.path)}return this._pathOnChoice}set pathOnChoice(e){this._pathOnChoice=e}get choiceTarget(){return this._pathOnChoice===null?m("ChoicePoint._pathOnChoice"):this.ResolvePath(this._pathOnChoice).container}get pathStringOnChoice(){return this.pathOnChoice===null?m("ChoicePoint.pathOnChoice"):this.CompactPathString(this.pathOnChoice)}set pathStringOnChoice(e){this.pathOnChoice=new R(e)}get flags(){let e=0;return this.hasCondition&&(e|=1),this.hasStartContent&&(e|=2),this.hasChoiceOnlyContent&&(e|=4),this.isInvisibleDefault&&(e|=8),this.onceOnly&&(e|=16),e}set flags(e){this.hasCondition=(1&e)>0,this.hasStartContent=(2&e)>0,this.hasChoiceOnlyContent=(4&e)>0,this.isInvisibleDefault=(8&e)>0,this.onceOnly=(16&e)>0}toString(){return this.pathOnChoice===null?m("ChoicePoint.pathOnChoice"):"Choice: -> "+this.pathOnChoice.toString()}}(function(l){l[l.Tunnel=0]="Tunnel",l[l.Function=1]="Function",l[l.FunctionEvaluationFromGame=2]="FunctionEvaluationFromGame"})(A||(A={}));class L{constructor(){this.container=null,this.index=-1,arguments.length===2&&(this.container=arguments[0],this.index=arguments[1])}Resolve(){return this.index<0?this.container:this.container==null?null:this.container.content.length==0?this.container:this.index>=this.container.content.length?null:this.container.content[this.index]}get isNull(){return this.container==null}get path(){return this.isNull?null:this.index>=0?this.container.path.PathByAppendingComponent(new R.Component(this.index)):this.container.path}toString(){return this.container?"Ink Pointer -> "+this.container.path.toString()+" -- index "+this.index:"Ink Pointer (null)"}copy(){return new L(this.container,this.index)}static StartOf(e){return new L(e,0)}static get Null(){return new L(null,-1)}}let ee=class Ft extends ${get targetPath(){if(this._targetPath!=null&&this._targetPath.isRelative){let e=this.targetPointer.Resolve();e&&(this._targetPath=e.path)}return this._targetPath}set targetPath(e){this._targetPath=e,this._targetPointer=L.Null}get targetPointer(){if(this._targetPointer.isNull){let e=this.ResolvePath(this._targetPath).obj;if(this._targetPath===null)return m("this._targetPath");if(this._targetPath.lastComponent===null)return m("this._targetPath.lastComponent");if(this._targetPath.lastComponent.isIndex){if(e===null)return m("targetObj");this._targetPointer.container=e.parent instanceof f?e.parent:null,this._targetPointer.index=this._targetPath.lastComponent.index}else this._targetPointer=L.StartOf(e instanceof f?e:null)}return this._targetPointer.copy()}get targetPathString(){return this.targetPath==null?null:this.CompactPathString(this.targetPath)}set targetPathString(e){this.targetPath=e==null?null:new R(e)}get hasVariableTarget(){return this.variableDivertName!=null}constructor(e){super(),this._targetPath=null,this._targetPointer=L.Null,this.variableDivertName=null,this.pushesToStack=!1,this.stackPushType=0,this.isExternal=!1,this.externalArgs=0,this.isConditional=!1,this.pushesToStack=!1,e!==void 0&&(this.pushesToStack=!0,this.stackPushType=e)}Equals(e){let t=e;return t instanceof Ft&&this.hasVariableTarget==t.hasVariableTarget&&(this.hasVariableTarget?this.variableDivertName==t.variableDivertName:this.targetPath===null?m("this.targetPath"):this.targetPath.Equals(t.targetPath))}toString(){if(this.hasVariableTarget)return"Divert(variable: "+this.variableDivertName+")";if(this.targetPath==null)return"Divert(null)";{let e=new se,t=this.targetPath.toString();return e.Append("Divert"),this.isConditional&&e.Append("?"),this.pushesToStack&&(this.stackPushType==A.Function?e.Append(" function"):e.Append(" tunnel")),e.Append(" -> "),e.Append(this.targetPathString),e.Append(" ("),e.Append(t),e.Append(")"),e.toString()}}};var Y;(function(l){l[l.Knot=0]="Knot",l[l.List=1]="List",l[l.ListItem=2]="ListItem",l[l.Var=3]="Var",l[l.SubFlowAndWeave=4]="SubFlowAndWeave",l[l.Arg=5]="Arg",l[l.Temp=6]="Temp"})(Y||(Y={}));let Ie=class extends ${constructor(l,e){super(),this.variableName=l||null,this.isNewDeclaration=!!e,this.isGlobal=!1}toString(){return"VarAssign to "+this.variableName}},J=class extends G{get runtimeChoice(){if(!this._runtimeChoice)throw new Error;return this._runtimeChoice}get name(){var l;return((l=this.identifier)===null||l===void 0?void 0:l.name)||null}get condition(){return this._condition}set condition(l){this._condition=l,l&&this.AddContent(l)}get runtimeContainer(){return this._innerContentContainer}get innerContentContainer(){return this._innerContentContainer}get containerForCounting(){return this._innerContentContainer}get runtimePath(){if(!this.innerContentContainer||!this.innerContentContainer.path)throw new Error;return this.innerContentContainer.path}constructor(l,e,t){super(),this._condition=null,this._innerContentContainer=null,this._outerContainer=null,this._runtimeChoice=null,this._returnToR1=null,this._returnToR2=null,this._r1Label=null,this._r2Label=null,this._divertToStartContentOuter=null,this._divertToStartContentInner=null,this._startContentRuntimeContainer=null,this.isInvisibleDefault=!1,this.hasWeaveStyleInlineBrackets=!1,this.GenerateRuntimeObject=()=>{if(this._outerContainer=new f,this._runtimeChoice=new st(this.onceOnly),this._runtimeChoice.isInvisibleDefault=this.isInvisibleDefault,(this.startContent||this.choiceOnlyContent||this.condition)&&this._outerContainer.AddContent(d.EvalStart()),this.startContent){this._returnToR1=new ce,this._outerContainer.AddContent(this._returnToR1);const n=new Ie("$r",!0);this._outerContainer.AddContent(n),this._outerContainer.AddContent(d.BeginString()),this._divertToStartContentOuter=new ee,this._outerContainer.AddContent(this._divertToStartContentOuter),this._startContentRuntimeContainer=this.startContent.GenerateRuntimeObject(),this._startContentRuntimeContainer.name="s";const r=new ee;r.variableDivertName="$r",this._startContentRuntimeContainer.AddContent(r),this._outerContainer.AddToNamedContentOnly(this._startContentRuntimeContainer),this._r1Label=new f,this._r1Label.name="$r1",this._outerContainer.AddContent(this._r1Label),this._outerContainer.AddContent(d.EndString()),this._runtimeChoice.hasStartContent=!0}if(this.choiceOnlyContent){this._outerContainer.AddContent(d.BeginString());const n=this.choiceOnlyContent.GenerateRuntimeObject();this._outerContainer.AddContentsOfContainer(n),this._outerContainer.AddContent(d.EndString()),this._runtimeChoice.hasChoiceOnlyContent=!0}if(this.condition&&(this.condition.GenerateIntoContainer(this._outerContainer),this._runtimeChoice.hasCondition=!0),(this.startContent||this.choiceOnlyContent||this.condition)&&this._outerContainer.AddContent(d.EvalEnd()),this._outerContainer.AddContent(this._runtimeChoice),this._innerContentContainer=new f,this.startContent){this._returnToR2=new ce,this._innerContentContainer.AddContent(d.EvalStart()),this._innerContentContainer.AddContent(this._returnToR2),this._innerContentContainer.AddContent(d.EvalEnd());const n=new Ie("$r",!0);this._innerContentContainer.AddContent(n),this._divertToStartContentInner=new ee,this._innerContentContainer.AddContent(this._divertToStartContentInner),this._r2Label=new f,this._r2Label.name="$r2",this._innerContentContainer.AddContent(this._r2Label)}if(this.innerContent){const n=this.innerContent.GenerateRuntimeObject();this._innerContentContainer.AddContentsOfContainer(n)}return this.story.countAllVisits&&(this._innerContentContainer.visitsShouldBeCounted=!0),this._innerContentContainer.countingAtStartOnly=!0,this._outerContainer},this.toString=()=>this.choiceOnlyContent!==null?`* ${this.startContent}[${this.choiceOnlyContent}]...`:`* ${this.startContent}...`,this.startContent=l,this.choiceOnlyContent=e,this.innerContent=t,this.indentationDepth=1,l&&this.AddContent(this.startContent),e&&this.AddContent(this.choiceOnlyContent),t&&this.AddContent(this.innerContent),this.onceOnly=!0}get typeName(){return"Choice"}ResolveReferences(l){var e;if(this._innerContentContainer&&(this.runtimeChoice.pathOnChoice=this._innerContentContainer.path,this.onceOnly&&(this._innerContentContainer.visitsShouldBeCounted=!0)),this._returnToR1){if(!this._r1Label)throw new Error;this._returnToR1.targetPath=this._r1Label.path}if(this._returnToR2){if(!this._r2Label)throw new Error;this._returnToR2.targetPath=this._r2Label.path}if(this._divertToStartContentOuter){if(!this._startContentRuntimeContainer)throw new Error;this._divertToStartContentOuter.targetPath=this._startContentRuntimeContainer.path}if(this._divertToStartContentInner){if(!this._startContentRuntimeContainer)throw new Error;this._divertToStartContentInner.targetPath=this._startContentRuntimeContainer.path}super.ResolveReferences(l),this.identifier&&(((e=this.identifier)===null||e===void 0?void 0:e.name)||"").length>0&&l.CheckForNamingCollisions(this,this.identifier,Y.SubFlowAndWeave)}};class Ye{constructor(){this.characterIndex=0,this.characterInLineIndex=0,this.lineIndex=0,this.reportedErrorInScope=!1,this.uniqueId=0,this.customFlags=0,this.CopyFrom=e=>{Ye._uniqueIdCounter++,this.uniqueId=Ye._uniqueIdCounter,this.characterIndex=e.characterIndex,this.characterInLineIndex=e.characterInLineIndex,this.lineIndex=e.lineIndex,this.customFlags=e.customFlags,this.reportedErrorInScope=!1},this.SquashFrom=e=>{this.characterIndex=e.characterIndex,this.characterInLineIndex=e.characterInLineIndex,this.lineIndex=e.lineIndex,this.reportedErrorInScope=e.reportedErrorInScope,this.customFlags=e.customFlags}}}Ye._uniqueIdCounter=1e3;class jn{get currentElement(){return this._stack[this._numElements-1]}get lineIndex(){return this.currentElement.lineIndex}set lineIndex(e){this.currentElement.lineIndex=e}get characterIndex(){return this.currentElement.characterIndex}set characterIndex(e){this.currentElement.characterIndex=e}get characterInLineIndex(){return this.currentElement.characterInLineIndex}set characterInLineIndex(e){this.currentElement.characterInLineIndex=e}get customFlags(){return this.currentElement.customFlags}set customFlags(e){this.currentElement.customFlags=e}get errorReportedAlreadyInScope(){return this.currentElement.reportedErrorInScope}get stackHeight(){return this._numElements}constructor(){this._stack=[],this._numElements=0,this.StringParserState=()=>{this._stack=new Array(200);for(let e=0;e<200;++e)this._stack[e]=new Ye;this._numElements=1},this.Push=()=>{if(this._numElements>=this._stack.length&&this._numElements>0)throw new Error("Stack overflow in parser state.");const e=this._stack[this._numElements-1],t=this._stack[this._numElements];return this._numElements++,t.CopyFrom(e),t.uniqueId},this.Pop=e=>{if(this._numElements==1)throw new Error("Attempting to remove final stack element is illegal! Mismatched Begin/Succceed/Fail?");if(this.currentElement.uniqueId!=e)throw new Error("Mismatched rule IDs while Poping - do you have mismatched Begin/Succeed/Fail?");this._numElements-=1},this.Peek=e=>{if(this.currentElement.uniqueId!=e)throw new Error("Mismatched rule IDs while Peeking - do you have mismatched Begin/Succeed/Fail?");return this._stack[this._numElements-1]},this.PeekPenultimate=()=>this._numElements>=2?this._stack[this._numElements-2]:null,this.Squash=()=>{if(this._numElements<2)throw new Error("Attempting to remove final stack element is illegal! Mismatched Begin/Succceed/Fail?");const e=this._stack[this._numElements-2],t=this._stack[this._numElements-1];e.SquashFrom(t),this._numElements-=1},this.NoteErrorReported=()=>{for(const e of this._stack)e.reportedErrorInScope=!0};for(let e=0;e<200;e++)this._stack[e]=new Ye;this._numElements=1}}const Ae=Symbol("ParseSuccessStruct");class ie{constructor(e){var t=this;this.ParseRule=null,this.errorHandler=null,this.hadError=!1,this.BeginRule=()=>this.state.Push(),this.FailRule=r=>(this.state.Pop(r),null),this.CancelRule=r=>{this.state.Pop(r)},this.SucceedRule=function(r){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;const a=t.state.Peek(r),i=t.state.PeekPenultimate();t.RuleDidSucceed&&t.RuleDidSucceed(s,i,a),t.state.Squash();let o=s;return o===null&&(o=ie.ParseSuccess),o},this.Expect=function(r){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,i=t.ParseObject(r);if(i===null){let o;s===null&&(s=r.name);const h=t.LineRemainder();o=h===null||h.length===0?"end of line":`'${h}'`,t.Error(`Expected ${s} but saw ${o}`),a!==null&&(i=a())}return i},this.Error=function(r){let s=arguments.length>1&&arguments[1]!==void 0&&arguments[1];t.ErrorOnLine(r,t.lineIndex+1,s)},this.ErrorWithParsedObject=function(r,s){let a=arguments.length>2&&arguments[2]!==void 0&&arguments[2];t.ErrorOnLine(r,s.debugMetadata?s.debugMetadata.startLineNumber:-1,a)},this.ErrorOnLine=(r,s,a)=>{if(!this.state.errorReportedAlreadyInScope){const i=a?"Warning":"Error";if(!this.errorHandler)throw new Error(`${i} on line ${s}: ${r}`);this.errorHandler(r,this.index,s-1,a),this.state.NoteErrorReported()}a||(this.hadError=!0)},this.Warning=r=>this.Error(r,!0),this.LineRemainder=()=>this.Peek(()=>this.ParseUntilCharactersFromString(`
\r`)),this.SetFlag=(r,s)=>{s?this.state.customFlags|=r:this.state.customFlags&=~r},this.GetFlag=r=>!!(this.state.customFlags&r),this.ParseObject=r=>{const s=this.BeginRule(),a=this.state.stackHeight,i=r();if(a!==this.state.stackHeight)throw new Error("Mismatched Begin/Fail/Succeed rules");return i===null?this.FailRule(s):(this.SucceedRule(s,i),i)},this.Parse=r=>{const s=this.BeginRule(),a=r();return a===null?(this.FailRule(s),null):(this.SucceedRule(s,a),a)},this.OneOf=r=>{for(const s of r){const a=this.ParseObject(s);if(a!==null)return a}return null},this.OneOrMore=r=>{const s=[];let a=null;do a=this.ParseObject(r),a!==null&&s.push(a);while(a!==null);return s.length>0?s:null},this.Optional=r=>()=>{const s=this.ParseObject(r);return s===null?ie.ParseSuccess:s},this.Exclude=r=>()=>this.ParseObject(r)&&ie.ParseSuccess,this.OptionalExclude=r=>()=>(this.ParseObject(r),ie.ParseSuccess),this.String=r=>()=>this.ParseString(r),this.TryAddResultToList=function(r,s){let a=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2];if(r!==ie.ParseSuccess){if(a&&Array.isArray(r)){const i=r;if(i!==null){for(const o of i)s.push(o);return}}s.push(r)}},this.Interleave=function(r,s){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,i=!(arguments.length>3&&arguments[3]!==void 0)||arguments[3];const o=t.BeginRule(),h=[],u=t.ParseObject(r);if(u===null)return t.FailRule(o);t.TryAddResultToList(u,h,i);let c=null,g=null;do{if(a!==null&&t.Peek(a)!==null||(c=t.ParseObject(s),c===null))break;if(t.TryAddResultToList(c,h,i),g=null,c!==null){if(g=t.ParseObject(r),g===null)break;t.TryAddResultToList(g,h,i)}}while((c!==null||g!==null)&&(c!==ie.ParseSuccess||g!=ie.ParseSuccess)&&t.remainingLength>0);return h.length===0?t.FailRule(o):t.SucceedRule(o,h)},this.ParseString=r=>{if(r.length>this.remainingLength)return null;const s=this.BeginRule();let a=this.index,i=this.characterInLineIndex,o=this.lineIndex,h=!0;for(let u=0;u<r.length;u+=1){const c=r[u];if(this._chars[a]!==c){h=!1;break}c===`
`&&(o++,i=-1),a++,i++}return this.index=a,this.characterInLineIndex=i,this.lineIndex=o,h?this.SucceedRule(s,r):this.FailRule(s)},this.ParseSingleCharacter=()=>{if(this.remainingLength>0){const r=this._chars[this.index];return r===`
`&&(this.lineIndex+=1,this.characterInLineIndex=-1),this.index+=1,this.characterInLineIndex+=1,r}return"0"},this.ParseUntilCharactersFromString=function(r){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;return t.ParseCharactersFromString(r,!1,s)},this.ParseUntilCharactersFromCharSet=function(r){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;return t.ParseCharactersFromCharSet(r,!1,s)},this.ParseCharactersFromString=function(r){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;const i=new P(r);return typeof s=="number"?t.ParseCharactersFromCharSet(i,!0,s):t.ParseCharactersFromCharSet(i,s,a)},this.ParseCharactersFromCharSet=function(r){let s=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;a===-1&&(a=Number.MAX_SAFE_INTEGER);const i=t.index;let o=t.index,h=t.characterInLineIndex,u=t.lineIndex,c=0;for(;o<t._chars.length&&r.set.has(t._chars[o])===s&&c<a;)t._chars[o]===`
`&&(u+=1,h=-1),o+=1,h+=1,c+=1;return t.index=o,t.characterInLineIndex=h,t.lineIndex=u,t.index>i?t._chars.slice(i,t.index).join(""):null},this.Peek=r=>{const s=this.BeginRule(),a=r();return this.CancelRule(s),a},this.ParseInt=()=>{const r=this.index,s=this.characterInLineIndex,a=this.ParseString("-")!==null;this.ParseCharactersFromString(" 	");const i=this.ParseCharactersFromCharSet(ie.numbersCharacterSet);if(i===null)return this.index=r,this.characterInLineIndex=s,null;let o;return Number.isNaN(Number(i))?(this.Error("Failed to read integer value: "+i+". Perhaps it's out of the range of acceptable numbers ink supports? ("+Number.MIN_SAFE_INTEGER+" to "+Number.MAX_SAFE_INTEGER+")"),null):(o=Number(i),a?-o:o)},this.ParseFloat=()=>{const r=this.index,s=this.characterInLineIndex,a=this.ParseInt();if(a!==null&&this.ParseString(".")!==null){const i=this.ParseCharactersFromCharSet(ie.numbersCharacterSet);return+`${a}.${i}`}return this.index=r,this.characterInLineIndex=s,null},this.ParseNewline=()=>{const r=this.BeginRule();return this.ParseString("\r"),this.ParseString(`
`)===null?this.FailRule(r):this.SucceedRule(r,`
`)};const n=this.PreProcessInputString(e);this.state=new jn,this._chars=e?n.split(""):[],this.inputString=n}get currentCharacter(){return this.index>=0&&this.remainingLength>0?this._chars[this.index]:"0"}PreProcessInputString(e){return e}get endOfInput(){return this.index>=this._chars.length}get remainingString(){return this._chars.slice(this.index,this.index+this.remainingLength).join("")}get remainingLength(){return this._chars.length-this.index}get lineIndex(){return this.state.lineIndex}set lineIndex(e){this.state.lineIndex=e}set characterInLineIndex(e){this.state.characterInLineIndex=e}get characterInLineIndex(){return this.state.characterInLineIndex}get index(){return this.state.characterIndex}set index(e){this.state.characterIndex=e}ParseUntil(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;const r=this.BeginRule(),s=new P;t!==null&&(s.set=new Set([...s.set.values(),...t.set.values()])),n!==null&&(s.set=new Set([...s.set.values(),...n.set.values()]));let a="",i=null;for(;;){const o=this.ParseUntilCharactersFromCharSet(s);if(o&&(a+=o),i=this.Peek(e),i!==null)break;{if(this.endOfInput)break;const h=this.currentCharacter;if(t!==null&&t.set.has(h)){a+=h,h===`
`&&(this.lineIndex+=1,this.characterInLineIndex=-1),this.index+=1,this.characterInLineIndex+=1;continue}break}}return a.length>0?this.SucceedRule(r,String(a)):this.FailRule(r)}}ie.ParseSuccess=Ae,ie.numbersCharacterSet=new P("0123456789");class $n extends ie{constructor(){super(...arguments),this._commentOrNewlineStartCharacter=new P(`/\r
`),this._commentBlockEndCharacter=new P("*"),this._newlineCharacters=new P(`
\r`),this.Process=()=>{const e=this.Interleave(this.Optional(this.CommentsAndNewlines),this.Optional(this.MainInk));return e!==null?e.join(""):""},this.MainInk=()=>this.ParseUntil(this.CommentsAndNewlines,this._commentOrNewlineStartCharacter,null),this.CommentsAndNewlines=()=>{let e=this.Interleave(this.Optional(this.ParseNewline),this.Optional(this.ParseSingleComment));return e!==null?e.join(""):null},this.ParseSingleComment=()=>this.OneOf([this.EndOfLineComment,this.BlockComment]),this.EndOfLineComment=()=>this.ParseString("//")===null?null:(this.ParseUntilCharactersFromCharSet(this._newlineCharacters),""),this.BlockComment=()=>{if(this.ParseString("/*")===null)return null;const e=this.lineIndex,t=this.ParseUntil(this.String("*/"),this._commentBlockEndCharacter,null);return this.endOfInput||this.ParseString("*/"),t!=null?`
`.repeat(this.lineIndex-e):null}}PreProcessInputString(e){return e}}class je extends G{constructor(e,t){super(),this.initialCondition=e,this.branches=t,this._reJoinTarget=null,this.GenerateRuntimeObject=()=>{const n=new f;this.initialCondition&&n.AddContent(this.initialCondition.runtimeObject);for(const r of this.branches){const s=r.runtimeObject;n.AddContent(s)}return this.initialCondition===null||this.branches[0].ownExpression===null||this.branches[this.branches.length-1].isElse||n.AddContent(d.PopEvaluatedValue()),this._reJoinTarget=d.NoOp(),n.AddContent(this._reJoinTarget),n},this.initialCondition&&this.AddContent(this.initialCondition),this.branches!==null&&this.AddContent(this.branches)}get typeName(){return"Conditional"}ResolveReferences(e){const t=this._reJoinTarget.path;for(const n of this.branches){if(!n.returnDivert)throw new Error;n.returnDivert.targetPath=t}super.ResolveReferences(e)}}class te extends G{constructor(e){super(),this.text=e,this.GenerateRuntimeObject=()=>new k(this.text),this.toString=()=>this.text}get typeName(){return"Text"}}class bt extends G{get constantName(){var e;return(e=this.constantIdentifier)===null||e===void 0?void 0:e.name}get expression(){if(!this._expression)throw new Error;return this._expression}constructor(e,t){super(),this._expression=null,this.GenerateRuntimeObject=()=>null,this.constantIdentifier=e,t&&(this._expression=this.AddContent(t))}get typeName(){return"CONST"}ResolveReferences(e){super.ResolveReferences(e),e.CheckForNamingCollisions(this,this.constantIdentifier,Y.Var)}}var M;(function(l){l[l.Story=0]="Story",l[l.Knot=1]="Knot",l[l.Stitch=2]="Stitch",l[l.WeavePoint=3]="WeavePoint"})(M||(M={}));class ue extends G{get name(){var e;return((e=this.identifier)===null||e===void 0?void 0:e.name)||null}get runtimeContainer(){return this.runtimeObject}constructor(e,t){super(),this.indentationDepth=t,this.GenerateRuntimeObject=()=>{const n=new f;if(n.name=this.name,this.story.countAllVisits&&(n.visitsShouldBeCounted=!0),n.countingAtStartOnly=!0,this.content)for(const r of this.content)n.AddContent(r.runtimeObject);return n},this.toString=()=>{var n,r;return"- "+(!((n=this.identifier)===null||n===void 0)&&n.name?"("+((r=this.identifier)===null||r===void 0?void 0:r.name)+")":"gather")},e&&(this.identifier=e)}get typeName(){return"Gather"}ResolveReferences(e){super.ResolveReferences(e),this.identifier&&(this.identifier.name||"").length>0&&e.CheckForNamingCollisions(this,this.identifier,Y.SubFlowAndWeave)}}class Ve{get baseTargetLevel(){return this.baseLevelIsAmbiguous?M.Story:this._baseTargetLevel}get baseLevelIsAmbiguous(){return!this._baseTargetLevel}get firstComponent(){return this.components!=null&&this.components.length?this.components[0].name:null}get numberOfComponents(){return this.components?this.components.length:0}get dotSeparatedComponents(){return this._dotSeparatedComponents==null&&(this._dotSeparatedComponents=(this.components?this.components:[]).map(e=>e.name).filter(ft).join(".")),this._dotSeparatedComponents}constructor(e,t){this._dotSeparatedComponents=null,this.toString=()=>this.components===null||this.components.length===0?this.baseTargetLevel===M.WeavePoint?"-> <next gather point>":"<invalid Path>":`-> ${this.dotSeparatedComponents}`,this.ResolveFromContext=n=>{if(this.components==null||this.components.length==0)return null;let r=this.ResolveBaseTarget(n);return r===null?null:this.components.length>1?this.ResolveTailComponents(r):r},this.ResolveBaseTarget=n=>{const r=this.firstComponent;let s=n;for(;s;){const a=s===n,i=this.GetChildFromContext(s,r,null,a);if(i)return i;s=s.parent}return null},this.ResolveTailComponents=n=>{let r=n;if(!this.components)return null;for(let s=1;s<this.components.length;++s){const a=this.components[s].name;let i,o=p(r,q);if(i=o!==null?o.flowLevel+1:M.WeavePoint,r=this.GetChildFromContext(r,a,i),r===null)break}return r},this.GetChildFromContext=function(n,r,s){let a=arguments.length>3&&arguments[3]!==void 0&&arguments[3];const i=s===null,o=p(n,de);if(r&&o!==null&&(i||s===M.WeavePoint))return o.WeavePointNamed(r);let h=p(n,q);if(r&&h!==null){const u=a||h.flowLevel===M.Knot;return h.ContentWithNameAtLevel(r,s,u)}return null},Object.values(M).includes(e)?(this._baseTargetLevel=e,this.components=t||[]):Array.isArray(e)?(this._baseTargetLevel=null,this.components=e||[]):(this._baseTargetLevel=null,this.components=[e])}get typeName(){return"Path"}}class pt extends G{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;super(),this.returnedExpression=null,this.GenerateRuntimeObject=()=>{const t=new f;return this.returnedExpression?t.AddContent(this.returnedExpression.runtimeObject):(t.AddContent(d.EvalStart()),t.AddContent(new we),t.AddContent(d.EvalEnd())),t.AddContent(d.PopFunction()),t},e&&(this.returnedExpression=this.AddContent(e))}get typeName(){return"ReturnType"}}function ot(l){let e=l.parent;for(;e;){if(e.hasOwnProperty("iamFlowbase")&&e.iamFlowbase())return e;e=e.parent}return null}class Te{constructor(e){this.debugMetadata=null,this.toString=()=>this.name||"undefined identifer",this.name=e}get typeName(){return"Identifier"}static Done(){return new Te("DONE")}}class q extends G{get hasParameters(){return this.args!==null&&this.args.length>0}get subFlowsByName(){return this._subFlowsByName}get typeName(){return this.isFunction?"Function":String(this.flowLevel)}get name(){var e;return((e=this.identifier)===null||e===void 0?void 0:e.name)||null}constructor(e){var t;let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,s=arguments.length>3&&arguments[3]!==void 0&&arguments[3],a=arguments.length>4&&arguments[4]!==void 0&&arguments[4];super(),t=this,this.isFunction=s,this._rootWeave=null,this._subFlowsByName=new Map,this._startingSubFlowDivert=null,this._startingSubFlowRuntime=null,this._firstChildFlow=null,this.variableDeclarations=new Map,this.identifier=null,this.args=null,this.iamFlowbase=()=>!0,this.SplitWeaveAndSubFlowContent=(i,o)=>{var h,u;const c=[],g=[];this._subFlowsByName=new Map;for(const w of i){const I=p(w,q);I?(this._firstChildFlow===null&&(this._firstChildFlow=I),g.push(w),!((h=I.identifier)===null||h===void 0)&&h.name&&this._subFlowsByName.set((u=I.identifier)===null||u===void 0?void 0:u.name,I)):c.push(w)}o&&c.push(new ue(null,1),new Q(new Ve(Te.Done())));const v=[];return c.length>0&&(this._rootWeave=new de(c,0),v.push(this._rootWeave)),g.length>0&&v.push(...g),v},this.ResolveVariableWithName=(i,o)=>{var h;const u={},c=o===null?this:ot(o);if(c){if(c.args!==null){for(const g of c.args)if(((h=g.identifier)===null||h===void 0?void 0:h.name)===i)return u.found=!0,u.isArgument=!0,u.ownerFlow=c,u}if(c!==this.story&&c.variableDeclarations.has(i))return u.found=!0,u.ownerFlow=c,u.isTemporary=!0,u}return this.story.variableDeclarations.has(i)?(u.found=!0,u.ownerFlow=this.story,u.isGlobal=!0,u):(u.found=!1,u)},this.AddNewVariableDeclaration=i=>{const o=i.variableName;if(this.variableDeclarations.has(o)){const h=this.variableDeclarations.get(o);let u="";return h.debugMetadata&&(u=` (${h.debugMetadata})`),void this.Error(`found declaration variable '${o}' that was already declared${u}`,i,!1)}this.variableDeclarations.set(i.variableName,i)},this.ResolveWeavePointNaming=()=>{this._rootWeave&&this._rootWeave.ResolveWeavePointNaming();for(const[,i]of this._subFlowsByName)i.hasOwnProperty("ResolveWeavePointNaming")&&i.ResolveWeavePointNaming()},this.GenerateRuntimeObject=()=>{var i;let o=null;this.isFunction?this.CheckForDisallowedFunctionFlowControl():this.flowLevel!==M.Knot&&this.flowLevel!==M.Stitch||(o=this.Find(pt)(),o!==null&&this.Error(`Return statements can only be used in knots that are declared as functions: == function ${this.identifier} ==`,o));const h=new f;h.name=(i=this.identifier)===null||i===void 0?void 0:i.name,this.story.countAllVisits&&(h.visitsShouldBeCounted=!0),this.GenerateArgumentVariableAssignments(h);let u=0;for(;this.content!==null&&u<this.content.length;){const c=this.content[u];if(c instanceof q){const g=c,v=g.runtimeObject;u!==0||g.hasParameters||this.flowLevel!==M.Knot||(this._startingSubFlowDivert=new ee,h.AddContent(this._startingSubFlowDivert),this._startingSubFlowRuntime=v);const w=v,I=h.namedContent.get(w.name)||null;if(I){const X=`${this.GetType()} already contains flow named '${w.name}' (at ${I.debugMetadata})`;this.Error(X,g)}h.AddToNamedContentOnly(w)}else c&&h.AddContent(c.runtimeObject);u+=1}return this.flowLevel===M.Story||this.isFunction||this._rootWeave===null||o!==null||this._rootWeave.ValidateTermination(this.WarningInTermination),h},this.GenerateArgumentVariableAssignments=i=>{var o;if(this.args!==null&&this.args.length!==0)for(let h=this.args.length-1;h>=0;--h){const u=((o=this.args[h].identifier)===null||o===void 0?void 0:o.name)||null,c=new Ie(u,!0);i.AddContent(c)}},this.ContentWithNameAtLevel=function(i){let o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,h=arguments.length>2&&arguments[2]!==void 0&&arguments[2];var u;if((o===t.flowLevel||o===null)&&i===((u=t.identifier)===null||u===void 0?void 0:u.name))return t;if(o===M.WeavePoint||o===null){let g=null;if(t._rootWeave&&(g=t._rootWeave.WeavePointNamed(i),g))return g;if(o===M.WeavePoint)return h?t.DeepSearchForAnyLevelContent(i):null}if(o!==null&&o<t.flowLevel)return null;let c=t._subFlowsByName.get(i)||null;return!c||o!==null&&o!==c.flowLevel?h?t.DeepSearchForAnyLevelContent(i):null:c},this.DeepSearchForAnyLevelContent=i=>{const o=this.ContentWithNameAtLevel(i,M.WeavePoint,!1);if(o)return o;for(const[,h]of this._subFlowsByName){const u=h.ContentWithNameAtLevel(i,null,!0);if(u)return u}return null},this.CheckForDisallowedFunctionFlowControl=()=>{this.flowLevel!==M.Knot&&this.Error("Functions cannot be stitches - i.e. they should be defined as '== function myFunc ==' rather than internal to another knot.");for(const[h,u]of this._subFlowsByName)this.Error(`Functions may not contain stitches, but saw '${h}' within the function '${this.identifier}'`,u);if(!this._rootWeave)throw new Error;const i=this._rootWeave.FindAll(Q)();for(const h of i)h.isFunctionCall||h.parent instanceof ge||this.Error(`Functions may not contain diverts, but saw '${h}'`,h);const o=this._rootWeave.FindAll(J)();for(const h of o)this.Error(`Functions may not contain choices, but saw '${h}'`,h)},this.WarningInTermination=i=>{let o="Apparent loose end exists where the flow runs out. Do you need a '-> DONE' statement, choice or divert?";i.parent===this._rootWeave&&this._firstChildFlow&&(o=`${o} Note that if you intend to enter '${this._firstChildFlow.identifier}' next, you need to divert to it explicitly.`);const h=p(i,Q);h&&h.isTunnel&&(o+=` When final tunnel to '${h.target} ->' returns it won't have anywhere to go.`),this.Warning(o,i)},this.toString=()=>`${this.typeName} '${this.identifier}'`,this.identifier=e,this.args=r,n===null&&(n=[]),this.PreProcessTopLevelObjects(n),n=this.SplitWeaveAndSubFlowContent(n,this.GetType()=="Story"&&!a),this.AddContent(n)}PreProcessTopLevelObjects(e){}ResolveReferences(e){var t,n;if(this._startingSubFlowDivert){if(!this._startingSubFlowRuntime)throw new Error;this._startingSubFlowDivert.targetPath=this._startingSubFlowRuntime.path}if(super.ResolveReferences(e),this.args!==null){for(const r of this.args)e.CheckForNamingCollisions(this,r.identifier,Y.Arg,"argument");for(let r=0;r<this.args.length;r+=1)for(let s=r+1;s<this.args.length;s+=1)((t=this.args[r].identifier)===null||t===void 0?void 0:t.name)==((n=this.args[s].identifier)===null||n===void 0?void 0:n.name)&&this.Error(`Multiple arguments with the same name: '${this.args[r].identifier}'`)}if(this.flowLevel!==M.Story){const r=this.flowLevel===M.Knot?Y.Knot:Y.SubFlowAndWeave;e.CheckForNamingCollisions(this,this.identifier,r)}}}class z extends G{get runtimeContainer(){return this.runtimeObject}constructor(e){super(),this.dontFlatten=!1,this.TrimTrailingWhitespace=()=>{for(let s=this.content.length-1;s>=0;--s){const a=p(this.content[s],te);if(a===null||(a.text=a.text.replace(new RegExp(/[ \t]/g),""),a.text.length!==0))break;this.content.splice(s,1)}},this.GenerateRuntimeObject=()=>{const s=new f;if(this.content!==null)for(const a of this.content){const i=a.runtimeObject;i&&s.AddContent(i)}return this.dontFlatten&&this.story.DontFlattenContainer(s),s},this.toString=()=>`ContentList(${this.content.join(", ")})`,e&&this.AddContent(e);for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];n&&this.AddContent(n)}get typeName(){return"ContentList"}}let De=class extends ${get containerForCount(){return this.pathForCount===null?null:this.ResolvePath(this.pathForCount).container}get pathStringForCount(){return this.pathForCount===null?null:this.CompactPathString(this.pathForCount)}set pathStringForCount(l){this.pathForCount=l===null?null:new R(l)}constructor(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;super(),this.pathForCount=null,this.name=l}toString(){return this.name!=null?"var("+this.name+")":"read_count("+this.pathStringForCount+")"}};class xe extends oe{get name(){return this.path.join(".")}get path(){return this.pathIdentifiers.map(e=>e.name).filter(ft)}get identifier(){if(!this.pathIdentifiers||this.pathIdentifiers.length==0)return null;const e=this.path.join(".");return new Te(e)}get runtimeVarRef(){return this._runtimeVarRef}constructor(e){super(),this.pathIdentifiers=e,this._runtimeVarRef=null,this.isConstantReference=!1,this.isListItemReference=!1,this.GenerateIntoContainer=t=>{let n=this.story.constants.get(this.name);if(n)return n.GenerateConstantIntoContainer(t),void(this.isConstantReference=!0);if(this._runtimeVarRef=new De(this.name),this.path.length===1||this.path.length===2){let r="",s="";this.path.length===1?r=this.path[0]:(s=this.path[0],r=this.path[1]),this.story.ResolveListItem(s,r,this)&&(this.isListItemReference=!0)}t.AddContent(this._runtimeVarRef)},this.toString=()=>`{${this.path.join(".")}}`}get typeName(){return"ref"}ResolveReferences(e){if(super.ResolveReferences(e),this.isConstantReference||this.isListItemReference)return;const t=new Ve(this.pathIdentifiers),n=t.ResolveFromContext(this);if(n){if(!n.containerForCounting)throw new Error;if(n.containerForCounting.visitsShouldBeCounted=!0,this._runtimeVarRef===null)return;this._runtimeVarRef.pathForCount=n.runtimePath,this._runtimeVarRef.name=null;let r=p(n,q);r&&r.isFunction&&(this.parent instanceof de||this.parent instanceof z||this.parent instanceof q)&&this.Warning(`'${r.identifier}' being used as read count rather than being called as function. Perhaps you intended to write ${r.identifier}()`)}else{if(this.path.length>1){let r=`Could not find target for read count: ${t}`;return this.path.length<=2&&(r+=`, or couldn't find list item with the name ${this.path.join(",")}`),void this.Error(r)}e.ResolveVariableWithName(this.name,this).found||this.Error(`Unresolved variable: ${this.name}`,this)}}}class ye extends oe{get proxyDivert(){return this._proxyDivert}get name(){return this._proxyDivert.target.firstComponent||""}get args(){return this._proxyDivert.args}get runtimeDivert(){return this._proxyDivert.runtimeDivert}get isChoiceCount(){return this.name==="CHOICE_COUNT"}get isTurns(){return this.name==="TURNS"}get isTurnsSince(){return this.name==="TURNS_SINCE"}get isRandom(){return this.name==="RANDOM"}get isSeedRandom(){return this.name==="SEED_RANDOM"}get isListRange(){return this.name==="LIST_RANGE"}get isListRandom(){return this.name==="LIST_RANDOM"}get isReadCount(){return this.name==="READ_COUNT"}constructor(e,t){super(),this._divertTargetToCount=null,this._variableReferenceToCount=null,this.shouldPopReturnedValue=!1,this.GenerateIntoContainer=n=>{const r=this.story.ResolveList(this.name);let s=!1;if(this.isChoiceCount)this.args.length>0&&this.Error("The CHOICE_COUNT() function shouldn't take any arguments"),n.AddContent(d.ChoiceCount());else if(this.isTurns)this.args.length>0&&this.Error("The TURNS() function shouldn't take any arguments"),n.AddContent(d.Turns());else if(this.isTurnsSince||this.isReadCount){const a=p(this.args[0],ge),i=p(this.args[0],xe);if(this.args.length!==1||a===null&&i===null)return void this.Error(`The ${this.name}() function should take one argument: a divert target to the target knot, stitch, gather or choice you want to check. e.g. TURNS_SINCE(-> myKnot)`);a?(this._divertTargetToCount=a,this.AddContent(this._divertTargetToCount),this._divertTargetToCount.GenerateIntoContainer(n)):i&&(this._variableReferenceToCount=i,this.AddContent(this._variableReferenceToCount),this._variableReferenceToCount.GenerateIntoContainer(n)),this.isTurnsSince?n.AddContent(d.TurnsSince()):n.AddContent(d.ReadCount())}else if(this.isRandom){this.args.length!==2&&this.Error("RANDOM should take 2 parameters: a minimum and a maximum integer");for(let a=0;a<this.args.length;a+=1){const i=p(this.args[a],Z);if(i&&!i.isInt()){const o=a===0?"minimum":"maximum";this.Error(`RANDOM's ${o} parameter should be an integer`)}this.args[a].GenerateIntoContainer(n)}n.AddContent(d.Random())}else if(this.isSeedRandom){this.args.length!==1&&this.Error("SEED_RANDOM should take 1 parameter - an integer seed");const a=p(this.args[0],Z);a&&!a.isInt()&&this.Error("SEED_RANDOM's parameter should be an integer seed"),this.args[0].GenerateIntoContainer(n),n.AddContent(d.SeedRandom())}else if(this.isListRange){this.args.length!==3&&this.Error("LIST_RANGE should take 3 parameters - a list, a min and a max");for(let a=0;a<this.args.length;a+=1)this.args[a].GenerateIntoContainer(n);n.AddContent(d.ListRange())}else if(this.isListRandom)this.args.length!==1&&this.Error("LIST_RANDOM should take 1 parameter - a list"),this.args[0].GenerateIntoContainer(n),n.AddContent(d.ListRandom());else if(y.CallExistsWithName(this.name)){const a=y.CallWithName(this.name);if(a.numberOfParameters!==this.args.length){let i=`${ye.name} should take ${a.numberOfParameters} parameter`;a.numberOfParameters>1&&(i+="s"),this.Error(i)}for(let i=0;i<this.args.length;i+=1)this.args[i].GenerateIntoContainer(n);n.AddContent(y.CallWithName(this.name))}else if(r!==null)if(this.args.length>1&&this.Error("Can currently only construct a list from one integer (or an empty list from a given list definition)"),this.args.length===1)n.AddContent(new k(this.name)),this.args[0].GenerateIntoContainer(n),n.AddContent(d.ListFromInt());else{const a=new _;a.SetInitialOriginName(this.name),n.AddContent(new F(a))}else n.AddContent(this._proxyDivert.runtimeObject),s=!0;s||this.content.splice(this.content.indexOf(this._proxyDivert),1),this.shouldPopReturnedValue&&n.AddContent(d.PopEvaluatedValue())},this.toString=()=>{const n=this.args.join(", ");return`${this.name}(${n})`},this._proxyDivert=new Q(new Ve(e),t),this._proxyDivert.isFunctionCall=!0,this.AddContent(this._proxyDivert)}get typeName(){return"FunctionCall"}ResolveReferences(e){if(super.ResolveReferences(e),!this.content.includes(this._proxyDivert)&&this.args!==null)for(const t of this.args)t.ResolveReferences(e);if(this._divertTargetToCount){const t=this._divertTargetToCount.divert,n=t.runtimeDivert.variableDivertName!=null;if(n)return void this.Error(`When getting the TURNS_SINCE() of a variable target, remove the '->' - i.e. it should just be TURNS_SINCE(${t.runtimeDivert.variableDivertName})`);const r=t.targetContent;if(r===null)n||this.Error(`Failed to find target for TURNS_SINCE: '${t.target}'`);else{if(!r.containerForCounting)throw new Error;r.containerForCounting.turnIndexShouldBeCounted=!0}}else if(this._variableReferenceToCount){const t=this._variableReferenceToCount.runtimeVarRef;if(!t)throw new Error;t.pathForCount!==null&&this.Error(`Should be '${ye.name}'(-> '${this._variableReferenceToCount.name}). Usage without the '->' only makes sense for variable targets.`)}}}ye.IsBuiltIn=l=>!!y.CallExistsWithName(l)||l==="CHOICE_COUNT"||l==="TURNS_SINCE"||l==="TURNS"||l==="RANDOM"||l==="SEED_RANDOM"||l==="LIST_VALUE"||l==="LIST_RANDOM"||l==="READ_COUNT";class Rt extends oe{get subExpressions(){return this.content}constructor(e){super(),this.GenerateIntoContainer=t=>{let n=!0;for(const r of this.subExpressions)r.GenerateIntoContainer(t),n||t.AddContent(y.CallWithName("&&")),n=!1},this.AddContent(e)}get typeName(){return"MultipleConditionExpression"}}class ge extends oe{get runtimeDivert(){if(!this._runtimeDivert)throw new Error;return this._runtimeDivert}get runtimeDivertTargetValue(){if(!this._runtimeDivertTargetValue)throw new Error;return this._runtimeDivertTargetValue}constructor(e){super(),this._runtimeDivert=null,this._runtimeDivertTargetValue=null,this.GenerateIntoContainer=t=>{this.divert.GenerateRuntimeObject(),this._runtimeDivert=this.divert.runtimeDivert,this._runtimeDivertTargetValue=new ce,t.AddContent(this.runtimeDivertTargetValue)},this.Equals=t=>{const n=p(t,ge);return!n||!this.divert.target||!n.divert.target?!1:this.divert.target.dotSeparatedComponents===n.divert.target.dotSeparatedComponents},this.divert=this.AddContent(e)}get typeName(){return"DivertTarget"}ResolveReferences(e){if(super.ResolveReferences(e),this.divert.isDone||this.divert.isEnd)return void this.Error("Can't use -> DONE or -> END as variable divert targets",this);let t=this;for(;t&&t instanceof oe;){let r=!1,s=!1;const a=t.parent;if(a instanceof Ot){const i=a;i.opName!=="=="&&i.opName!=="!="?r=!0:(i.leftExpression instanceof ge||i.leftExpression instanceof xe)&&(i.rightExpression instanceof ge||i.rightExpression instanceof xe)||(r=!0),s=!0}else if(a instanceof ye){const i=a;i.isTurnsSince||i.isReadCount||(r=!0),s=!0}else(a instanceof oe||a instanceof Rt||a instanceof J&&a.condition===t||a instanceof je||a instanceof Me)&&(r=!0,s=!0);if(r&&this.Error(`Can't use a divert target like that. Did you intend to call '${this.divert.target}' as a function: likeThis(), or check the read count: likeThis, with no arrows?`,this),s)break;t=a}if(this.runtimeDivert.hasVariableTarget){if(!this.divert.target)throw new Error;this.Error(`Since '${this.divert.target.dotSeparatedComponents}' is a variable, it shouldn't be preceded by '->' here.`)}this.runtimeDivert.targetPath&&(this.runtimeDivertTargetValue.targetPath=this.runtimeDivert.targetPath);let n=this.divert.targetContent;if(n!==null){let r=n.containerForCounting;if(r!==null){const a=p(this.parent,ye);a&&a.isTurnsSince||(r.visitsShouldBeCounted=!0),r.turnIndexShouldBeCounted=!0}let s=p(n,q);if(s!=null&&s.args!==null)for(const a of s.args)a.isByReference&&this.Error(`Can't store a divert target to a knot or function that has by-reference arguments ('${s.identifier}' has 'ref ${a.identifier}').`)}}}class Q extends G{get runtimeDivert(){if(!this._runtimeDivert)throw new Error;return this._runtimeDivert}set runtimeDivert(e){this._runtimeDivert=e}get isEnd(){return!!(this.target&&this.target.dotSeparatedComponents==="END")}get isDone(){return!!(this.target&&this.target.dotSeparatedComponents==="DONE")}constructor(e,t){super(),this.args=[],this.target=null,this.targetContent=null,this._runtimeDivert=null,this.isFunctionCall=!1,this.isEmpty=!1,this.isTunnel=!1,this.isThread=!1,this.GenerateRuntimeObject=()=>{if(this.isEnd)return d.End();if(this.isDone)return d.Done();this.runtimeDivert=new ee,this.ResolveTargetContent(),this.CheckArgumentValidity();const n=this.args!==null&&this.args.length>0;if(n||this.isFunctionCall||this.isTunnel||this.isThread){const r=new f;if(n){this.isFunctionCall||r.AddContent(d.EvalStart());let s=null;this.targetContent&&(s=this.targetContent.args);for(let a=0;a<this.args.length;++a){const i=this.args[a];let o=null;if(s&&a<s.length&&(o=s[a]),o&&o.isByReference){const h=p(i,xe);if(!h){this.Error(`Expected variable name to pass by reference to 'ref ${o.identifier}' but saw ${i}`);break}const u=new Ve(h.pathIdentifiers);if(u.ResolveFromContext(this)){this.Error(`can't pass a read count by reference. '${u.dotSeparatedComponents}' is a knot/stitch/label, but '${this.target.dotSeparatedComponents}' requires the name of a VAR to be passed.`);break}const c=new ve(h.name);r.AddContent(c)}else i.GenerateIntoContainer(r)}this.isFunctionCall||r.AddContent(d.EvalEnd())}return this.isThread?r.AddContent(d.StartThread()):(this.isFunctionCall||this.isTunnel)&&(this.runtimeDivert.pushesToStack=!0,this.runtimeDivert.stackPushType=this.isFunctionCall?A.Function:A.Tunnel),r.AddContent(this.runtimeDivert),r}return this.runtimeDivert},this.PathAsVariableName=()=>this.target?this.target.firstComponent:null,this.ResolveTargetContent=()=>{if(!this.isEmpty&&!this.isEnd&&this.targetContent===null){let n=this.PathAsVariableName();if(n!==null){const r=p(ot(this),q);if(r){const s=r.ResolveVariableWithName(n,this);if(s.found){if(s.isArgument&&s.ownerFlow&&s.ownerFlow.args){let a=s.ownerFlow.args.find(i=>{var o;return((o=i.identifier)===null||o===void 0?void 0:o.name)==n});a&&!a.isDivertTarget&&this.Error(`Since '${a.identifier}' is used as a variable divert target (on ${this.debugMetadata}), it should be marked as: -> ${a.identifier}`,s.ownerFlow)}return void(this.runtimeDivert.variableDivertName=n)}}}if(!this.target)throw new Error;this.targetContent=this.target.ResolveFromContext(this)}},this.CheckArgumentValidity=()=>{if(this.isEmpty)return;let n=0;if(this.args!==null&&this.args.length>0&&(n=this.args.length),this.targetContent===null)return;const r=p(this.targetContent,q);if(!(n!==0||r!==null&&r.hasParameters))return;if(r===null&&n>0)return void this.Error("target needs to be a knot or stitch in order to pass arguments");if(r!==null&&(r.args===null||!r.args&&n>0))return void this.Error(`target (${r.name}) doesn't take parameters`);if(this.parent instanceof ge)return void(n>0&&this.Error("can't store arguments in a divert target variable"));const s=r.args.length;if(s!==n){let a;return a=n===0?"but there weren't any passed to it":n<s?`but only got ${n}`:`but got ${n}`,void this.Error(`to '${r.identifier}' requires ${s} arguments, ${a}`)}for(let a=0;a<s;++a){const i=r.args[a],o=this.args[a];if(i.isDivertTarget){let h=p(o,xe);if(o instanceof ge||h!==null){if(h){const u=new Ve(h.pathIdentifiers);u.ResolveFromContext(h)&&this.Error(`Passing read count of '${u.dotSeparatedComponents}' instead of a divert target. You probably meant '${u}'`)}}else this.Error(`Target '${r.identifier}' expects a divert target for the parameter named -> ${i.identifier} but saw ${o}`,o)}}r!==null||this.Error("Can't call as a function or with arguments unless it's a knot or stitch")},this.CheckExternalArgumentValidity=n=>{const r=this.target?this.target.firstComponent:null,s=n.externals.get(r);if(!s)throw new Error("external not found");const a=s.argumentNames.length;let i=0;this.args&&(i=this.args.length),i!==a&&this.Error(`incorrect number of arguments sent to external function '${r}'. Expected ${a} but got ${i}`)},this.toString=()=>{let n="";return this.target===null?"-> <empty divert>":(n+=this.target.toString(),this.isTunnel&&(n+=" ->"),this.isFunctionCall&&(n+=" ()"),n)},e&&(this.target=e),t&&(this.args=t,this.AddContent(t))}get typeName(){return"Divert"}ResolveReferences(e){if(this.isEmpty||this.isEnd||this.isDone)return;if(!this.runtimeDivert)throw new Error;this.targetContent&&(this.runtimeDivert.targetPath=this.targetContent.runtimePath),super.ResolveReferences(e);let t=p(this.targetContent,q);t&&(!t.isFunction&&this.isFunctionCall?super.Error(`${t.identifier} hasn't been marked as a function, but it's being called as one. Do you need to declare the knot as '== function ${t.identifier} =='?`):!t.isFunction||this.isFunctionCall||this.parent instanceof ge||super.Error(t.identifier+" can't be diverted to. It can only be called as a function since it's been marked as such: '"+t.identifier+"(...)'"));const n=this.targetContent!==null;let r=!1,s=!1;if(!this.target)throw new Error;if(this.target.numberOfComponents===1){if(!this.target.firstComponent)throw new Error;if(r=ye.IsBuiltIn(this.target.firstComponent),s=e.IsExternal(this.target.firstComponent),r||s)return this.isFunctionCall||super.Error(`${this.target.firstComponent} must be called as a function: ~ ${this.target.firstComponent}()`),void(s&&(this.runtimeDivert.isExternal=!0,this.args!==null&&(this.runtimeDivert.externalArgs=this.args.length),this.runtimeDivert.pushesToStack=!1,this.runtimeDivert.targetPath=new R(this.target.firstComponent),this.CheckExternalArgumentValidity(e)))}this.runtimeDivert.variableDivertName==null&&(n||r||s||this.Error(`target not found: '${this.target}'`))}Error(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];t!==this&&t?super.Error(e,t):this.isFunctionCall?super.Error(`Function call ${e}`,t,n):super.Error(`Divert ${e}`,t,n)}}class qn{constructor(e,t){this.divert=e,this.targetRuntimeObj=t}}class Xn{constructor(e,t){this.divert=e,this.targetContent=t}}var D;(function(l){l[l.Stopping=1]="Stopping",l[l.Cycle=2]="Cycle",l[l.Shuffle=4]="Shuffle",l[l.Once=8]="Once"})(D||(D={}));class Ke extends G{constructor(e,t){super(),this.sequenceType=t,this._sequenceDivertsToResolve=[],this.GenerateRuntimeObject=()=>{const n=new f;n.visitsShouldBeCounted=!0,n.countingAtStartOnly=!0,this._sequenceDivertsToResolve=[],n.AddContent(d.EvalStart()),n.AddContent(d.VisitIndex());const r=(this.sequenceType&D.Once)>0,s=(this.sequenceType&D.Cycle)>0,a=(this.sequenceType&D.Stopping)>0,i=(this.sequenceType&D.Shuffle)>0;let o=this.sequenceElements.length;if(r&&(o+=1),a||r?(n.AddContent(new S(o-1)),n.AddContent(y.CallWithName("MIN"))):s&&(n.AddContent(new S(this.sequenceElements.length)),n.AddContent(y.CallWithName("%"))),i){const u=d.NoOp();if(r||a){const g=a?this.sequenceElements.length-1:this.sequenceElements.length;n.AddContent(d.Duplicate()),n.AddContent(new S(g)),n.AddContent(y.CallWithName("=="));const v=new ee;v.isConditional=!0,n.AddContent(v),this.AddDivertToResolve(v,u)}let c=this.sequenceElements.length;a&&(c-=1),n.AddContent(new S(c)),n.AddContent(d.SequenceShuffleIndex()),(r||a)&&n.AddContent(u)}n.AddContent(d.EvalEnd());const h=d.NoOp();for(let u=0;u<o;u+=1){n.AddContent(d.EvalStart()),n.AddContent(d.Duplicate()),n.AddContent(new S(u)),n.AddContent(y.CallWithName("==")),n.AddContent(d.EvalEnd());const c=new ee;let g;c.isConditional=!0,n.AddContent(c),u<this.sequenceElements.length?g=this.sequenceElements[u].runtimeObject:g=new f,g.name=`s${u}`,g.InsertContent(d.PopEvaluatedValue(),0);const v=new ee;g.AddContent(v),n.AddToNamedContentOnly(g),this.AddDivertToResolve(c,g),this.AddDivertToResolve(v,h)}return n.AddContent(h),n},this.AddDivertToResolve=(n,r)=>{this._sequenceDivertsToResolve.push(new Xn(n,r))},this.sequenceType=t,this.sequenceElements=[];for(const n of e){const r=n.content;let s=null;s=r===null||r.length===0?n:new de(r),this.sequenceElements.push(s),this.AddContent(s)}}get typeName(){return"Sequence"}ResolveReferences(e){super.ResolveReferences(e);for(const t of this._sequenceDivertsToResolve)t.divert.targetPath=t.targetContent.path}}class gt extends G{constructor(){super(...arguments),this._overrideDivertTarget=null,this._divertAfter=null,this.GenerateRuntimeObject=()=>{const e=new f;if(e.AddContent(d.EvalStart()),this.divertAfter){const t=this.divertAfter.GenerateRuntimeObject(),n=t;if(n){const s=this.divertAfter.args;if(s!==null&&s.length>0){let a=-1,i=-1;for(let o=0;o<n.content.length;o+=1){const h=n.content[o];h&&(a==-1&&h.commandType===d.CommandType.EvalStart?a=o:h.commandType===d.CommandType.EvalEnd&&(i=o))}for(let o=a+1;o<i;o+=1)n.content[o].parent=null,e.AddContent(n.content[o])}}let r=p(t,ee);if(r!=null&&r.hasVariableTarget){let s=new De(r.variableDivertName);e.AddContent(s)}else this._overrideDivertTarget=new ce,e.AddContent(this._overrideDivertTarget)}else e.AddContent(new we);return e.AddContent(d.EvalEnd()),e.AddContent(d.PopTunnel()),e},this.toString=()=>` -> ${this._divertAfter}`}get divertAfter(){return this._divertAfter}set divertAfter(e){this._divertAfter=e,this._divertAfter&&this.AddContent(this._divertAfter)}get typeName(){return"TunnelOnwards"}ResolveReferences(e){super.ResolveReferences(e),this.divertAfter&&this.divertAfter.targetContent&&(this._overrideDivertTarget.targetPath=this.divertAfter.targetContent.runtimePath)}}let Lt=class{constructor(l,e){this._name=l||"",this._items=null,this._itemNameToValues=e||new Map}get name(){return this._name}get items(){if(this._items==null){this._items=new Map;for(let[l,e]of this._itemNameToValues){let t=new T(this.name,l);this._items.set(t.serialized(),e)}}return this._items}ValueForItem(l){if(!l.itemName)return 0;let e=this._itemNameToValues.get(l.itemName);return e!==void 0?e:0}ContainsItem(l){return!!l.itemName&&l.originName==this.name&&this._itemNameToValues.has(l.itemName)}ContainsItemWithName(l){return this._itemNameToValues.has(l)}TryGetItemWithValue(l,e){for(let[t,n]of this._itemNameToValues)if(n==l)return{result:new T(this.name,t),exists:!0};return{result:T.Null,exists:!1}}TryGetValueForItem(l,e){if(!l.itemName)return{result:0,exists:!1};let t=this._itemNameToValues.get(l.itemName);return t?{result:t,exists:!0}:{result:0,exists:!1}}};class Ct extends G{get typeName(){return"ListDefinition"}get runtimeListDefinition(){var e;const t=new Map;for(const n of this.itemDefinitions)t.has(n.name)?this.Error(`List '${this.identifier}' contains duplicate items called '${n.name}'`):t.set(n.name,n.seriesValue);return new Lt(((e=this.identifier)===null||e===void 0?void 0:e.name)||"",t)}constructor(e){super(),this.itemDefinitions=e,this.identifier=null,this.variableAssignment=null,this._elementsByName=null,this.ItemNamed=n=>{if(this._elementsByName===null){this._elementsByName=new Map;for(const r of this.itemDefinitions)this._elementsByName.set(r.name,r)}return this._elementsByName.get(n)||null},this.GenerateRuntimeObject=()=>{var n,r;const s=new _;for(const a of this.itemDefinitions)if(a.inInitialList){const i=new T(((n=this.identifier)===null||n===void 0?void 0:n.name)||null,a.name||null);s.Add(i,a.seriesValue)}return s.SetInitialOriginName(((r=this.identifier)===null||r===void 0?void 0:r.name)||""),new F(s)};let t=1;for(const n of this.itemDefinitions)n.explicitValue!==null&&(t=n.explicitValue),n.seriesValue=t,t+=1;this.AddContent(e)}ResolveReferences(e){super.ResolveReferences(e),e.CheckForNamingCollisions(this,this.identifier,Y.List)}}class tt extends G{get variableName(){return this.variableIdentifier.name}get typeName(){return this.isNewTemporaryDeclaration?"temp":this.isGlobalDeclaration?this.listDefinition!==null?"LIST":"VAR":"variable assignment"}get isDeclaration(){return this.isGlobalDeclaration||this.isNewTemporaryDeclaration}constructor(e){let{assignedExpression:t,isGlobalDeclaration:n,isTemporaryNewDeclaration:r,listDef:s,variableIdentifier:a}=e;super(),this._runtimeAssignment=null,this.expression=null,this.listDefinition=null,this.GenerateRuntimeObject=()=>{let i=null;if(this.isGlobalDeclaration?i=this.story:this.isNewTemporaryDeclaration&&(i=ot(this)),i&&i.AddNewVariableDeclaration(this),this.isGlobalDeclaration)return null;const o=new f;return this.expression?o.AddContent(this.expression.runtimeObject):this.listDefinition&&o.AddContent(this.listDefinition.runtimeObject),this._runtimeAssignment=new Ie(this.variableName,this.isNewTemporaryDeclaration),o.AddContent(this._runtimeAssignment),o},this.toString=()=>`${this.isGlobalDeclaration?"VAR":this.isNewTemporaryDeclaration?"~ temp":""} ${this.variableName}`,this.variableIdentifier=a,this.isGlobalDeclaration=!!n,this.isNewTemporaryDeclaration=!!r,s instanceof Ct?(this.listDefinition=this.AddContent(s),this.listDefinition.variableAssignment=this,this.isGlobalDeclaration=!0):t&&(this.expression=this.AddContent(t))}ResolveReferences(e){if(super.ResolveReferences(e),this.isDeclaration&&this.listDefinition===null&&e.CheckForNamingCollisions(this,this.variableIdentifier,this.isGlobalDeclaration?Y.Var:Y.Temp),this.isGlobalDeclaration){const t=p(this.expression,xe);!t||t.isConstantReference||t.isListItemReference||this.Error("global variable assignments cannot refer to other variables, only literal values, constants and list items")}if(!this.isNewTemporaryDeclaration){const t=e.ResolveVariableWithName(this.variableName,this);t.found||(this.variableName in this.story.constants?this.Error(`Can't re-assign to a constant (do you need to use VAR when declaring '${this.variableName}'?)`,this):this.Error(`Variable could not be found to assign to: '${this.variableName}'`,this)),this._runtimeAssignment&&(this._runtimeAssignment.isGlobal=t.isGlobal)}}}class de extends G{get rootContainer(){return this._rootContainer||(this._rootContainer=this.GenerateRuntimeObject()),this._rootContainer}get namedWeavePoints(){return this._namedWeavePoints}get lastParsedSignificantObject(){if(this.content.length===0)return null;let e=null;for(let n=this.content.length-1;n>=0;--n){e=this.content[n];let r=p(e,te);if((!r||r.text!==`
`)&&!this.IsGlobalDeclaration(e))break}const t=p(e,de);return t&&(e=t.lastParsedSignificantObject),e}constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;super(),this.previousWeavePoint=null,this.addContentToPreviousWeavePoint=!1,this.hasSeenChoiceInSection=!1,this.currentContainer=null,this._unnamedGatherCount=0,this._choiceCount=0,this._rootContainer=null,this._namedWeavePoints=new Map,this.looseEnds=[],this.gatherPointsToResolve=[],this.ResolveWeavePointNaming=()=>{var n,r,s;const a=[...this.FindAll(ue)(i=>!(i.name===null||i.name===void 0)),...this.FindAll(J)(i=>!(i.name===null||i.name===void 0))];this._namedWeavePoints=new Map;for(const i of a){const o=this.namedWeavePoints.get(((n=i.identifier)===null||n===void 0?void 0:n.name)||"");if(o){const h=o instanceof ue?"gather":"choice",u=o;this.Error(`A ${h} with the same label name '${i.name}' already exists in this context on line ${u.debugMetadata?u.debugMetadata.startLineNumber:"NO DEBUG METADATA AVAILABLE"}`,i)}!((r=i.identifier)===null||r===void 0)&&r.name&&this.namedWeavePoints.set((s=i.identifier)===null||s===void 0?void 0:s.name,i)}},this.ConstructWeaveHierarchyFromIndentation=()=>{let n=0;for(;n<this.content.length;){const r=this.content[n];if(r instanceof J||r instanceof ue){const s=r.indentationDepth-1;if(s>this.baseIndentIndex){let a=n;for(;n<this.content.length;){const u=p(this.content[n],J)||p(this.content[n],ue);if(u!==null&&u.indentationDepth-1<=this.baseIndentIndex)break;n+=1}const i=n-a,o=this.content.slice(a,a+i);this.content.splice(a,i);const h=new de(o,s);this.InsertContent(a,h),n=a}}n+=1}},this.DetermineBaseIndentationFromContent=n=>{for(const r of n)if(r instanceof J||r instanceof ue)return r.indentationDepth-1;return 0},this.GenerateRuntimeObject=()=>{this._rootContainer=new f,this.currentContainer=this._rootContainer,this.looseEnds=[],this.gatherPointsToResolve=[];for(const n of this.content)if(n instanceof J||n instanceof ue)this.AddRuntimeForWeavePoint(n);else if(n instanceof de){const r=n;this.AddRuntimeForNestedWeave(r),this.gatherPointsToResolve.splice(0,0,...r.gatherPointsToResolve)}else this.AddGeneralRuntimeContent(n.runtimeObject);return this.PassLooseEndsToAncestors(),this._rootContainer},this.AddRuntimeForGather=n=>{const r=!this.hasSeenChoiceInSection;this.hasSeenChoiceInSection=!1;const s=n.runtimeContainer;if(n.name||(s.name=`g-${this._unnamedGatherCount}`,this._unnamedGatherCount+=1),r){if(!this.currentContainer)throw new Error;this.currentContainer.AddContent(s)}else this.rootContainer.AddToNamedContentOnly(s);for(const a of this.looseEnds){const i=a;if(i instanceof ue&&i.indentationDepth==n.indentationDepth)continue;let o=null;if(i instanceof Q)o=i.runtimeObject;else{o=new ee;const h=i;if(!h.runtimeContainer)throw new Error;h.runtimeContainer.AddContent(o)}this.gatherPointsToResolve.push(new qn(o,s))}this.looseEnds=[],this.currentContainer=s},this.AddRuntimeForWeavePoint=n=>{if(n instanceof ue)this.AddRuntimeForGather(n);else if(n instanceof J){if(!this.currentContainer)throw new Error;this.previousWeavePoint instanceof ue&&this.looseEnds.splice(this.looseEnds.indexOf(this.previousWeavePoint),1);const r=n;if(this.currentContainer.AddContent(r.runtimeObject),!r.innerContentContainer)throw new Error;r.innerContentContainer.name=`c-${this._choiceCount}`,this.currentContainer.AddToNamedContentOnly(r.innerContentContainer),this._choiceCount+=1,this.hasSeenChoiceInSection=!0}this.addContentToPreviousWeavePoint=!1,this.WeavePointHasLooseEnd(n)&&(this.looseEnds.push(n),p(n,J)&&(this.addContentToPreviousWeavePoint=!0)),this.previousWeavePoint=n},this.AddRuntimeForNestedWeave=n=>{this.AddGeneralRuntimeContent(n.rootContainer),this.previousWeavePoint!==null&&(this.looseEnds.splice(this.looseEnds.indexOf(this.previousWeavePoint),1),this.addContentToPreviousWeavePoint=!1)},this.AddGeneralRuntimeContent=n=>{if(n!==null)if(this.addContentToPreviousWeavePoint){if(!this.previousWeavePoint||!this.previousWeavePoint.runtimeContainer)throw new Error;this.previousWeavePoint.runtimeContainer.AddContent(n)}else{if(!this.currentContainer)throw new Error;this.currentContainer.AddContent(n)}},this.PassLooseEndsToAncestors=()=>{if(this.looseEnds.length===0)return;let n=null,r=null,s=!1;for(let a=this.parent;a!==null;a=a.parent){const i=p(a,de);i&&(s||n!==null||(n=i),s&&r===null&&(r=i)),(a instanceof Ke||a instanceof je)&&(s=!0)}if(n!==null||r!==null)for(let a=this.looseEnds.length-1;a>=0;a-=1){const i=this.looseEnds[a];let o=!1;if(s){if(i instanceof J&&n!==null)n.ReceiveLooseEnd(i),o=!0;else if(!(i instanceof J)){const h=n||r;h!==null&&(h.ReceiveLooseEnd(i),o=!0)}}else n!=null&&n.hasOwnProperty("ReceiveLooseEnd")&&n.ReceiveLooseEnd(i),o=!0;o&&this.looseEnds.splice(a,1)}},this.ReceiveLooseEnd=n=>{this.looseEnds.push(n)},this.WeavePointNamed=n=>this.namedWeavePoints&&this.namedWeavePoints.get(n)||null,this.IsGlobalDeclaration=n=>{const r=p(n,tt);return r&&r.isGlobalDeclaration&&r.isDeclaration?!0:!!p(n,bt)},this.ContentThatFollowsWeavePoint=n=>{const r=[],s=n;if(s.content!==null)for(const i of s.content)this.IsGlobalDeclaration(i)||r.push(i);const a=p(s.parent,de);if(a===null)throw new Error("Expected weave point parent to be weave?");for(let i=a.content.indexOf(s)+1;i<a.content.length;i+=1){const o=a.content[i];if(!this.IsGlobalDeclaration(o)){if(o instanceof J||o instanceof ue||o instanceof de)break;r.push(o)}}return r},this.ValidateTermination=n=>{if(!(this.lastParsedSignificantObject instanceof rt))if(this.looseEnds!==null&&this.looseEnds.length>0)for(const r of this.looseEnds){const s=this.ContentThatFollowsWeavePoint(r);this.ValidateFlowOfObjectsTerminates(s,r,n)}else{for(const r of this.content)if(r instanceof J||r instanceof Q)return;this.ValidateFlowOfObjectsTerminates(this.content,this,n)}},this.BadNestedTerminationHandler=n=>{let r=null;for(let a=n.parent;a!==null;a=a.parent)if(a instanceof Ke||a instanceof je){r=p(a,je);break}let s="Choices nested in conditionals or sequences need to explicitly divert afterwards.";r!==null&&r.FindAll(J)().length===1&&(s=`Choices with conditions should be written: '* {condition} choice'. Otherwise, ${s.toLowerCase()}`),this.Error(s,n)},this.ValidateFlowOfObjectsTerminates=(n,r,s)=>{let a=!1,i=r;for(const o of n){if(o.Find(Q)(h=>!(h.isThread||h.isTunnel||h.isFunctionCall||h.parent instanceof ge))!==null&&(a=!0),o.Find(gt)()!=null){a=!0;break}i=o}if(!a){if(i instanceof rt)return;s(i)}},this.WeavePointHasLooseEnd=n=>{if(n.content===null)return!0;for(let r=n.content.length-1;r>=0;--r){let s=p(n.content[r],Q);if(s&&!(s.isThread||s.isTunnel||s.isFunctionCall))return!1}return!0},this.CheckForWeavePointNamingCollisions=()=>{if(!this.namedWeavePoints)return;const n=[];for(const r of this.ancestry){const s=p(r,q);if(!s)break;n.push(s)}for(const[r,s]of this.namedWeavePoints)for(const a of n){const i=a.ContentWithNameAtLevel(r);if(i&&i!==s){const o=`${s.GetType()} '${r}' has the same label name as a ${i.GetType()} (on ${i.debugMetadata})`;this.Error(o,s)}}},this.baseIndentIndex=t==-1?this.DetermineBaseIndentationFromContent(e):t,this.AddContent(e),this.ConstructWeaveHierarchyFromIndentation()}get typeName(){return"Weave"}ResolveReferences(e){if(super.ResolveReferences(e),this.looseEnds!==null&&this.looseEnds.length>0){let t=!1;for(let n=this.parent;n!==null;n=n.parent)if(n instanceof Ke||n instanceof je){t=!0;break}t&&this.ValidateTermination(this.BadNestedTerminationHandler)}for(const t of this.gatherPointsToResolve)t.divert.targetPath=t.targetRuntimeObj.path;this.CheckForWeavePointNamingCollisions()}}class Me extends G{get ownExpression(){return this._ownExpression}set ownExpression(e){this._ownExpression=e,this._ownExpression&&this.AddContent(this._ownExpression)}constructor(e){super(),this._contentContainer=null,this._conditionalDivert=null,this._ownExpression=null,this._innerWeave=null,this.isTrueBranch=!1,this.matchingEquality=!1,this.isElse=!1,this.isInline=!1,this.returnDivert=null,this.GenerateRuntimeObject=()=>{if(this._innerWeave)for(const r of this._innerWeave.content){const s=p(r,te);s&&s.text.startsWith("else:")&&this.Warning("Saw the text 'else:' which is being treated as content. Did you mean '- else:'?",s)}const t=new f,n=this.matchingEquality&&!this.isElse;if(n&&t.AddContent(d.Duplicate()),this._conditionalDivert=new ee,this._conditionalDivert.isConditional=!this.isElse,!this.isTrueBranch&&!this.isElse){const r=this.ownExpression!==null;r&&t.AddContent(d.EvalStart()),this.ownExpression&&this.ownExpression.GenerateIntoContainer(t),this.matchingEquality&&t.AddContent(y.CallWithName("==")),r&&t.AddContent(d.EvalEnd())}return t.AddContent(this._conditionalDivert),this._contentContainer=this.GenerateRuntimeForContent(),this._contentContainer.name="b",this.isInline||this._contentContainer.InsertContent(new k(`
`),0),(n||this.isElse&&this.matchingEquality)&&this._contentContainer.InsertContent(d.PopEvaluatedValue(),0),t.AddToNamedContentOnly(this._contentContainer),this.returnDivert=new ee,this._contentContainer.AddContent(this.returnDivert),t},this.GenerateRuntimeForContent=()=>this._innerWeave===null?new f:this._innerWeave.rootContainer,e&&(this._innerWeave=new de(e),this.AddContent(this._innerWeave))}get typeName(){return"ConditionalSingleBranch"}ResolveReferences(e){if(!this._conditionalDivert||!this._contentContainer)throw new Error;this._conditionalDivert.targetPath=this._contentContainer.path,super.ResolveReferences(e)}}var $e;(function(l){l[l.ParsingString=1]="ParsingString",l[l.TagActive=2]="TagActive"})($e||($e={}));class wt{constructor(){this.startLineNumber=0,this.endLineNumber=0,this.startCharacterNumber=0,this.endCharacterNumber=0,this.fileName=null,this.sourceName=null}Merge(e){let t=new wt;return t.fileName=this.fileName,t.sourceName=this.sourceName,this.startLineNumber<e.startLineNumber?(t.startLineNumber=this.startLineNumber,t.startCharacterNumber=this.startCharacterNumber):this.startLineNumber>e.startLineNumber?(t.startLineNumber=e.startLineNumber,t.startCharacterNumber=e.startCharacterNumber):(t.startLineNumber=this.startLineNumber,t.startCharacterNumber=Math.min(this.startCharacterNumber,e.startCharacterNumber)),this.endLineNumber>e.endLineNumber?(t.endLineNumber=this.endLineNumber,t.endCharacterNumber=this.endCharacterNumber):this.endLineNumber<e.endLineNumber?(t.endLineNumber=e.endLineNumber,t.endCharacterNumber=e.endCharacterNumber):(t.endLineNumber=this.endLineNumber,t.endCharacterNumber=Math.max(this.endCharacterNumber,e.endCharacterNumber)),t}toString(){return this.fileName!==null?`line ${this.startLineNumber} of ${this.fileName}"`:"line "+this.startLineNumber}}class Yn extends G{get name(){var e;return((e=this.identifier)===null||e===void 0?void 0:e.name)||null}constructor(e,t){super(),this.identifier=e,this.argumentNames=t,this.GenerateRuntimeObject=()=>(this.story.AddExternal(this),null)}get typeName(){return"EXTERNAL"}toString(){var e;return`EXTERNAL ${(e=this.identifier)===null||e===void 0?void 0:e.name}`}}class Nt{constructor(e,t,n){this.name=e,this.args=t,this.isFunction=n}}class Hn extends G{constructor(e){super(),this._objToWrap=e,this.GenerateRuntimeObject=()=>this._objToWrap}}let Kn=class extends Hn{constructor(l){super(l)}get typeName(){return"Glue"}};class qe extends ${toString(){return"Glue"}}class Qe extends oe{constructor(e,t,n){super(),this.varIdentifier=e,this._runtimeAssignment=null,this.expression=null,this.GenerateIntoContainer=r=>{var s,a;r.AddContent(new De(((s=this.varIdentifier)===null||s===void 0?void 0:s.name)||null)),this.expression?this.expression.GenerateIntoContainer(r):r.AddContent(new S(1)),r.AddContent(y.CallWithName(this.isInc?"+":"-")),this._runtimeAssignment=new Ie(((a=this.varIdentifier)===null||a===void 0?void 0:a.name)||null,!1),r.AddContent(this._runtimeAssignment)},this.toString=()=>{var r,s;return this.expression?`${(r=this.varIdentifier)===null||r===void 0?void 0:r.name}${this.isInc?" += ":" -= "}${this.expression}`:`${(s=this.varIdentifier)===null||s===void 0?void 0:s.name}`+(this.isInc?"++":"--")},t instanceof oe?(this.expression=t,this.AddContent(this.expression),this.isInc=!!n):this.isInc=t}get typeName(){return"IncDecExpression"}ResolveReferences(e){var t;super.ResolveReferences(e);const n=e.ResolveVariableWithName(((t=this.varIdentifier)===null||t===void 0?void 0:t.name)||"",this);if(n.found||this.Error(`variable for ${this.incrementDecrementWord} could not be found: '${this.varIdentifier}' after searching: {this.descriptionOfScope}`),!this._runtimeAssignment)throw new Error;this._runtimeAssignment.isGlobal=n.isGlobal,this.parent instanceof de||this.parent instanceof q||this.parent instanceof z||this.Error(`Can't use ${this.incrementDecrementWord} as sub-expression`)}get incrementDecrementWord(){return this.isInc?"increment":"decrement"}}class mt extends G{constructor(e){super(),this.includedStory=e,this.GenerateRuntimeObject=()=>null}get typeName(){return"IncludedFile"}}class Un{constructor(e,t,n){this.type=e,this.precedence=t,this.requireWhitespace=n,this.toString=()=>this.type}}class Wt extends q{get flowLevel(){return M.Knot}constructor(e,t,n,r){super(e,t,n,r)}get typeName(){return this.isFunction?"Function":"Knot"}ResolveReferences(e){super.ResolveReferences(e);let t=this.story;for(const n in this.subFlowsByName){const r=t.ContentWithNameAtLevel(n,M.Knot,!1);if(r){const s=this.subFlowsByName.get(n),a=`Stitch '${s?s.name:"NO STITCH FOUND"}' has the same name as a knot (on ${r.debugMetadata})`;this.Error(a,s)}}}}class xt extends oe{constructor(e){super(),this.itemIdentifierList=e,this.GenerateIntoContainer=t=>{var n,r;const s=new _;if(this.itemIdentifierList!=null)for(const a of this.itemIdentifierList){const i=((n=a==null?void 0:a.name)===null||n===void 0?void 0:n.split("."))||[];let o=null,h="";i.length>1?(o=i[0],h=i[1]):h=i[0];const u=this.story.ResolveListItem(o,h,this);if(u===null)o===null?this.Error(`Could not find list definition that contains item '${a}'`):this.Error(`Could not find list item ${a}`);else{if(u.parent==null)return void this.Error(`Could not find list definition for item ${a}`);o||(o=((r=u.parent.identifier)===null||r===void 0?void 0:r.name)||null);const c=new T(o,u.name||null);s.has(c.serialized())?this.Warning(`Duplicate of item '${a}' in list.`):s.Add(c,u.seriesValue)}}t.AddContent(new F(s))}}get typeName(){return"List"}}class Dt extends G{get fullName(){var e;const t=this.parent;if(t===null)throw new Error("Can't get full name without a parent list.");return`${(e=t.identifier)===null||e===void 0?void 0:e.name}.${this.name}`}get typeName(){return"ListElement"}get name(){var e;return((e=this.indentifier)===null||e===void 0?void 0:e.name)||null}constructor(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;super(),this.indentifier=e,this.inInitialList=t,this.explicitValue=n,this.seriesValue=0,this.parent=null,this.GenerateRuntimeObject=()=>{throw new Error("Not implemented.")},this.toString=()=>this.fullName,this.parent=this.parent}ResolveReferences(e){super.ResolveReferences(e),e.CheckForNamingCollisions(this,this.indentifier,Y.ListItem)}}var H;(function(l){l[l.InnerBlock=0]="InnerBlock",l[l.Stitch=1]="Stitch",l[l.Knot=2]="Knot",l[l.Top=3]="Top"})(H||(H={}));class Vt extends q{get flowLevel(){return M.Stitch}constructor(e,t,n,r){super(e,t,n,r),this.baseToString=this.toString,this.toString=()=>`${this.parent!==null?this.parent+" > ":""}${this.baseToString()}`}get typeName(){return"Stitch"}}let We=class extends ${constructor(l){super(),this.text=l.toString()||""}toString(){return"# "+this.text}};class Ue extends ${constructor(){super(...arguments),this.text="",this.index=0,this.threadAtGeneration=null,this.sourcePath="",this.targetPath=null,this.isInvisibleDefault=!1,this.tags=null,this.originalThreadIndex=0}get pathStringOnChoice(){return this.targetPath===null?m("Choice.targetPath"):this.targetPath.toString()}set pathStringOnChoice(e){this.targetPath=new R(e)}Clone(){let e=new Ue;return e.text=this.text,e.sourcePath=this.sourcePath,e.index=this.index,e.targetPath=this.targetPath,e.originalThreadIndex=this.originalThreadIndex,e.isInvisibleDefault=this.isInvisibleDefault,this.threadAtGeneration!==null&&(e.threadAtGeneration=this.threadAtGeneration.Copy()),e}}class Gt{constructor(e){this._lists=new Map,this._allUnambiguousListValueCache=new Map;for(let t of e){this._lists.set(t.name,t);for(let[n,r]of t.items){let s=T.fromSerializedKey(n),a=new F(s,r);if(!s.itemName)throw new Error("item.itemName is null or undefined.");this._allUnambiguousListValueCache.set(s.itemName,a),this._allUnambiguousListValueCache.set(s.fullName,a)}}}get lists(){let e=[];for(let[,t]of this._lists)e.push(t);return e}TryListGetDefinition(e,t){if(e===null)return{result:t,exists:!1};let n=this._lists.get(e);return n?{result:n,exists:!0}:{result:t,exists:!1}}FindSingleItemListWithName(e){if(e===null)return m("name");let t=this._allUnambiguousListValueCache.get(e);return t!==void 0?t:null}}class V{static JArrayToRuntimeObjList(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=e.length;t&&n--;let r=[];for(let s=0;s<n;s++){let a=e[s],i=this.JTokenToRuntimeObject(a);if(i===null)return m("runtimeObj");r.push(i)}return r}static WriteDictionaryRuntimeObjs(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WritePropertyStart(n),this.WriteRuntimeObject(e,r),e.WritePropertyEnd();e.WriteObjectEnd()}static WriteListRuntimeObjs(e,t){e.WriteArrayStart();for(let n of t)this.WriteRuntimeObject(e,n);e.WriteArrayEnd()}static WriteIntDictionary(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WriteIntProperty(n,r);e.WriteObjectEnd()}static WriteRuntimeObject(e,t){let n=p(t,f);if(n)return void this.WriteRuntimeContainer(e,n);let r=p(t,ee);if(r){let B,ne="->";return r.isExternal?ne="x()":r.pushesToStack&&(r.stackPushType==A.Function?ne="f()":r.stackPushType==A.Tunnel&&(ne="->t->")),B=r.hasVariableTarget?r.variableDivertName:r.targetPathString,e.WriteObjectStart(),e.WriteProperty(ne,B),r.hasVariableTarget&&e.WriteProperty("var",!0),r.isConditional&&e.WriteProperty("c",!0),r.externalArgs>0&&e.WriteIntProperty("exArgs",r.externalArgs),void e.WriteObjectEnd()}let s=p(t,st);if(s)return e.WriteObjectStart(),e.WriteProperty("*",s.pathStringOnChoice),e.WriteIntProperty("flg",s.flags),void e.WriteObjectEnd();let a=p(t,Fe);if(a)return void e.WriteBool(a.value);let i=p(t,S);if(i)return void e.WriteInt(i.value);let o=p(t,be);if(o)return void e.WriteFloat(o.value);let h=p(t,k);if(h)return void(h.isNewline?e.Write(`
`,!1):(e.WriteStringStart(),e.WriteStringInner("^"),e.WriteStringInner(h.value),e.WriteStringEnd()));let u=p(t,F);if(u)return void this.WriteInkList(e,u);let c=p(t,ce);if(c)return e.WriteObjectStart(),c.value===null?m("divTargetVal.value"):(e.WriteProperty("^->",c.value.componentsString),void e.WriteObjectEnd());let g=p(t,ve);if(g)return e.WriteObjectStart(),e.WriteProperty("^var",g.value),e.WriteIntProperty("ci",g.contextIndex),void e.WriteObjectEnd();if(p(t,qe))return void e.Write("<>");let v=p(t,d);if(v)return void e.Write(V._controlCommandNames[v.commandType]);let w=p(t,y);if(w){let B=w.name;return B=="^"&&(B="L^"),void e.Write(B)}let I=p(t,De);if(I){e.WriteObjectStart();let B=I.pathStringForCount;return B!=null?e.WriteProperty("CNT?",B):e.WriteProperty("VAR?",I.name),void e.WriteObjectEnd()}let X=p(t,Ie);if(X){e.WriteObjectStart();let B=X.isGlobal?"VAR=":"temp=";return e.WriteProperty(B,X.variableName),X.isNewDeclaration||e.WriteProperty("re",!0),void e.WriteObjectEnd()}if(p(t,we))return void e.Write("void");let K=p(t,We);if(K)return e.WriteObjectStart(),e.WriteProperty("#",K.text),void e.WriteObjectEnd();let U=p(t,Ue);if(!U)throw new Error("Failed to convert runtime object to Json token: "+t);this.WriteChoice(e,U)}static JObjectToDictionaryRuntimeObjs(e){let t=new Map;for(let n in e)if(e.hasOwnProperty(n)){let r=this.JTokenToRuntimeObject(e[n]);if(r===null)return m("inkObject");t.set(n,r)}return t}static JObjectToIntDictionary(e){let t=new Map;for(let n in e)e.hasOwnProperty(n)&&t.set(n,parseInt(e[n]));return t}static JTokenToRuntimeObject(e){if(typeof e=="number"&&!isNaN(e)||typeof e=="boolean")return N.Create(e);if(typeof e=="string"){let t=e.toString();const n=/^([0-9]+.[0-9]+f)$/.exec(t);if(n)return new be(parseFloat(n[0]));let r=t[0];if(r=="^")return new k(t.substring(1));if(r==`
`&&t.length==1)return new k(`
`);if(t=="<>")return new qe;for(let s=0;s<V._controlCommandNames.length;++s)if(t==V._controlCommandNames[s])return new d(s);if(t=="L^"&&(t="^"),y.CallExistsWithName(t))return y.CallWithName(t);if(t=="->->")return d.PopTunnel();if(t=="~ret")return d.PopFunction();if(t=="void")return new we}if(typeof e=="object"&&!Array.isArray(e)){let t,n=e;if(n["^->"])return t=n["^->"],new ce(new R(t.toString()));if(n["^var"]){t=n["^var"];let u=new ve(t.toString());return"ci"in n&&(t=n.ci,u.contextIndex=parseInt(t)),u}let r=!1,s=!1,a=A.Function,i=!1;if((t=n["->"])?r=!0:(t=n["f()"])?(r=!0,s=!0,a=A.Function):(t=n["->t->"])?(r=!0,s=!0,a=A.Tunnel):(t=n["x()"])&&(r=!0,i=!0,s=!1,a=A.Function),r){let u=new ee;u.pushesToStack=s,u.stackPushType=a,u.isExternal=i;let c=t.toString();return(t=n.var)?u.variableDivertName=c:u.targetPathString=c,u.isConditional=!!n.c,i&&(t=n.exArgs)&&(u.externalArgs=parseInt(t)),u}if(t=n["*"]){let u=new st;return u.pathStringOnChoice=t.toString(),(t=n.flg)&&(u.flags=parseInt(t)),u}if(t=n["VAR?"])return new De(t.toString());if(t=n["CNT?"]){let u=new De;return u.pathStringForCount=t.toString(),u}let o=!1,h=!1;if((t=n["VAR="])?(o=!0,h=!0):(t=n["temp="])&&(o=!0,h=!1),o){let u=t.toString(),c=!n.re,g=new Ie(u,c);return g.isGlobal=h,g}if(n["#"]!==void 0)return t=n["#"],new We(t.toString());if(t=n.list){let u=t,c=new _;if(t=n.origins){let g=t;c.SetInitialOriginNames(g)}for(let g in u)if(u.hasOwnProperty(g)){let v=u[g],w=new T(g),I=parseInt(v);c.Add(w,I)}return new F(c)}if(n.originalChoicePath!=null)return this.JObjectToChoice(n)}if(Array.isArray(e))return this.JArrayToContainer(e);if(e==null)return null;throw new Error("Failed to convert token to runtime object: "+this.toJson(e,["parent"]))}static toJson(e,t,n){return JSON.stringify(e,(r,s)=>t!=null&&t.some(a=>a===r)?void 0:s,n)}static WriteRuntimeContainer(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(e.WriteArrayStart(),t===null)return m("container");for(let o of t.content)this.WriteRuntimeObject(e,o);let r=t.namedOnlyContent,s=t.countFlags,a=t.name!=null&&!n,i=r!=null||s>0||a;if(i&&e.WriteObjectStart(),r!=null)for(let[o,h]of r){let u=o,c=p(h,f);e.WritePropertyStart(u),this.WriteRuntimeContainer(e,c,!0),e.WritePropertyEnd()}s>0&&e.WriteIntProperty("#f",s),a&&e.WriteProperty("#n",t.name),i?e.WriteObjectEnd():e.WriteNull(),e.WriteArrayEnd()}static JArrayToContainer(e){let t=new f;t.content=this.JArrayToRuntimeObjList(e,!0);let n=e[e.length-1];if(n!=null){let r=new Map;for(let s in n)if(s=="#f")t.countFlags=parseInt(n[s]);else if(s=="#n")t.name=n[s].toString();else{let a=this.JTokenToRuntimeObject(n[s]),i=p(a,f);i&&(i.name=s),r.set(s,a)}t.namedOnlyContent=r}return t}static JObjectToChoice(e){let t=new Ue;return t.text=e.text.toString(),t.index=parseInt(e.index),t.sourcePath=e.originalChoicePath.toString(),t.originalThreadIndex=parseInt(e.originalThreadIndex),t.pathStringOnChoice=e.targetPath.toString(),t.tags=this.JArrayToTags(e),t.isInvisibleDefault=!!e.isInvisibleDefault,t}static JArrayToTags(e){return e.tags?e.tags:null}static WriteChoice(e,t){e.WriteObjectStart(),e.WriteProperty("text",t.text),e.WriteIntProperty("index",t.index),e.WriteProperty("originalChoicePath",t.sourcePath),e.WriteIntProperty("originalThreadIndex",t.originalThreadIndex),e.WriteProperty("targetPath",t.pathStringOnChoice),e.WriteProperty("isInvisibleDefault",t.isInvisibleDefault),this.WriteChoiceTags(e,t),e.WriteObjectEnd()}static WriteChoiceTags(e,t){if(t.tags&&t.tags.length>0){e.WritePropertyStart("tags"),e.WriteArrayStart();for(const n of t.tags)e.Write(n);e.WriteArrayEnd(),e.WritePropertyEnd()}}static WriteInkList(e,t){let n=t.value;if(n===null)return m("rawList");e.WriteObjectStart(),e.WritePropertyStart("list"),e.WriteObjectStart();for(let[r,s]of n){let a=T.fromSerializedKey(r),i=s;if(a.itemName===null)return m("item.itemName");e.WritePropertyNameStart(),e.WritePropertyNameInner(a.originName?a.originName:"?"),e.WritePropertyNameInner("."),e.WritePropertyNameInner(a.itemName),e.WritePropertyNameEnd(),e.Write(i),e.WritePropertyEnd()}if(e.WriteObjectEnd(),e.WritePropertyEnd(),n.Count==0&&n.originNames!=null&&n.originNames.length>0){e.WritePropertyStart("origins"),e.WriteArrayStart();for(let r of n.originNames)e.Write(r);e.WriteArrayEnd(),e.WritePropertyEnd()}e.WriteObjectEnd()}static ListDefinitionsToJToken(e){let t={};for(let n of e.lists){let r={};for(let[s,a]of n.items){let i=T.fromSerializedKey(s);if(i.itemName===null)return m("item.itemName");r[i.itemName]=a}t[n.name]=r}return t}static JTokenToListDefinitions(e){let t=e,n=[];for(let r in t)if(t.hasOwnProperty(r)){let s=r.toString(),a=t[r],i=new Map;for(let h in a)if(t.hasOwnProperty(r)){let u=a[h];i.set(h,parseInt(u))}let o=new Lt(s,i);n.push(o)}return new Gt(n)}}V._controlCommandNames=(()=>{let l=[];l[d.CommandType.EvalStart]="ev",l[d.CommandType.EvalOutput]="out",l[d.CommandType.EvalEnd]="/ev",l[d.CommandType.Duplicate]="du",l[d.CommandType.PopEvaluatedValue]="pop",l[d.CommandType.PopFunction]="~ret",l[d.CommandType.PopTunnel]="->->",l[d.CommandType.BeginString]="str",l[d.CommandType.EndString]="/str",l[d.CommandType.NoOp]="nop",l[d.CommandType.ChoiceCount]="choiceCnt",l[d.CommandType.Turns]="turn",l[d.CommandType.TurnsSince]="turns",l[d.CommandType.ReadCount]="readc",l[d.CommandType.Random]="rnd",l[d.CommandType.SeedRandom]="srnd",l[d.CommandType.VisitIndex]="visit",l[d.CommandType.SequenceShuffleIndex]="seq",l[d.CommandType.StartThread]="thread",l[d.CommandType.Done]="done",l[d.CommandType.End]="end",l[d.CommandType.ListFromInt]="listInt",l[d.CommandType.ListRange]="range",l[d.CommandType.ListRandom]="lrnd",l[d.CommandType.BeginTag]="#",l[d.CommandType.EndTag]="/#";for(let e=0;e<d.CommandType.TOTAL_VALUES;++e)if(l[e]==null)throw new Error("Control command not accounted for in serialisation");return l})();class ke{get elements(){return this.callStack}get depth(){return this.elements.length}get currentElement(){let e=this._threads[this._threads.length-1].callstack;return e[e.length-1]}get currentElementIndex(){return this.callStack.length-1}get currentThread(){return this._threads[this._threads.length-1]}set currentThread(e){Ne.Assert(this._threads.length==1,"Shouldn't be directly setting the current thread when we have a stack of them"),this._threads.length=0,this._threads.push(e)}get canPop(){return this.callStack.length>1}constructor(){if(this._threadCounter=0,this._startOfRoot=L.Null,arguments[0]instanceof Xe){let e=arguments[0];this._startOfRoot=L.StartOf(e.rootContentContainer),this.Reset()}else{let e=arguments[0];this._threads=[];for(let t of e._threads)this._threads.push(t.Copy());this._threadCounter=e._threadCounter,this._startOfRoot=e._startOfRoot.copy()}}Reset(){this._threads=[],this._threads.push(new ke.Thread),this._threads[0].callstack.push(new ke.Element(A.Tunnel,this._startOfRoot))}SetJsonToken(e,t){this._threads.length=0;let n=e.threads;for(let r of n){let s=r,a=new ke.Thread(s,t);this._threads.push(a)}this._threadCounter=parseInt(e.threadCounter),this._startOfRoot=L.StartOf(t.rootContentContainer)}WriteJson(e){e.WriteObject(t=>{t.WritePropertyStart("threads"),t.WriteArrayStart();for(let n of this._threads)n.WriteJson(t);t.WriteArrayEnd(),t.WritePropertyEnd(),t.WritePropertyStart("threadCounter"),t.WriteInt(this._threadCounter),t.WritePropertyEnd()})}PushThread(){let e=this.currentThread.Copy();this._threadCounter++,e.threadIndex=this._threadCounter,this._threads.push(e)}ForkThread(){let e=this.currentThread.Copy();return this._threadCounter++,e.threadIndex=this._threadCounter,e}PopThread(){if(!this.canPopThread)throw new Error("Can't pop thread");this._threads.splice(this._threads.indexOf(this.currentThread),1)}get canPopThread(){return this._threads.length>1&&!this.elementIsEvaluateFromGame}get elementIsEvaluateFromGame(){return this.currentElement.type==A.FunctionEvaluationFromGame}Push(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,r=new ke.Element(e,this.currentElement.currentPointer,!1);r.evaluationStackHeightWhenPushed=t,r.functionStartInOutputStream=n,this.callStack.push(r)}CanPop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;return!!this.canPop&&(e==null||this.currentElement.type==e)}Pop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;if(!this.CanPop(e))throw new Error("Mismatched push/pop in Callstack");this.callStack.pop()}GetTemporaryVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;t==-1&&(t=this.currentElementIndex+1);let n=pe(this.callStack[t-1].temporaryVariables,e,null);return n.exists?n.result:null}SetTemporaryVariable(e,t,n){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:-1;r==-1&&(r=this.currentElementIndex+1);let s=this.callStack[r-1];if(!n&&!s.temporaryVariables.get(e))throw new Error("Could not find temporary variable to set: "+e);let a=pe(s.temporaryVariables,e,null);a.exists&&F.RetainListOriginsForAssignment(a.result,t),s.temporaryVariables.set(e,t)}ContextForVariableNamed(e){return this.currentElement.temporaryVariables.get(e)?this.currentElementIndex+1:0}ThreadWithIndex(e){let t=this._threads.filter(n=>{if(n.threadIndex==e)return n});return t.length>0?t[0]:null}get callStack(){return this.currentThread.callstack}get callStackTrace(){let e=new se;for(let t=0;t<this._threads.length;t++){let n=this._threads[t],r=t==this._threads.length-1;e.AppendFormat(`=== THREAD {0}/{1} {2}===
`,t+1,this._threads.length,r?"(current) ":"");for(let s=0;s<n.callstack.length;s++){n.callstack[s].type==A.Function?e.Append("  [FUNCTION] "):e.Append("  [TUNNEL] ");let a=n.callstack[s].currentPointer;if(!a.isNull){if(e.Append("<SOMEWHERE IN "),a.container===null)return m("pointer.container");e.Append(a.container.path.toString()),e.AppendLine(">")}}}return e.toString()}}(function(l){class e{constructor(r,s){let a=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.evaluationStackHeightWhenPushed=0,this.functionStartInOutputStream=0,this.currentPointer=s.copy(),this.inExpressionEvaluation=a,this.temporaryVariables=new Map,this.type=r}Copy(){let r=new e(this.type,this.currentPointer,this.inExpressionEvaluation);return r.temporaryVariables=new Map(this.temporaryVariables),r.evaluationStackHeightWhenPushed=this.evaluationStackHeightWhenPushed,r.functionStartInOutputStream=this.functionStartInOutputStream,r}}l.Element=e;class t{constructor(){if(this.threadIndex=0,this.previousPointer=L.Null,this.callstack=[],arguments[0]&&arguments[1]){let r=arguments[0],s=arguments[1];this.threadIndex=parseInt(r.threadIndex);let a=r.callstack;for(let o of a){let h,u=o,c=parseInt(u.type),g=L.Null,v=u.cPath;if(v!==void 0){h=v.toString();let K=s.ContentAtPath(new R(h));if(g.container=K.container,g.index=parseInt(u.idx),K.obj==null)throw new Error("When loading state, internal story location couldn't be found: "+h+". Has the story changed since this save data was created?");K.approximate&&(g.container!==null?s.Warning("When loading state, exact internal story location couldn't be found: '"+h+"', so it was approximated to '"+g.container.path.toString()+"' to recover. Has the story changed since this save data was created?"):s.Warning("When loading state, exact internal story location couldn't be found: '"+h+"' and it may not be recoverable. Has the story changed since this save data was created?"))}let w=!!u.exp,I=new e(c,g,w),X=u.temp;X!==void 0?I.temporaryVariables=V.JObjectToDictionaryRuntimeObjs(X):I.temporaryVariables.clear(),this.callstack.push(I)}let i=r.previousContentObject;if(i!==void 0){let o=new R(i.toString());this.previousPointer=s.PointerAtPath(o)}}}Copy(){let r=new t;r.threadIndex=this.threadIndex;for(let s of this.callstack)r.callstack.push(s.Copy());return r.previousPointer=this.previousPointer.copy(),r}WriteJson(r){r.WriteObjectStart(),r.WritePropertyStart("callstack"),r.WriteArrayStart();for(let s of this.callstack){if(r.WriteObjectStart(),!s.currentPointer.isNull){if(s.currentPointer.container===null)return m("el.currentPointer.container");r.WriteProperty("cPath",s.currentPointer.container.path.componentsString),r.WriteIntProperty("idx",s.currentPointer.index)}r.WriteProperty("exp",s.inExpressionEvaluation),r.WriteIntProperty("type",s.type),s.temporaryVariables.size>0&&(r.WritePropertyStart("temp"),V.WriteDictionaryRuntimeObjs(r,s.temporaryVariables),r.WritePropertyEnd()),r.WriteObjectEnd()}if(r.WriteArrayEnd(),r.WritePropertyEnd(),r.WriteIntProperty("threadIndex",this.threadIndex),!this.previousPointer.isNull){let s=this.previousPointer.Resolve();if(s===null)return m("this.previousPointer.Resolve()");r.WriteProperty("previousContentObject",s.path.toString())}r.WriteObjectEnd()}}l.Thread=t})(ke||(ke={}));class lt extends class{}{variableChangedEvent(e,t){for(let n of this.variableChangedEventCallbacks)n(e,t)}StartVariableObservation(){this._batchObservingVariableChanges=!0,this._changedVariablesForBatchObs=new Set}CompleteVariableObservation(){this._batchObservingVariableChanges=!1;let e=new Map;if(this._changedVariablesForBatchObs!=null)for(let t of this._changedVariablesForBatchObs){let n=this._globalVariables.get(t);this.variableChangedEvent(t,n)}if(this.patch!=null)for(let t of this.patch.changedVariables){let n=this.patch.TryGetGlobal(t,null);n.exists&&e.set(t,n)}return this._changedVariablesForBatchObs=null,e}NotifyObservers(e){for(const[t,n]of e)this.variableChangedEvent(t,n)}get callStack(){return this._callStack}set callStack(e){this._callStack=e}$(e,t){if(t===void 0){let n=null;return this.patch!==null&&(n=this.patch.TryGetGlobal(e,null),n.exists)?n.result.valueObject:(n=this._globalVariables.get(e),n===void 0&&(n=this._defaultGlobalVariables.get(e)),n!==void 0?n.valueObject:null)}{if(this._defaultGlobalVariables.get(e)===void 0)throw new ae("Cannot assign to a variable ("+e+") that hasn't been declared in the story");let n=N.Create(t);if(n==null)throw t==null?new Error("Cannot pass null to VariableState"):new Error("Invalid value passed to VariableState: "+t.toString());this.SetGlobal(e,n)}}constructor(e,t){super(),this.variableChangedEventCallbacks=[],this.patch=null,this._defaultGlobalVariables=new Map,this._changedVariablesForBatchObs=new Set,this._batchObservingVariableChanges=!1,this._globalVariables=new Map,this._callStack=e,this._listDefsOrigin=t;try{return new Proxy(this,{get:(n,r)=>r in n?n[r]:n.$(r),set:(n,r,s)=>(r in n?n[r]=s:n.$(r,s),!0),ownKeys:n=>[...new Set([...n._defaultGlobalVariables.keys(),...n._globalVariables.keys()])],getOwnPropertyDescriptor:(n,r)=>({enumerable:!0,configurable:!0,value:n.$(r)})})}catch{}}ApplyPatch(){if(this.patch===null)return m("this.patch");for(let[e,t]of this.patch.globals)this._globalVariables.set(e,t);if(this._changedVariablesForBatchObs!==null)for(let e of this.patch.changedVariables)this._changedVariablesForBatchObs.add(e);this.patch=null}SetJsonToken(e){this._globalVariables.clear();for(let[t,n]of this._defaultGlobalVariables){let r=e[t];if(r!==void 0){let s=V.JTokenToRuntimeObject(r);if(s===null)return m("tokenInkObject");this._globalVariables.set(t,s)}else this._globalVariables.set(t,n)}}WriteJson(e){e.WriteObjectStart();for(let[t,n]of this._globalVariables){let r=t,s=n;if(lt.dontSaveDefaultValues&&this._defaultGlobalVariables.has(r)){let a=this._defaultGlobalVariables.get(r);if(this.RuntimeObjectsEqual(s,a))continue}e.WritePropertyStart(r),V.WriteRuntimeObject(e,s),e.WritePropertyEnd()}e.WriteObjectEnd()}RuntimeObjectsEqual(e,t){if(e===null)return m("obj1");if(t===null)return m("obj2");if(e.constructor!==t.constructor)return!1;let n=p(e,Fe);if(n!==null)return n.value===x(t,Fe).value;let r=p(e,S);if(r!==null)return r.value===x(t,S).value;let s=p(e,be);if(s!==null)return s.value===x(t,be).value;let a=p(e,N),i=p(t,N);if(a!==null&&i!==null)return Tt(a.valueObject)&&Tt(i.valueObject)?a.valueObject.Equals(i.valueObject):a.valueObject===i.valueObject;throw new Error("FastRoughDefinitelyEquals: Unsupported runtime object type: "+e.constructor.name)}GetVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,n=this.GetRawVariableWithName(e,t),r=p(n,ve);return r!==null&&(n=this.ValueAtVariablePointer(r)),n}TryGetDefaultVariableValue(e){let t=pe(this._defaultGlobalVariables,e,null);return t.exists?t.result:null}GlobalVariableExistsWithName(e){return this._globalVariables.has(e)||this._defaultGlobalVariables!==null&&this._defaultGlobalVariables.has(e)}GetRawVariableWithName(e,t){let n=null;if(t==0||t==-1){let r=null;if(this.patch!==null&&(r=this.patch.TryGetGlobal(e,null),r.exists)||(r=pe(this._globalVariables,e,null),r.exists)||this._defaultGlobalVariables!==null&&(r=pe(this._defaultGlobalVariables,e,null),r.exists))return r.result;if(this._listDefsOrigin===null)return m("VariablesState._listDefsOrigin");let s=this._listDefsOrigin.FindSingleItemListWithName(e);if(s)return s}return n=this._callStack.GetTemporaryVariableWithName(e,t),n}ValueAtVariablePointer(e){return this.GetVariableWithName(e.variableName,e.contextIndex)}Assign(e,t){let n=e.variableName;if(n===null)return m("name");let r=-1,s=!1;if(s=e.isNewDeclaration?e.isGlobal:this.GlobalVariableExistsWithName(n),e.isNewDeclaration){let a=p(t,ve);a!==null&&(t=this.ResolveVariablePointer(a))}else{let a=null;do a=p(this.GetRawVariableWithName(n,r),ve),a!=null&&(n=a.variableName,r=a.contextIndex,s=r==0);while(a!=null)}s?this.SetGlobal(n,t):this._callStack.SetTemporaryVariable(n,t,e.isNewDeclaration,r)}SnapshotDefaultGlobals(){this._defaultGlobalVariables=new Map(this._globalVariables)}RetainListOriginsForAssignment(e,t){let n=x(e,F),r=x(t,F);n.value&&r.value&&r.value.Count==0&&r.value.SetInitialOriginNames(n.value.originNames)}SetGlobal(e,t){let n=null;if(this.patch===null&&(n=pe(this._globalVariables,e,null)),this.patch!==null&&(n=this.patch.TryGetGlobal(e,null),n.exists||(n=pe(this._globalVariables,e,null))),F.RetainListOriginsForAssignment(n.result,t),e===null)return m("variableName");if(this.patch!==null?this.patch.SetGlobal(e,t):this._globalVariables.set(e,t),this.variableChangedEvent!==null&&n!==null&&t!==n.result)if(this._batchObservingVariableChanges){if(this._changedVariablesForBatchObs===null)return m("this._changedVariablesForBatchObs");this.patch!==null?this.patch.AddChangedVariable(e):this._changedVariablesForBatchObs!==null&&this._changedVariablesForBatchObs.add(e)}else this.variableChangedEvent(e,t)}ResolveVariablePointer(e){let t=e.contextIndex;t==-1&&(t=this.GetContextIndexOfVariableNamed(e.variableName));let n=p(this.GetRawVariableWithName(e.variableName,t),ve);return n??new ve(e.variableName,t)}GetContextIndexOfVariableNamed(e){return this.GlobalVariableExistsWithName(e)?0:this._callStack.currentElementIndex}ObserveVariableChange(e){this.variableChangedEventCallbacks.push(e)}}lt.dontSaveDefaultValues=!0;class nt{constructor(e){this.seed=e%2147483647,this.seed<=0&&(this.seed+=2147483646)}next(){return this.seed=48271*this.seed%2147483647}nextFloat(){return(this.next()-1)/2147483646}}class zn{get globals(){return this._globals}get changedVariables(){return this._changedVariables}get visitCounts(){return this._visitCounts}get turnIndices(){return this._turnIndices}constructor(){if(this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map,arguments.length===1&&arguments[0]!==null){let e=arguments[0];this._globals=new Map(e._globals),this._changedVariables=new Set(e._changedVariables),this._visitCounts=new Map(e._visitCounts),this._turnIndices=new Map(e._turnIndices)}else this._globals=new Map,this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map}TryGetGlobal(e,t){return e!==null&&this._globals.has(e)?{result:this._globals.get(e),exists:!0}:{result:t,exists:!1}}SetGlobal(e,t){this._globals.set(e,t)}AddChangedVariable(e){return this._changedVariables.add(e)}TryGetVisitCount(e,t){return this._visitCounts.has(e)?{result:this._visitCounts.get(e),exists:!0}:{result:t,exists:!1}}SetVisitCount(e,t){this._visitCounts.set(e,t)}SetTurnIndex(e,t){this._turnIndices.set(e,t)}TryGetTurnIndex(e,t){return this._turnIndices.has(e)?{result:this._turnIndices.get(e),exists:!0}:{result:t,exists:!1}}}class Pe{static TextToDictionary(e){return new Pe.Reader(e).ToDictionary()}static TextToArray(e){return new Pe.Reader(e).ToArray()}}(function(l){l.Reader=class{constructor(t){if(JSON.parse("0",(n,r,s)=>s!=null)){const n=(r,s,a)=>Number.isInteger(s)&&a.source.endsWith(".0")?a.source+"f":s;this._rootObject=JSON.parse(t,n)}else{const n=t.replace(/(,\s*)([0-9]+\.[0]+)([,]*)/g,'$1"$2f"$3');this._rootObject=JSON.parse(n)}}ToDictionary(){return this._rootObject}ToArray(){return this._rootObject}};class e{constructor(){this._currentPropertyName=null,this._currentString=null,this._stateStack=[],this._collectionStack=[],this._propertyNameStack=[],this._jsonObject=null}WriteObject(n){this.WriteObjectStart(),n(this),this.WriteObjectEnd()}WriteObjectStart(){this.StartNewObject(!0);let n={};if(this.state===l.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let r=this._propertyNameStack.pop();this.currentCollection[r]=n,this._collectionStack.push(n)}else this.state===l.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(n),this._collectionStack.push(n)):(this.Assert(this.state===l.Writer.State.None),this._jsonObject=n,this._collectionStack.push(n));this._stateStack.push(new l.Writer.StateElement(l.Writer.State.Object))}WriteObjectEnd(){this.Assert(this.state===l.Writer.State.Object),this._collectionStack.pop(),this._stateStack.pop()}WriteProperty(n,r){if(this.WritePropertyStart(n),arguments[1]instanceof Function)(0,arguments[1])(this);else{let s=arguments[1];this.Write(s)}this.WritePropertyEnd()}WriteIntProperty(n,r){this.WritePropertyStart(n),this.WriteInt(r),this.WritePropertyEnd()}WriteFloatProperty(n,r){this.WritePropertyStart(n),this.WriteFloat(r),this.WritePropertyEnd()}WritePropertyStart(n){this.Assert(this.state===l.Writer.State.Object),this._propertyNameStack.push(n),this.IncrementChildCount(),this._stateStack.push(new l.Writer.StateElement(l.Writer.State.Property))}WritePropertyEnd(){this.Assert(this.state===l.Writer.State.Property),this.Assert(this.childCount===1),this._stateStack.pop()}WritePropertyNameStart(){this.Assert(this.state===l.Writer.State.Object),this.IncrementChildCount(),this._currentPropertyName="",this._stateStack.push(new l.Writer.StateElement(l.Writer.State.Property)),this._stateStack.push(new l.Writer.StateElement(l.Writer.State.PropertyName))}WritePropertyNameEnd(){this.Assert(this.state===l.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._propertyNameStack.push(this._currentPropertyName),this._currentPropertyName=null,this._stateStack.pop()}WritePropertyNameInner(n){this.Assert(this.state===l.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._currentPropertyName+=n}WriteArrayStart(){this.StartNewObject(!0);let n=[];if(this.state===l.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let r=this._propertyNameStack.pop();this.currentCollection[r]=n,this._collectionStack.push(n)}else this.state===l.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(n),this._collectionStack.push(n)):(this.Assert(this.state===l.Writer.State.None),this._jsonObject=n,this._collectionStack.push(n));this._stateStack.push(new l.Writer.StateElement(l.Writer.State.Array))}WriteArrayEnd(){this.Assert(this.state===l.Writer.State.Array),this._collectionStack.pop(),this._stateStack.pop()}Write(n){n!==null?(this.StartNewObject(!1),this._addToCurrentObject(n)):console.error("Warning: trying to write a null value")}WriteBool(n){n!==null&&(this.StartNewObject(!1),this._addToCurrentObject(n))}WriteInt(n){n!==null&&(this.StartNewObject(!1),this._addToCurrentObject(Math.floor(n)))}WriteFloat(n){n!==null&&(this.StartNewObject(!1),n==Number.POSITIVE_INFINITY?this._addToCurrentObject(34e37):n==Number.NEGATIVE_INFINITY?this._addToCurrentObject(-34e37):isNaN(n)?this._addToCurrentObject(0):this._addToCurrentObject(n))}WriteNull(){this.StartNewObject(!1),this._addToCurrentObject(null)}WriteStringStart(){this.StartNewObject(!1),this._currentString="",this._stateStack.push(new l.Writer.StateElement(l.Writer.State.String))}WriteStringEnd(){this.Assert(this.state==l.Writer.State.String),this._stateStack.pop(),this._addToCurrentObject(this._currentString),this._currentString=null}WriteStringInner(n){this.Assert(this.state===l.Writer.State.String),n!==null?this._currentString+=n:console.error("Warning: trying to write a null string")}toString(){return this._jsonObject===null?"":JSON.stringify(this._jsonObject)}StartNewObject(n){n?this.Assert(this.state===l.Writer.State.None||this.state===l.Writer.State.Property||this.state===l.Writer.State.Array):this.Assert(this.state===l.Writer.State.Property||this.state===l.Writer.State.Array),this.state===l.Writer.State.Property&&this.Assert(this.childCount===0),this.state!==l.Writer.State.Array&&this.state!==l.Writer.State.Property||this.IncrementChildCount()}get state(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].type:l.Writer.State.None}get childCount(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].childCount:0}get currentCollection(){return this._collectionStack.length>0?this._collectionStack[this._collectionStack.length-1]:null}get currentPropertyName(){return this._propertyNameStack.length>0?this._propertyNameStack[this._propertyNameStack.length-1]:null}IncrementChildCount(){this.Assert(this._stateStack.length>0);let n=this._stateStack.pop();n.childCount++,this._stateStack.push(n)}Assert(n){if(!n)throw Error("Assert failed while writing JSON")}_addToCurrentObject(n){this.Assert(this.currentCollection!==null),this.state===l.Writer.State.Array?(this.Assert(Array.isArray(this.currentCollection)),this.currentCollection.push(n)):this.state===l.Writer.State.Property&&(this.Assert(!Array.isArray(this.currentCollection)),this.Assert(this.currentPropertyName!==null),this.currentCollection[this.currentPropertyName]=n,this._propertyNameStack.pop())}}l.Writer=e,function(t){var n;(n=t.State||(t.State={}))[n.None=0]="None",n[n.Object=1]="Object",n[n.Array=2]="Array",n[n.Property=3]="Property",n[n.PropertyName=4]="PropertyName",n[n.String=5]="String",t.StateElement=class{constructor(r){this.type=l.Writer.State.None,this.childCount=0,this.type=r}}}(e=l.Writer||(l.Writer={}))})(Pe||(Pe={}));class Ze{constructor(){let e=arguments[0],t=arguments[1];if(this.name=e,this.callStack=new ke(t),arguments[2]){let n=arguments[2];this.callStack.SetJsonToken(n.callstack,t),this.outputStream=V.JArrayToRuntimeObjList(n.outputStream),this.currentChoices=V.JArrayToRuntimeObjList(n.currentChoices);let r=n.choiceThreads;r!==void 0&&this.LoadFlowChoiceThreads(r,t)}else this.outputStream=[],this.currentChoices=[]}WriteJson(e){e.WriteObjectStart(),e.WriteProperty("callstack",n=>this.callStack.WriteJson(n)),e.WriteProperty("outputStream",n=>V.WriteListRuntimeObjs(n,this.outputStream));let t=!1;for(let n of this.currentChoices){if(n.threadAtGeneration===null)return m("c.threadAtGeneration");n.originalThreadIndex=n.threadAtGeneration.threadIndex,this.callStack.ThreadWithIndex(n.originalThreadIndex)===null&&(t||(t=!0,e.WritePropertyStart("choiceThreads"),e.WriteObjectStart()),e.WritePropertyStart(n.originalThreadIndex),n.threadAtGeneration.WriteJson(e),e.WritePropertyEnd())}t&&(e.WriteObjectEnd(),e.WritePropertyEnd()),e.WriteProperty("currentChoices",n=>{n.WriteArrayStart();for(let r of this.currentChoices)V.WriteChoice(n,r);n.WriteArrayEnd()}),e.WriteObjectEnd()}LoadFlowChoiceThreads(e,t){for(let n of this.currentChoices){let r=this.callStack.ThreadWithIndex(n.originalThreadIndex);if(r!==null)n.threadAtGeneration=r.Copy();else{let s=e[`${n.originalThreadIndex}`];n.threadAtGeneration=new ke.Thread(s,t)}}}}class St{ToJson(){let e=new Pe.Writer;return this.WriteJson(e),e.toString()}toJson(){let e=arguments.length>0&&arguments[0]!==void 0&&arguments[0];return this.ToJson(e)}LoadJson(e){let t=Pe.TextToDictionary(e);this.LoadJsonObj(t),this.onDidLoadState!==null&&this.onDidLoadState()}VisitCountAtPathString(e){let t;if(this._patch!==null){let n=this.story.ContentAtPath(new R(e)).container;if(n===null)throw new Error("Content at path not found: "+e);if(t=this._patch.TryGetVisitCount(n,0),t.exists)return t.result}return t=pe(this._visitCounts,e,null),t.exists?t.result:0}VisitCountForContainer(e){if(e===null)return m("container");if(!e.visitsShouldBeCounted)return this.story.Error("Read count for target ("+e.name+" - on "+e.debugMetadata+") unknown. The story may need to be compiled with countAllVisits flag (-c)."),0;if(this._patch!==null){let r=this._patch.TryGetVisitCount(e,0);if(r.exists)return r.result}let t=e.path.toString(),n=pe(this._visitCounts,t,null);return n.exists?n.result:0}IncrementVisitCountForContainer(e){if(this._patch!==null){let r=this.VisitCountForContainer(e);return r++,void this._patch.SetVisitCount(e,r)}let t=e.path.toString(),n=pe(this._visitCounts,t,null);n.exists?this._visitCounts.set(t,n.result+1):this._visitCounts.set(t,1)}RecordTurnIndexVisitToContainer(e){if(this._patch!==null)return void this._patch.SetTurnIndex(e,this.currentTurnIndex);let t=e.path.toString();this._turnIndices.set(t,this.currentTurnIndex)}TurnsSinceForContainer(e){if(e.turnIndexShouldBeCounted||this.story.Error("TURNS_SINCE() for target ("+e.name+" - on "+e.debugMetadata+") unknown. The story may need to be compiled with countAllVisits flag (-c)."),this._patch!==null){let r=this._patch.TryGetTurnIndex(e,0);if(r.exists)return this.currentTurnIndex-r.result}let t=e.path.toString(),n=pe(this._turnIndices,t,0);return n.exists?this.currentTurnIndex-n.result:-1}get callstackDepth(){return this.callStack.depth}get outputStream(){return this._currentFlow.outputStream}get currentChoices(){return this.canContinue?[]:this._currentFlow.currentChoices}get generatedChoices(){return this._currentFlow.currentChoices}get currentErrors(){return this._currentErrors}get currentWarnings(){return this._currentWarnings}get variablesState(){return this._variablesState}set variablesState(e){this._variablesState=e}get callStack(){return this._currentFlow.callStack}get evaluationStack(){return this._evaluationStack}get currentTurnIndex(){return this._currentTurnIndex}set currentTurnIndex(e){this._currentTurnIndex=e}get currentPathString(){let e=this.currentPointer;return e.isNull?null:e.path===null?m("pointer.path"):e.path.toString()}get previousPathString(){let e=this.previousPointer;return e.isNull?null:e.path===null?m("previousPointer.path"):e.path.toString()}get currentPointer(){return this.callStack.currentElement.currentPointer.copy()}set currentPointer(e){this.callStack.currentElement.currentPointer=e.copy()}get previousPointer(){return this.callStack.currentThread.previousPointer.copy()}set previousPointer(e){this.callStack.currentThread.previousPointer=e.copy()}get canContinue(){return!this.currentPointer.isNull&&!this.hasError}get hasError(){return this.currentErrors!=null&&this.currentErrors.length>0}get hasWarning(){return this.currentWarnings!=null&&this.currentWarnings.length>0}get currentText(){if(this._outputStreamTextDirty){let e=new se,t=!1;for(let n of this.outputStream){let r=p(n,k);if(t||r===null){let s=p(n,d);s!==null&&(s.commandType==d.CommandType.BeginTag?t=!0:s.commandType==d.CommandType.EndTag&&(t=!1))}else e.Append(r.value)}this._currentText=this.CleanOutputWhitespace(e.toString()),this._outputStreamTextDirty=!1}return this._currentText}CleanOutputWhitespace(e){let t=new se,n=-1,r=0;for(let s=0;s<e.length;s++){let a=e.charAt(s),i=a==" "||a=="	";i&&n==-1&&(n=s),i||(a!=`
`&&n>0&&n!=r&&t.Append(" "),n=-1),a==`
`&&(r=s+1),i||t.Append(a)}return t.toString()}get currentTags(){if(this._outputStreamTagsDirty){this._currentTags=[];let e=!1,t=new se;for(let n of this.outputStream){let r=p(n,d);if(r!=null){if(r.commandType==d.CommandType.BeginTag){if(e&&t.Length>0){let s=this.CleanOutputWhitespace(t.toString());this._currentTags.push(s),t.Clear()}e=!0}else if(r.commandType==d.CommandType.EndTag){if(t.Length>0){let s=this.CleanOutputWhitespace(t.toString());this._currentTags.push(s),t.Clear()}e=!1}}else if(e){let s=p(n,k);s!==null&&t.Append(s.value)}else{let s=p(n,We);s!=null&&s.text!=null&&s.text.length>0&&this._currentTags.push(s.text)}}if(t.Length>0){let n=this.CleanOutputWhitespace(t.toString());this._currentTags.push(n),t.Clear()}this._outputStreamTagsDirty=!1}return this._currentTags}get currentFlowName(){return this._currentFlow.name}get currentFlowIsDefaultFlow(){return this._currentFlow.name==this.kDefaultFlowName}get aliveFlowNames(){if(this._aliveFlowNamesDirty){if(this._aliveFlowNames=[],this._namedFlows!=null)for(let e of this._namedFlows.keys())e!=this.kDefaultFlowName&&this._aliveFlowNames.push(e);this._aliveFlowNamesDirty=!1}return this._aliveFlowNames}get inExpressionEvaluation(){return this.callStack.currentElement.inExpressionEvaluation}set inExpressionEvaluation(e){this.callStack.currentElement.inExpressionEvaluation=e}constructor(e){this.kInkSaveStateVersion=10,this.kMinCompatibleLoadVersion=8,this.onDidLoadState=null,this._currentErrors=null,this._currentWarnings=null,this.divertedPointer=L.Null,this._currentTurnIndex=0,this.storySeed=0,this.previousRandom=0,this.didSafeExit=!1,this._currentText=null,this._currentTags=null,this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0,this._patch=null,this._aliveFlowNames=null,this._namedFlows=null,this.kDefaultFlowName="DEFAULT_FLOW",this._aliveFlowNamesDirty=!0,this.story=e,this._currentFlow=new Ze(this.kDefaultFlowName,e),this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this._evaluationStack=[],this._variablesState=new lt(this.callStack,e.listDefinitions),this._visitCounts=new Map,this._turnIndices=new Map,this.currentTurnIndex=-1;let t=new Date().getTime();this.storySeed=new nt(t).next()%100,this.previousRandom=0,this.GoToStart()}GoToStart(){this.callStack.currentElement.currentPointer=L.StartOf(this.story.mainContentContainer)}SwitchFlow_Internal(e){if(e===null)throw new Error("Must pass a non-null string to Story.SwitchFlow");if(this._namedFlows===null&&(this._namedFlows=new Map,this._namedFlows.set(this.kDefaultFlowName,this._currentFlow)),e===this._currentFlow.name)return;let t,n=pe(this._namedFlows,e,null);n.exists?t=n.result:(t=new Ze(e,this.story),this._namedFlows.set(e,t),this._aliveFlowNamesDirty=!0),this._currentFlow=t,this.variablesState.callStack=this._currentFlow.callStack,this.OutputStreamDirty()}SwitchToDefaultFlow_Internal(){this._namedFlows!==null&&this.SwitchFlow_Internal(this.kDefaultFlowName)}RemoveFlow_Internal(e){if(e===null)throw new Error("Must pass a non-null string to Story.DestroyFlow");if(e===this.kDefaultFlowName)throw new Error("Cannot destroy default flow");if(this._currentFlow.name===e&&this.SwitchToDefaultFlow_Internal(),this._namedFlows===null)return m("this._namedFlows");this._namedFlows.delete(e),this._aliveFlowNamesDirty=!0}CopyAndStartPatching(e){let t=new St(this.story);if(t._patch=new zn(this._patch),t._currentFlow.name=this._currentFlow.name,t._currentFlow.callStack=new ke(this._currentFlow.callStack),t._currentFlow.outputStream.push(...this._currentFlow.outputStream),t.OutputStreamDirty(),e)for(let n of this._currentFlow.currentChoices)t._currentFlow.currentChoices.push(n.Clone());else t._currentFlow.currentChoices.push(...this._currentFlow.currentChoices);if(this._namedFlows!==null){t._namedFlows=new Map;for(let[n,r]of this._namedFlows)t._namedFlows.set(n,r),t._aliveFlowNamesDirty=!0;t._namedFlows.set(this._currentFlow.name,t._currentFlow)}return this.hasError&&(t._currentErrors=[],t._currentErrors.push(...this.currentErrors||[])),this.hasWarning&&(t._currentWarnings=[],t._currentWarnings.push(...this.currentWarnings||[])),t.variablesState=this.variablesState,t.variablesState.callStack=t.callStack,t.variablesState.patch=t._patch,t.evaluationStack.push(...this.evaluationStack),this.divertedPointer.isNull||(t.divertedPointer=this.divertedPointer.copy()),t.previousPointer=this.previousPointer.copy(),t._visitCounts=this._visitCounts,t._turnIndices=this._turnIndices,t.currentTurnIndex=this.currentTurnIndex,t.storySeed=this.storySeed,t.previousRandom=this.previousRandom,t.didSafeExit=this.didSafeExit,t}RestoreAfterPatch(){this.variablesState.callStack=this.callStack,this.variablesState.patch=this._patch}ApplyAnyPatch(){if(this._patch!==null){this.variablesState.ApplyPatch();for(let[e,t]of this._patch.visitCounts)this.ApplyCountChanges(e,t,!0);for(let[e,t]of this._patch.turnIndices)this.ApplyCountChanges(e,t,!1);this._patch=null}}ApplyCountChanges(e,t,n){(n?this._visitCounts:this._turnIndices).set(e.path.toString(),t)}WriteJson(e){if(e.WriteObjectStart(),e.WritePropertyStart("flows"),e.WriteObjectStart(),this._namedFlows!==null)for(let[t,n]of this._namedFlows)e.WriteProperty(t,r=>n.WriteJson(r));else e.WriteProperty(this._currentFlow.name,t=>this._currentFlow.WriteJson(t));if(e.WriteObjectEnd(),e.WritePropertyEnd(),e.WriteProperty("currentFlowName",this._currentFlow.name),e.WriteProperty("variablesState",t=>this.variablesState.WriteJson(t)),e.WriteProperty("evalStack",t=>V.WriteListRuntimeObjs(t,this.evaluationStack)),!this.divertedPointer.isNull){if(this.divertedPointer.path===null)return m("divertedPointer");e.WriteProperty("currentDivertTarget",this.divertedPointer.path.componentsString)}e.WriteProperty("visitCounts",t=>V.WriteIntDictionary(t,this._visitCounts)),e.WriteProperty("turnIndices",t=>V.WriteIntDictionary(t,this._turnIndices)),e.WriteIntProperty("turnIdx",this.currentTurnIndex),e.WriteIntProperty("storySeed",this.storySeed),e.WriteIntProperty("previousRandom",this.previousRandom),e.WriteIntProperty("inkSaveVersion",this.kInkSaveStateVersion),e.WriteIntProperty("inkFormatVersion",Xe.inkVersionCurrent),e.WriteObjectEnd()}LoadJsonObj(e){let t=e,n=t.inkSaveVersion;if(n==null)throw new Error("ink save format incorrect, can't load.");if(parseInt(n)<this.kMinCompatibleLoadVersion)throw new Error("Ink save format isn't compatible with the current version (saw '"+n+"', but minimum is "+this.kMinCompatibleLoadVersion+"), so can't load.");let r=t.flows;if(r!=null){let a=r;Object.keys(a).length===1?this._namedFlows=null:this._namedFlows===null?this._namedFlows=new Map:this._namedFlows.clear();let i=Object.entries(a);for(let[o,h]of i){let u=o,c=h,g=new Ze(u,this.story,c);if(Object.keys(a).length===1)this._currentFlow=new Ze(u,this.story,c);else{if(this._namedFlows===null)return m("this._namedFlows");this._namedFlows.set(u,g)}}if(this._namedFlows!=null&&this._namedFlows.size>1){let o=t.currentFlowName;this._currentFlow=this._namedFlows.get(o)}}else{this._namedFlows=null,this._currentFlow.name=this.kDefaultFlowName,this._currentFlow.callStack.SetJsonToken(t.callstackThreads,this.story),this._currentFlow.outputStream=V.JArrayToRuntimeObjList(t.outputStream),this._currentFlow.currentChoices=V.JArrayToRuntimeObjList(t.currentChoices);let a=t.choiceThreads;this._currentFlow.LoadFlowChoiceThreads(a,this.story)}this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this.variablesState.SetJsonToken(t.variablesState),this.variablesState.callStack=this._currentFlow.callStack,this._evaluationStack=V.JArrayToRuntimeObjList(t.evalStack);let s=t.currentDivertTarget;if(s!=null){let a=new R(s.toString());this.divertedPointer=this.story.PointerAtPath(a)}this._visitCounts=V.JObjectToIntDictionary(t.visitCounts),this._turnIndices=V.JObjectToIntDictionary(t.turnIndices),this.currentTurnIndex=parseInt(t.turnIdx),this.storySeed=parseInt(t.storySeed),this.previousRandom=parseInt(t.previousRandom)}ResetErrors(){this._currentErrors=null,this._currentWarnings=null}ResetOutput(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.outputStream.length=0,e!==null&&this.outputStream.push(...e),this.OutputStreamDirty()}PushToOutputStream(e){let t=p(e,k);if(t!==null){let n=this.TrySplittingHeadTailWhitespace(t);if(n!==null){for(let r of n)this.PushToOutputStreamIndividual(r);return void this.OutputStreamDirty()}}this.PushToOutputStreamIndividual(e),this.OutputStreamDirty()}PopFromOutputStream(e){this.outputStream.splice(this.outputStream.length-e,e),this.OutputStreamDirty()}TrySplittingHeadTailWhitespace(e){let t=e.value;if(t===null)return m("single.value");let n=-1,r=-1;for(let u=0;u<t.length;u++){let c=t[u];if(c!=`
`){if(c==" "||c=="	")continue;break}n==-1&&(n=u),r=u}let s=-1,a=-1;for(let u=t.length-1;u>=0;u--){let c=t[u];if(c!=`
`){if(c==" "||c=="	")continue;break}s==-1&&(s=u),a=u}if(n==-1&&s==-1)return null;let i=[],o=0,h=t.length;if(n!=-1){if(n>0){let u=new k(t.substring(0,n));i.push(u)}i.push(new k(`
`)),o=r+1}if(s!=-1&&(h=a),h>o){let u=t.substring(o,h);i.push(new k(u))}if(s!=-1&&a>r&&(i.push(new k(`
`)),s<t.length-1)){let u=t.length-s-1,c=new k(t.substring(s+1,s+1+u));i.push(c)}return i}PushToOutputStreamIndividual(e){let t=p(e,qe),n=p(e,k),r=!0;if(t)this.TrimNewlinesFromOutputStream(),r=!0;else if(n){let s=-1,a=this.callStack.currentElement;a.type==A.Function&&(s=a.functionStartInOutputStream);let i=-1;for(let h=this.outputStream.length-1;h>=0;h--){let u=this.outputStream[h],c=u instanceof d?u:null;if((u instanceof qe?u:null)!=null){i=h;break}if(c!=null&&c.commandType==d.CommandType.BeginString){h>=s&&(s=-1);break}}let o=-1;if(o=i!=-1&&s!=-1?Math.min(s,i):i!=-1?i:s,o!=-1){if(n.isNewline)r=!1;else if(n.isNonWhitespace&&(i>-1&&this.RemoveExistingGlue(),s>-1)){let h=this.callStack.elements;for(let u=h.length-1;u>=0;u--){let c=h[u];if(c.type!=A.Function)break;c.functionStartInOutputStream=-1}}}else n.isNewline&&(!this.outputStreamEndsInNewline&&this.outputStreamContainsContent||(r=!1))}if(r){if(e===null)return m("obj");this.outputStream.push(e),this.OutputStreamDirty()}}TrimNewlinesFromOutputStream(){let e=-1,t=this.outputStream.length-1;for(;t>=0;){let n=this.outputStream[t],r=p(n,d),s=p(n,k);if(r!=null||s!=null&&s.isNonWhitespace)break;s!=null&&s.isNewline&&(e=t),t--}if(e>=0)for(t=e;t<this.outputStream.length;)p(this.outputStream[t],k)?this.outputStream.splice(t,1):t++;this.OutputStreamDirty()}RemoveExistingGlue(){for(let e=this.outputStream.length-1;e>=0;e--){let t=this.outputStream[e];if(t instanceof qe)this.outputStream.splice(e,1);else if(t instanceof d)break}this.OutputStreamDirty()}get outputStreamEndsInNewline(){if(this.outputStream.length>0)for(let e=this.outputStream.length-1;e>=0&&!(this.outputStream[e]instanceof d);e--){let t=this.outputStream[e];if(t instanceof k){if(t.isNewline)return!0;if(t.isNonWhitespace)break}}return!1}get outputStreamContainsContent(){for(let e of this.outputStream)if(e instanceof k)return!0;return!1}get inStringEvaluation(){for(let e=this.outputStream.length-1;e>=0;e--){let t=p(this.outputStream[e],d);if(t instanceof d&&t.commandType==d.CommandType.BeginString)return!0}return!1}PushEvaluationStack(e){let t=p(e,F);if(t){let n=t.value;if(n===null)return m("rawList");if(n.originNames!=null){n.origins||(n.origins=[]),n.origins.length=0;for(let r of n.originNames){if(this.story.listDefinitions===null)return m("StoryState.story.listDefinitions");let s=this.story.listDefinitions.TryListGetDefinition(r,null);if(s.result===null)return m("StoryState def.result");n.origins.indexOf(s.result)<0&&n.origins.push(s.result)}}}if(e===null)return m("obj");this.evaluationStack.push(e)}PopEvaluationStack(e){if(e===void 0)return dt(this.evaluationStack.pop());if(e>this.evaluationStack.length)throw new Error("trying to pop too many objects");return dt(this.evaluationStack.splice(this.evaluationStack.length-e,e))}PeekEvaluationStack(){return this.evaluationStack[this.evaluationStack.length-1]}ForceEnd(){this.callStack.Reset(),this._currentFlow.currentChoices.length=0,this.currentPointer=L.Null,this.previousPointer=L.Null,this.didSafeExit=!0}TrimWhitespaceFromFunctionEnd(){Ne.Assert(this.callStack.currentElement.type==A.Function);let e=this.callStack.currentElement.functionStartInOutputStream;e==-1&&(e=0);for(let t=this.outputStream.length-1;t>=e;t--){let n=this.outputStream[t],r=p(n,k),s=p(n,d);if(r!=null){if(s||!r.isNewline&&!r.isInlineWhitespace)break;this.outputStream.splice(t,1),this.OutputStreamDirty()}}}PopCallStack(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.callStack.currentElement.type==A.Function&&this.TrimWhitespaceFromFunctionEnd(),this.callStack.Pop(e)}SetChosenPath(e,t){this._currentFlow.currentChoices.length=0;let n=this.story.PointerAtPath(e);n.isNull||n.index!=-1||(n.index=0),this.currentPointer=n,t&&this.currentTurnIndex++}StartFunctionEvaluationFromGame(e,t){this.callStack.Push(A.FunctionEvaluationFromGame,this.evaluationStack.length),this.callStack.currentElement.currentPointer=L.StartOf(e),this.PassArgumentsToEvaluationStack(t)}PassArgumentsToEvaluationStack(e){if(e!==null)for(let t=0;t<e.length;t++){if(!(typeof e[t]=="number"||typeof e[t]=="string"||typeof e[t]=="boolean"||e[t]instanceof _))throw new Error("ink arguments when calling EvaluateFunction / ChoosePathStringWithParameters must benumber, string, bool or InkList. Argument was "+(dt(e[t])===null?"null":e[t].constructor.name));this.PushEvaluationStack(N.Create(e[t]))}}TryExitFunctionEvaluationFromGame(){return this.callStack.currentElement.type==A.FunctionEvaluationFromGame&&(this.currentPointer=L.Null,this.didSafeExit=!0,!0)}CompleteFunctionEvaluationFromGame(){if(this.callStack.currentElement.type!=A.FunctionEvaluationFromGame)throw new Error("Expected external function evaluation to be complete. Stack trace: "+this.callStack.callStackTrace);let e=this.callStack.currentElement.evaluationStackHeightWhenPushed,t=null;for(;this.evaluationStack.length>e;){let n=this.PopEvaluationStack();t===null&&(t=n)}if(this.PopCallStack(A.FunctionEvaluationFromGame),t){if(t instanceof we)return null;let n=x(t,N);return n.valueType==b.DivertTarget?"-> "+n.valueObject.toString():n.valueObject}return null}AddError(e,t){t?(this._currentWarnings==null&&(this._currentWarnings=[]),this._currentWarnings.push(e)):(this._currentErrors==null&&(this._currentErrors=[]),this._currentErrors.push(e))}OutputStreamDirty(){this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0}}class Jn{constructor(){this.startTime=void 0}get ElapsedMilliseconds(){return this.startTime===void 0?0:new Date().getTime()-this.startTime}Start(){this.startTime=new Date().getTime()}Stop(){this.startTime=void 0}}var at;(function(l){l[l.Author=0]="Author",l[l.Warning=1]="Warning",l[l.Error=2]="Error"})(at||(at={})),Number.isInteger||(Number.isInteger=function(l){return typeof l=="number"&&isFinite(l)&&l>-9007199254740992&&l<9007199254740992&&Math.floor(l)===l});let Xe=class me extends ${get currentChoices(){let e=[];if(this._state===null)return m("this._state");for(let t of this._state.currentChoices)t.isInvisibleDefault||(t.index=e.length,e.push(t));return e}get currentText(){return this.IfAsyncWeCant("call currentText since it's a work in progress"),this.state.currentText}get currentTags(){return this.IfAsyncWeCant("call currentTags since it's a work in progress"),this.state.currentTags}get currentErrors(){return this.state.currentErrors}get currentWarnings(){return this.state.currentWarnings}get currentFlowName(){return this.state.currentFlowName}get currentFlowIsDefaultFlow(){return this.state.currentFlowIsDefaultFlow}get aliveFlowNames(){return this.state.aliveFlowNames}get hasError(){return this.state.hasError}get hasWarning(){return this.state.hasWarning}get variablesState(){return this.state.variablesState}get listDefinitions(){return this._listDefinitions}get state(){return this._state}StartProfiling(){}EndProfiling(){}constructor(){let e;super(),this.inkVersionMinimumCompatible=18,this.onError=null,this.onDidContinue=null,this.onMakeChoice=null,this.onEvaluateFunction=null,this.onCompleteEvaluateFunction=null,this.onChoosePathString=null,this._prevContainers=[],this.allowExternalFunctionFallbacks=!1,this._listDefinitions=null,this._variableObservers=null,this._hasValidatedExternals=!1,this._temporaryEvaluationContainer=null,this._asyncContinueActive=!1,this._stateSnapshotAtLastNewline=null,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount=0,this._asyncSaving=!1,this._profiler=null;let t=null,n=null;if(arguments[0]instanceof f)e=arguments[0],arguments[1]!==void 0&&(t=arguments[1]),this._mainContentContainer=e;else if(typeof arguments[0]=="string"){let r=arguments[0];n=Pe.TextToDictionary(r)}else n=arguments[0];if(t!=null&&(this._listDefinitions=new Gt(t)),this._externals=new Map,n!==null){let r=n,s=r.inkVersion;if(s==null)throw new Error("ink version number not found. Are you sure it's a valid .ink.json file?");let a=parseInt(s);if(a>me.inkVersionCurrent)throw new Error("Version of ink used to build story was newer than the current version of the engine");if(a<this.inkVersionMinimumCompatible)throw new Error("Version of ink used to build story is too old to be loaded by this version of the engine");a!=me.inkVersionCurrent&&console.warn(`WARNING: Version of ink ${me.inkVersionCurrent} used to build story doesn't match current version of engine (${a}). Non-critical, but recommend synchronising.`);let i,o=r.root;if(o==null)throw new Error("Root node for ink not found. Are you sure it's a valid .ink.json file?");(i=r.listDefs)&&(this._listDefinitions=V.JTokenToListDefinitions(i)),this._mainContentContainer=x(V.JTokenToRuntimeObject(o),f),this.ResetState()}}ToJson(e){let t=!1;if(e||(t=!0,e=new Pe.Writer),e.WriteObjectStart(),e.WriteIntProperty("inkVersion",me.inkVersionCurrent),e.WriteProperty("root",n=>V.WriteRuntimeContainer(n,this._mainContentContainer)),this._listDefinitions!=null){e.WritePropertyStart("listDefs"),e.WriteObjectStart();for(let n of this._listDefinitions.lists){e.WritePropertyStart(n.name),e.WriteObjectStart();for(let[r,s]of n.items){let a=T.fromSerializedKey(r),i=s;e.WriteIntProperty(a.itemName,i)}e.WriteObjectEnd(),e.WritePropertyEnd()}e.WriteObjectEnd(),e.WritePropertyEnd()}if(e.WriteObjectEnd(),t)return e.toString()}ResetState(){this.IfAsyncWeCant("ResetState"),this._state=new St(this),this._state.variablesState.ObserveVariableChange(this.VariableStateDidChangeEvent.bind(this)),this.ResetGlobals()}ResetErrors(){if(this._state===null)return m("this._state");this._state.ResetErrors()}ResetCallstack(){if(this.IfAsyncWeCant("ResetCallstack"),this._state===null)return m("this._state");this._state.ForceEnd()}ResetGlobals(){if(this._mainContentContainer.namedContent.get("global decl")){let e=this.state.currentPointer.copy();this.ChoosePath(new R("global decl"),!1),this.ContinueInternal(),this.state.currentPointer=e}this.state.variablesState.SnapshotDefaultGlobals()}SwitchFlow(e){if(this.IfAsyncWeCant("switch flow"),this._asyncSaving)throw new Error("Story is already in background saving mode, can't switch flow to "+e);this.state.SwitchFlow_Internal(e)}RemoveFlow(e){this.state.RemoveFlow_Internal(e)}SwitchToDefaultFlow(){this.state.SwitchToDefaultFlow_Internal()}Continue(){return this.ContinueAsync(0),this.currentText}get canContinue(){return this.state.canContinue}get asyncContinueComplete(){return!this._asyncContinueActive}ContinueAsync(e){this._hasValidatedExternals||this.ValidateExternalBindings(),this.ContinueInternal(e)}ContinueInternal(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;this._profiler!=null&&this._profiler.PreContinue();let t=e>0;if(this._recursiveContinueCount++,this._asyncContinueActive)this._asyncContinueActive&&!t&&(this._asyncContinueActive=!1);else{if(this._asyncContinueActive=t,!this.canContinue)throw new Error("Can't continue - should check canContinue before calling Continue");this._state.didSafeExit=!1,this._state.ResetOutput(),this._recursiveContinueCount==1&&this._state.variablesState.StartVariableObservation()}let n=new Jn;n.Start();let r=!1;this._sawLookaheadUnsafeFunctionAfterNewline=!1;do{try{r=this.ContinueSingleStep()}catch(a){if(!(a instanceof ae))throw a;this.AddError(a.message,void 0,a.useEndLineNumber);break}if(r||this._asyncContinueActive&&n.ElapsedMilliseconds>e)break}while(this.canContinue);n.Stop();let s=null;if(!r&&this.canContinue||(this._stateSnapshotAtLastNewline!==null&&this.RestoreStateSnapshot(),this.canContinue||(this.state.callStack.canPopThread&&this.AddError("Thread available to pop, threads should always be flat by the end of evaluation?"),this.state.generatedChoices.length!=0||this.state.didSafeExit||this._temporaryEvaluationContainer!=null||(this.state.callStack.CanPop(A.Tunnel)?this.AddError("unexpectedly reached end of content. Do you need a '->->' to return from a tunnel?"):this.state.callStack.CanPop(A.Function)?this.AddError("unexpectedly reached end of content. Do you need a '~ return'?"):this.state.callStack.canPop?this.AddError("unexpectedly reached end of content for unknown reason. Please debug compiler!"):this.AddError("ran out of content. Do you need a '-> DONE' or '-> END'?"))),this.state.didSafeExit=!1,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount==1&&(s=this._state.variablesState.CompleteVariableObservation()),this._asyncContinueActive=!1,this.onDidContinue!==null&&this.onDidContinue()),this._recursiveContinueCount--,this._profiler!=null&&this._profiler.PostContinue(),this.state.hasError||this.state.hasWarning){if(this.onError===null){let a=new se;throw a.Append("Ink had "),this.state.hasError&&(a.Append(`${this.state.currentErrors.length}`),a.Append(this.state.currentErrors.length==1?" error":" errors"),this.state.hasWarning&&a.Append(" and ")),this.state.hasWarning&&(a.Append(`${this.state.currentWarnings.length}`),a.Append(this.state.currentWarnings.length==1?" warning":" warnings"),this.state.hasWarning&&a.Append(" and ")),a.Append(". It is strongly suggested that you assign an error handler to story.onError. The first issue was: "),a.Append(this.state.hasError?this.state.currentErrors[0]:this.state.currentWarnings[0]),new ae(a.toString())}if(this.state.hasError)for(let a of this.state.currentErrors)this.onError(a,at.Error);if(this.state.hasWarning)for(let a of this.state.currentWarnings)this.onError(a,at.Warning);this.ResetErrors()}s!=null&&Object.keys(s).length>0&&this._state.variablesState.NotifyObservers(s)}ContinueSingleStep(){if(this._profiler!=null&&this._profiler.PreStep(),this.Step(),this._profiler!=null&&this._profiler.PostStep(),this.canContinue||this.state.callStack.elementIsEvaluateFromGame||this.TryFollowDefaultInvisibleChoice(),this._profiler!=null&&this._profiler.PreSnapshot(),!this.state.inStringEvaluation){if(this._stateSnapshotAtLastNewline!==null){if(this._stateSnapshotAtLastNewline.currentTags===null)return m("this._stateAtLastNewline.currentTags");if(this.state.currentTags===null)return m("this.state.currentTags");let e=this.CalculateNewlineOutputStateChange(this._stateSnapshotAtLastNewline.currentText,this.state.currentText,this._stateSnapshotAtLastNewline.currentTags.length,this.state.currentTags.length);if(e==me.OutputStateChange.ExtendedBeyondNewline||this._sawLookaheadUnsafeFunctionAfterNewline)return this.RestoreStateSnapshot(),!0;e==me.OutputStateChange.NewlineRemoved&&this.DiscardSnapshot()}this.state.outputStreamEndsInNewline&&(this.canContinue?this._stateSnapshotAtLastNewline==null&&this.StateSnapshot():this.DiscardSnapshot())}return this._profiler!=null&&this._profiler.PostSnapshot(),!1}CalculateNewlineOutputStateChange(e,t,n,r){if(e===null)return m("prevText");if(t===null)return m("currText");let s=t.length>=e.length&&e.length>0&&t.charAt(e.length-1)==`
`;if(n==r&&e.length==t.length&&s)return me.OutputStateChange.NoChange;if(!s)return me.OutputStateChange.NewlineRemoved;if(r>n)return me.OutputStateChange.ExtendedBeyondNewline;for(let a=e.length;a<t.length;a++){let i=t.charAt(a);if(i!=" "&&i!="	")return me.OutputStateChange.ExtendedBeyondNewline}return me.OutputStateChange.NoChange}ContinueMaximally(){this.IfAsyncWeCant("ContinueMaximally");let e=new se;for(;this.canContinue;)e.Append(this.Continue());return e.toString()}ContentAtPath(e){return this.mainContentContainer.ContentAtPath(e)}KnotContainerWithName(e){let t=this.mainContentContainer.namedContent.get(e);return t instanceof f?t:null}PointerAtPath(e){if(e.length==0)return L.Null;let t=new L,n=e.length,r=null;return e.lastComponent===null?m("path.lastComponent"):(e.lastComponent.isIndex?(n=e.length-1,r=this.mainContentContainer.ContentAtPath(e,void 0,n),t.container=r.container,t.index=e.lastComponent.index):(r=this.mainContentContainer.ContentAtPath(e),t.container=r.container,t.index=-1),r.obj==null||r.obj==this.mainContentContainer&&n>0?this.Error("Failed to find content at path '"+e+"', and no approximation of it was possible."):r.approximate&&this.Warning("Failed to find content at path '"+e+"', so it was approximated to: '"+r.obj.path+"'."),t)}StateSnapshot(){this._stateSnapshotAtLastNewline=this._state,this._state=this._state.CopyAndStartPatching(!1)}RestoreStateSnapshot(){this._stateSnapshotAtLastNewline===null&&m("_stateSnapshotAtLastNewline"),this._stateSnapshotAtLastNewline.RestoreAfterPatch(),this._state=this._stateSnapshotAtLastNewline,this._stateSnapshotAtLastNewline=null,this._asyncSaving||this._state.ApplyAnyPatch()}DiscardSnapshot(){this._asyncSaving||this._state.ApplyAnyPatch(),this._stateSnapshotAtLastNewline=null}CopyStateForBackgroundThreadSave(){if(this.IfAsyncWeCant("start saving on a background thread"),this._asyncSaving)throw new Error("Story is already in background saving mode, can't call CopyStateForBackgroundThreadSave again!");let e=this._state;return this._state=this._state.CopyAndStartPatching(!0),this._asyncSaving=!0,e}BackgroundSaveComplete(){this._stateSnapshotAtLastNewline===null&&this._state.ApplyAnyPatch(),this._asyncSaving=!1}Step(){let e=!0,t=this.state.currentPointer.copy();if(t.isNull)return;let n=p(t.Resolve(),f);for(;n&&(this.VisitContainer(n,!0),n.content.length!=0);)t=L.StartOf(n),n=p(t.Resolve(),f);this.state.currentPointer=t.copy(),this._profiler!=null&&this._profiler.Step(this.state.callStack);let r=t.Resolve(),s=this.PerformLogicAndFlowControl(r);if(this.state.currentPointer.isNull)return;s&&(e=!1);let a=p(r,st);if(a){let o=this.ProcessChoice(a);o&&this.state.generatedChoices.push(o),r=null,e=!1}if(r instanceof f&&(e=!1),e){let o=p(r,ve);if(o&&o.contextIndex==-1){let h=this.state.callStack.ContextForVariableNamed(o.variableName);r=new ve(o.variableName,h)}this.state.inExpressionEvaluation?this.state.PushEvaluationStack(r):this.state.PushToOutputStream(r)}this.NextContent();let i=p(r,d);i&&i.commandType==d.CommandType.StartThread&&this.state.callStack.PushThread()}VisitContainer(e,t){e.countingAtStartOnly&&!t||(e.visitsShouldBeCounted&&this.state.IncrementVisitCountForContainer(e),e.turnIndexShouldBeCounted&&this.state.RecordTurnIndexVisitToContainer(e))}VisitChangedContainersDueToDivert(){let e=this.state.previousPointer.copy(),t=this.state.currentPointer.copy();if(t.isNull||t.index==-1)return;if(this._prevContainers.length=0,!e.isNull){let a=p(e.Resolve(),f)||p(e.container,f);for(;a;)this._prevContainers.push(a),a=p(a.parent,f)}let n=t.Resolve();if(n==null)return;let r=p(n.parent,f),s=!0;for(;r&&(this._prevContainers.indexOf(r)<0||r.countingAtStartOnly);){let a=r.content.length>0&&n==r.content[0]&&s;a||(s=!1),this.VisitContainer(r,a),n=r,r=p(r.parent,f)}}PopChoiceStringAndTags(e){let t=x(this.state.PopEvaluationStack(),k);for(;this.state.evaluationStack.length>0&&p(this.state.PeekEvaluationStack(),We)!=null;){let n=p(this.state.PopEvaluationStack(),We);n&&e.push(n.text)}return t.value}ProcessChoice(e){let t=!0;if(e.hasCondition){let i=this.state.PopEvaluationStack();this.IsTruthy(i)||(t=!1)}let n="",r="",s=[];if(e.hasChoiceOnlyContent&&(r=this.PopChoiceStringAndTags(s)||""),e.hasStartContent&&(n=this.PopChoiceStringAndTags(s)||""),e.onceOnly&&this.state.VisitCountForContainer(e.choiceTarget)>0&&(t=!1),!t)return null;let a=new Ue;return a.targetPath=e.pathOnChoice,a.sourcePath=e.path.toString(),a.isInvisibleDefault=e.isInvisibleDefault,a.threadAtGeneration=this.state.callStack.ForkThread(),a.tags=s.reverse(),a.text=(n+r).replace(/^[ \t]+|[ \t]+$/g,""),a}IsTruthy(e){if(e instanceof N){let t=e;if(t instanceof ce){let n=t;return this.Error("Shouldn't use a divert target (to "+n.targetPath+") as a conditional value. Did you intend a function call 'likeThis()' or a read count check 'likeThis'? (no arrows)"),!1}return t.isTruthy}return!1}PerformLogicAndFlowControl(e){if(e==null)return!1;if(e instanceof ee){let t=e;if(t.isConditional){let n=this.state.PopEvaluationStack();if(!this.IsTruthy(n))return!0}if(t.hasVariableTarget){let n=t.variableDivertName,r=this.state.variablesState.GetVariableWithName(n);if(r==null)this.Error("Tried to divert using a target from a variable that could not be found ("+n+")");else if(!(r instanceof ce)){let a=p(r,S),i="Tried to divert to a target from a variable, but the variable ("+n+") didn't contain a divert target, it ";a instanceof S&&a.value==0?i+="was empty/null (the value 0).":i+="contained '"+r+"'.",this.Error(i)}let s=x(r,ce);this.state.divertedPointer=this.PointerAtPath(s.targetPath)}else{if(t.isExternal)return this.CallExternalFunction(t.targetPathString,t.externalArgs),!0;this.state.divertedPointer=t.targetPointer.copy()}return t.pushesToStack&&this.state.callStack.Push(t.stackPushType,void 0,this.state.outputStream.length),this.state.divertedPointer.isNull&&!t.isExternal&&(t&&t.debugMetadata&&t.debugMetadata.sourceName!=null?this.Error("Divert target doesn't exist: "+t.debugMetadata.sourceName):this.Error("Divert resolution failed: "+t)),!0}if(e instanceof d){let t=e;switch(t.commandType){case d.CommandType.EvalStart:this.Assert(this.state.inExpressionEvaluation===!1,"Already in expression evaluation?"),this.state.inExpressionEvaluation=!0;break;case d.CommandType.EvalEnd:this.Assert(this.state.inExpressionEvaluation===!0,"Not in expression evaluation mode"),this.state.inExpressionEvaluation=!1;break;case d.CommandType.EvalOutput:if(this.state.evaluationStack.length>0){let E=this.state.PopEvaluationStack();if(!(E instanceof we)){let C=new k(E.toString());this.state.PushToOutputStream(C)}}break;case d.CommandType.NoOp:break;case d.CommandType.Duplicate:this.state.PushEvaluationStack(this.state.PeekEvaluationStack());break;case d.CommandType.PopEvaluatedValue:this.state.PopEvaluationStack();break;case d.CommandType.PopFunction:case d.CommandType.PopTunnel:let n=t.commandType==d.CommandType.PopFunction?A.Function:A.Tunnel,r=null;if(n==A.Tunnel){let E=this.state.PopEvaluationStack();r=p(E,ce),r===null&&this.Assert(E instanceof we,"Expected void if ->-> doesn't override target")}if(this.state.TryExitFunctionEvaluationFromGame())break;if(this.state.callStack.currentElement.type==n&&this.state.callStack.canPop)this.state.PopCallStack(),r&&(this.state.divertedPointer=this.PointerAtPath(r.targetPath));else{let E=new Map;E.set(A.Function,"function return statement (~ return)"),E.set(A.Tunnel,"tunnel onwards statement (->->)");let C=E.get(this.state.callStack.currentElement.type);this.state.callStack.canPop||(C="end of flow (-> END or choice)");let W="Found "+E.get(n)+", when expected "+C;this.Error(W)}break;case d.CommandType.BeginString:this.state.PushToOutputStream(t),this.Assert(this.state.inExpressionEvaluation===!0,"Expected to be in an expression when evaluating a string"),this.state.inExpressionEvaluation=!1;break;case d.CommandType.BeginTag:this.state.PushToOutputStream(t);break;case d.CommandType.EndTag:if(this.state.inStringEvaluation){let E=[],C=0;for(let j=this.state.outputStream.length-1;j>=0;--j){let re=this.state.outputStream[j];C++;let Oe=p(re,d);if(Oe!=null){if(Oe.commandType==d.CommandType.BeginTag)break;this.Error("Unexpected ControlCommand while extracting tag from choice");break}re instanceof k&&E.push(re)}this.state.PopFromOutputStream(C);let W=new se;for(let j of E.reverse())W.Append(j.toString());let le=new We(this.state.CleanOutputWhitespace(W.toString()));this.state.PushEvaluationStack(le)}else this.state.PushToOutputStream(t);break;case d.CommandType.EndString:{let E=[],C=[],W=0;for(let j=this.state.outputStream.length-1;j>=0;--j){let re=this.state.outputStream[j];W++;let Oe=p(re,d);if(Oe&&Oe.commandType==d.CommandType.BeginString)break;re instanceof We&&C.push(re),re instanceof k&&E.push(re)}this.state.PopFromOutputStream(W);for(let j of C)this.state.PushToOutputStream(j);E=E.reverse();let le=new se;for(let j of E)le.Append(j.toString());this.state.inExpressionEvaluation=!0,this.state.PushEvaluationStack(new k(le.toString()));break}case d.CommandType.ChoiceCount:let s=this.state.generatedChoices.length;this.state.PushEvaluationStack(new S(s));break;case d.CommandType.Turns:this.state.PushEvaluationStack(new S(this.state.currentTurnIndex+1));break;case d.CommandType.TurnsSince:case d.CommandType.ReadCount:let a=this.state.PopEvaluationStack();if(!(a instanceof ce)){let E="";a instanceof S&&(E=". Did you accidentally pass a read count ('knot_name') instead of a target ('-> knot_name')?"),this.Error("TURNS_SINCE / READ_COUNT expected a divert target (knot, stitch, label name), but saw "+a+E);break}let i,o=x(a,ce),h=p(this.ContentAtPath(o.targetPath).correctObj,f);h!=null?i=t.commandType==d.CommandType.TurnsSince?this.state.TurnsSinceForContainer(h):this.state.VisitCountForContainer(h):(i=t.commandType==d.CommandType.TurnsSince?-1:0,this.Warning("Failed to find container for "+t.toString()+" lookup at "+o.targetPath.toString())),this.state.PushEvaluationStack(new S(i));break;case d.CommandType.Random:{let E=p(this.state.PopEvaluationStack(),S),C=p(this.state.PopEvaluationStack(),S);if(C==null||!(C instanceof S))return this.Error("Invalid value for minimum parameter of RANDOM(min, max)");if(E==null||!(E instanceof S))return this.Error("Invalid value for maximum parameter of RANDOM(min, max)");if(E.value===null)return m("maxInt.value");if(C.value===null)return m("minInt.value");let W=E.value-C.value+1;(!isFinite(W)||W>Number.MAX_SAFE_INTEGER)&&(W=Number.MAX_SAFE_INTEGER,this.Error("RANDOM was called with a range that exceeds the size that ink numbers can use.")),W<=0&&this.Error("RANDOM was called with minimum as "+C.value+" and maximum as "+E.value+". The maximum must be larger");let le=this.state.storySeed+this.state.previousRandom,j=new nt(le).next(),re=j%W+C.value;this.state.PushEvaluationStack(new S(re)),this.state.previousRandom=j;break}case d.CommandType.SeedRandom:let u=p(this.state.PopEvaluationStack(),S);if(u==null||!(u instanceof S))return this.Error("Invalid value passed to SEED_RANDOM");if(u.value===null)return m("minInt.value");this.state.storySeed=u.value,this.state.previousRandom=0,this.state.PushEvaluationStack(new we);break;case d.CommandType.VisitIndex:let c=this.state.VisitCountForContainer(this.state.currentPointer.container)-1;this.state.PushEvaluationStack(new S(c));break;case d.CommandType.SequenceShuffleIndex:let g=this.NextSequenceShuffleIndex();this.state.PushEvaluationStack(new S(g));break;case d.CommandType.StartThread:break;case d.CommandType.Done:this.state.callStack.canPopThread?this.state.callStack.PopThread():(this.state.didSafeExit=!0,this.state.currentPointer=L.Null);break;case d.CommandType.End:this.state.ForceEnd();break;case d.CommandType.ListFromInt:let v=p(this.state.PopEvaluationStack(),S),w=x(this.state.PopEvaluationStack(),k);if(v===null)throw new ae("Passed non-integer when creating a list element from a numerical value.");let I=null;if(this.listDefinitions===null)return m("this.listDefinitions");let X=this.listDefinitions.TryListGetDefinition(w.value,null);if(!X.exists)throw new ae("Failed to find LIST called "+w.value);{if(v.value===null)return m("minInt.value");let E=X.result.TryGetItemWithValue(v.value,T.Null);E.exists&&(I=new F(E.result,v.value))}I==null&&(I=new F),this.state.PushEvaluationStack(I);break;case d.CommandType.ListRange:let K=p(this.state.PopEvaluationStack(),N),U=p(this.state.PopEvaluationStack(),N),B=p(this.state.PopEvaluationStack(),F);if(B===null||U===null||K===null)throw new ae("Expected list, minimum and maximum for LIST_RANGE");if(B.value===null)return m("targetList.value");let ne=B.value.ListWithSubRange(U.valueObject,K.valueObject);this.state.PushEvaluationStack(new F(ne));break;case d.CommandType.ListRandom:{let E=this.state.PopEvaluationStack();if(E===null)throw new ae("Expected list for LIST_RANDOM");let C=E.value,W=null;if(C===null)throw m("list");if(C.Count==0)W=new _;else{let le=this.state.storySeed+this.state.previousRandom,j=new nt(le).next(),re=j%C.Count,Oe=C.entries();for(let kt=0;kt<=re-1;kt++)Oe.next();let Et=Oe.next().value,Je={Key:T.fromSerializedKey(Et[0]),Value:Et[1]};if(Je.Key.originName===null)return m("randomItem.Key.originName");W=new _(Je.Key.originName,this),W.Add(Je.Key,Je.Value),this.state.previousRandom=j}this.state.PushEvaluationStack(new F(W));break}default:this.Error("unhandled ControlCommand: "+t)}return!0}if(e instanceof Ie){let t=e,n=this.state.PopEvaluationStack();return this.state.variablesState.Assign(t,n),!0}if(e instanceof De){let t=e,n=null;if(t.pathForCount!=null){let r=t.containerForCount,s=this.state.VisitCountForContainer(r);n=new S(s)}else n=this.state.variablesState.GetVariableWithName(t.name),n==null&&(this.Warning("Variable not found: '"+t.name+"'. Using default value of 0 (false). This can happen with temporary variables if the declaration hasn't yet been hit. Globals are always given a default value on load if a value doesn't exist in the save state."),n=new S(0));return this.state.PushEvaluationStack(n),!0}if(e instanceof y){let t=e,n=this.state.PopEvaluationStack(t.numberOfParameters),r=t.Call(n);return this.state.PushEvaluationStack(r),!0}return!1}ChoosePathString(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];if(this.IfAsyncWeCant("call ChoosePathString right now"),this.onChoosePathString!==null&&this.onChoosePathString(e,n),t)this.ResetCallstack();else if(this.state.callStack.currentElement.type==A.Function){let r="",s=this.state.callStack.currentElement.currentPointer.container;throw s!=null&&(r="("+s.path.toString()+") "),new Error("Story was running a function "+r+"when you called ChoosePathString("+e+`) - this is almost certainly not not what you want! Full stack trace: 
`+this.state.callStack.callStackTrace)}this.state.PassArgumentsToEvaluationStack(n),this.ChoosePath(new R(e))}IfAsyncWeCant(e){if(this._asyncContinueActive)throw new Error("Can't "+e+". Story is in the middle of a ContinueAsync(). Make more ContinueAsync() calls or a single Continue() call beforehand.")}ChoosePath(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];this.state.SetChosenPath(e,t),this.VisitChangedContainersDueToDivert()}ChooseChoiceIndex(e){let t=this.currentChoices;this.Assert(e>=0&&e<t.length,"choice out of range");let n=t[e];return this.onMakeChoice!==null&&this.onMakeChoice(n),n.threadAtGeneration===null?m("choiceToChoose.threadAtGeneration"):n.targetPath===null?m("choiceToChoose.targetPath"):(this.state.callStack.currentThread=n.threadAtGeneration,void this.ChoosePath(n.targetPath))}HasFunction(e){try{return this.KnotContainerWithName(e)!=null}catch{return!1}}EvaluateFunction(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(this.onEvaluateFunction!==null&&this.onEvaluateFunction(e,t),this.IfAsyncWeCant("evaluate a function"),e==null)throw new Error("Function is null");if(e==""||e.trim()=="")throw new Error("Function is empty or white space.");let r=this.KnotContainerWithName(e);if(r==null)throw new Error("Function doesn't exist: '"+e+"'");let s=[];s.push(...this.state.outputStream),this._state.ResetOutput(),this.state.StartFunctionEvaluationFromGame(r,t);let a=new se;for(;this.canContinue;)a.Append(this.Continue());let i=a.toString();this._state.ResetOutput(s);let o=this.state.CompleteFunctionEvaluationFromGame();return this.onCompleteEvaluateFunction!=null&&this.onCompleteEvaluateFunction(e,t,i,o),n?{returned:o,output:i}:o}EvaluateExpression(e){let t=this.state.callStack.elements.length;this.state.callStack.Push(A.Tunnel),this._temporaryEvaluationContainer=e,this.state.GoToStart();let n=this.state.evaluationStack.length;return this.Continue(),this._temporaryEvaluationContainer=null,this.state.callStack.elements.length>t&&this.state.PopCallStack(),this.state.evaluationStack.length>n?this.state.PopEvaluationStack():null}CallExternalFunction(e,t){if(e===null)return m("funcName");let n=this._externals.get(e),r=null,s=n!==void 0;if(s&&!n.lookAheadSafe&&this._state.inStringEvaluation&&this.Error("External function "+e+` could not be called because 1) it wasn't marked as lookaheadSafe when BindExternalFunction was called and 2) the story is in the middle of string generation, either because choice text is being generated, or because you have ink like "hello {func()}". You can work around this by generating the result of your function into a temporary variable before the string or choice gets generated: ~ temp x = `+e+"()"),s&&!n.lookAheadSafe&&this._stateSnapshotAtLastNewline!==null)return void(this._sawLookaheadUnsafeFunctionAfterNewline=!0);if(!s){if(this.allowExternalFunctionFallbacks)return r=this.KnotContainerWithName(e),this.Assert(r!==null,"Trying to call EXTERNAL function '"+e+"' which has not been bound, and fallback ink function could not be found."),this.state.callStack.Push(A.Function,void 0,this.state.outputStream.length),void(this.state.divertedPointer=L.StartOf(r));this.Assert(!1,"Trying to call EXTERNAL function '"+e+"' which has not been bound (and ink fallbacks disabled).")}let a=[];for(let h=0;h<t;++h){let u=x(this.state.PopEvaluationStack(),N).valueObject;a.push(u)}a.reverse();let i=n.function(a),o=null;i!=null?(o=N.Create(i),this.Assert(o!==null,"Could not create ink value from returned object of type "+typeof i)):o=new we,this.state.PushEvaluationStack(o)}BindExternalFunctionGeneral(e,t){let n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2];this.IfAsyncWeCant("bind an external function"),this.Assert(!this._externals.has(e),"Function '"+e+"' has already been bound."),this._externals.set(e,{function:t,lookAheadSafe:n})}TryCoerce(e){return e}BindExternalFunction(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.Assert(t!=null,"Can't bind a null function"),this.BindExternalFunctionGeneral(e,r=>{this.Assert(r.length>=t.length,"External function expected "+t.length+" arguments");let s=[];for(let a=0,i=r.length;a<i;a++)s[a]=this.TryCoerce(r[a]);return t.apply(null,s)},n)}UnbindExternalFunction(e){this.IfAsyncWeCant("unbind an external a function"),this.Assert(this._externals.has(e),"Function '"+e+"' has not been bound."),this._externals.delete(e)}ValidateExternalBindings(){let e=null,t=null,n=arguments[1]||new Set;if(arguments[0]instanceof f&&(e=arguments[0]),arguments[0]instanceof $&&(t=arguments[0]),e===null&&t===null)if(this.ValidateExternalBindings(this._mainContentContainer,n),this._hasValidatedExternals=!0,n.size==0)this._hasValidatedExternals=!0;else{let r="Error: Missing function binding for external";r+=n.size>1?"s":"",r+=": '",r+=Array.from(n).join("', '"),r+="' ",r+=this.allowExternalFunctionFallbacks?", and no fallback ink function found.":" (ink fallbacks disabled)",this.Error(r)}else if(e!=null){for(let r of e.content)r!=null&&r.hasValidName||this.ValidateExternalBindings(r,n);for(let[,r]of e.namedContent)this.ValidateExternalBindings(p(r,$),n)}else if(t!=null){let r=p(t,ee);if(r&&r.isExternal){let s=r.targetPathString;if(s===null)return m("name");this._externals.has(s)||this.allowExternalFunctionFallbacks&&this.mainContentContainer.namedContent.has(s)||n.add(s)}}}ObserveVariable(e,t){if(this.IfAsyncWeCant("observe a new variable"),this._variableObservers===null&&(this._variableObservers=new Map),!this.state.variablesState.GlobalVariableExistsWithName(e))throw new Error("Cannot observe variable '"+e+"' because it wasn't declared in the ink story.");this._variableObservers.has(e)?this._variableObservers.get(e).push(t):this._variableObservers.set(e,[t])}ObserveVariables(e,t){for(let n=0,r=e.length;n<r;n++)this.ObserveVariable(e[n],t[n])}RemoveVariableObserver(e,t){if(this.IfAsyncWeCant("remove a variable observer"),this._variableObservers!==null){if(t!=null){if(this._variableObservers.has(t))if(e!=null){let n=this._variableObservers.get(t);n!=null&&(n.splice(n.indexOf(e),1),n.length===0&&this._variableObservers.delete(t))}else this._variableObservers.delete(t)}else if(e!=null){let n=this._variableObservers.keys();for(let r of n){let s=this._variableObservers.get(r);s!=null&&(s.splice(s.indexOf(e),1),s.length===0&&this._variableObservers.delete(r))}}}}VariableStateDidChangeEvent(e,t){if(this._variableObservers===null)return;let n=this._variableObservers.get(e);if(n!==void 0){if(!(t instanceof N))throw new Error("Tried to get the value of a variable that isn't a standard type");let r=x(t,N);for(let s of n)s(e,r.valueObject)}}get globalTags(){return this.TagsAtStartOfFlowContainerWithPathString("")}TagsForContentAtPath(e){return this.TagsAtStartOfFlowContainerWithPathString(e)}TagsAtStartOfFlowContainerWithPathString(e){let t=new R(e),n=this.ContentAtPath(t).container;if(n===null)return m("flowContainer");for(;;){let a=n.content[0];if(!(a instanceof f))break;n=a}let r=!1,s=null;for(let a of n.content){let i=p(a,d);if(i!=null)i.commandType==d.CommandType.BeginTag?r=!0:i.commandType==d.CommandType.EndTag&&(r=!1);else{if(!r)break;{let o=p(a,k);o!==null?(s===null&&(s=[]),o.value!==null&&s.push(o.value)):this.Error("Tag contained non-text content. Only plain text is allowed when using globalTags or TagsAtContentPath. If you want to evaluate dynamic content, you need to use story.Continue().")}}}return s}BuildStringOfHierarchy(){let e=new se;return this.mainContentContainer.BuildStringOfHierarchy(e,0,this.state.currentPointer.Resolve()),e.toString()}BuildStringOfContainer(e){let t=new se;return e.BuildStringOfHierarchy(t,0,this.state.currentPointer.Resolve()),t.toString()}NextContent(){if(this.state.previousPointer=this.state.currentPointer.copy(),!(!this.state.divertedPointer.isNull&&(this.state.currentPointer=this.state.divertedPointer.copy(),this.state.divertedPointer=L.Null,this.VisitChangedContainersDueToDivert(),!this.state.currentPointer.isNull))&&!this.IncrementContentPointer()){let e=!1;this.state.callStack.CanPop(A.Function)?(this.state.PopCallStack(A.Function),this.state.inExpressionEvaluation&&this.state.PushEvaluationStack(new we),e=!0):this.state.callStack.canPopThread?(this.state.callStack.PopThread(),e=!0):this.state.TryExitFunctionEvaluationFromGame(),e&&!this.state.currentPointer.isNull&&this.NextContent()}}IncrementContentPointer(){let e=!0,t=this.state.callStack.currentElement.currentPointer.copy();if(t.index++,t.container===null)return m("pointer.container");for(;t.index>=t.container.content.length;){e=!1;let n=p(t.container.parent,f);if(!(n instanceof f))break;let r=n.content.indexOf(t.container);if(r==-1)break;if(t=new L(n,r),t.index++,e=!0,t.container===null)return m("pointer.container")}return e||(t=L.Null),this.state.callStack.currentElement.currentPointer=t.copy(),e}TryFollowDefaultInvisibleChoice(){let e=this._state.currentChoices,t=e.filter(r=>r.isInvisibleDefault);if(t.length==0||e.length>t.length)return!1;let n=t[0];return n.targetPath===null?m("choice.targetPath"):n.threadAtGeneration===null?m("choice.threadAtGeneration"):(this.state.callStack.currentThread=n.threadAtGeneration,this._stateSnapshotAtLastNewline!==null&&(this.state.callStack.currentThread=this.state.callStack.ForkThread()),this.ChoosePath(n.targetPath,!1),!0)}NextSequenceShuffleIndex(){let e=p(this.state.PopEvaluationStack(),S);if(!(e instanceof S))return this.Error("expected number of elements in sequence for shuffle index"),0;let t=this.state.currentPointer.container;if(t===null)return m("seqContainer");if(e.value===null)return m("numElementsIntVal.value");let n=e.value,r=x(this.state.PopEvaluationStack(),S).value;if(r===null)return m("seqCount");let s=r/n,a=r%n,i=t.path.toString(),o=0;for(let g=0,v=i.length;g<v;g++)o+=i.charCodeAt(g)||0;let h=o+s+this.state.storySeed,u=new nt(Math.floor(h)),c=[];for(let g=0;g<n;++g)c.push(g);for(let g=0;g<=a;++g){let v=u.next()%c.length,w=c[v];if(c.splice(v,1),g==a)return w}throw new Error("Should never reach here")}Error(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=new ae(e);throw n.useEndLineNumber=t,n}Warning(e){this.AddError(e,!0)}AddError(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=this.currentDebugMetadata,s=t?"WARNING":"ERROR";if(r!=null){let a=n?r.endLineNumber:r.startLineNumber;e="RUNTIME "+s+": '"+r.fileName+"' line "+a+": "+e}else e=this.state.currentPointer.isNull?"RUNTIME "+s+": "+e:"RUNTIME "+s+": ("+this.state.currentPointer+"): "+e;this.state.AddError(e,t),t||this.state.ForceEnd()}Assert(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(e==0)throw t==null&&(t="Story assert"),new Error(t+" "+this.currentDebugMetadata)}get currentDebugMetadata(){let e,t=this.state.currentPointer;if(!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let n=this.state.callStack.elements.length-1;n>=0;--n)if(t=this.state.callStack.elements[n].currentPointer,!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let n=this.state.outputStream.length-1;n>=0;--n)if(e=this.state.outputStream[n].debugMetadata,e!==null)return e;return null}get mainContentContainer(){return this._temporaryEvaluationContainer?this._temporaryEvaluationContainer:this._mainContentContainer}};Xe.inkVersionCurrent=21,function(l){var e;(e=l.OutputStateChange||(l.OutputStateChange={}))[e.NoChange=0]="NoChange",e[e.ExtendedBeyondNewline=1]="ExtendedBeyondNewline",e[e.NewlineRemoved=2]="NewlineRemoved"}(Xe||(Xe={}));class ze extends q{get flowLevel(){return M.Story}get hadError(){return this._hadError}get hadWarning(){return this._hadWarning}constructor(e){var t;super(null,e,null,!1,arguments.length>1&&arguments[1]!==void 0&&arguments[1]),t=this,this._errorHandler=null,this._hadError=!1,this._hadWarning=!1,this._dontFlattenContainers=new Set,this._listDefs=new Map,this.constants=new Map,this.externals=new Map,this.countAllVisits=!1,this.ExportRuntime=function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;var r,s;t._errorHandler=n,t.constants=new Map;for(const u of t.FindAll(bt)()){const c=t.constants.get(u.constantName);if(c&&!c.Equals(u.expression)){const g=`CONST '${u.constantName}' has been redefined with a different value. Multiple definitions of the same CONST are valid so long as they contain the same value. Initial definition was on ${c.debugMetadata}.`;t.Error(g,u,!1)}t.constants.set(u.constantName,u.expression)}t._listDefs=new Map;for(const u of t.FindAll(Ct)())!((r=u.identifier)===null||r===void 0)&&r.name&&t._listDefs.set((s=u.identifier)===null||s===void 0?void 0:s.name,u);t.externals=new Map,t.ResolveWeavePointNaming();const a=t.runtimeObject,i=new f;i.AddContent(d.EvalStart());const o=[];for(const[u,c]of t.variableDeclarations)if(c.isGlobalDeclaration){if(c.listDefinition)t._listDefs.set(u,c.listDefinition),i.AddContent(c.listDefinition.runtimeObject),o.push(c.listDefinition.runtimeListDefinition);else{if(!c.expression)throw new Error;c.expression.GenerateIntoContainer(i)}const g=new Ie(u,!0);g.isGlobal=!0,i.AddContent(g)}i.AddContent(d.EvalEnd()),i.AddContent(d.End()),t.variableDeclarations.size>0&&(i.name="global decl",a.AddToNamedContentOnly(i)),a.AddContent(d.Done());const h=new Xe(a,o);return t.runtimeObject=h,t.hadError?null:(t.FlattenContainersIn(a),t.ResolveReferences(t),t.hadError?null:(h.ResetState(),h))},this.ResolveList=n=>this._listDefs.get(n)||null,this.ResolveListItem=function(n,r){let s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,a=null;if(n)return(a=t._listDefs.get(n))?a.ItemNamed(r):null;{let i=null,o=null;for(const[,h]of t._listDefs.entries()){const u=h.ItemNamed(r);u&&(i?t.Error(`Ambiguous item name '${r}' found in multiple sets, including ${o.identifier} and ${h.identifier}`,s,!1):(i=u,o=h))}return i}},this.FlattenContainersIn=n=>{const r=new Set;if(n.content)for(const s of n.content){const a=p(s,f);a&&r.add(a)}if(n.namedContent)for(const[,s]of n.namedContent){const a=p(s,f);a&&r.add(a)}for(const s of r)this.TryFlattenContainer(s),this.FlattenContainersIn(s)},this.TryFlattenContainer=n=>{if(n.namedContent&&n.namedContent.size>0||n.hasValidName||this._dontFlattenContainers.has(n))return;const r=p(n.parent,f);if(r){let s=r.content.indexOf(n);r.content.splice(s,1);const a=n.ownDebugMetadata;if(n.content)for(const i of n.content)i.parent=null,a!==null&&i.ownDebugMetadata===null&&(i.debugMetadata=a),r.InsertContent(i,s),s+=1}},this.Error=(n,r,s)=>{let a=s?fe.Warning:fe.Error,i="";if(r instanceof rt?(i+="TODO: ",a=fe.Author):i+=s?"WARNING: ":"ERROR: ",r&&r.debugMetadata!==null&&r.debugMetadata.startLineNumber>=1&&(r.debugMetadata.fileName!=null&&(i+=`'${r.debugMetadata.fileName}' `),i+=`line ${r.debugMetadata.startLineNumber}: `),i+=n,n=i,this._errorHandler===null)throw new Error(n);this._errorHandler(n,a),this._hadError=a===fe.Error,this._hadWarning=a===fe.Warning},this.ResetError=()=>{this._hadError=!1,this._hadWarning=!1},this.IsExternal=n=>this.externals.has(n),this.AddExternal=n=>{this.externals.has(n.name)?this.Error(`Duplicate EXTERNAL definition of '${n.name}'`,n,!1):n.name&&this.externals.set(n.name,n)},this.DontFlattenContainer=n=>{this._dontFlattenContainers.add(n)},this.NameConflictError=(n,r,s,a)=>{n.Error(`${a} '${r}': name has already been used for a ${s.typeName.toLowerCase()} on ${s.debugMetadata}`)},this.CheckForNamingCollisions=function(n,r,s){var a;const i=(arguments.length>3&&arguments[3]!==void 0?arguments[3]:"")||n.typeName;if(ze.IsReservedKeyword(r==null?void 0:r.name))return void n.Error(`'${r}' cannot be used for the name of a ${i.toLowerCase()} because it's a reserved keyword`);if(ye.IsBuiltIn((r==null?void 0:r.name)||""))return void n.Error(`'${r}' cannot be used for the name of a ${i.toLowerCase()} because it's a built in function`);const o=p(t.ContentWithNameAtLevel((r==null?void 0:r.name)||"",M.Knot),q);if(o&&(o!==n||s===Y.Arg))return void t.NameConflictError(n,(r==null?void 0:r.name)||"",o,i);if(s<Y.List)return;for(const[c,g]of t._listDefs)if((r==null?void 0:r.name)===c&&n!==g&&g.variableAssignment!==n&&t.NameConflictError(n,r==null?void 0:r.name,g,i),!(n instanceof Dt))for(const v of g.itemDefinitions)(r==null?void 0:r.name)===v.name&&t.NameConflictError(n,(r==null?void 0:r.name)||"",v,i);if(s<=Y.Var)return;const h=(r==null?void 0:r.name)&&t.variableDeclarations.get(r==null?void 0:r.name)||null;if(h&&h!==n&&h.isGlobalDeclaration&&h.listDefinition==null&&t.NameConflictError(n,(r==null?void 0:r.name)||"",h,i),s<Y.SubFlowAndWeave)return;const u=new Ve(r).ResolveFromContext(n);if(u&&u!==n)t.NameConflictError(n,(r==null?void 0:r.name)||"",u,i);else if(!(s<Y.Arg)&&s!==Y.Arg){let c=p(n,q);if(c||(c=ot(n)),c&&c.hasParameters&&c.args){for(const g of c.args)if(((a=g.identifier)===null||a===void 0?void 0:a.name)===(r==null?void 0:r.name))return void n.Error(`${i} '${r}': name has already been used for a argument to ${c.identifier} on ${c.debugMetadata}`)}}}}get typeName(){return"Story"}PreProcessTopLevelObjects(e){super.PreProcessTopLevelObjects(e);const t=[];for(let n of e)if(n instanceof mt){const r=n,s=e.indexOf(n);if(e.splice(s,1),r.includedStory){const a=[],i=r.includedStory;if(i.content!=null){for(const o of i.content)o instanceof q?t.push(o):a.push(o);a.push(new te(`
`)),e.splice(s,0,...a)}}}e.splice(0,0,...t)}}ze.IsReservedKeyword=l=>{switch(l){case"true":case"false":case"not":case"return":case"else":case"VAR":case"CONST":case"temp":case"LIST":case"function":return!0}return!1};class Le extends oe{get isSingleString(){return this.content.length!==1?!1:this.content[0]instanceof te}constructor(e){super(),this.GenerateIntoContainer=t=>{t.AddContent(d.BeginString());for(const n of this.content)t.AddContent(n.runtimeObject);t.AddContent(d.EndString())},this.toString=()=>{let t="";for(const n of this.content)t+=n;return t},this.AddContent(e)}get typeName(){return"String"}Equals(e){const t=p(e,Le);return t===null||!this.isSingleString||!t.isSingleString?!1:this.toString()===t.toString()}}class Be extends G{constructor(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];super(),this.GenerateRuntimeObject=()=>this.isStart?d.BeginTag():d.EndTag(),this.toString=()=>this.isStart?"#StartTag":"#EndTag",this.isStart=e,this.inChoice=t}get typeName(){return"Tag"}}class Qn{constructor(e){this.rootPath=e,this.ResolveInkFilename=()=>{throw Error("Can't resolve filename because no FileHandler was provided when instantiating the parser / compiler.")},this.LoadInkFileContents=()=>{throw Error("Can't load ink content because no FileHandler was provided when instantiating the parser / compiler.")}}}class O extends ie{get fileHandler(){if(!this._fileHandler)throw new Error("No FileHandler defined");return this._fileHandler}set fileHandler(e){this._fileHandler=e}constructor(e){var t;let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,s=arguments.length>3&&arguments[3]!==void 0?arguments[3]:null,a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:null;if(super(e),t=this,this.ParseStory=()=>{const i=this.StatementsAtLevel(H.Top);return new ze(i,this._rootParser!==this)},this.SeparatedList=(i,o)=>{const h=this.Parse(i);if(h===null)return null;const u=[];for(u.push(h);;){const c=this.BeginRule();if(o()===null){this.FailRule(c);break}const g=this.Parse(i);if(g===null){this.FailRule(c);break}this.SucceedRule(c),u.push(g)}return u},this.CreateDebugMetadata=(i,o)=>{const h=new wt;return h.startLineNumber=((i==null?void 0:i.lineIndex)||0)+1,h.endLineNumber=o.lineIndex+1,h.startCharacterNumber=((i==null?void 0:i.characterInLineIndex)||0)+1,h.endCharacterNumber=o.characterInLineIndex+1,h.fileName=this._filename,h},this.RuleDidSucceed=(i,o,h)=>{const u=p(i,G);u&&(u.debugMetadata=this.CreateDebugMetadata(o,h));const c=Array.isArray(i)?i:null;if(c!==null)for(const v of c)p(v,G)&&(v.hasOwnDebugMetadata||(v.debugMetadata=this.CreateDebugMetadata(o,h)));const g=p(i,Te);g!=null&&(g.debugMetadata=this.CreateDebugMetadata(o,h))},this.OnStringParserError=function(i,o){let h=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,u=arguments.length>3&&arguments[3]!==void 0&&arguments[3],c=u?"WARNING:":"ERROR:";if(t._filename!==null&&(c+=` '${t._filename}'`),c+=` line ${h+1}: ${i}`,t._externalErrorHandler===null)throw new Error(c);t._externalErrorHandler(c,u?fe.Warning:fe.Error)},this.AuthorWarning=()=>{this.Whitespace();const i=this.Parse(this.IdentifierWithMetadata);if(i===null||i.name!=="TODO")return null;this.Whitespace(),this.ParseString(":"),this.Whitespace();const o=this.ParseUntilCharactersFromString(`
\r`);return o?new rt(o):null},this.ExtendIdentifierCharacterRanges=i=>{const o=O.ListAllCharacterRanges();for(const h of o)i.AddCharacters(h.ToCharacterSet())},this._parsingChoice=!1,this.Choice=()=>{let i=!0,o=this.Interleave(this.OptionalExclude(this.Whitespace),this.String("*"));if(!o){if(o=this.Interleave(this.OptionalExclude(this.Whitespace),this.String("+")),o===null)return null;i=!1}const h=this.Parse(this.BracketedName);this.Whitespace(),h!=null&&this.Newline();const u=this.Parse(this.ChoiceCondition);if(this.Whitespace(),this._parsingChoice)throw new Error("Already parsing a choice - shouldn't have nested choices");this._parsingChoice=!0;let c=null;const g=this.Parse(this.MixedTextAndLogic);g&&(c=new z(g));let v=null,w=null;const I=this.ParseString("[")!==null;if(I){this.EndTagIfNecessary(c);const B=this.Parse(this.MixedTextAndLogic);B!==null&&(v=new z(B)),this.Expect(this.String("]"),"closing ']' for weave-style option"),this.EndTagIfNecessary(v);let ne=this.Parse(this.MixedTextAndLogic);ne!==null&&(w=new z(ne))}this.Whitespace(),this.EndTagIfNecessary(w??c);const X=this.Parse(this.MultiDivert);this._parsingChoice=!1,this.Whitespace();const K=!c&&!w&&!v;if(K&&X===null&&this.Warning("Choice is completely empty. Interpretting as a default fallback choice. Add a divert arrow to remove this warning: * ->"),c||!I||v||this.Warning("Blank choice - if you intended a default fallback choice, use the `* ->` syntax"),w||(w=new z),this.EndTagIfNecessary(w),X!==null)for(const B of X){const ne=p(B,Q);ne&&ne.isEmpty||w.AddContent(B)}w.AddContent(new te(`
`));const U=new J(c,v,w);return h&&(U.identifier=h),U.indentationDepth=o.length,U.hasWeaveStyleInlineBrackets=I,U.condition=u,U.onceOnly=i,U.isInvisibleDefault=K,U},this.ChoiceCondition=()=>{const i=this.Interleave(this.ChoiceSingleCondition,this.ChoiceConditionsSpace);return i===null?null:i.length===1?i[0]:new Rt(i)},this.ChoiceConditionsSpace=()=>(this.Newline(),this.Whitespace(),Ae),this.ChoiceSingleCondition=()=>{if(this.ParseString("{")===null)return null;const i=this.Expect(this.Expression,"choice condition inside { }");return this.DisallowIncrement(i),this.Expect(this.String("}"),"closing '}' for choice condition"),i},this.Gather=()=>{const i=this.Parse(this.GatherDashes);if(i===null)return null;const o=Number(i),h=this.Parse(this.BracketedName),u=new ue(h,o);return this.Newline(),u},this.GatherDashes=()=>{this.Whitespace();let i=0;for(;this.ParseDashNotArrow()!==null;)i+=1,this.Whitespace();return i===0?null:i},this.ParseDashNotArrow=()=>{const i=this.BeginRule();return this.ParseString("->")===null&&this.ParseSingleCharacter()==="-"?this.SucceedRule(i):this.FailRule(i)},this.BracketedName=()=>{if(this.ParseString("(")===null)return null;this.Whitespace();const i=this.Parse(this.IdentifierWithMetadata);return i===null?null:(this.Whitespace(),this.Expect(this.String(")"),"closing ')' for bracketed name"),i)},this.InnerConditionalContent=i=>{if(i===void 0){const c=this.Parse(this.ConditionExpression),g=this.Parse(()=>this.InnerConditionalContent(c));return g===null?null:g}let o;const h=i!==null,u=this.Parse(this.Newline)===null;if(u&&!h)return null;if(u)o=this.InlineConditionalBranches();else{if(o=this.MultilineConditionalBranches(),o===null){if(i){let c=this.StatementsAtLevel(H.InnerBlock);if(c!==null){o=[new Me(c)];const g=this.Parse(this.SingleMultilineCondition);g&&(g.isElse||(this.ErrorWithParsedObject("Expected an '- else:' clause here rather than an extra condition",g),g.isElse=!0),o.push(g))}}if(o===null)return null}else if(o.length===1&&o[0].isElse&&i){const c=new Me(null);c.isTrueBranch=!0,o.unshift(c)}if(i){let c=!1;for(let g=0;g<o.length;++g){const v=o[g],w=g===o.length-1;v.ownExpression?(v.matchingEquality=!0,c=!0):c&&w?(v.matchingEquality=!0,v.isElse=!0):!w&&o.length>2?this.ErrorWithParsedObject("Only final branch can be an 'else'. Did you miss a ':'?",v):g===0?v.isTrueBranch=!0:v.isElse=!0}}else{for(let c=0;c<o.length;++c){const g=o[c],v=c===o.length-1;if(g.ownExpression===null)if(v)g.isElse=!0;else if(g.isElse){const w=o[o.length-1];w.isElse?this.ErrorWithParsedObject("Multiple 'else' cases. Can have a maximum of one, at the end.",w):this.ErrorWithParsedObject("'else' case in conditional should always be the final one",g)}else this.ErrorWithParsedObject("Branch doesn't have condition. Are you missing a ':'? ",g)}o.length===1&&o[0].ownExpression===null&&this.ErrorWithParsedObject("Condition block with no conditions",o[0])}}if(o===null)return null;for(const c of o)c.isInline=u;return new je(i,o)},this.InlineConditionalBranches=()=>{const i=this.Interleave(this.MixedTextAndLogic,this.Exclude(this.String("|")),null,!1);if(i===null||i.length===0)return null;const o=[];if(i.length>2)this.Error("Expected one or two alternatives separated by '|' in inline conditional");else{const h=new Me(i[0]);if(h.isTrueBranch=!0,o.push(h),i.length>1){const u=new Me(i[1]);u.isElse=!0,o.push(u)}}return o},this.MultilineConditionalBranches=()=>{this.MultilineWhitespace();const i=this.OneOrMore(this.SingleMultilineCondition);return i===null?null:(this.MultilineWhitespace(),i)},this.SingleMultilineCondition=()=>{if(this.Whitespace(),this.ParseString("->")!==null||this.ParseString("-")===null)return null;this.Whitespace();let i=null;const o=this.Parse(this.ElseExpression)!==null;o||(i=this.Parse(this.ConditionExpression));let h=this.StatementsAtLevel(H.InnerBlock);i===null&&h===null&&(this.Error("expected content for the conditional branch following '-'"),h=[new te("")]),this.MultilineWhitespace();const u=new Me(h);return u.ownExpression=i,u.isElse=o,u},this.ConditionExpression=()=>{const i=this.Parse(this.Expression);return i===null?null:(this.DisallowIncrement(i),this.Whitespace(),this.ParseString(":")===null?null:i)},this.ElseExpression=()=>this.ParseString("else")===null?null:(this.Whitespace(),this.ParseString(":")===null?null:Ae),this._nonTextPauseCharacters=null,this._nonTextEndCharacters=null,this._notTextEndCharactersChoice=null,this._notTextEndCharactersString=null,this.TrimEndWhitespace=(i,o)=>{if(i.length>0){const h=i.length-1,u=i[h];if(u instanceof te){const c=u;c.text=c.text.replace(new RegExp(/[ \t]+$/g),""),o?c.text+=" ":c.text.length===0&&(i.splice(h,1),this.TrimEndWhitespace(i,!1))}}},this.LineOfMixedTextAndLogic=()=>{this.Parse(this.Whitespace);let i=this.Parse(this.MixedTextAndLogic);if(!i||!i.length)return null;const o=i[0];return o&&o.text&&o.text.startsWith("return")&&this.Warning("Do you need a '~' before 'return'? If not, perhaps use a glue: <> (since it's lowercase) or rewrite somehow?"),i.length===0?null:(i[i.length-1]instanceof Q||this.TrimEndWhitespace(i,!1),this.EndTagIfNecessary(i),i.length>0&&i[0]instanceof Be&&i[0].isStart||i.push(new te(`
`)),this.Expect(this.EndOfLine,"end of line",this.SkipToNextLine),i)},this.MixedTextAndLogic=()=>{this.ParseObject(this.Spaced(this.String("~")))!==null&&this.Error("You shouldn't use a '~' here - tildas are for logic that's on its own line. To do inline logic, use { curly braces } instead");let i=this.Interleave(this.Optional(this.ContentText),this.Optional(this.InlineLogicOrGlueOrStartTag));if(!this._parsingChoice){const o=this.Parse(this.MultiDivert);o!==null&&(i===null&&(i=[]),this.EndTagIfNecessary(i),this.TrimEndWhitespace(i,!0),i.push(...o))}return i||null},this.ContentText=()=>this.ContentTextAllowingEscapeChar(),this.ContentTextAllowingEscapeChar=()=>{let i=null;for(;;){let o=this.Parse(this.ContentTextNoEscape);const h=this.ParseString("\\")!==null;if(!h&&o===null)break;i===null&&(i=""),o!==null&&(i+=String(o)),h&&(i+=this.ParseSingleCharacter())}return i!==null?new te(i):null},this.ContentTextNoEscape=()=>{this._nonTextPauseCharacters===null&&(this._nonTextPauseCharacters=new P("-<")),this._nonTextEndCharacters===null&&(this._nonTextEndCharacters=new P(`{}|
\r\\#`),this._notTextEndCharactersChoice=new P(this._nonTextEndCharacters),this._notTextEndCharactersChoice.AddCharacters("[]"),this._notTextEndCharactersString=new P(this._nonTextEndCharacters),this._notTextEndCharactersString.AddCharacters('"'));let i=null;i=this.parsingStringExpression?this._notTextEndCharactersString:this._parsingChoice?this._notTextEndCharactersChoice:this._nonTextEndCharacters;const o=this.ParseUntil(()=>this.OneOf([this.ParseDivertArrow,this.ParseThreadArrow,this.EndOfLine,this.Glue]),this._nonTextPauseCharacters,i);return o!==null?o:null},this.MultiDivert=()=>{this.Whitespace();let i=[];const o=this.Parse(this.StartThread);if(o)return i=[o],i;const h=this.Interleave(this.ParseDivertArrowOrTunnelOnwards,this.DivertIdentifierWithArguments);if(!h)return null;i=[],this.EndTagIfNecessary(i);for(let u=0;u<h.length;++u)if(u%2==0){if(h[u]==="->->"){u===0||u===h.length-1||u===h.length-2||this.Error("Tunnel onwards '->->' must only come at the begining or the start of a divert");const c=new gt;if(u<h.length-1){const g=p(h[u+1],Q);c.divertAfter=g}i.push(c);break}}else{const c=h[u];u<h.length-1&&(c.isTunnel=!0),i.push(c)}if(i.length===0&&h.length===1){const u=new Q(null);u.isEmpty=!0,i.push(u),this._parsingChoice||this.Error("Empty diverts (->) are only valid on choices")}return i},this.StartThread=()=>{if(this.Whitespace(),this.ParseThreadArrow()===null)return null;this.Whitespace();const i=this.Expect(this.DivertIdentifierWithArguments,"target for new thread",()=>new Q(null));return i.isThread=!0,i},this.DivertIdentifierWithArguments=()=>{this.Whitespace();const i=this.Parse(this.DotSeparatedDivertPathComponents);if(!i)return null;this.Whitespace();const o=this.Parse(this.ExpressionFunctionCallArguments);this.Whitespace();const h=new Ve(i);return new Q(h,o)},this.SingleDivert=()=>{const i=this.Parse(this.MultiDivert);if(!i||i.length!==1||i[0]instanceof gt)return null;const o=i[0];return o.isTunnel?null:o},this.DotSeparatedDivertPathComponents=()=>this.Interleave(this.Spaced(this.IdentifierWithMetadata),this.Exclude(this.String("."))),this.ParseDivertArrowOrTunnelOnwards=()=>{let i=0;for(;this.ParseString("->")!==null;)i+=1;return i===0?null:i===1?"->":(i===2||this.Error("Unexpected number of arrows in divert. Should only have '->' or '->->'"),"->->")},this.ParseDivertArrow=()=>this.ParseString("->"),this.ParseThreadArrow=()=>this.ParseString("<-"),this._binaryOperators=[],this._maxBinaryOpLength=0,this.TempDeclarationOrAssignment=()=>{this.Whitespace();const i=this.ParseTempKeyword();this.Whitespace();let o=null;if(o=i?this.Expect(this.IdentifierWithMetadata,"variable name"):this.Parse(this.IdentifierWithMetadata),o===null)return null;this.Whitespace();const h=this.ParseString("+")!==null,u=this.ParseString("-")!==null;if(h&&u&&this.Error("Unexpected sequence '+-'"),this.ParseString("=")===null)return i&&this.Error("Expected '='"),null;const c=this.Expect(this.Expression,"value expression to be assigned");return h||u?new Qe(o,c,h):new tt({variableIdentifier:o,assignedExpression:c,isTemporaryNewDeclaration:i})},this.DisallowIncrement=i=>{i instanceof Qe&&this.Error("Can't use increment/decrement here. It can only be used on a ~ line")},this.ParseTempKeyword=()=>{const i=this.BeginRule();return this.Parse(this.Identifier)==="temp"?(this.SucceedRule(i),!0):(this.FailRule(i),!1)},this.ReturnStatement=()=>{if(this.Whitespace(),this.Parse(this.Identifier)!=="return")return null;this.Whitespace();const i=this.Parse(this.Expression);return new pt(i)},this.Expression=function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;t.Whitespace();let o=t.ExpressionUnary();if(o===null)return null;for(t.Whitespace();;){const h=t.BeginRule(),u=t.ParseInfixOperator();if(!(u!==null&&u.precedence>i)){t.FailRule(h);break}{const c=`right side of '${u.type}' expression`,g=t.Expect(()=>t.ExpressionInfixRight(o,u),c);if(g===null)return t.FailRule(h),null;o=t.SucceedRule(h,g)}}return t.Whitespace(),o},this.ExpressionUnary=()=>{const i=this.Parse(this.ExpressionDivertTarget);if(i!==null)return i;let o=this.OneOf([this.String("-"),this.String("!")]);o===null&&(o=this.Parse(this.ExpressionNot)),this.Whitespace();let h=this.OneOf([this.ExpressionList,this.ExpressionParen,this.ExpressionFunctionCall,this.ExpressionVariableName,this.ExpressionLiteral]);if(h===null&&o!==null&&(h=this.ExpressionUnary()),h===null)return null;o!==null&&(h=it.WithInner(h,o)),this.Whitespace();const u=this.OneOf([this.String("++"),this.String("--")]);if(u!==null){const c=u==="++";h instanceof xe?h=new Qe(h.identifier,c):this.Error(`can only increment and decrement variables, but saw '${h}'.`)}return h},this.ExpressionNot=()=>{const i=this.Identifier();return i==="not"?i:null},this.ExpressionLiteral=()=>this.OneOf([this.ExpressionFloat,this.ExpressionInt,this.ExpressionBool,this.ExpressionString]),this.ExpressionDivertTarget=()=>{this.Whitespace();const i=this.Parse(this.SingleDivert);return!i||i&&i.isThread?null:(this.Whitespace(),new ge(i))},this.ExpressionInt=()=>{const i=this.ParseInt();return i===null?null:new Z(i,"int")},this.ExpressionFloat=()=>{const i=this.ParseFloat();return i===null?null:new Z(i,"float")},this.ExpressionString=()=>{if(this.ParseString('"')===null)return null;this.parsingStringExpression=!0;let i=this.Parse(this.MixedTextAndLogic);return this.Expect(this.String('"'),"close quote for string expression"),this.parsingStringExpression=!1,i===null?i=[new te("")]:i.find(o=>o instanceof Q)&&this.Error("String expressions cannot contain diverts (->)"),new Le(i)},this.ExpressionBool=()=>{const i=this.Parse(this.Identifier);return i==="true"?new Z(!0,"bool"):i==="false"?new Z(!1,"bool"):null},this.ExpressionFunctionCall=()=>{const i=this.Parse(this.IdentifierWithMetadata);if(i===null)return null;this.Whitespace();const o=this.Parse(this.ExpressionFunctionCallArguments);return o===null?null:new ye(i,o)},this.ExpressionFunctionCallArguments=()=>{if(this.ParseString("(")===null)return null;const i=this.Exclude(this.String(","));let o=this.Interleave(this.Expression,i);return o===null&&(o=[]),this.Whitespace(),this.Expect(this.String(")"),"closing ')' for function call"),o},this.ExpressionVariableName=()=>{const i=this.Interleave(this.IdentifierWithMetadata,this.Exclude(this.Spaced(this.String("."))));return i===null||ze.IsReservedKeyword(i[0].name)?null:new xe(i)},this.ExpressionParen=()=>{if(this.ParseString("(")===null)return null;const i=this.Parse(this.Expression);return i===null?null:(this.Whitespace(),this.Expect(this.String(")"),"closing parenthesis ')' for expression"),i)},this.ExpressionInfixRight=(i,o)=>{if(!i)return null;this.Whitespace();const h=this.Parse(()=>this.Expression(o.precedence));return h?new Ot(i,h,o.type):null},this.ParseInfixOperator=()=>{for(const i of this._binaryOperators){const o=this.BeginRule();if(this.ParseString(i.type)!==null){if(i.requireWhitespace&&this.Whitespace()===null){this.FailRule(o);continue}return this.SucceedRule(o,i)}this.FailRule(o)}return null},this.ExpressionList=()=>{if(this.Whitespace(),this.ParseString("(")===null)return null;this.Whitespace();const i=this.SeparatedList(this.ListMember,this.Spaced(this.String(",")));return this.Whitespace(),this.ParseString(")")===null?null:new xt(i)},this.ListMember=()=>{this.Whitespace();let i=this.Parse(this.IdentifierWithMetadata);if(i===null)return null;if(this.ParseString(".")!==null){const o=this.Expect(this.IdentifierWithMetadata,`element name within the set ${i}`);i.name+=`.${o==null?void 0:o.name}`}return this.Whitespace(),i},this.RegisterExpressionOperators=()=>{this.RegisterBinaryOperator("&&",1),this.RegisterBinaryOperator("||",1),this.RegisterBinaryOperator("and",1,!0),this.RegisterBinaryOperator("or",1,!0),this.RegisterBinaryOperator("==",2),this.RegisterBinaryOperator(">=",2),this.RegisterBinaryOperator("<=",2),this.RegisterBinaryOperator("<",2),this.RegisterBinaryOperator(">",2),this.RegisterBinaryOperator("!=",2),this.RegisterBinaryOperator("?",3),this.RegisterBinaryOperator("has",3,!0),this.RegisterBinaryOperator("!?",3),this.RegisterBinaryOperator("hasnt",3,!0),this.RegisterBinaryOperator("^",3),this.RegisterBinaryOperator("+",4),this.RegisterBinaryOperator("-",5),this.RegisterBinaryOperator("*",6),this.RegisterBinaryOperator("/",7),this.RegisterBinaryOperator("%",8),this.RegisterBinaryOperator("mod",8,!0)},this.RegisterBinaryOperator=function(i,o){const h=new Un(i,o,arguments.length>2&&arguments[2]!==void 0&&arguments[2]);t._binaryOperators.push(h),t._maxBinaryOpLength=Math.max(t._maxBinaryOpLength,i.length)},this._openFilenames=[],this.IncludeStatement=()=>{if(this.Whitespace(),this.ParseString("INCLUDE")===null)return null;this.Whitespace();let i=this.Expect(()=>this.ParseUntilCharactersFromString(`
\r`),"filename for include statement");i=i.replace(new RegExp(/[ \t]+$/g),"");const o=this.fileHandler.ResolveInkFilename(i,this._filename);if(this.FilenameIsAlreadyOpen(o))return this.Error(`Recursive INCLUDE detected: '${o}' is already open.`),this.ParseUntilCharactersFromString(`\r
`),new mt(null);this.AddOpenFilename(o);let h=null,u="";try{u=this._rootParser.fileHandler.LoadInkFileContents(o,this._filename)}catch(c){this.Error(`Failed to load: '${i}'.
Error:${c}`)}return u!=null&&(h=new O(u,i,this._externalErrorHandler,this._rootParser,this.fileHandler).ParseStory()),this.RemoveOpenFilename(o),new mt(h)},this.FilenameIsAlreadyOpen=i=>this._rootParser._openFilenames.includes(i),this.AddOpenFilename=i=>{this._rootParser._openFilenames.push(i)},this.RemoveOpenFilename=i=>{this._rootParser._openFilenames.splice(this._rootParser._openFilenames.indexOf(i),1)},this.KnotDefinition=()=>{const i=this.Parse(this.KnotDeclaration);if(i===null)return null;this.Expect(this.EndOfLine,"end of line after knot name definition",this.SkipToNextLine);const o=this.Expect(()=>this.StatementsAtLevel(H.Knot),"at least one line within the knot",this.KnotStitchNoContentRecoveryRule);return new Wt(i.name,o,i.args,i.isFunction)},this.KnotDeclaration=()=>{if(this.Whitespace(),this.KnotTitleEquals()===null)return null;this.Whitespace();const i=this.Parse(this.IdentifierWithMetadata);let o;const h=(i==null?void 0:i.name)==="function";h?(this.Expect(this.Whitespace,"whitespace after the 'function' keyword"),o=this.Parse(this.IdentifierWithMetadata)):o=i,o===null&&(this.Error("Expected the name of the "+(h?"function":"knot")),o=new Te("")),this.Whitespace();const u=this.Parse(this.BracketedKnotDeclArguments);return this.Whitespace(),this.Parse(this.KnotTitleEquals),new Nt(o,u,h)},this.KnotTitleEquals=()=>{const i=this.ParseCharactersFromString("=");return i===null||i.length<=1?null:i},this.StitchDefinition=()=>{const i=this.Parse(this.StitchDeclaration);if(i===null)return null;this.Expect(this.EndOfLine,"end of line after stitch name",this.SkipToNextLine);const o=this.Expect(()=>this.StatementsAtLevel(H.Stitch),"at least one line within the stitch",this.KnotStitchNoContentRecoveryRule);return new Vt(i.name,o,i.args,i.isFunction)},this.StitchDeclaration=()=>{if(this.Whitespace(),this.ParseString("=")===null||this.ParseString("=")!==null)return null;this.Whitespace();const i=this.ParseString("function")!==null;i&&this.Whitespace();const o=this.Parse(this.IdentifierWithMetadata);if(o===null)return null;this.Whitespace();const h=this.Parse(this.BracketedKnotDeclArguments);return this.Whitespace(),new Nt(o,h,i)},this.KnotStitchNoContentRecoveryRule=()=>(this.ParseUntil(this.KnotDeclaration,new P("="),null),[new te("<ERROR IN FLOW>")]),this.BracketedKnotDeclArguments=()=>{if(this.ParseString("(")===null)return null;let i=this.Interleave(this.Spaced(this.FlowDeclArgument),this.Exclude(this.String(",")));return this.Expect(this.String(")"),"closing ')' for parameter list"),i===null&&(i=[]),i},this.FlowDeclArgument=()=>{const i=this.Parse(this.IdentifierWithMetadata);this.Whitespace();const o=this.ParseDivertArrow();this.Whitespace();const h=this.Parse(this.IdentifierWithMetadata);if(i==null&&h===null)return null;const u=new Bn;return o!==null&&(u.isDivertTarget=!0),i!==null&&i.name==="ref"?(h===null&&this.Error("Expected an parameter name after 'ref'"),u.identifier=h,u.isByReference=!0):(u.isDivertTarget?u.identifier=h:u.identifier=i,u.identifier===null&&this.Error("Expected an parameter name"),u.isByReference=!1),u},this.ExternalDeclaration=()=>{this.Whitespace();const i=this.Parse(this.IdentifierWithMetadata);if(i===null||i.name!="EXTERNAL")return null;this.Whitespace();const o=this.Expect(this.IdentifierWithMetadata,"name of external function")||new Te("");this.Whitespace();let h=this.Expect(this.BracketedKnotDeclArguments,`declaration of arguments for EXTERNAL, even if empty, i.e. 'EXTERNAL ${o}()'`);h===null&&(h=[]);const u=h.map(c=>{var g;return(g=c.identifier)===null||g===void 0?void 0:g.name}).filter(ft);return new Yn(o,u)},this._identifierCharSet=null,this.LogicLine=()=>{if(this.Whitespace(),this.ParseString("~")===null)return null;this.Whitespace();let i=this.Expect(()=>this.OneOf([this.ReturnStatement,this.TempDeclarationOrAssignment,this.Expression]),"expression after '~'",this.SkipToNextLine);if(i===null)return new z;i instanceof oe&&!(i instanceof ye||i instanceof Qe)&&this.Error(`Logic following a '~' can't be that type of expression. It can only be something like:
	~ return
	~ var x = blah
	~ x++
	~ myFunction()`);const o=p(i,ye);return o&&(o.shouldPopReturnedValue=!0),i.Find(ye)()!==null&&(i=new z(i,new te(`
`))),this.Expect(this.EndOfLine,"end of line",this.SkipToNextLine),i},this.VariableDeclaration=()=>{if(this.Whitespace(),this.Parse(this.Identifier)!=="VAR")return null;this.Whitespace();const i=this.Expect(this.IdentifierWithMetadata,"variable name");this.Whitespace(),this.Expect(this.String("="),"the '=' for an assignment of a value, e.g. '= 5' (initial values are mandatory)"),this.Whitespace();const o=this.Expect(this.Expression,"initial value for ");return o?(o instanceof Z||o instanceof Le||o instanceof ge||o instanceof xe||o instanceof xt||this.Error("initial value for a variable must be a number, constant, list or divert target"),this.Parse(this.ListElementDefinitionSeparator)!==null?this.Error("Unexpected ','. If you're trying to declare a new list, use the LIST keyword, not VAR"):o instanceof Le&&(o.isSingleString||this.Error("Constant strings cannot contain any logic.")),new tt({assignedExpression:o,isGlobalDeclaration:!0,variableIdentifier:i})):null},this.ListDeclaration=()=>{if(this.Whitespace(),this.Parse(this.Identifier)!="LIST")return null;this.Whitespace();const i=this.Expect(this.IdentifierWithMetadata,"list name");this.Whitespace(),this.Expect(this.String("="),"the '=' for an assignment of the list definition"),this.Whitespace();const o=this.Expect(this.ListDefinition,"list item names");return o?(o.identifier=new Te(i.name),new tt({variableIdentifier:i,listDef:o})):null},this.ListDefinition=()=>{this.AnyWhitespace();const i=this.SeparatedList(this.ListElementDefinition,this.ListElementDefinitionSeparator);return i===null?null:new Ct(i)},this.ListElementDefinitionSeparator=()=>(this.AnyWhitespace(),this.ParseString(",")===null?null:(this.AnyWhitespace(),",")),this.ListElementDefinition=()=>{const i=this.ParseString("(")!==null;let o=i;this.Whitespace();const h=this.Parse(this.IdentifierWithMetadata);if(h===null)return null;this.Whitespace(),i&&this.ParseString(")")!=null&&(o=!1,this.Whitespace());let u=null;if(this.ParseString("=")!==null){this.Whitespace();const c=this.Expect(this.ExpressionInt,"value to be assigned to list item");c!==null&&(u=c.value),o&&(this.Whitespace(),this.ParseString(")")!==null&&(o=!1))}return o&&this.Error("Expected closing ')'"),new Dt(h,i,u)},this.ConstDeclaration=()=>{if(this.Whitespace(),this.Parse(this.Identifier)!=="CONST")return null;this.Whitespace();const i=this.Expect(this.IdentifierWithMetadata,"constant name");this.Whitespace(),this.Expect(this.String("="),"the '=' for an assignment of a value, e.g. '= 5' (initial values are mandatory)"),this.Whitespace();const o=this.Expect(this.Expression,"initial value for ");return o instanceof Z||o instanceof ge||o instanceof Le?o instanceof Le&&(o.isSingleString||this.Error("Constant strings cannot contain any logic.")):this.Error("initial value for a constant must be a number or divert target"),new bt(i,o)},this.InlineLogicOrGlueOrStartTag=()=>this.OneOf([this.InlineLogic,this.Glue,this.StartTag]),this.Glue=()=>this.ParseString("<>")!==null?new Kn(new qe):null,this.InlineLogic=()=>{if(this.ParseString("{")===null)return null;let i=this.parsingStringExpression,o=this.tagActive;this.Whitespace();const h=this.Expect(this.InnerLogic,"some kind of logic, conditional or sequence within braces: { ... }");if(h===null)return this.parsingStringExpression=i,null;this.DisallowIncrement(h);let u=p(h,z);return u||(u=new z(h)),this.Whitespace(),this.Expect(this.String("}"),"closing brace '}' for inline logic"),this.parsingStringExpression=i,o||this.EndTagIfNecessary(u),u},this.InnerLogic=()=>{this.Whitespace();const i=this.ParseObject(this.SequenceTypeAnnotation);if(i!==null){const u=this.Expect(this.InnerSequenceObjects,"sequence elements (for cycle/stoping etc)");return u===null?null:new Ke(u,i)}const o=this.Parse(this.ConditionExpression);if(o)return this.Expect(()=>this.InnerConditionalContent(o),"conditional content following query");const h=[this.InnerConditionalContent,this.InnerSequence,this.InnerExpression];for(const u of h){const c=this.BeginRule(),g=this.ParseObject(u);if(g){if(this.Peek(this.Spaced(this.String("}")))!==null)return this.SucceedRule(c,g);this.FailRule(c)}else this.FailRule(c)}return null},this.InnerExpression=()=>{const i=this.Parse(this.Expression);return i&&(i.outputWhenComplete=!0),i},this.IdentifierWithMetadata=()=>{const i=this.Identifier();return i===null?null:new Te(i)},this.Identifier=()=>{const i=this.ParseCharactersFromCharSet(this.identifierCharSet);if(i===null)return null;let o=!0;for(let h of i)if(!(h>="0"&&h<="9")){o=!1;break}return o?null:i},this._sequenceTypeSymbols=new P("!&~$"),this.InnerSequence=()=>{this.Whitespace();let i=D.Stopping;const o=this.Parse(this.SequenceTypeAnnotation);o!==null&&(i=o);const h=this.Parse(this.InnerSequenceObjects);return h===null||h.length<=1?null:new Ke(h,i)},this.SequenceTypeAnnotation=()=>{let i=this.Parse(this.SequenceTypeSymbolAnnotation);if(i===null&&(i=this.Parse(this.SequenceTypeWordAnnotation)),i===null)return null;switch(i){case D.Once:case D.Cycle:case D.Stopping:case D.Shuffle:case D.Shuffle|D.Stopping:case D.Shuffle|D.Once:break;default:return this.Error(`Sequence type combination not supported: ${i}`),D.Stopping}return i},this.SequenceTypeSymbolAnnotation=()=>{this._sequenceTypeSymbols===null&&(this._sequenceTypeSymbols=new P("!&~$ "));let i=0;const o=this.ParseCharactersFromCharSet(this._sequenceTypeSymbols);if(o===null)return null;for(const h of o)switch(h){case"!":i|=D.Once;break;case"&":i|=D.Cycle;break;case"~":i|=D.Shuffle;break;case"$":i|=D.Stopping}return i===0?null:i},this.SequenceTypeWordAnnotation=()=>{const i=this.Interleave(this.SequenceTypeSingleWord,this.Exclude(this.Whitespace));if(i===null||i.length===0||this.ParseString(":")===null)return null;let o=0;for(const h of i)o|=h;return o},this.SequenceTypeSingleWord=()=>{let i=null;const o=this.Parse(this.IdentifierWithMetadata);if(o!==null)switch(o.name){case"once":i=D.Once;break;case"cycle":i=D.Cycle;break;case"shuffle":i=D.Shuffle;break;case"stopping":i=D.Stopping}return i===null?null:i},this.InnerSequenceObjects=()=>{let i=null;return i=this.Parse(this.Newline)!==null?this.Parse(this.InnerMultilineSequenceObjects):this.Parse(this.InnerInlineSequenceObjects),i},this.InnerInlineSequenceObjects=()=>{const i=this.Interleave(this.Optional(this.MixedTextAndLogic),this.String("|"),null,!1);if(i===null)return null;const o=[];let h=!1;for(const u of i)if(u==="|")h||o.push(new z),h=!1;else{const c=u;c===null?this.Error(`Expected content, but got ${u} (this is an ink compiler bug!)`):o.push(new z(c)),h=!0}return h||o.push(new z),o},this.InnerMultilineSequenceObjects=()=>{this.MultilineWhitespace();const i=this.OneOrMore(this.SingleMultilineSequenceElement);return i===null?null:i},this.SingleMultilineSequenceElement=()=>{if(this.Whitespace(),this.ParseString("->")!==null||this.ParseString("-")===null)return null;this.Whitespace();const i=this.StatementsAtLevel(H.InnerBlock);return i===null?this.MultilineWhitespace():i.unshift(new te(`
`)),new z(i)},this._statementRulesAtLevel=[],this._statementBreakRulesAtLevel=[],this.StatementsAtLevel=i=>(i===H.InnerBlock&&this.Parse(this.GatherDashes)!==null&&this.Error("You can't use a gather (the dashes) within the { curly braces } context. For multi-line sequences and conditions, you should only use one dash."),this.Interleave(this.Optional(this.MultilineWhitespace),()=>this.StatementAtLevel(i),()=>this.StatementsBreakForLevel(i))),this.StatementAtLevel=i=>{const o=this._statementRulesAtLevel[i],h=this.OneOf(o);return i===H.Top&&h instanceof pt&&this.Error("should not have return statement outside of a knot"),h},this.StatementsBreakForLevel=i=>{this.Whitespace();const o=this._statementBreakRulesAtLevel[i],h=this.OneOf(o);return h===null?null:h},this.GenerateStatementLevelRules=()=>{const i=Object.values(H);this._statementRulesAtLevel="f".repeat(i.length).split("f").map(()=>[]),this._statementBreakRulesAtLevel="f".repeat(i.length).split("f").map(()=>[]);for(const o of i){const h=[],u=[];h.push(this.Line(this.MultiDivert)),o>=H.Top&&h.push(this.KnotDefinition),h.push(this.Line(this.Choice)),h.push(this.Line(this.AuthorWarning)),o>H.InnerBlock&&h.push(this.Gather),o>=H.Knot&&h.push(this.StitchDefinition),h.push(this.Line(this.ListDeclaration)),h.push(this.Line(this.VariableDeclaration)),h.push(this.Line(this.ConstDeclaration)),h.push(this.Line(this.ExternalDeclaration)),h.push(this.Line(this.IncludeStatement)),h.push(this.LogicLine),h.push(this.LineOfMixedTextAndLogic),o<=H.Knot&&u.push(this.KnotDeclaration),o<=H.Stitch&&u.push(this.StitchDeclaration),o<=H.InnerBlock&&(u.push(this.ParseDashNotArrow),u.push(this.String("}"))),this._statementRulesAtLevel[o]=h,this._statementBreakRulesAtLevel[o]=u}},this.SkipToNextLine=()=>(this.ParseUntilCharactersFromString(`
\r`),this.ParseNewline(),Ae),this.Line=i=>()=>{const o=this.ParseObject(i);return o===null?null:(this.Expect(this.EndOfLine,"end of line",this.SkipToNextLine),o)},this.StartTag=()=>{if(this.Whitespace(),this.ParseString("#")===null)return null;this.parsingStringExpression&&this.Error("Tags aren't allowed inside of strings. Please use \\# if you want a hash symbol.");let i=null;if(this.tagActive){let o=new z;o.AddContent(new Be(!1)),o.AddContent(new Be(!0)),i=o}else i=new Be(!0);return this.tagActive=!0,this.Whitespace(),i},this._inlineWhitespaceChars=new P(" 	"),this.EndOfLine=()=>this.OneOf([this.Newline,this.EndOfFile]),this.Newline=()=>(this.Whitespace(),this.ParseNewline()!==null?Ae:null),this.EndOfFile=()=>(this.Whitespace(),this.endOfInput?Ae:null),this.MultilineWhitespace=()=>{let i=this.OneOrMore(this.Newline);return i===null?null:i.length>=1?Ae:null},this.Whitespace=()=>this.ParseCharactersFromCharSet(this._inlineWhitespaceChars)!==null?Ae:null,this.Spaced=i=>()=>{this.Whitespace();const o=this.ParseObject(i);return o===null?null:(this.Whitespace(),o)},this.AnyWhitespace=()=>{let i=!1;for(;this.OneOf([this.Whitespace,this.MultilineWhitespace])!==null;)i=!0;return i?Ae:null},this.MultiSpaced=i=>()=>{this.AnyWhitespace();const o=this.ParseObject(i);return o===null?null:(this.AnyWhitespace(),o)},this._filename=null,this._externalErrorHandler=null,this._fileHandler=null,this._filename=n,this.RegisterExpressionOperators(),this.GenerateStatementLevelRules(),this.errorHandler=this.OnStringParserError,this._externalErrorHandler=r,this._fileHandler=a===null?new Qn:a,s===null){if(this._rootParser=this,this._openFilenames=[],this._filename!==null){const i=this.fileHandler.ResolveInkFilename(this._filename);this._openFilenames.push(i)}}else this._rootParser=s}PreProcessInputString(e){return new $n(e).Process()}get parsingStringExpression(){return this.GetFlag(Number($e.ParsingString))}set parsingStringExpression(e){this.SetFlag(Number($e.ParsingString),e)}get tagActive(){return this.GetFlag(Number($e.TagActive))}set tagActive(e){this.SetFlag(Number($e.TagActive),e)}get identifierCharSet(){return this._identifierCharSet===null&&((this._identifierCharSet=new P).AddRange("A","Z").AddRange("a","z").AddRange("0","9").Add("_"),this.ExtendIdentifierCharacterRanges(this._identifierCharSet)),this._identifierCharSet}EndTagIfNecessary(e){this.tagActive&&(e!=null&&(e instanceof z?e.AddContent(new Be(!1)):e.push(new Be(!1))),this.tagActive=!1)}}O.LatinBasic=he.Define("A","z",new P().AddRange("[","`")),O.LatinExtendedA=he.Define("Ā","ſ"),O.LatinExtendedB=he.Define("ƀ","ɏ"),O.Greek=he.Define("Ͱ","Ͽ",new P().AddRange("͸","΅").AddCharacters("ʹ͵͸·΋΍΢")),O.Cyrillic=he.Define("Ѐ","ӿ",new P().AddRange("҂","҉")),O.Armenian=he.Define("԰","֏",new P().AddCharacters("԰").AddRange("՗","ՠ").AddRange("ֈ","֎")),O.Hebrew=he.Define("֐","׿",new P),O.Arabic=he.Define("؀","ۿ",new P),O.Korean=he.Define("가","힯",new P),O.Latin1Supplement=he.Define("","ÿ",new P),O.Chinese=he.Define("一","鿿",new P),O.ListAllCharacterRanges=()=>[O.LatinBasic,O.LatinExtendedA,O.LatinExtendedB,O.Arabic,O.Armenian,O.Cyrillic,O.Greek,O.Hebrew,O.Korean,O.Latin1Supplement,O.Chinese];class Zn{get errors(){return this._errors}get warnings(){return this._warnings}get authorMessages(){return this._authorMessages}get inputString(){return this._inputString}get options(){return this._options}get parsedStory(){if(!this._parsedStory)throw new Error;return this._parsedStory}get runtimeStory(){if(!this._runtimeStory)throw new Error("Compilation failed.");return this._runtimeStory}get parser(){if(!this._parser)throw new Error;return this._parser}get debugSourceRanges(){return this._debugSourceRanges}constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;this._errors=[],this._warnings=[],this._authorMessages=[],this._parsedStory=null,this._runtimeStory=null,this._parser=null,this._debugSourceRanges=[],this.Compile=()=>(this._parser=new O(this.inputString,this.options.sourceFilename||null,this.OnError,null,this.options.fileHandler),this._parsedStory=this.parser.ParseStory(),this.errors.length===0?(this.parsedStory.countAllVisits=this.options.countAllVisits,this._runtimeStory=this.parsedStory.ExportRuntime(this.OnError)):this._runtimeStory=null,this.runtimeStory),this.RetrieveDebugSourceForLatestContent=()=>{var n;for(const r of this.runtimeStory.state.outputStream){const s=p(r,k);if(s!==null){const a=new Gn(((n=s.value)===null||n===void 0?void 0:n.length)||0,s.debugMetadata,s.value||"unknown");this.debugSourceRanges.push(a)}}},this.GenerateStats=()=>this._parsedStory===null?null:function(n){let r=n.FindAll(te)(),s=0;for(const c of r){let g=0,v=!0;for(const w of c.text)w==" "||w=="	"||w==`
`||w=="\r"?v=!0:v&&(g++,v=!1);s+=g}const a=n.FindAll(Wt)(),i=n.FindAll(Vt)(),o=n.FindAll(J)(),h=n.FindAll(ue)(c=>c.debugMetadata!=null),u=n.FindAll(Q)();return{words:s,knots:a.length,functions:a.filter(c=>c.isFunction).length,stitches:i.length,gathers:h.length,diverts:u.length-1,choices:o.length}}(this._parsedStory),this.DebugMetadataForContentAtOffset=n=>{let r=0,s=null;for(const a of this.debugSourceRanges){if(a.debugMetadata!==null&&(s=a.debugMetadata),n>=r&&n<r+a.length)return s;r+=a.length}return null},this.OnError=(n,r)=>{switch(r){case fe.Author:this._authorMessages.push(n);break;case fe.Warning:this._warnings.push(n);break;case fe.Error:this._errors.push(n)}this.options.errorHandler!==null&&this.options.errorHandler(n,r)},this._inputString=e,this._options=t||new Vn}}const er=["survive","dead","erased"];function tr(l){const e={};for(const t of l??[]){const n=t.indexOf(":");n>0?e[t.slice(0,n).trim()]=t.slice(n+1).trim():e[t.trim()]="true"}return e}class nr{constructor(e,t){Ce(this,"story");Ce(this,"lines",[]);Ce(this,"choices",[]);Ce(this,"ended",!1);Ce(this,"endingText","");Ce(this,"outcome");this.host=t,this.story=new Zn(e).Compile(),this.bindExternals(),this.pushPlayerVars(),this.advance()}bindExternals(){const e=this.story,t=(n,r)=>{try{e.BindExternalFunction(n,r,!1)}catch{}};t("award",(n,r)=>{var i,o,h,u;let s=Number(n)||0,a=Number(r)||0;return Xt(this.host.player)&&(s>0&&(s=0),a>0&&(a=0),s===0&&a===0)?((o=(i=this.host).onLog)==null||o.call(i,"【重温】此段剧情的酬劳早已结清，不再发放。"),0):((u=(h=this.host).onAward)==null||u.call(h,s,a),0)}),t("setFlag",n=>{var r,s;return(s=(r=this.host).onFlag)==null||s.call(r,String(n)),0}),t("damage",n=>{var r,s;return(s=(r=this.host).onDamage)==null||s.call(r,Number(n)||0),0}),t("gainAttr",(n,r)=>{var s,a;return(a=(s=this.host).onAttr)==null||a.call(s,String(n),Number(r)||0),0}),t("geneCheck",()=>this.host.player.geneLock)}pushPlayerVars(){const e=this.host.player,t={geneLock:e.geneLock,rewardPoints:e.rewardPoints,branchPoints:e.branchPoints,cycles:e.cycles,hp:e.hp,bloodline:e.bloodline??"",playerName:e.name,strAttr:e.attributes.str,intAttr:e.attributes.int,agiAttr:e.attributes.agi,vitAttr:e.attributes.vit,spiAttr:e.attributes.spi,magAttr:e.attributes.mag};for(const[n,r]of Object.entries(t))try{this.story.variablesState.$(n,r)}catch{}}advance(){var e,t,n;for(this.lines=[];this.story.canContinue;){const r=((e=this.story.Continue())==null?void 0:e.trim())??"",s=tr(this.story.currentTags);if(s.ending){const i=s.ending;er.includes(i)?this.outcome=i:console.warn(`[inkBridge] 非法 # ending: 标签值 "${i}" —— 仅接受 survive|dead|erased，已忽略该结局判定。`)}if(s.log&&((n=(t=this.host).onLog)==null||n.call(t,s.log)),!r)continue;const a=s.portrait;this.lines.push({speaker:s.speaker??"",portrait:a?qt(a,s.emotion??"neutral"):void 0,emotion:s.emotion??void 0,text:r,side:s.side??void 0})}this.choices=this.story.currentChoices.map((r,s)=>({index:s,label:r.text})),this.choices.length===0&&!this.story.canContinue&&(this.ended=!0,this.endingText=this.lines.length?this.lines[this.lines.length-1].text:"")}choose(e){this.ended||(this.story.ChooseChoiceIndex(e),this.advance())}}const It=Object.assign({"../story/alien2_hive.en.ink":rn,"../story/alien2_hive.ink":sn,"../story/alien_nest.en.ink":an,"../story/alien_nest.ink":on,"../story/dbz_origin.en.ink":ln,"../story/dbz_origin.ink":hn,"../story/death_omens.en.ink":un,"../story/death_omens.ink":cn,"../story/final_closure.en.ink":dn,"../story/final_closure.ink":pn,"../story/final_rift.en.ink":gn,"../story/final_rift.ink":mn,"../story/juon_curse.en.ink":fn,"../story/juon_curse.ink":vn,"../story/jurassic_island.en.ink":yn,"../story/jurassic_island.ink":bn,"../story/lotr_shrine.en.ink":Cn,"../story/lotr_shrine.ink":wn,"../story/mummy_tomb.en.ink":Sn,"../story/mummy_tomb.ink":En,"../story/re2_raccoon.en.ink":kn,"../story/re2_raccoon.ink":_n,"../story/re_lab.en.ink":An,"../story/re_lab.ink":Tn,"../story/shushan_secondleap.en.ink":Nn,"../story/shushan_secondleap.ink":xn,"../story/starship_drop.en.ink":In,"../story/starship_drop.ink":Pn,"../story/start.en.ink":On,"../story/start.ink":Fn,"../story/transformers_resonance.en.ink":Rn,"../story/transformers_resonance.ink":Ln,"../story/transformers_spark.en.ink":Wn,"../story/transformers_spark.ink":Dn});function rr(l,e="zh"){if(e==="en"){const n=Object.entries(It).find(([r])=>r.endsWith(`/${l}.en.ink`));if(n)return n[1]}const t=Object.entries(It).find(([n])=>n.endsWith(`/${l}.ink`));return t==null?void 0:t[1]}const ir={key:0,class:"border-b border-blood/50 px-4 py-2 text-[11px] text-blood"},sr={key:1,class:"border-b border-blood/50 px-4 py-2 text-[11px] text-blood"},ar={key:2,class:"border-t border-rust/70 p-4"},or={key:3,class:"space-y-2 border-t border-rust/70 p-4"},lr=["onClick"],hr={key:4,class:"border-t border-rust/70 p-4"},ur={key:0,class:"mb-4 whitespace-pre-line border-l-2 border-psi/50 pl-3.5 text-sm leading-loose text-bone/85"},cr=Yt({__name:"StoryView",props:{storyId:{},title:{},immersive:{type:Boolean,default:!1}},emits:["done"],setup(l,{emit:e}){const t=l,n=e,r=Ht(),s=Kt(),a=Ut(),i=t.storyId??"start",o=rr(i,a.locale),h=en(null),u=ct("");if(o)try{h.value=new nr(o,{player:r.player,onAward:(C,W)=>{r.player.rewardPoints+=C,r.player.branchPoints+=W},onFlag:C=>{r.player.flags[C]=!0},onDamage:C=>{r.player.hp=Math.max(0,r.player.hp-C)},onAttr:(C,W)=>{const le=C;r.player.attributes[le]!==void 0&&(r.player.attributes[le]+=W)},onLog:C=>r.log.push(C)})}catch(C){u.value=String(C)}const c=h.value?null:new nn(i,{player:r.player,squad:s.members,flags:r.player.flags}),g=ct(0),v=ct(!1),w=He(()=>!!c&&!c.current()),I=He(()=>{var C;return g.value,h.value?h.value.lines:((C=c==null?void 0:c.current())==null?void 0:C.lines)??[]}),X=He(()=>(g.value,h.value?h.value.choices.map(C=>({label:C.label})):(c==null?void 0:c.availableChoices())??[])),K=He(()=>(g.value,h.value?h.value.ended:!!(c!=null&&c.ended))),U=He(()=>(g.value,h.value?"":(c==null?void 0:c.endingText)??""));function B(){v.value=!0}function ne(C){h.value?h.value.choose(C):c==null||c.choose(C),v.value=!1,g.value++}function E(){const C=h.value?h.value.outcome:c==null?void 0:c.ctx.outcome;n("done",C==="survive"?void 0:C)}return(C,W)=>(Se(),_e("div",{class:_t(["panel panel-psi overflow-hidden",l.immersive?"story-immersive mx-auto flex w-full max-w-[1160px] flex-col":"mx-auto max-w-3xl"])},[u.value?(Se(),_e("p",ir," ink 脚本编译失败，已回退："+ut(u.value),1)):Ge("",!0),w.value?(Se(),_e("p",sr," ⚠ 该剧情缺少回退数据（无对应 STORY 节点），已安全跳过以防卡死。 ")):Ge("",!0),Re("div",{class:_t(l.immersive?"flex min-h-0 flex-1 flex-col":"")},[(Se(),zt(Jt,{key:g.value,lines:I.value,title:l.title??"支线剧情",onFinished:B},null,8,["lines","title"]))],2),w.value&&!K.value?(Se(),_e("div",ar,[Re("button",{onClick:E,class:"btn btn-psi w-full"},"继续")])):Ge("",!0),v.value&&!K.value?(Se(),_e("div",or,[(Se(!0),_e(Qt,null,Zt(X.value,(le,j)=>(Se(),_e("button",{key:j,onClick:re=>ne(j),class:"choice"},ut(le.label),9,lr))),128))])):Ge("",!0),K.value&&v.value?(Se(),_e("div",hr,[W[0]||(W[0]=Re("div",{class:"mb-2 flex items-center gap-2"},[Re("span",{class:"h-1 w-1 rounded-full bg-psilit shadow-psi"}),Re("span",{class:"font-display text-[11px] tracking-[0.3em] text-psilit/70"},"结 局"),Re("span",{class:"rule flex-1"})],-1)),U.value?(Se(),_e("p",ur,ut(U.value),1)):Ge("",!0),Re("button",{onClick:E,class:"btn btn-psi w-full"},"继续")])):Ge("",!0)],2))}}),gr=tn(cr,[["__scopeId","data-v-77f27786"]]);export{gr as default};
