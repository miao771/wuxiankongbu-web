// Resident Evil 2 · Burning Raccoon City (first encounter / opening)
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
