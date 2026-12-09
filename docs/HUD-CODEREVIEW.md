# The HUD's code, read (docs/HUD-LAYOUT-PLAN.md §3 B; begun 7 Dec 2026)

His words: "on a code level, is it possible to examine this comprehensively with no stone left unturned?" (R81); "And also
figuring out by reading code too" (R86). This is the record of the reading, kept as it goes: what each rule ASSUMES about
another thing, each lead with its verdict. It is not finished (§4 says what is read and what is not).

## 1 · Every place where one thing is placed by a number that stands for another thing (the play HUD)

Taken from shell.html by a script (the declarations of the registry's roots whose offset is a sum with a number of 40 px
or more, or that read `--objH` or `--capTop`), then read one by one. 33 declarations. "Mirror" means: a number written
here that is really another thing's size, written a second time.

| thing | rule | what the number stands for | today |
|---|---|---|---|
| the round buttons (menu, bag, torch, eye, a chapter's own) | `top: 14 + 56, 112, 168, 224 (+ 56 per chapter button)` | a button's 46 px and its 10 px gap, counted down the column | MIRROR, safe under the scale (every button follows it together); the eye's row is worked out from which other buttons exist, by four hand-written cases |
| the volume slider | `right: 14 + 56` | the sound button beside it | mirror, same |
| the objective (phones) | `padding-top: 14 + 166` | the stats' height | mirror; the stats and the 166 follow one scale. If the stats ever change height by themselves, this does not follow: the placing logic then moves the objective (it is a row) |
| the objective's box (phones, when a torch, an eye or a chapter button is up) | `max-width: 100vw - 148` | the button column on the right, and the same again on the left to stay centred | mirror, three hand-written cases; under the placing logic the box is narrowed by measure wherever a button really stands at its height |
| the fight's count | `top: 14 + 166 + --objH + 8` | the stats' height (mirror) and the objective's measured height | half mirror, half measured; a row of the placing logic |
| the banner | `padding-top: 14 + 166 + --objH + 12` (with an objective), `clamp(172, 26vh, 212)` (without) | the same | a row of the placing logic |
| the party list | `top: 50% - 96` | half its own height with two tiles | a row of the placing logic |
| the refusal's words in a fight | `bottom: --capTop + 10` (a subtitle up); `bottom: 18 + 240` (phones); `left: (100vw - 176) / 2`, `max-width: 100vw - 188` (with the party list) | the subtitle's measured top; the fight buttons' block; the party tiles' width | a row of the placing logic since build 28 (MY REGRESSION, fault 6: when the subtitle moved to the foot in builds 21 to 26, "just above the subtitle" became "on the second button"; only the fixture's fight has no party list, so no chapter showed it) |
| the subtitle in a fight (not a phone: a desktop, a tablet with a mouse) | `bottom: 18 + 240`; `max-width: 100vw - 420`; `bottom: 39vh + 82` when the call is up | the fight buttons' block and width; where the call stands | MIRRORS, live on a desktop only (on a touch screen the subtitle's own fit places it by measure) |
| the hint | `bottom: --capTop + 6` | the subtitle's measured top | measured |
| the prompt badge | `padding-bottom: --capTop + 14`; `44 + 76 + 12` with a weapon out (phones) | the subtitle's measured top; the weapon cluster's foot, the fire button's height and a gap, all three written again | measured / MIRROR (the next group) |
| the weapon's buttons | `bottom: 18 + 56` (44 on phones) | their own place | their own |
| the loading word | `bottom: max(12vh, env + 64)` | its own place | its own |
| the subtitle's rest | `bottom: max(10vh, env + 72)`, `max(17vh, env + 96)`, `max(10, env + 4, clamp(24, 9vh, 80))` on phones | its own place | its own; mirrored once in main.js (`capSolve`'s B0), in the scale's units since build 28 |
| a round button's unseen pressable box (build 29) | `inset: max((1 - k) * -23px, k * -5px) - 1px` | 23: half the button's own 46 px; 5: half the space between two circles in a column 56 px apart; 1: the button's own border | three mirrors of the column's own numbers (a button's size, the column's pitch, its hairline); the 23 and the 1 are the button's own, the 5 is its neighbour's distance. Right in every layout where the buttons stand 56 px apart (all three); a button placed otherwise (a row across a sideways phone, if one is ever drawn) would need the distance MEASURED: the right column's group |
| the party list's space and its rows' pressable strips (build 29) | `--tpG: max(9px * k, 40px - 42px * k)`; short pages `max(6px * k, 40px - 36px * k)` | 9 and 42: the tall layout's own gap and tile height; 6 and 36: the short layout's | mirrors of the list's own two numbers, each a few lines from its source; they keep a row 40 px tall where the scale would bring two tiles closer. If a tile's height or the gap is ever changed, these follow by hand: listed |

