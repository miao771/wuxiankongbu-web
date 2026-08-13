// The Lord of the Rings · Rivendell (first encounter / prelude to team battle)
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
