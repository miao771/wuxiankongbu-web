// Transformers · AllSpark Resonance (copy segment 6)
// Mounted: scenarios.ts → transformers.resonance (this encounter's next: 'prep' → teamwar)
// Carries: C6 fallback reveal (chuTruthKnown must be set) + R2 accept/confront choice (chuConfronted / chuShielded / chuReported / no stance)
// flag strings correspond one-to-one with CHU_CLUE_FLAGS in src/data/story.ts; do not invent literals.
// Constraint: C6 written as a system broadcast, not broken by narration; all four choices carry no moral-judgment wording;
//       "do nothing" is a valid option, no punishing text (consequences borne by the mechanics).
//       demon/clone portraits not yet produced (NEEDS_ART A-06); that one in the mirror uniformly uses chu portrait + red-tint narration as transition.
EXTERNAL award(points, branch)
EXTERNAL setFlag(name)

The AllSpark lit up. # speaker: Narrator # side: center
Not a burning light — a reading light. Tens of thousands of mirrors on the dome turn at once, like tens of thousands of eyes focusing together, all on one direction. # speaker: Narrator # side: center
The light falls on Chu Xuan. In the same instant, at the hall's other end, that Chu Xuan with red under his eyes is also caught in the same beam. # speaker: Narrator # side: center
The two beams are identical in shape. Even the angle at which they raise a hand to block the light is within half a degree. # speaker: You # portrait: player # emotion: combat # side: left

~ setFlag("chuTruthKnown")

"Duplicate instance detected." # speaker: Lord God # portrait: lordgod # side: center # log: AllSpark resonance: Lord God broadcasts "duplicate instance detected"
"Instance A: Zhongzhou Team · Chu Xuan. Instance B: Demon Team · Chu Xuan." # speaker: Lord God # portrait: lordgod # side: center
"Casting templates share a single origin. Behavioral divergence rate: 0.4%." # speaker: Lord God # portrait: lordgod # side: center
"Archived. Continue execution." # speaker: Lord God # portrait: lordgod # side: center
The broadcast ended. It explained nothing, paused for nothing — this time it did not. # speaker: Narrator # side: center

The mirror hall quiets. Chu Xuan lowers the hand blocking the light, first glances at that other self across the way, then at you. # speaker: Narrator # side: center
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
You did not take that sentence. You simply stepped forward two paces, standing between him and the mirror hall, blocking the team's line of sight along with it. # speaker: Narrator # side: center
This position shields nothing. Everyone heard the broadcast; everyone saw the mirrors. # speaker: Narrator # side: center
He paused two seconds behind you — longer than any of his usual pauses. # speaker: Narrator # side: center
This stance does not raise survival rate. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right
You did not turn back. Some things are done not to raise survival rate. # speaker: You # portrait: player # side: left # ending: survive
-> END

=== report ===
~ setFlag("chuReported")
~ award(200, 0)
You look up and report that line to the dome: a duplicate instance exists within the Zhongzhou Team's roster; request registration. # speaker: You # portrait: player # side: left
"Received. Supplementary entry complete. Assisting registration, settled once." # speaker: Lord God # portrait: lordgod # side: center # log: Lord God accepts the registration, one-time reward-point settlement
The reward-point credit chime is very short. Short like someone pressing something into your hand and walking away. # speaker: Narrator # side: center
Chu Xuan watches the dome and only收回 his gaze after the chime ends. # speaker: Narrator # side: center
Rational. In your position, I would report this line too. # speaker: Chu Xuan # portrait: chu # emotion: neutral # side: right # ending: survive
-> END

=== abstain ===
You did not take his bait. # speaker: Narrator # side: center
The light in the mirror hall recedes, back into the AllSpark. That Chu Xuan across the way recedes too, back behind the mirror, still watching you as he goes. # speaker: Narrator # side: center
Footsteps behind you keep pace — neither fast nor slow, the same rhythm as every evacuation before. # speaker: Narrator # side: center
The Demon Team still arrays at the city's heart. The truth can wait there — it isn't going to walk off on its own. # speaker: Narrator # side: center # ending: survive
-> END
