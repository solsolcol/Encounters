# The HUD's code, read (docs/HUD-LAYOUT-PLAN.md §3 B; begun 7 Dec 2026)

His words: "on a code level, is it possible to examine this comprehensively with no stone left unturned?" (R81); "And also
figuring out by reading code too" (R86). This is the record of the reading, kept as it goes: what each rule ASSUMES about
another thing, each lead with its verdict. Every rule has been read once since 24 Dec 2026 (§4).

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

## 3c · Every other rule read one by one: the windows, the panels, the cards, the dials (24 Dec 2026, on build 171's source)

Listed by a script again (`tools/hud/rulelist.py`): the stylesheet holds 2,115 rules; 536 are the play HUD's, read at build 41 and
unchanged since; THE OTHER 1,579 WERE READ HERE, in order, in shell.html's own text, 243 of them written since build 41 (build 172
added none). The same question of each (what other thing's size or place does this number stand for, and what keeps the two
together), and four asked of the whole by script, so that nothing leans on having noticed: is every name in it a thing the page or
the code really has (1,017 names: all but eight, which the code builds from a word, `g-twist`, `r-rare`); is every number it reads
ever set (100: all); is every animation it names there (all); which of the page's things does each state hide, laid out as a
table, things down and states across. Every lead was then taken to the code and refuted if it could be. A MEND NAMED HERE IS A PATCH
TRIED ON A HAND-CHANGED COPY OF BUILD 171, not a build.

