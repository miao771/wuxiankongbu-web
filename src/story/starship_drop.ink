// 星河战队 · 空降场（副本首遇 / 团战前奏）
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
