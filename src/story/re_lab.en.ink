// Resident Evil · Whispers of the Test Subject (first encounter / prologue forced clear)
// A-05: threshold per "base six-attr 12 / 120 reward points per level" — first copy grants 500 points, int 14 = +2 levels, genuinely reachable.
// Side-plot exit no longer gated by attributes alone: an attribute-free "trade wounds for intel" path also grants award(0,1).
VAR intAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Copy loaded: Resident Evil. Umbrella's creations are waking. Remember — the virus amplifies the beast within." # speaker: Lord God # portrait: lordgod # side: center
"The T-virus doesn't just rewrite the body… it drowns every other urge beneath the infected's hunger to feed. Don't become one of them." # speaker: Researcher's Log # side: right

* {intAttr >= 14} [【INT≥14】Calmly analyze the viral mechanism and plan an exit]
    ~ setFlag("analysed")
    ~ gainAttr("int", 2)
    -> plan
* [Press against the still-sparking terminal and read by force, letting the arcs sear your hands]
    ~ damage(12)
    ~ setFlag("analysed")
    -> plan
* [Burn the lab down to cut off pursuit]
    ~ damage(10)
    -> burn
* [Greedily scavenge, grabbing an extra sample]
    ~ damage(6)
    ~ setFlag("greedy")
    -> grab

=== plan ===
~ award(0, 1)
Using the terminal, you deduce the Tyrant's patrol rhythm; the escape route snaps into focus in your mind. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== burn ===
Flames swallow the lab bench — and rouse something deeper from its hibernation pod. You flee for your life as metal tears apart behind you. # speaker: Narrator # side: center # ending: survive
-> END

=== grab ===
You grab an extra sample, but hesitate half a beat too long — at the end of the corridor, something tall opens its eyes. # speaker: Narrator # side: center # ending: survive
-> END
