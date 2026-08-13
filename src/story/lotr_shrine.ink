// 魔戒 · 瑞文戴尔（副本首遇 / 团战前奏）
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
