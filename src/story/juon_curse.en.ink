// Ju-On · The Birth of Resentment (first encounter)
// A-05: spi threshold lowered from 58 to 15 (2nd copy, ~1300 pts cumulative, +3 levels reachable);
// added a gene-lock-gated equivalent exit; side-plot reward no longer held by a single attribute.
VAR geneLock = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: Ju-On. The curse-house has locked onto you. Note — it grows from your deepest fear." # speaker: Lord God # portrait: lordgod # side: center
"…why did you come into my home?" A woman's voice drifts up from beneath the floor — gentle to the point of dread. # speaker: Kayako # portrait: kayako # emotion: angry # side: right

* {spiAttr >= 15} [【SPI≥15】Hold fear down with will, refuse to be led by the resentment]
    ~ setFlag("resisted")
    -> hold
* {geneLock >= 1} [【GENE LOCK OPEN】Let the cold edge in the brink finish hearing that sentence for you]
    ~ setFlag("resisted")
    -> hold
* [Let the resentment crawl into your skull; hard-memorize which way it spoke from]
    ~ damage(14)
    ~ setFlag("resisted")
    -> hold
* [Turn and bolt — get out of this room first]
    ~ damage(8)
    -> flee_house
* [Snarl a provocation, force it to show itself]
    ~ damage(12)
    -> provoke

=== hold ===
~ award(0, 1)
You clench your reason tight; the resentment recedes like a tide, an inch at a time. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: you held onto yourself within the curse — Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== flee_house ===
You burst through the paper door into the rain; behind you trails an infant's whimper. You survived — but the sound has remembered you. # speaker: Narrator # side: center # ending: survive
-> END

=== provoke ===
Black hair spills from the ceiling and winds around your ankle. You tear free, already cut in several places — now it has truly set its eyes on you. # speaker: Narrator # side: center # ending: survive
-> END
