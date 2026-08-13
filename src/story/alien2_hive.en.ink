// Aliens · The Colonial Harvest Platform (first encounter / opening)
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
