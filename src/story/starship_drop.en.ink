// Starship Troopers · The Drop Zone (first encounter / prelude to team battle)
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
