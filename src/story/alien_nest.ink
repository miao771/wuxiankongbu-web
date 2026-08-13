// 异形 · 锈蚀货舱（副本首遇 / 开场）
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
