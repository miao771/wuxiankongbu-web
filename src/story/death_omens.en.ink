// Final Destination · The Omen (first encounter; ignoring the signs = erasure — showcases ink multi-endings and hard checks)
// A-05: int 60→16, agi 65→16 (3rd copy, ~2100 pts cumulative, +4 levels on one attr reachable);
// side-plot exit was gated by "gene lock ≥2" (near-impossible in Vol.1) — now opens via gene lock ≥1 or an attribute-free "trade wounds for a beat of time".
VAR intAttr = 0
VAR agiAttr = 0
VAR geneLock = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Copy loaded: Final Destination. Main mission: survive the chain of coincidences until dawn. Note — death arrives from the most ordinary places." # speaker: Lord God # portrait: lordgod # side: center
"That rebar just now… nearly took my head off. This place is wrong." He wiped the cold sweat from his brow. # speaker: Colleague # side: right

* {intAttr >= 16} [【INT≥16】Notice the pattern behind the "death omens"]
    ~ setFlag("sawPattern")
    -> pattern
* [Stop asking why; just memorize the order in which each accident struck]
    ~ setFlag("sawPattern")
    -> pattern
* [Grab your colleague and abandon the highway at once] -> flee_road
* [Ignore it and keep driving]
    ~ damage(10)
    -> ignore

=== pattern ===
(Every accident feels scripted… "It" is collecting people in order.) # speaker: You # portrait: player # emotion: combat # side: left

* {geneLock >= 1} [【GENE LOCK OPEN】Cut the chain with a premonition-like instinct]
    ~ setFlag("defied")
    -> foresee
* [Throw yourself into death's path to buy half a second of lead]
    ~ damage(16)
    ~ setFlag("defied")
    -> foresee
* [Follow the map, disarm the traps one by one]
    ~ gainAttr("int", 2)
    -> disarm

=== foresee ===
~ award(0, 1)
You sidestep the instant the rebar falls and haul your colleague clear of death's trajectory. Death misses for the first time. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== disarm ===
You dismantle the chain of traps along the way and survive, by a hair, until dawn. Fear has sharpened your senses. # speaker: Narrator # side: center # ending: survive
-> END

=== flee_road ===
"Don't look back — run!" You break into the side road — behind you, a shrill rending of metal explodes. # speaker: You # portrait: player # side: left

* {agiAttr >= 16} [【AGI≥16】Roll clear before the collapse]
    ~ gainAttr("agi", 1)
    -> survive_road
* [Tank the shockwave head-on]
    ~ damage(14)
    -> survive_road

=== survive_road ===
The dust settles; you and your colleague are alive, gasping. He looks at you like you're a monster — like you knew something was coming. # speaker: Narrator # side: center # ending: survive
-> END

=== ignore ===
You ignored the signs. The car dies on the bridge for no reason, and the guardrail loosens inch by inch… # speaker: Narrator # side: center
Lord God's cold verdict: Erased. # speaker: Lord God # portrait: lordgod # side: center # ending: erased
-> END
