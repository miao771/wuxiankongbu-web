// Alien · The Rusting Cargo Hold (first encounter / opening)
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