**Verdict.** Every mirror in this table is between two things that follow the SAME scale, so shrinking the HUD cannot pull
any of them apart (tools/hud/scalecheck.mjs: nothing on the HUD stays at full size). They remain mirrors against a change
of ONE thing's own size or words; that is what the placing logic removes, row by row. The ones still standing on a mirror
alone: the round buttons' column (with its four cases for the eye), the volume slider, the prompt badge with a weapon out,
the subtitle in a fight on a desktop.

## 2 · main.js's own writes of place and size (74, counted by pattern and sorted by a script, then read)

| kind | how many | verdict |
|---|---|---|
| a transform (a mark, a popped word, a ring or a hand moved, turned or scaled from a point worked out each frame) | 24 | measured each frame; the thing's SIZE comes from the stylesheet, so it follows the scale |
| a share of its own track, in percent (the three stats' bars, a minigame's bar, a life, the gallery's bar) | 23 | a share of its own box: nothing to mirror |
| a point worked out or measured (a mark's place, the stick under a thumb, the drag ghost, the party's sparks, the merge's rings) | 11 | measured |
| type size (the browser's text zoom divided out, once; the lesson card and a long label stepped down to fit) | 6 | measured |
| the subtitle's fit (`bottom`, `left`, `max-width`) | 5 | measured against a hand-written list of things (`CAP_AVOID`); it is the registry's `own` row; that list is the next to go |
| a canvas sized to what it draws (the picture window, the gallery) | 2 | measured |
| the rest (a bar set full; a minigame's burst put back to its stylesheet place) | 2 | their own |
| a chapter's own button's row (`top: 14 + (168 + 56 n)`) | 1 | MIRROR of the stylesheet's column: written in the scale's units since build 28, so it follows |

## 3 · Leads from the reading, each with its verdict

| # | lead | verdict |
|---|---|---|
| L1 | a length inside `@keyframes` would hold a thing at full size while it animates | CONFIRMED for the calling party tile (`tpCall`, `tpCallNow`: its width in px): rewritten. Every other px in the 258 keyframes is a move or a glow (251 and 77): left as written |
| L2 | a thing drawn with borders would not follow the scale | CONFIRMED (the party tile's arrows, the life bar's and the partner mark's arrows, 84 border declarations over 1.5 px): borders over 1.5 px are rewritten |
| L3 | `--k` as the scale's number would collide | CONFIRMED before it shipped: the focus minigame owns `--k`. The number is `--uk`; the build refuses a page that sets `--u`, `--uk` or `--hudK` itself |
| L4 | a custom property holding a length, declared outside the HUD and read inside it, would be worked out at the wrong scale | REFUTED for today's nine (the cut-in's, the seesaw's, the tug's, the gallery's): each is declared on the element that uses it; none is read by a script as a number |
| L5 | a var() makes a declaration fail later than a plain value would (a browser too old for `min()` keeps the earlier rule when the value is plain, and drops to nothing when it holds a var) | REFUTED for any browser that can run the game: the script itself needs a browser newer than `min`, `max` and `clamp` |
| L6 | sizes remembered from before a resize would make a thing look bigger than it is | CONFIRMED in the placing logic's first cut (the objective gave way to buttons remembered at their old size): the memory is dropped when the page changes |
| L7 | the browser reports an automatic margin differently for the same box | CONFIRMED (three cases in 486): same box to the hundredth of a pixel; counted apart by samestyle, never hidden |

## 3b · The play HUD's rules read one by one (9 Dec 2026, build 41; R97's "finish them", the net's piece B)

Listed by a script, never from memory: every rule of shell.html whose selector names a thing of the play HUD and that
places or sizes something with a number (`tools/hudscan.py shell.html <out.json>`, then filtered by the registry's
roots: 216 rules, 705 lines). Each was read for one question: WHAT OTHER THING'S SIZE OR PLACE DOES THIS NUMBER STAND
FOR, and does anything keep the two together?

| # | lead | verdict |
|---|---|---|
| L8 | the two words under the eye while it asks (`.visionBtn.urge::after`, its words read from two attributes) are a layer the stylesheet generates: in no list, so neither the placing logic (which measures what a button holds) nor the net (which reads what is on the page) can see them | CONFIRMED as a blind spot of both. Made a real piece of the button (`.vAsk`, drawn the same; main.js writes the sheet's words). New states `sightAsk`, `sightAskFull`. The state `sight` never showed them: it holds his sight, and a held eye does not ask |
| L9 | the broken amulet's banner (`#wardBreak`: `top: clamp(92px, 22vh, 190px)`) is drawn at a height written for an empty page, above almost everything (z 11), for 3.4 s whenever a worn amulet's charge runs out, in any chapter from the third on; a HUD root with NO STATE in the sweep | CONFIRMED: see the tracker's AG for what the new states found on the live build. Made a row of the registry (`ward`, top band, after the minigame's words: it gives way to the stats, the objective, the count, her banner, the party list). New states `ward`, `wardFull`, `wardFight` |
| L10 | the number a point of sanity leaves as (`#ticks`: 34 px past the stats' right end, 2.6 rem, 1.5 s) lies over the stats' own numbers and, where the objective stands beside the stats, over its left edge | CONFIRMED BY ITS PICTURE, and mended (HUD plan row 46): floating over the stats it came out of is meant; drawn BEHIND the objective on a phone turned sideways, where of "−12" only "−1" showed, is a fault. Placed as it is thrown, against what the layout has placed (main.js sanityTickPlace). The check could not see it at all (its freeze puts a finished animation at its end, where the number is gone): two states of the net now hold one at its plainest (tick, tickFull). First looked at in pictures of the compact and the full rows, and listed with the pairs that are meant to meet |
| L11 | the loading word (`#worldLoad`) is a HUD root with no state | REFUTED as a play thing: it is shown over the black before a film and on the chapter card, never over play's HUD |
| L12 | `body.tagOn.tagParty #nofire` narrows the refusal's words and steps them left by the party list's width (176 and 188 px, written as numbers) | A REST, kept: the refusal's words are a row, and the placing logic mends whatever the numbers get wrong. A rule for a pair of things all the same: it goes when the foot band learns to step a thing aside |
| L13 | `body.weaponUp #interact` (phones) rests the badge by the weapon row's place and the fire button's size (44 + 76 + 12 px) | A REST: the badge is a row since build 37; all three numbers follow one scale |
| L14 | the subtitle over a fight's call (`bottom: calc(39vh + 82px)`) and in a fight (`max-width: calc(100vw - 420px)`, `+ 240px` on a phone) | RESTS: on a phone the subtitle is fitted by measure; on a desktop it is fitted wherever its rest would lie over something (build 39) |
| L15 | a round button answers a press past its circle, a party tile's row past its tile, and nothing keeps the two reaches apart | CONFIRMED on two page sizes (row 41), and LEFT OPEN: the button has the 1.65 px the two reaches share, so the top tile answers 37.4 and 38.6 px. Two mends were built and taken out by their own measures: the placing logic keeping reaches apart (no room on that page), and the list drawn over the round buttons (the buttons then answered 33 to 37 px on twelve pages) |
| L16 | the party list on a short page rests at `top: 118px`, which is two round buttons and 2 px | A REST: the list is a row; scaled with the buttons it stands 11.6 px under them at 0.75 |
| L17 | the volume slider's place is the sound button's size and gap (`+ 56px`) and nothing keeps it off the stats | CONFIRMED (row 40, every desktop sweep at 500 px wide): a short form taken by meeting |
| L18 | the refusal's words rest 44 px under the page's middle, which is the reticle's half and a gap | SAME SCALE (both are HUD roots): follows |
| L19 | a worn amulet's number is written INSIDE sanity's number (`#vSan[data-arm]::after`, a generated layer again), and in the compact rows each row is a grid of its own: the wider last column moves that row's bar | CONFIRMED on the live build by measure (17 to 28 px out of line on every phone since build 39; HUD plan row 47): a piece of its own beside the number in the compact rows (`#vArm`, a thing that stays in the registry); a check of its own, since nothing lies over anything (tools/hud/barscheck.mjs) |

## 4 · What is read, and what is not yet

Read: the top group's 31 rules; the 33 declarations of §1; the subtitle's fit; the popped words; the 74 writes of §2; the
258 keyframes (by script, for lengths); the placing logic's own code, line by line, after it was written (three changes
came of it). Since 9 Dec 2026 (§3b): the 216 rules of the play HUD that place or size a thing with a number, one
by one. NOT YET: the stylesheet's other 1,650 rules one by one (the windows, the minigames' panels and dials, the cards,
the menus, the bag, the gallery: their behaviour is what the windows' sweeps and the minigame states read, on every
page; their rules have not been read for what each assumes); the two chapters that reach into the page themselves
(e4c2, e4c4).
