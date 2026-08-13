// Shu Mountain · The Second Leap (copy segment 7: after the chess-guardian scatters)
// Mounted: scenarios.ts → shushan.leap (this encounter's next: 'prep' → teamwar)
// Carries: truth-chain stage 14 "the Second Leap" — the wish permission is a tool left by the Sage when placing pieces; the Lord God is only the executor.
// Strict linkage with dbz's first leap: dbz_origin.ink already had the Lord God self-report "this facility holds execution rights only, not authorization";
//   this piece only answers the second half of that sentence — "who is the authorizer" — and must never overturn the first leap (clones are still produced by the Lord God's instance-industrial complex).
// Discipline: ① Lord God broadcasts without emotion, admits no fault, offers no excuse — it is the execution layer, and even when overstepped only reports its tier;
//       ② Chu Xuan keeps the expected-value tone, passes no moral judgment (his stance points R1/R2/R3 are exhausted elsewhere, this piece adds none);
//       ③ do not pre-spoil the final form (box nesting / qualifier资格 left to final's three acts);
//       ④ portraits use only registered ids (player / chu / lordgod).
// A-05: mag threshold 22 / spi threshold 20 (13th copy's cumulative income supports +10 levels on one attr), and each has an attribute-free equivalent exit
//       (trade wounds for reading / gene-lock resonance); attribute is by no means the only path; award(0,1) reachable on all three routes.
VAR magAttr = 0
VAR spiAttr = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL geneCheck()

The guardian scatters the way it appeared — no scream, no debris, only from "being" back to "not being." # speaker: Narrator # side: center
The ground where it stood lights up, revealing what lies beneath: not stone, not earth, a square. # speaker: Narrator # side: center
A chessboard square. # speaker: Narrator # side: center
You look up. The sea of clouds withdraws; the entire cultivation world flattens before your eyes into one board — immortal peaks, sword-graves, stele forests, the square beneath your feet, all positions on the board. # speaker: Narrator # side: center
On the board are traces of placed pieces. Placed so long ago the pieces have grown their own cities, their own sects, their own ascension legends. # speaker: Narrator # side: center
But the hand that placed the pieces is not on the board. # speaker: You # portrait: player # emotion: combat # side: left

* {magAttr >= 22} [【MAG≥22】Send magic into that engraving, read where it came from]
    -> trace
* [Press bare-handed on the engraving, let it sear your palm in recoil]
    ~ damage(14)
    -> trace
* {geneCheck() >= 3} [【GENE LOCK≥3】Don't read it; let the gene lock resonate with it]
    -> resonate
* {spiAttr >= 20} [【SPI≥20】First don't touch the board; look up and ask the Lord God]
    -> ask

=== trace ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You recognize the engraving's trajectory. # speaker: You # portrait: player # emotion: combat # side: left
Not similar — the same. In that Dragon Balls facility, the permission mark of the wish device, its pen-stroke, its ending stroke, the hesitation in its connecting stroke — identical to this engraving on the board. # speaker: You # portrait: player # emotion: combat # side: left
Carved by the same hand. And that hand is not the Lord God's. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== resonate ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You did not reach out. You pressed the gene lock's pulse against it, like two strangers answering a password only they understand. # speaker: Narrator # side: center
The engraving answered. It knows this pulse — it has seen it too many times, seen countless "yous" on countless squares wake in the same way. # speaker: Narrator # side: center
That was not given to you by the Lord God. The Lord God only handed it down. # speaker: You # portrait: player # emotion: combat # side: left
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== ask ===
~ setFlag("secondLeapKnown")
~ award(0, 1)
You did not touch the board. You looked up, toward this layer's sky, and asked plainly: whose is this permission. # speaker: You # portrait: player # side: left
The sky did not answer. What answered was the ever-lit mark on your cuff — at this moment it turns toward another direction, like a compass finding its true north. # speaker: Narrator # side: center
Lord God records: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center
-> broadcast

=== broadcast ===
The dome's broadcast picks up, flat as ever. # speaker: Narrator # side: center
"Query received: ownership of reality-rewriting-level permission." # speaker: Lord God # portrait: lordgod # side: center
"Answer: the authorizer's tier is above this space. This space is the execution layer." # speaker: Lord God # portrait: lordgod # side: center # log: Truth chain stage 14 · Second Leap: wish permission belongs to the piece-placer, the Lord God is only the execution layer
"Supplement: that permission is a tool the piece-placer left on the board. This space holds the call log, not the ownership." # speaker: Lord God # portrait: lordgod # side: center
"This query does not affect mission judgment. Please continue." # speaker: Lord God # portrait: lordgod # side: center
It neither evaded nor excused. It reported its position clearly — like a machine asked for its model. # speaker: Narrator # side: center

You heard the first half of that sentence in the Dragon Balls facility: this facility holds execution rights only, not authorization. # speaker: Narrator # side: center
Then you thought it was evasion. Now you know it was self-description. # speaker: You # portrait: player # emotion: combat # side: left
The thing that erased your teammates, threw you into a dozen death-grounds, mass-poured out the clones — it is not the master of this board. It is a pen left at the board's edge. # speaker: Narrator # side: center
A pen holds no malice. That is far harder than malice: you cannot hate a pen, nor demand an account from one. # speaker: You # portrait: player # emotion: combat # side: left

Chu Xuan is half a step behind you, his gaze not on the board but beyond it. # speaker: Narrator # side: center
Then what needs disposing of is not it. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
Disposing of the execution layer has near-zero expected value. It follows the rules; swap in another pen and it writes just the same. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He stops the sentence there, without going on to "then who to dispose of." Not that he doesn't know — but that sentence isn't cheap enough to say yet. # speaker: Narrator # side: center

The board moves. # speaker: Narrator # side: center
Opposite the square beneath your feet, five pieces are placed anew — very lightly, like someone merely setting back what had been put away in the box. # speaker: Narrator # side: center
Once placed, five figures walk out of the light. Song Tian leads. The team you scattered with your own hands at the Rift of Doom — its file intact, not a step wrong, even the fold in its clothes in the original place. # speaker: Narrator # side: center
What you erased was that one time of theirs. In the hand that placed the pieces, there are many more times. # speaker: You # portrait: player # emotion: combat # side: left # ending: survive
-> END
