// Jurassic Park · The Island's Truth (first encounter)
// A-05: int 62→18 (5th copy, ~3900 pts cumulative, +6 levels on one attr reachable); added an attribute-free "trade wounds for vision" path;
// side-plot reward now issued uniformly at the track node, no longer held by an attribute.
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Jurassic Park. The gene company's creations have slipped their leash. Main mission: destroy the control room and evacuate. Note — they hunt in packs." # speaker: Lord God # portrait: lordgod # side: center
"Welcome to Jurassic Park… warning: predators have breached the outer fence." Through the static, a screech tears the night. # speaker: Park Broadcast # side: right

* {intAttr >= 18} [【INT≥18】Read the raptor pack's movements from the surveillance]
    ~ setFlag("mapped")
    -> track
* [Climb the dead watchtower, count the beasts' footwork with your own eyes]
    ~ damage(12)
    ~ setFlag("mapped")
    -> track
* [Grab the iron bar and meet them head-on]
    ~ damage(10)
    -> melee
* [Dive into the jeep and floor it]
    ~ damage(6)
    -> drive

=== track ===
~ award(0, 1)
You sketch the kill formation from the feed and find the gap before the pack can close its ring. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== melee ===
Iron bar meets claw; you break out of the encirclement covered in blood — and thoroughly enrage the pack. # speaker: Narrator # side: center # ending: survive
-> END

=== drive ===
The jeep flips the guardrail and tumbles down the slope. You're battered and filthy, but you've temporarily shaken your pursuers. # speaker: Narrator # side: center # ending: survive
-> END
