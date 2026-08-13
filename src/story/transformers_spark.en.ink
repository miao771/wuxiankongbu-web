// Transformers · The Descent (copy segment 1 / opening: the Lord God gives no main mission for the first time)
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
