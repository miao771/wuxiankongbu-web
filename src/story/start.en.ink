// Prologue arc — the Lord God's space, revisited three times (the whisper of the heart demon)
// Structure per STORYLINE.md §1 "Act I Survive → Act II Outwit Others → Act III Defeat Yourself"
// Maps 1:1 to src/data/story.ts STORY.act1_intro / act2_intro / act3_intro (ink-first, STORY fallback).
// This file only sets the "tone of each act" — no copy-specific plot; copy text lives in src/story/<copyid>.ink.
// Refactor (S-04/S-05): the three act preludes converge to prelude_end; cycles>=3 veterans hear the samsara echo first.

VAR geneLock = 0
VAR playerName = "Reincarnator"
VAR spiAttr = 0
VAR cycles = 0
// clears = number of cleared copies. inkBridge does not yet inject this var; defaults to 0,
// act-routing degrades gracefully to "by gene-lock tier" — both paths match ACTS.expect ranges, no break.
VAR clears = 0

EXTERNAL award(points, branch)
EXTERNAL setFlag(name)
EXTERNAL damage(n)
EXTERNAL gainAttr(keyName, n)

"Anomalous mental fluctuation detected… {playerName}, the thing within you is awakening." # speaker: Lord God # portrait: lordgod # side: center

// —— Route by act: three mutually exclusive paths; each return visit, you hear the same voice at a different volume ——
{
    - clears >= 10 || geneLock >= 4:
        -> act3_prelude
    - clears >= 6 || geneLock >= 2:
        -> act2_prelude
    - else:
        -> act1_prelude
}

// ============ Act I · Survival: Stay Alive ============
=== act1_prelude ===
~ setFlag("actOnePrologue")
"Mission dispatched. Cost disclosed. Do not ask." # speaker: Lord God # portrait: lordgod # side: center
The plaza is so empty you can hear your own heartbeat. No one tells you the rules, because the rules never asked for your consent. # speaker: Narrator # side: center
-> prelude_end

// ============ Act II · Team Battle: Outwit Others ============
=== act2_prelude ===
~ setFlag("actTwoPrologue")
"Team rating updated. Current win-rate band: acceptable. Resource share: recoverable." # speaker: Lord God # portrait: lordgod # side: center
You have gone from expendable to asset. It is a promotion, and another kind of humiliation — what you must kill next is no longer a monster. # speaker: Narrator # side: center
-> prelude_end

// ============ Act III · Endgame: Defeat Yourself ============
=== act3_prelude ===
~ setFlag("actThreePrologue")
"No main objective for this dispatch. Go meet yourselves." # speaker: Lord God # portrait: lordgod # side: center
A second reflection surfaces on the orb's surface. It lags half a beat behind you — as if waiting for you to move first. # speaker: Narrator # side: center
-> prelude_end

// ============ Confluence: shared tail of the three act preludes ============
// The three act preludes converge here before entering the heart-demon arc.
// cycles>=3 veterans (approaching the samsara threshold, see STORYLINE.md §3.1 / §3.4) hear a layer of "echo" first —
// a foreshadowing of the samsara ending; atmosphere only, not in the §3 main judgment chain (like §3.5 heart-demon boost: off by default, does not pollute the main line).
=== prelude_end ===
{
    - cycles >= 3:
        -> samsara_echo
    - else:
        -> heart_demon
}

// ============ Echo of the Reincarnator (cycles>=3 only · heart-demon exclusive choice) ============
=== samsara_echo ===
"…You came back again." # speaker: Heart Demon # side: right # emotion: calm
"Third time. The Lord God neither erased you nor let you go. You are stuck in 'almost' — like a save file that won't delete." # speaker: Heart Demon # side: right # emotion: calm

* ["This time will be different."]
    ~ setFlag("samsaraResolve")
    -> heart_demon
* ["…Maybe it won't."]
    ~ setFlag("samsaraDoubt")
    -> heart_demon

// ============ Confluence: the whisper of the heart demon (water level rises with the act) ============
=== heart_demon ===
"Abandon them. You could have survived alone. Join me, and you will be weak no longer." # speaker: Heart Demon # side: right # emotion: angry

* [Face the heart demon, answer it head-on] -> face
* {clears >= 10 || geneLock >= 4} [【Act III】Call it by its name]
    ~ setFlag("heartDemonNamed")
    -> name_it
* [Turn and flee, pretend nothing happened]
    ~ setFlag("feared")
    -> flee

=== face ===
I admit my fear, but I will not use my companions as bargaining chips. # speaker: You # portrait: player # emotion: combat # side: left

* {geneLock >= 3} [【Gene Lock ≥3】Crush the heart demon with the force of breakthrough]
    ~ setFlag("awakened")
    ~ gainAttr("spi", 4)
    -> ascend
* [Hold on by sheer will, press it back into the abyss]
    ~ gainAttr("spi", 1)
    -> endure

=== ascend ===
~ award(0, 1)
The heart demon shatters in the radiance of the Gene Lock. For the first time you touch a realm above "self" — not power, but the weight of choice. # speaker: Narrator # side: center
Lord God records in silence: Side-plot +1. # speaker: Lord God # portrait: lordgod # side: center # ending: survive
-> END

=== endure ===
The heart demon retreats into the shadows with a low laugh. You survived, but it remembered your fracture — next time, it will be louder. # speaker: Narrator # side: center # ending: survive
-> END

=== flee ===
You turn your back. Behind you, your teammates' gazes quietly cool. The price of survival is something dearer. # speaker: Narrator # side: center # ending: survive
-> END

// —— Act III exclusive: mirror choice (echoes the Act III opening copy "defeat yourself") ——
=== name_it ===
(I know who you are now. You are not something else — you are the half of me I saved.) # speaker: You # portrait: player # emotion: combat # side: left

* [Accept it, and bring it into the copy]
    ~ setFlag("mirrorAccepted")
    ~ gainAttr("spi", 3)
    -> accept_mirror
* [Deny it, lock it back away]
    ~ setFlag("mirrorDenied")
    -> deny_mirror

=== accept_mirror ===
~ award(0, 1)
You did not defeat it; you merely invited it in through the door. # speaker: Narrator # side: center
The threshold of Act III is right here — those who can defeat themselves were never the ones who deny themselves. # speaker: Narrator # side: center # ending: survive
-> END

=== deny_mirror ===
You press it back into the depths; the sound of the lock clicking shut is crisp and hollow. # speaker: Narrator # side: center
It did not resist — because it knows that next time, without it ever speaking, you will come. # speaker: Narrator # side: center # ending: survive
-> END
