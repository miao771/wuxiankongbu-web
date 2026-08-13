// Dragon Ball · Before the Wish Device (copy segment 6)
// Mounted: scenarios.ts → dbz.origin (this encounter's next: 'prep' → boss)
// Carries: the first leap of source disclosure (the Creator = the Lord God's own instance-industrial complex) + the positive staging of wish-boundary (W-11 ruling two) + the R3 accept/confront choice (chuConfronted / chuShielded / chuReported / no stance)
// flag strings correspond one-to-one with CHU_CLUE_FLAGS in src/data/story.ts; do not invent literals.
// Constraint: C6 was already broken by a system broadcast in transformers; here answer only the first leap of "who made you"; the second leap (wish-permission ownership) stays at stages 14–17, must not be pre-spoiled;
//       all four choices carry no moral judgment; "do nothing" is valid and has no punishing text; demon/clone portraits not yet produced (NEEDS_ART A-06), use chu portrait + red-tint narration as transition.
// Note: R3's "skip if already stated" is gated by engine via hasChuStance() (route layer); content side only guarantees the four branches are complete and flags truly written; gating wiring belongs to engine (see delivery note).
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

The device answered. # speaker: Narrator # side: center
Not with sound — with a wall of archived footage, setting the Chu Xuan beside you, that one from the Demon Team, and the clone battle-units you can repeatedly farm in the Plaza side by side. Their templates share a single origin, differing only in where they were dropped. # speaker: Narrator # side: center
"Instance-industrial complex · the Lord God." # speaker: Lord God # portrait: lordgod # side: center # log: Source disclosure, first leap: clones mass-produced by the Lord God's own instance-industrial complex
"Execution: a one-time call of reality-rewriting-level permission. Authorizing tier: above this facility." # speaker: Lord God # portrait: lordgod # side: center
"Note: this facility holds execution rights only, not authorization." # speaker: Lord God # portrait: lordgod # side: center
It bore no malice. That is heavier than malice — no one specifically meant to make him; he is simply capacity. # speaker: Narrator # side: center

You have one more authorized question. You try to ask for a little more. # speaker: Narrator # side: center
"Can a permanently dead teammate be revived?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Can the inner demon be cleansed?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Can one erasure be offset? Skip the gene lock?" # speaker: You # portrait: player # side: left
"Beyond the bubble boundary. Denied." # speaker: Lord God # portrait: lordgod # side: center
"Wishing" is valid only inside the bubble; it lapses the moment settlement closes. Even Sage-tier power has somewhere it cannot reach — and you happen to be standing just inside that line. # speaker: Narrator # side: center

Chu Xuan stands outside the device's halo, not approaching. He already knows the answer, but he never lived by answers to begin with. # speaker: Narrator # side: center
The data is not wrong. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You now have four ways to handle this. I ranked them by expected value; if you want, I can read them top to bottom. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
He neither denied nor excused. He was counting. That can show he is not human, or it can merely show — he has always been this way. # speaker: You # portrait: player # side: left

* ["Then where do you rank yourself?" — ask it to his face]
    -> confront
* [Ask nothing; turn and gather the team in front of him]
    -> shield
* [Look up and report this line to the Lord God]
    -> report
* [Neither take his bait nor turn back]
    -> abstain

=== confront ===
~ setFlag("chuConfronted")
Where do I rank myself. # speaker: You # portrait: player # emotion: combat # side: left
He answered without the slightest hesitation, as if it had long been calculated and set there for you to come take. # speaker: Narrator # side: center
Third. My expected value of staying exceeds the value of disposing of me, provided your judgment does not decline. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
The day it drops below that, I will walk off on my own. That line is in the table too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You learned his algorithm, and your place within it. Neither is much comfort, but both are true. # speaker: Narrator # side: center # ending: survive
-> END

=== shield ===
~ setFlag("chuShielded")
You did not take that sentence. You simply stepped forward two paces, standing between him and the device's halo, blocking the team's line of sight along with it. # speaker: Narrator # side: center
This position shields nothing. Everyone saw the archived footage; everyone was lit by the halo. # speaker: Narrator # side: center
He paused two seconds behind you — longer than any of his usual pauses. # speaker: Narrator # side: center
This stance does not raise survival rate. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You did not turn back. Some things are done not to raise survival rate. # speaker: You # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
You look up and report that line to the dome: a duplicate instance exists within the Zhongzhou Team's roster; request registration of its source. # speaker: You # portrait: player # side: left
"Received. Supplementary entry complete. Assisting registration, settled once." # speaker: Lord God # portrait: lordgod # side: center # log: Lord God accepts the registration, one-time reward-point settlement
The reward-point credit chime is very short. Short like someone pressing something into your hand and walking away. # speaker: Narrator # side: center
Chu Xuan watches the dome and only收回 his gaze after the chime ends. # speaker: Narrator # side: center
Rational. In your position, I would report this line too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
You did not take his bait. # speaker: Narrator # side: center
The halo recedes, back into the seven Dragon Balls. That answer remains in your heart; you simply choose not to let it out yet. # speaker: Narrator # side: center
Footsteps behind you keep pace — neither fast nor slow, the same rhythm as every evacuation before. # speaker: Narrator # side: center
The Demon Team is still deep in the facility. The truth can wait there — it isn't going to walk off on its own. # speaker: Narrator # side: center # ending: survive
-> END
