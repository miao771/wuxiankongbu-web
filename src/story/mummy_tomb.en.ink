// The Mummy · The Contract of the Dead (first encounter)
// A-05: spi 60→19 (6th copy, ~4750 pts cumulative, +7 levels on one attr reachable);
// side-plot exit also opens an attribute-free "gamble with greed" path; the attribute is merely the more dignified road.
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)

"Copy loaded: The Mummy. The dead city wakes beneath the yellow sands. Main mission: take the golden mask and survive. Note — greed awakens the tomb guardian." # speaker: Lord God # portrait: lordgod # side: center
"Whoever touches the mask shall repay the duty of the tomb with their soul… are you ready?" Sand coalesces into a human shape, blocking the door. # speaker: Tomb Guardian # emotion: angry # side: right

* {spiAttr >= 19} [【SPI≥19】Soothe the remnant with a soul unburdened by greed]
    ~ setFlag("soothed")
    -> calm
* [Reach into the sand puppet's chest, let it read what you want]
    ~ damage(14)
    ~ setFlag("soothed")
    -> calm
* [Split the sand puppet and force your way into the burial chamber]
    ~ damage(12)
    -> break_in
* [Whisper the stolen incantation under your breath]
    ~ damage(8)
    -> chant

=== calm ===
~ award(0, 1)
You meet the remnant's hollow eye-sockets with a gaze free of all greed, and it slowly withdraws. # speaker: You # portrait: player # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== break_in ===
The sand puppet shatters — yet from deep in the chamber comes the tread of something far older: the tomb guardian has woken. # speaker: Narrator # side: center # ending: survive
-> END

=== chant ===
The incantation echoes through the burial chamber; the golden mask trembles faintly. You do not understand what you are chanting, but something does. # speaker: Narrator # side: center # ending: survive
-> END
