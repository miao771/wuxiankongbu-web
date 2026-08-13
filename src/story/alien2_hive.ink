// 异形2 · 殖民采集平台（副本首遇 / 开场）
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