| # | lead | verdict |
|---|---|---|
| L20 | `vh` is a share of the LARGEST page a phone's browser would give, its bars away; this page never scrolls, so the bars never go; and 65 lengths in 52 rules are written in it, while everything else (percentages, `position:fixed`, innerHeight, every measure of main.js) is the page that is SEEN. No lab page has bars, so no sweep could show it: the kin of R102 | CONFIRMED for what must stand INSIDE the page (tools/hud/pagebars.mjs gives any check such a page: 56 px of bars as Chrome's, 81 as Safari's on an iPhone, 104 as Samsung Internet's two). "ITEM UNLOCKED": on 384 x 650 its title is off the top and CLOSE is cut in half (17 px), on 390 x 664 6 px at each end, turned sideways 9. An amulet's BIGGER VIEW: 18 px off each end, 9, 17. THE BAG turned sideways (740 x 304): 17 px off each end. A QUICK MOMENT'S RING and its answer (main.js wrote its place in vh): under its thing by 24 to 83 px, right in 6 of 30 readings. MENDED in one place: `--pvh`, a hundredth of the page as it is seen (`1dvh`, or `1vh` in a browser older than the unit), and every height that must fit the page written by it: every one of those cases inside the page, 30 of 30 readings within a pixel (tools/hud/markcheck.mjs). What leans only on another `vh` is left (below) |
| L21 | the drawn phone of a film (`#filmPhone`, episode 4 chapter 1's opening: Pong's message) is 240 px wide at least and 9 by 16.5: 440 px tall, on a page of 340 with a phone turned sideways | CONFIRMED: 50 px of it off the page at the top and as much at the foot on 740 x 340, 68 on 780 x 304, 24 on 852 x 393 (the sender's name and the line he types), and 62 off the top of a small upright iPhone's page (375 x 553). MENDED: never taller than the page it is drawn on, its chat at full size: nothing off any of ten phone pages. SEEN AND LEFT: on a sideways page the Skip button stands over the phone's send arrow and the sound button over its corner, as on the live build |
| L22 | NO STATE OF THE NET WAS A FILM: the black bars, the subtitle over the lower one, the Skip button, the drawn phone, the titles had never been laid out by any check | CONFIRMED as a blind spot. Three states (`film`, `filmPhone`, `filmTitle`), each a small film of the fixture's held still by the engine's own seek, on ten phone pages and three desktop windows: L21, and nothing else |
| L23 | read off the table of states: `.railsHold`, the on-rails game's big round button (z 11), is hidden in eight states and the bag's is not one of them | HALF REFUTED, HALF LARGER THAN THE LEAD. The hold IS taken off the page while the bag is open (the bag counts as a card: `cardup`). But the bag should not open there at all: its button steps aside in that mode and its KEY (I) was never told (main.js invOpen refuses the fight's mode and not the rails). And the same line is missing one function down: `tryLock`, which takes the mouse pointer for a look round, refuses the fight's mode and not the rails, whose every click is aimed. PROVED on build 171 with a real mouse: after "Return to the game" the pointer is taken, and clicks at 300,300, 900,500 and 640,200 were all told as 640,359. MENDED: after the menu each click is told where it was made, and I is refused |
| L24 | the episode card's map of ten episodes is a picture 520 units wide drawn into the card's width | CONFIRMED BY THE NUMBER, listed: its "UNLOCKED" is drawn 5.8 px tall on a 384-wide page and 4.6 on 320 (the check skipped words inside a picture: mended). Its own picture was not looked at that day |
| L25 | the Skip button (its top 57 px over the page's foot) and a film's subtitle (its foot at `12vh + 10px`) meet on a page 340 px tall | REFUTED: 6 px, and they are the subtitle box's own padding, clear of its words |
| L26 | a chapter's own buttons (`.cBtn`) are hidden by a hand-written list of twelve states that has no `retryopen` in it | REFUTED: the retry card is refused outside the fight's mode, and the same list hides them in that |
| L27 | THE NIGHT'S MAP (`#evMap`, episode 5 chapter 5's card: seven rows, the tallest instructions in the game) has rules of its own and no state in the sweep; `briefcheck` says it reads it | CONFIRMED, in the check: two of the chapter's keys it reads the map's words by were renamed two days after it was written; from then on it printed one line, left the map out and answered "all fit" (and it answered success whatever it found). Its reader is a file of its own now (tools/hud/nightmap.mjs), STOPS where a word is missing, and serves the sweep's new state `ev_nightMap_brief` too; `briefcheck` answers failure when a window does not fit. THE MAP ITSELF: whole on every page 640 px tall or more, and on both desktop windows; on 375 x 553, 320 x 568 and 740 x 340 it scrolls, its button out of sight, and says so |
| L28 | words the stylesheet writes itself (L8's and L19's kind): six in all | SOUND: the drawn phone's "Message" (inside its bar), a chapter button's letters where it has no icon (measured to its ring, row 14), a worn amulet's number (L19), the two ticks of the choice and the gallery, and the bag's "!" (6 px outside its button and 1 more at its beat, in a gap of 12) |
| L29 | the banner of a broken amulet (z 11) stands over any window opened in the 3.4 s it is up | AS DESIGNED, and written so in the rule ("Over everything but the splash"): it must be seen |
| L30 | the item's own entrance (`#showcase`), the fight's cut-in (`#cutIn`), the credits roll, the change of chapter's black: laid over the whole page, in no list and no state | LEFT OUT ON PURPOSE, each for its reason: no word and nothing to press in the first two; the roll is out of the game since build 158; the last is a black sheet with one word at `#worldLoad`'s place |
| L31 | a quick moment's answer (`#evQuickFx`: the burst and its word, under a second) | SOUND: it is left where its mark stood, and its word is held on the page (build 171, `--qw`); its place is L20's |
| L32 | small labels: an episode tab's stamp 8.96 px, a worn slot's caption 8.8 on a narrow phone, a rarity 9.3 | KNOWN (HUD plan row 26): the design's own, never drawn more than a tenth smaller |
| L33 | the bag on a page 320 px wide: the figure's column is a fixed 150 px between the two of worn slots | CONFIRMED, by the windows' check the day it stopped being blind sideways: the three columns are 294 px in a box of 272, and all four worn slots are cut 11 px at the window's sides (320 x 553, 320 x 568). MENDED: the figure's column gives up the width (96 to 150 px), the slots never; from 342 px wide on, nothing moves |
| L34 | THE BAG WITH AN ITEM TAPPED was no state of the net: it was read as it opens, with nothing picked, the one moment its words are a line long | CONFIRMED as a blind spot (new variants, each item tapped by the press that shows its words) AND A FAULT BEHIND IT, live since build 38: on a phone turned sideways the words of a tapped item stand in a strip 20 to 102 px tall, CENTRED in it (`.invInfo.has{align-items:center}`), so the item's name and what it does are cut off above and cannot be scrolled to, and the box holds up to 133 px more than it shows with no mark (740 x 340, 780 x 304, 852 x 393). OPEN: HUD plan row 57 says what its mend needs. On nine upright pages, nothing wrong beside L33 with any of the five items read |
| L35 | the mark "more below" on a briefing that scrolls | OPEN, read in the code, and two runs fit it (read while the window comes in, the mark is not at its foot; read after, it is): the window rises 40 px into place and the mark is laid by its foot as it sets out (main.js evWinFit), up to 8 px under the window's own, until he scrolls; every other window is measured where it comes to rest (winHold). The mend is written, NOT TRIED (HUD plan row 58) |
| L36 | the chapters that reach into the page by themselves: at build 41 two (e4c2, e4c4), today five (e5c3, e5c4 and e5c5 too) | READ, all of them, and SOUND: each only READS a box or a class (where the decision's window, the objective, the stats, the hold and the round buttons stand; a mouse or a finger), in the page that is seen; none writes a place or a size |

WHAT WAS LEFT ALONE, AND WHY. The cards' own heights (`88vh`, the menu's, the credits' `86vh`) stay in `vh`: on the one page where that
is more than what is seen (Samsung Internet with both its bars, 663 px on 650) the 13 px are the card's own edge, and counting them
in the page seen would draw every card an eighth smaller on an iPhone, where all of them stand whole today. The black bars, the
subtitle over them and the lights of the unlocked item stay in it too: each leans only on others written the same way.

## 4 · What is read, and what is not yet

Read: the top group's 31 rules; the 33 declarations of §1; the subtitle's fit; the popped words; the 74 writes of §2; the
258 keyframes (by script, for lengths); the placing logic's own code, line by line, after it was written (three changes
came of it). Since 9 Dec 2026 (§3b): the 216 rules of the play HUD that place or size a thing with a number, one
by one. Since 24 Dec 2026 (§3c): THE REST OF IT, 1,579 rules (the windows, the minigames' panels and dials, the cards, the
menus, the bag, the gallery), and the five chapters that read the page by themselves: every rule of the stylesheet has now
been read once for what it assumes. A rule added later is read the day it is written (`tools/hud/rulelist.py ... --rest` lists
them).
