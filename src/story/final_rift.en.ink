// Final Battle · Upper Act (copy segment 1: box-structure revelation)
// Mounted: scenarios.ts → final.rift (next: 'converge')
// Carries: truth-chain stage 15 "box-universe structure revelation" — the Lord God / box is only the execution layer; outside the box is another box.
// Discipline: ① Lord God broadcasts flat, no defense; ② do not steal final_closure's "Sage's chess game" resolution (this piece only reveals structure, not who placed the pieces);
//       ③ portraits use only registered ids (player / lordgod / chu).
// A-05: mag threshold 20 / spi threshold 18 (reachable同期), each with an attribute-free equivalent exit (trade wounds for vision / geneCheck resonance); reward not hard-gated.
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

You step to the "outside" of the board. # speaker: Narrator # side: center
Looking back from here, the Lord God Space, every death-ground you walked, every copy you were thrown into and crawled out of — all of it is the contents of a single box. # speaker: Narrator # side: center
And that box has another box nested around it. # speaker: You # portrait: player # emotion: combat # side: left

* {magAttr >= 20} [【MAG≥20】Pry the视野 open with magic, see the box's layers]
    -> see
* [Reach bare-handed for the box wall, let its edges sear your palm]
    ~ damage(12)
    -> see
* {geneCheck() >= 3} [【GENE LOCK≥3】Don't look at the layers; let the gene lock resonate with the box wall's tremor]
    -> feel
* {spiAttr >= 18} [【SPI≥18】First don't touch; ask the Lord God where the box ends]
    -> ask

=== see ===
The box's layers unfold before your eyes: not just two. # speaker: Narrator # side: center
On every layer sits the same board; on every piece grows its own city, its own civilization, its own "ascension legend" — exactly like Shu Mountain's game. # speaker: Narrator # side: center
You are only one, in one of the squares. # speaker: You # portrait: player # emotion: combat # side: left
-> reveal

=== feel ===
You did not use your eyes. You pressed the gene lock's pulse against it, as if recognizing countless "selves" across countless boxes. # speaker: Narrator # side: center
They all wake at the same instant, in the same way. # speaker: Narrator # side: center
That was not given to you by the Lord God. The Lord God only handed it down. # speaker: You # portrait: player # emotion: combat # side: left
-> reveal

=== ask ===
You did not touch the box wall. You looked up, toward this layer's sky, and asked where the box ends. # speaker: Narrator # side: center
The sky did not answer. What answered was the ever-lit mark on your cuff — at this moment it turns toward a farther direction, like a compass finding a remoter north. # speaker: Narrator # side: center
-> reveal

=== reveal ===
~ setFlag("boxSeen")
~ award(0, 1)
The Lord God's broadcast picks up, flat as ever. # speaker: Narrator # side: center
"Query received: the tier and boundary of this space." # speaker: Lord God # portrait: lordgod # side: center
"Answer: this space is one layer of a nested structure. The existence of outer layers is confirmed; this space has no authority to query outer-layer permissions." # speaker: Lord God # portrait: lordgod # side: center # log: Truth chain stage 15 · box-universe structure revelation: the Lord God is only one layer's execution layer, box outside box
"This query does not affect mission judgment. Please continue." # speaker: Lord God # portrait: lordgod # side: center
It did not evade. It simply reported its own position once more — a pen, writing on one layer of paper. # speaker: Narrator # side: center
-> END
