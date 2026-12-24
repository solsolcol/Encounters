# The HUD and every screen: examined whole, then made dynamic (plan, 7 Dec 2026)

Status (7 Dec 2026, late): **the net's first tools are built and committed (tools/hud/), the ONE SCALE is built and
proved (§7), the general placing logic is designed (§8).** Where each stands is in §9, kept as the work goes. Read with
docs/V30.0-E5C2-PLAN.md §0 (R81 to R95, his words in full).

## 0 · His words

- R81: "some may have fixed static placements or hard coded placements and sizes and layouts ... with some old fixes
  targeting very specific positions ... if i ever ask for any resizing or movements or layout or button changes, how many
  things will actually break going all the way back to ep1 chp1 ... on a code level, is it possible to examine this
  comprehensively with no stone left unturned?"
- R82: "the UI endgame is to make all ui elements size and layout and placement completely and fully dynamic and
  responsive to all kinds of scenarios with a powerful collision and clipping logic ... regardless of phones, browsers or
  dekstop at all possible kinds of resolutions and aspect ratio, landscape or portrait ... even in the most extreme edge
  case."
- R83 (his Samsung picture): the three stats take too much of a short page, the objective's words are too big, the
  subtitle should have resized itself and its words; "if we were to resize just based on this samsung example, it would
  have screwed up other phone sizes, browsers, and also screw up the desktop layouts too ... if it were truly dynamic in a
  perfect way, this wouldn't have been an issue".
- R84: "It is not that whether it is feasible or not, it is whether doing so will break many things silently until i find
  out by myself."
- R85: "Your automated tests are weak and prone to missing things".
- R86: "You need to figure out better ways that are 100% reliable. And also figuring out by reading code too."
- R87: "Look at how fragile your tests and probes are. And always stuck, reset, or crash through session resets, wasting my
  time".
- R88 (one of my own check pictures, marked): "You dont see this overlap and collision?" (the Pho and Zavier tiles over the
  objective box on a 375 x 553 page: seen by me and not said; the probe measured the subtitle alone).
- R89: "You see again if you had dynamic ui this wouldn't have been an issue, and im not sure your fix is too specific or
  not, which will cause other issues further down the line" (as I began a rule for that one pair: stopped).
- R92 (8 Dec 2026, his tap on the amount of the scale, asked with build 28's before-and-after pictures; the choices were
  "Good as it is", "Smaller still", "A little less", "No shrinking"): "Smaller still" ("About a quarter smaller on that
  squeezed page. More room for the picture, smaller words.").
- R93 (8 Dec 2026, three messages in a row, build 29 live): "Are the mini instructions window and its animations broken?
  Check thoroughly" · "Minigame i mean" · "The minigame illustration animations in its instructions windows".
- R94 (8 Dec 2026, two messages, build 30 in work): "Bow about other custom windows that only appear in very specific
  chapters, such as the monk gallery mode, vhoosing sakyant, choosing amulet, and other such windows? Any that i have
  not thought of or remembered? Check them all thoroughly. It's your job to figure out these things that i may have
  missed" · "How about*". THE WINDOWS' GROUP, asked for by him now: every window listed from the source, each one
  opened on every page size, measured and seen (§8c).
- R95 (8 Dec 2026, his tap, build 31 live; asked with a picture of the Sak Yant window on a 384 x 650 page, the choices
  "Compact cards (Recommended)" and "Keep it as it is now"): "Compact cards (Recommended)" ("On short pages only: each
  card shows its name, RARE and its power, so all three are seen at once. The long description opens for the one you
  tap. Tall phones and desktop keep today's cards. One more build."). §6.1 #22 is his, decided. BUILT AND LIVE,
  build 32 (deploy 6b18225179d62993f04ecdb4): §8c, "THE SHORT FORM"; its seal mended in build 33 (deploy
  6b183507403a8614243bbfea).
- R97 (8 Dec 2026, build 34 live, of my list of what was still not done: the bag on a sideways phone, the gallery's
  small arrows, the Sak Yant list on the two smallest sideways phones, the walk hint over a button on the smallest
  sideways phone): "And for those items and tasks still not done, finish them". Every row of §6.1 still open or
  listed is to be finished, behind the net: §10 is the plan for it.
- R98 (8 Dec 2026, as R97 was being planned): "Is the ui and all hud elements now all completely responsive, dynamic,
  readjusts automatically to all device types, screen sizes, aspect ratios, all resolutions, with the perfect collision
  and overlaps and clipping avoidance logic? With absolutely no issues? With also dynamic font sizes etc?" A question:
  answered by the list, honestly (NOT YET: §10 says what is left and its state as it lands).
- R99 (8 Dec 2026, as the sideways pictures were being read): "Look at how much space the sanity, awareness, wisdom hud
  are taking on such a small layout". Measured on build 35: on a phone turned sideways the three rows are 280 x 150 px
  at full size, 44 % of a 740 x 340 page's height. The stats get a COMPACT form taken by measure, and a short page's
  scale is worked out as an upright page's is: §10.
- R100 (9 Dec 2026, as build 39's sweeps were being read): "I think for all phones across all mobile browsers across all
  mobile OS, can all use the compact version of 'sanity, awareness, wisdom' hud layout across both landscape and
  portrait orientation. Rationale is all phones are space constraint." The stats' short form on every phone, both
  ways up; a desktop as it is.

## 1 · What the source says today (counted by a script from shell.html and main.js, 7 Dec 2026, build 25)

| what | count |
|---|---|
| CSS rules in shell.html (one stylesheet, 256,715 characters) | 1,742, and 262 keyframes |
| rules that pin a thing to the screen (`position:fixed`) | 58, over 62 different things |
| rules that place a thing inside another (`absolute`, `sticky`) | 257 |
| screen-size cases written by hand (`@media`) | 12 kinds: under 640 wide (54 rules), under 700 (47), under 430 (24), under 480 (5), under 500 / 480 / 760 tall (9, 9, 5), touch only (7), narrow shape (2), two others |
| offsets written as plain numbers (`top`, `left`, `bottom`, `right`, `inset`) | 500 |
| places where main.js moves or sizes a thing itself | 83, and 56 different CSS variables it sets |
| chapters that reach into the page themselves | 2 (e4c2, e4c4) |

He is right about what this is: a layout of fixed numbers with a dozen hand-written screen cases laid over it, and
couplings nobody wrote down. Three found in one sitting, each a number that silently assumes another thing's size:
the fight's subtitle and its refusal words both stood "240 px above the foot" because the buttons were that tall when it
was written; the fight's count stands "166 px + the objective's height" under the stats; the prompt badge with a weapon
out is lifted "44 + 76 + 12 px", the fire button's own numbers written again. Change one and the other does not follow.

## 2 · Why my tests have missed things (the record, not an excuse)

1. **They check what their author thought of.** capsizes (R73) read the subtitle against a LIST of things I wrote; a
   thing not on the list was never read. The Samsung page two toolbars made short (R66) was on no list until his video.
2. **They sample.** Eleven screen shapes out of every shape a phone, a tablet, a window and a turned phone can have.
3. **They reach the states I drove to**, not every state the page can be in.
4. **They run in one lab browser** (Chromium) wearing other browsers' names: Samsung's and Safari's own engines, bars,
   fonts and text scaling are not here.
5. **A number passes while the picture is wrong** (the fight button's ring of light crossed the subtitle box in build 25's
   first pictures: every measure said clear, because the ring is not part of the button's box).

So no plan may rest on "my tests passed". §3 is the answer.

## 3 · The method: what replaces foresight

What "100 %" can honestly mean: for the faults that are GEOMETRY (two things meeting, a thing off the screen, words cut
off, a button too small or covered) the game can be made to hold the rule itself, on the player's own device, in every
state, with every word; that is a guarantee by construction, not by test. For TASTE (is it balanced, is it pretty) there
is no 100 %: that stays his eye, on pictures sent to him. Seven pieces, each covering a way the others can fail:

**A · The list comes from the source, never from memory.** A script (tools/hudscan.py) reads shell.html and main.js and
writes out every thing that is placed or sized: its rule, its screen cases, its numbers, the states (body classes) that
change it, the variables it reads. The build fails if a placed thing appears that the layout does not know: a new HUD
element cannot be added without being registered. (Fix the class: v14.1.)

**B · The code is read, every rule of it** (R86; CLAUDE.md's R50 rule, for the whole HUD). Each of the 1,742 rules and 83
writes read for what it ASSUMES about another thing; each lead verified before it is written down, with its verdict
(docs/HUD-CODEREVIEW.md, the shape of docs/V30.0-E5C2-CODEREVIEW.md). From the reading: for every pair of things that
can be on screen together, the screen sizes at which they would meet, worked out from their own numbers.

**C · Enumerated, not sampled.** The page's layout is a function of four things, and each can be listed whole:
- the STATES: every combination of the body classes the stylesheet's own selectors test, set directly on the page (not
  reached by playing), so a state hard to reach in play is still laid out;
- the WORDS: every string the sheet holds for each element (every objective of every chapter, every subtitle line, every
  button's word), run through the element it is drawn in, the longest and shortest and all between;
- the SCREEN: every width from 240 to 1,024 one pixel at a time and stepped beyond to 3,840, every height the same way
  from 240 to 2,160, both turns of a phone, with and without safe-area insets, text enlarged and browser zoom;
- the INPUT kind: touch and mouse.
  This is possible because the HUD does not need the 3D world to lay itself out: a HUD-only page (the real shell and the
  real engine code, no scene) lays out thousands of cases a minute, where a booted chapter gives one a minute.

**D · Two methods that must agree.** B says, from the numbers, at which sizes a pair meets; C measures it. Where the two
disagree, something is not understood, and that is investigated before anything else. Neither is trusted alone.

**E · The HUD's exact pixels, before and after.** On the HUD-only page the picture is still (no world moving behind it),
so it can be compared bit for bit. Before anything changes, every (state, screen) is saved as today's baseline. After each
change every picture is compared: ANY difference is flagged, whether or not anyone thought to look there. Where a change
is meant to leave a screen alone, the proof is zero differing pixels.

**F · The net itself is measured.** Faults are PLANTED on a throwaway copy (a thing moved 20 px, a font enlarged, a string
lengthened, an element hidden, two layers swapped), hundreds of them, one at a time, by a script. The net must flag every
one. The share it catches is its measured strength; under 100 % it is mended before it is relied on (v14.16: prove every
check by breaking what it guards). "Are your tests weak" then has a number.

**G · The layout checks itself on the device, and his phone is the last word.**
- In the game: the layout engine (§4) measures every HUD element really drawn, on the real device, whenever anything
  changes, and holds the rule (nothing meets, nothing off the screen, no words cut); a breach is mended there and then by
  the next step of a fixed order (narrower, smaller, moved, compact form). It does not depend on my lab having that phone.
- `?hud` on the live site: one page he opens on his own phone, in each browser he cares about, once: it runs the whole
  enumeration of C on HIS browser with its real bars, fonts and settings in about a minute and shows one line: all clear,
  or which case failed, with a code he can send. This is the cover for what cannot run here (real Samsung Internet, real
  Safari).

**H · Kept, not done once.** The scan (A) runs in every build; the enumeration (C), the pixel compare (E) and a planted
sample (F) run before every release as one harness (hudtest); a UI ask of his is then proved on every chapter back to
e1c1 by the machine, and he replays nothing.

**I · The tools themselves do not get stuck, and a restart loses nothing** (R87). Today's probes boot a whole chapter in a
browser with no graphics chip: a frame a second, minutes a case, a wait that can hang, and everything gone when the session
restarts. The examination's tools are built the other way:
- they run on the HUD-only page (C): nothing to boot, so nothing to hang on; a case takes seconds;
- every result is written to disk the moment it exists (one line a case); a run cut at any point is started again and
  goes on from the next case, never from the start;
- every case has a hard time limit and is recorded as "did not finish" (and counted as a failure), never waited on;
- the tools, the list of cases and the baseline (as checksums) are committed as they are made, so a new session or a
  replaced machine has them at once; nothing lives only in a session's scratch folder;
- at most two browsers at a time, as now (five made false failures).

What stays uncovered, said plainly: taste; a browser engine neither here nor on his phone (another player's old iPhone);
a HUD element drawn inside the 3D world (marks over a thing in the scene), which is checked in booted chapters, sampled.

## 4 · The endgame layout (R82, R83): one scale, one logic

Today's look is the design; the system only departs from it under pressure.

1. **ONE SCALE.** Every HUD size (words, bars, buttons, gaps, boxes) is today's size times one number, worked out from
   the page as it really is (its real width and height after the browser's bars, the safe areas, the text setting). Where
   everything fits at today's sizes the number is exactly 1 and every pixel is today's (proved by E). Where the page is
   short or narrow (his Samsung example, a phone on its side, a small window) the stats, the objective, the buttons and
   the subtitle all become smaller TOGETHER, in proportion. A button never goes under a finger's size (44 px).
2. **COMPACT FORMS.** Under a set scale a thing changes form instead of shrinking past reading: the three stats to one
   slim row, the objective to one line with its title beside it, a button's word dropped under its icon.
3. **PLACES, NOT COORDINATES.** Each thing declares its place (top-left stack, top-right column, right list, foot's
   right cluster, foot's band, middle), its order in it, and what it may do when squeezed. Things in one place cannot meet
   by construction; places are kept apart by the one logic that already fits the subtitle (measure, then: beside, narrower,
   lifted), now for every thing.
4. **NO NUMBER WRITTEN TWICE.** A thing that must clear another reads where that other really is. The 240s and 166s go.
5. **THE SAME RULES ON A DESKTOP**: the scale and the forms come from the space; touch or mouse only decides the smallest
   button and which controls exist.
6. **THE WINDOWS TOO** (briefings, minigame panels, the gallery, the bag, cards, menus, the title): each fits the page or
   scrolls inside itself; none is ever cut by the screen's edge.

## 5 · Stages (each ends on a checkpoint; each is its own small deploy; Netlify's two-tap rollback behind each)

| stage | what | changes the game? | his part |
|---|---|---|---|
| 1 · EXAMINE | A (the scan), B (the code read whole), C on today's layout, E's baseline, F on the net. Out: the list of every fault that exists TODAY on every chapter and screen, and the map of every coupling | no | read the findings |
| 2 · `?hud` | G's self-test page live | one new page, nothing else | open it once per browser, send the line |
| 3 · THE SCALE | §4.1 and 4.2 for the top of the screen (stats, objective, the top-right buttons) and the subtitle: exactly today's pixels where everything fits, smaller together where it does not | yes, only on squeezed pages | look at his Samsung page |
| 4 · THE PLACES | §4.3 and 4.4, one group at a time: the foot's cluster, the right column and the party list, the prompts and refusals, the minigame panels, the windows | yes, group by group | pictures of each group |
| 5 · THE EXTREMES | 240 px wide, four-to-one wide, a tiny turned phone, 4K, split screen, enlarged text, a fold | yes, only there | none |

Effort, said before the work (CLAUDE.md, v28.0): stage 1 about a day of my work, the machine's sweeps running beside it;
stage 2 an hour or two; stage 3 one to two days; stage 4 three to five days; stage 5 one to two days. The 24 harnesses
and the release order stay as they are throughout.

## 6 · His pick

**7 Dec 2026, after R88 and R89: taken as B.** He refused a fix aimed at one pair and said again that a dynamic UI is the
answer (R82, R83, R89); nothing more is asked of him. The order stands: the net first (stage 1 and 2), then the layout
group by group, THE TOP OF THE SCREEN FIRST (stats, objective, the fight's count, the party tiles), so the collision he
circled is the first thing the general logic mends. No special case is written for it meanwhile. He can stop it at any
checkpoint. FIRST LIVE FAULT ON THE LIST (found by eye in build 26's pictures, not by a probe): on every phone page under
about 742 px tall the party tiles (pinned at the middle of the page's height, less 96 px) stand over the objective box
and its count (pinned under the stats at 14 + 166 px): episode 4 chapter 5's fight, since v28.0.

### 6.1 · The list of faults (every one goes to the layout; none is patched as a pair)

| # | where | what | found by | state |
|---|---|---|---|---|
| 1 | e4c5's fight, every phone page under about 742 px tall | the party tiles over the objective box and its count | his eye (R88); then hudcheck by itself (fixture, 375 x 553 and 384 x 650) | **MENDED, build 28** (146 pages -> 3, all under 500 tall and turned sideways) |
| 2 | every chapter's finished card, phones 390 wide | the red "Sealed" stamp over the last letter of "CASE FILE COMPLETE" | my eye, build 27's card pictures | **MENDED, build 31** (the stamp stands under the label's line on a phone and is kept clear of the round buttons by measure; 264 cases, none met) |
| 3 | the finished card on pages 553 tall (and e3c5 on 672) | the lesson still taller than the card after the words step down: it scrolls, the button under the fold | tools/probes/cardfit.mjs | **MENDED, build 31** (the card is fitted like every window: 264 phone cases all whole on an upright page; on a phone turned sideways it scrolls, with the mark that says so) |
| 4 | wherever the banner is up beside four or more round buttons (the fixture has every button; e2c1 at its start has three and was clear) | the presence banner runs under the right column's lower buttons (the torch, the eye, a chapter's own): 16 to 46 px of a button covered | hudcheck on the fixture | **MENDED, build 28** (279 findings -> 4, on pages 320 to 340 tall) |
| 5 | every chapter | the number that floats up from a stat as it changes ("-3") rises 7 to 10 px past the page's top for a moment | hudcheck (`off #stats`); the element found (`#ticks span`) | as designed (it rises and fades); left |
| 6 | the fight with its ROUND switch (no party list: only the fixture has it) on a phone | the refusal's words ("Not now.") over the second act button: MY REGRESSION of the subtitle's move to the foot (builds 21 to 26): the words stand "just above the subtitle", which used to stand above the buttons | fixturetest (tagHudPhone, tagHudLowPhone), on build 27 | build 28 made the words a row of the placing logic: they stepped aside, but TWO FRAMES LATE (the harness, measuring in the task they go up, stayed red: it was right). **MENDED, build 29**: a thing shown is placed in the same task (§8) |
| 7 | a phone on its side (667 to 932 wide, 340 to 430 tall), every chapter; and a desktop window up to about 1,024 wide | the objective's box over the SANITY row (its number and heartbeat line hidden) | the baseline sweeps (75 phone pages, 84 desktop windows), seen in their pictures | **MENDED, build 28** (the objective stands beside the stats) |
| 8 | a phone on its side with a weapon out | the fire, reload and ammo over the round buttons (the menu, the bag, the torch, the eye) | the baseline sweep, seen in its pictures | **MENDED, build 37** (a weapon's buttons take their row where their column would meet a round button; the round buttons flow into a second column) |
| 9 | a phone on its side, 640 to 667 wide, with the torch, the eye and two chapter buttons | the lowest round button partly below the page's foot | the baseline sweep (`off`) | **MENDED, build 37** (the flow: no round button off the page or under a thing that stays) |
| 10 | the party tiles on a page under 500 tall | each tile 36 px tall: under a finger's size | the baseline sweep (`small`) | **MENDED**: wherever the scale is under 1, build 29; at full size on a short page, build 38 (the tile's row answers a press 3 px past the tile each way: a finger's 40) |
| 11 | several minigames running on a 384 x 650 page | the gate's words panel stands over the WISDOM row, the objective and the torch button; the steady ring crosses its own words | the baseline sweep; both SEEN in its pictures | **MENDED on upright phones, build 30** (a running minigame's words keep their order down the page and rest where the least of them lies over anything; §8b). What is left is 19 and 21 below |
| 12 | a phone on its side with everything up at once (seven buttons, a long objective with its timer, the banner, a subtitle) | the banner, pushed lower, stands over the subtitle | build 28's own sweep, seen in its picture | **MENDED, builds 37 and 38** (the subtitle's list of what to clear is read from the registry; the foot's rows give way only for what lies over them) |
| 13 | a bright room (e2c1) | the stats' pale words are hard to read against a white ceiling | my eye, build 28's picture | his (a look). MENDED, build 40 (R101, his tap "Only the dark edge"): a close dark edge with a soft fall-off behind the three names and their numbers, picked from three strengths over the two brightest ceilings; the compact name's box given room for it (it cut the edge off square) |
| 14 | a chapter's own round button with a five-letter word (SMELL: e4c5, and the fixture) | the word's last letter stands on the button's ring, at EVERY scale (the same at full size) | my eye, build 29's pictures at 1, 0.83, 0.75 and 0.7 | **MENDED, build 38** (the word's width is measured and drawn at the share of its size that stands inside the ring) |
| 15 | every chapter | the red number that floats up from a stat as it falls ("-1") crosses the number of the row under it for a moment, at every scale | my eye, build 29's pictures | as designed (it rises and fades, see 5); listed |
| 16 | the fight's party list on a squeezed page | a tile's small title ("THE FIRST", "GRANDMASTER") is 6.8 px at full size and 5.1 at the floor (0.75): too small to read | measured, build 29 (scratch dbg_hudk) | his (a look): held at its full size while the tile shrinks, it was CUT at three quarters scale ("THE SECON": the desktop sweep, before it went live); it follows its tile again. CLOSED AT HIS WORD (R101's tap, "Only the dark edge"): the title stays as it is |
| 17 | a weapon whose fire button glows (e4c5's fight), phones | the button's ring of light runs a few pixels past the page's right edge, at every scale | my eye, the real fight's pictures of builds 28 and 29 side by side | as designed (a light, not a thing: it fades past the page's edge like any glow) |
| 18 | a fight's own START window (and every briefing) on a phone | the window stands over the stats and the objective (a window is not scaled or placed yet) | my eye, build 29's first picture of the real fight | **MENDED, build 30** (a briefing is a window: fitted to its page, above the round buttons, none shown under it; §8b) |
| 19 | e4c3's lotus (its 244 px dial) on a 384 x 650 page | the dial meets its own words (4,656 px2; 10,784 before build 30): a dial's size is mirrored by numbers in main.js and is not scaled | hudsweep on the chapter's own setup | **MENDED, build 39**: the breath's dial follows the HUD's one scale and is drawn whole on its page (smaller about its middle where its own radius would leave the page: on a 740 x 340 page 196 px, its gold mark was 10 px off the page's foot); with the stat bars compact (R100) and the words free to take the nearest clear place, the lotus and its words stand clear on every upright page of the sweep and on every sideways page a player opens it on |
| 20 | a fight's call coming up on a phone turned sideways | the party list steps once after it is first drawn (two things appear in one task) | tools/hud/hudmotion.mjs, build 30 (1 hop in 219 cases) | not seen since build 37 (hudmotion, 264 cases on build 38's files, 0 hops; 330 cases on build 39's, 0 hops) |
| 21 | a running minigame's words on a squeezed page | they rest 57 px lower than the design: `#event`'s own top padding (166 px) is not scaled; and an objective set under a briefing rests where it was until START on a wide page | read in the code, build 30 | **MENDED, build 39**, by what it does and not by the number: scaling the rest was tried and TAKEN BACK by its own sweep (48 px higher the words counted as above their dial with no room there); the words now take the nearest clear place by measure (row 34), and with the stat bars compact on every phone (R100) no running minigame's words lie over anything on an upright page 360 px wide or more. THE SECOND HALF: an objective set in the task that opens a minigame is placed under the briefing (main.js hudFitTopSig) |
| 22 | the choice of one on a page 780 tall or less (his Samsung page, every iPhone in Safari) | the third Sak Yant is below the fold of its list: readable and MARKED since build 31, but not seen at once | the windows' sweep and its pictures | **mended, build 32** (his tap, R95: "Compact cards"): the window's SHORT FORM, taken by measure (§8c): all three seen at once, the picked card's long words in one box under them; left as before only on the two smallest pages turned sideways (568 x 320, 740 x 340), where its list scrolls and says so |
| 23 | the bag on a phone turned sideways | its slots and items stand in a strip 55 px tall that scrolls (marked since build 31) | my eye, the windows' pictures | **MENDED, build 38** (the bag's wide form: his figure and the worn slots beside the carried slots, the picked item's words and the hint; taken where it shows more slots whole and squeezes none) |
| 24 | the gallery on a phone | its arrows, thumbnails and Next are 27 to 36 px (its dots take a 40 px press since build 31); on a small phone turned sideways its hint lies over its own title for a few seconds | the windows' sweep (`small`, `meet`) | **MENDED, build 38** (a press within a finger's reach of a small button is that button's; the hint and the title no longer on the page together; two columns on every page wider than tall, its foot on one line) |
| 25 | the selector's, the credits', the bag's and the item view's Close | 32 to 34 px tall (80 px wide) | the windows' sweep (`small`) | **MENDED, build 38** (the same reach: a tap 3 px above Close closed the bag on the live site) |
| 26 | the episode card | its "CHAPTER 1" labels are 8.3 px by design, 7.6 where the card is drawn at 0.92 | the windows' sweep (`tiny`) | **MENDED, build 38** (each label 9 px or more, the stop's own no longer drawn smaller with its card) |
| 27 | a minigame's instructions on a phone turned sideways | the two longest (e4c4's) are drawn at 10.6 px: their fit's floor (0.55) is older than the windows' readable-size floor | briefcheck, build 30 | **MENDED, build 38** (never under its words' readable size; a wide form, its empty lines out, then a scroll with the mark: 48 texts on 9 pages all fit, the smallest words 13 px on a page turned sideways) |
| 28 | the decision on a phone turned sideways or a desktop window about 1,024 wide or less | the objective sprang back across the SANITY row for as long as a question was up (every state but play put the HUD back to its rest) | my eye, the windows' pictures of a sideways phone; in the game since build 28 | **MENDED, build 31** (the HUD stays placed under a decision) |
| 29 | the title screen on a phone turned sideways, and on a short upright page | START GAME cut off at the page's foot with everything under it out of reach; Credits cut off on 553-tall pages | the windows' sweep, once the title was added to it | **MENDED, build 31** (its card scrolls and is fitted; its logo no taller than two fifths of a sideways page) |
| 31 | a run's first seconds on the smallest page turned sideways (568 x 320), a chapter with three buttons of its own | the walk hint lies over the third of them until it goes | hudsweep on builds 33 and 34 (their runs read that state first, in a run's first seconds, while the hint is up) | **MENDED, builds 37 and 38** (the hint is a row of the foot band; it gives way only for what lies over it) |
| 32 | the decision on a page wider than 640 where the objective stands beside the stats (a phone turned sideways) | the sheet's head stops under the objective and lies over the stats' last row (WISDOM half covered on 740 x 340 and 852 x 393; 720 px2 with the short stats, 5,524 before) | hudsweep (`#stats | #decide div.panel`), seen in its picture | **MENDED, build 38** (`underIf`: the sheet stands under the stats too where it then still shows everything; its short form two by two with its head beside the question; every chapter's sheet clear of the stats on 844 x 390 and 740 x 340) |
| 33 | a fight's call with a subtitle up in a desktop window of 640 x 480 | the fight's count meets the subtitle (156 px2) | the desktop sweep of build 36 (NEW there: the window is drawn at 0.75 since the short page's reference was turned; before, the subtitle lay over the objective, 19,908 px2) | listed (a desktop's subtitle is not fitted by measure: R67 kept the desktop as it was) |
| 30 | the decision in a desktop window about 800 wide | the bag's "Inventory" key label lay on Step back | the windows' desktop sweep (`under`) | **MENDED, build 31** (a window keeps clear of the round buttons and their labels) |
| 34 | a running minigame on a phone turned sideways, and on a page 553 px tall | its words lay over its dial: 65,000 to 124,000 px2 a sideways page in every running minigame, and on the two 553-tall pages in ten of them; the order rule ("between its neighbours, by its middle") left them there with the page's left and right, or the strip under the dial, standing empty | hudsweep's minigame states (build 38: 472,523 px2 over ten phone pages) | **MENDED, build 39**: nothing over anything comes before the order: the nearest clear place, in its own column past a neighbour or beside whatever is placed (main.js hudFitRight). The same sweep on build 39: 17,281 px2 before the lotus was fitted to its page, no case worse than build 38. What is left is rows 35 to 37 |
| 35 | the smallest phone turned sideways (568 x 320) | e5c1's circle: its words still touch the stats' corner and its dial (no place on the page holds a 240 x 78 box clear of a 141 px dial, the stats and the objective); the gate likewise (no chapter opens a gate) | the minigame states run on that page for the first time (build 39) | MENDED, build 41, by the words' own SHORT FORM (the registry row's `short`; shell.html `.evpanel.terse`; main.js hudFitRead): their title left out where the full words, placed as well as the page allows, would still lie over something by the layout's own boxes; laid and solved again in the same task; never for a minigame played in a window (the sequence, the pairs, the heartbeat dim the page and stand over the HUD as every window does: hudFitWindow); nothing carried over from one minigame or page to the next. Taken in 8 of 588 minigame cases (14 phone pages): the seven with a fault a player could see and two hands-on cases the layout's own count already called "still meeting" (375 x 553, 412 x 785). WHAT IS LEFT of this row: the hands-on dial's own pulse touches its words at the pulse's widest on 740 x 340 and 780 x 304 (20 to 152 px2): row 49 |
| 36 | a page 320 px wide | the words of two minigames touch the torch button's edge (4 and 8 px2) | hudsweep, build 39 | the twist's and circle's words: MENDED, build 41, by the short form of row 35 (8 px2 to nothing). The seesaw's level line still crosses the torch button's edge by 2 px on the smallest page turned sideways (4 px2, 568 x 320): MENDED, build 47: the seesaw is drawn clear of what stands beside it as it rests (main.js evSeesawFit: its level line and its ends' rings held clear of everything the subtitle keeps clear of, the plank narrower by exactly what it lacks, never wider). A first cut that kept its whole SWING clear drew the plank a third narrower on a phone turned sideways (320 of 480 px at 740 x 340) for a tip that lasts an instant: refused by its own sweep |
| 37 | the phone turned DURING a running minigame | a dial's size is remembered at its largest for 3 s (it breathes), so the words are placed for the size it had on the old page and step to their place 3 s after the turn; a ring sized from the page as it opens (the steady's) keeps the old page's size | read from the sweep's own method (it opened every minigame on a tall page and then resized: tools/hud/hudsweep.mjs FRESH=1 opens it on the page it is read on) | MENDED, build 41: for seven tenths of a second after the page changes size a remembered size is only the size now (main.js HUD_FIT_SETTLE, the subtitle's CAP_SETTLE), and the steady ring is sized again from the new page. Measured by a probe of its own (four minigames turned both ways, read on every drawn frame): the words at their rest 60 to 205 ms after the turn on every one (on build 40 the lotus's stood 3,162 ms over its dial, 16,229 px2); back upright the full words return |
| 38 | the look target of a "look at it" minigame | its ring can show itself under the minigame's words before he turns to it (it follows a place in the 3D picture and crosses the page as he looks) | hudsweep (`#evDot`, build 38: 1,748 px2 on a 384 x 650 page) | classed as a thing of the 3D picture (the registry's `world`): the words do not chase a target that moves with his own look. The chapter places what he must find; v18.0's rule (a panel never covers what it asks him to watch) is the chapter's to keep |
| 39 | the compact stat bars (R100) | the heartbeat line beside SANITY has only the room the name leaves: 27 to 38 px wide on a phone, where the full form gave it about 110 | seen in the first pictures of R100 | CLOSED AT HIS WORD (R101's tap, "Only the dark edge"): the heartbeat line stays as it is |
| 40 | a desktop window 500 px wide | the volume slider lies over the stats' right end (748 px2) | the desktop sweep (every build) | MENDED, build 41: the slider's short form (half its travel), taken where its full form would meet the stats (the registry's `forms`, `meets`); gone in all 24 cases of the desktop sweep, every wider window to the pixel as it was |
| 41 | the fight's party list on a phone turned sideways under 780 px wide | the top tile answers 37.4 px on a 568 x 320 page and 38.6 on 780 x 304, where a finger wants 40: the list rests 11.6 px under the menu button, whose own reach takes the 1.65 px the two share (measured to a sixteenth of a pixel by a probe of its own, build 41) | hudsweep (`small`), every build since 38 | OPEN. Two mends were built and TAKEN OUT in build 41 before anything went live: the placing logic taught each thing's reach (no room on that page: the fight's buttons stand 6 px under the list; and it moved the list 5 px on two wider pages for nothing); the list drawn one level over the round buttons (the tile then answered 39.94, and the menu button, under the list's own pieces, 33 to 37 on twelve pages: worse). The column is 2 px short: the only donor is the round buttons' own reach. KEPT AT THE PAGE'S LIMIT (build 47): on a page 320 px tall the half-way law (a press area reaches half-way to its neighbour) and the scale's floor (0.75, his) leave the list 2 px short of 40 a tile; the top tile answers 37.4 px tall across its whole width (about 150 px). Nothing is changed for it; it is written down |
| 42 | EVERY SAMSUNG PHONE (Chromium on a Samsung touchscreen: Samsung Internet, Chrome, Edge) | the phone was drawn as a desktop: the tall stat rows, the desktop's big subtitle across the middle. The game's one phone test asked "no hover and a coarse pointer", and a Samsung touchscreen says a finger can hover; live since build 21 for the subtitle and build 39 for the stat rows | HIS SCREENSHOT (R102); no sweep could see it: every lab phone answers as an honest phone does | MENDED, build 40: the test is the pointer alone (main.js touchFirst, PHONE_Q; the same words on shell.html's phone block), a net under it for a mobile browser wrong about its pointer too (touchNetSync), ?diag's "Phone test" row; proved by tools/hud/phonetest.mjs (the answers a real device gives, through Blink's own settings), kept as the harness's fifth check. HIS OWN LOOK on the real phone still asked |
| 43 | the net itself: the refusal's words (`#nofire`) in the sweep | they are read while their own timer runs: on the page after the one that raised them they are still up in one run and gone in the next (two cases of the desktop sweep of build 40, with the machine busy beside it) | hudreport's UNEXPLAINED, build 40, read case by case | MENDED in the probe, build 41: from the moment a state raises them they are held up until the state is left (states.mjs NOFIRE_ARM), and new baselines of the live build were taken with them held (456 phone, 288 desktop, 588 minigame cases): with them read on every page, no new fault on the live build |
| 44 | THE BROKEN AMULET'S BANNER (`#wardBreak`: up three and a half seconds whenever a worn amulet's protection runs out, any chapter from the third on) | drawn at a height written for a page with nothing else on it: over the objective on most phones (4,472 px2 on 320 x 553, 2,324 on 390 x 844), over her banner (up to 14,936 px2 on 844 x 390), over the stats' corner on every page turned sideways, over a fight's count | READING THE STYLESHEET RULE BY RULE (docs/HUD-CODEREVIEW.md section 3b, L9): a HUD root with no state in the net; no sweep had ever shown it | MENDED, build 41: a row of the registry (top band). Two things of the logic with it, for every row: A THING THAT DOES NOT NARROW IS NOT HELD BY A STRETCH NARROWER THAN ITSELF (it goes on down, as where there is no stretch at all: on a 360 px page the banner was placed or not by one pixel of a tile's breathing), and a row may say how far down it may go (`limit`: the banner 0.92 of the page, so it finds its place under her banner on a phone turned sideways). 57 phone cases and 36 desktop cases of three new states: nothing over anything |
| 45 | THE EYE'S BUTTON WHILE IT ASKS (it beats from 0.9 to 1.32 of its size, the word OPEN or CLOSE under it) | (a) its word was a layer the stylesheet generated, in no list: nothing kept clear of it and no check could see it; (b) its press layer beat with it: 36 px at the small end on a small phone, and at the large end it took 7 px of the torch's and the sound button's own (37 and 36 px), where a finger wants 40; (c) the button "had moved" at every reading, so the whole HUD was solved again eight times a second for as long as it asked, and on a narrow desktop window the objective stepped down a moment after it was drawn | the same reading (L8) and two new states of the net (sightAsk, sightAskFull) | MENDED, build 41: the word is a real piece of the button (`.vAsk`); the press layer is scaled the other way on the same clock (what he presses stays the size it rests at); a thing that beats for ever is measured before its beat begins and judged at the largest of the beat from the first instant (main.js hudFitRect, hudFitBeat). LEFT: row 48 |
| 46 | THE NUMBER A POINT OF SANITY LEAVES AS (the red "−12") | on a phone turned sideways it was drawn behind the objective, which stands 7 px from the stats: of "−12" only "−1" showed; and it was the full form's size beside the compact rows, two and a half times a row | SEEN IN A PICTURE taken for another question (build 40) | MENDED, build 41: as it is thrown it is asked against everything the layout has placed (main.js sanityTickPlace: where its rest lies over something it stands under the stats' box, and where that is taken too, left of the stats' numbers over the ends of their bars), by where its animation really shows it; and in the compact rows it keeps its proportion to the number it came out of (2rem). Two new states of the net (tick, tickFull), entered on the page they are read on |
| 47 | A WORN AMULET'S NUMBER in the compact stat rows ("+15" after sanity's number) | it made that row's last column 17 to 28 px wider, and sanity's bar began and ended that much left of the other two: every phone since build 39 | read in the stylesheet (L19), then measured on the live build | MENDED, build 41: in the compact rows the number is a piece of its own beside sanity's number (`#vArm`, in the registry's list of things that stay), taking no room in the row. A FIRST MEND WAS REFUSED BY ITS OWN PICTURE: all three rows given the widest last column put the bars on one line, a fifth shorter, and cut AWARENESS to "AWARENE..." on a 360 px page. A check of its own, since nothing lies over anything in this fault: tools/hud/barscheck.mjs, the harness's sixth |
| 48 | the eye's word under a weapon's buttons | with a torch, two chapter buttons, the eye asking AND a weapon out, the eye is the sixth round button and its word runs under the weapon's row or column: 236 to 304 px2 on 640 x 360, 667 x 375, 1,024 x 640 and 1,600 x 500 | the new states (sightAskFull); on the live build the same, unseen (the word was in no list) | GUARDED, build 47: no chapter has that set (e4c4, the one with a weapon and the eye, has no button of its own), and chaptertest now fails any chapter that would (a weapon, the eye, a torch and two buttons of its own), proved by a planted chapter: the flow is mended before such a chapter can go live. A round button gives way only for what lies over its own circle, by build 38's rule |
| 49 | the hands-on dial's pulse and its words | at the pulse's widest the ring reaches 7 to 12 px into the words on 740 x 340 and 780 x 304 (20 to 152 px2): the layout knows a dial's largest only once a beat has passed | hudsweep at the pulse's middle, builds 39 to 41 | KEPT AT THE PAGE'S LIMIT (build 47). The ring that "pulses" is the hands-on dial's FINGER, circling on the guide ring and reaching 13 px outside it; it was in no list. The mend was built (each dial's finger a thing that stays, judged over its whole circle from the first instant, as the round buttons are since build 41) and TAKEN OUT by its own sweep: on the two pages where the fault is (740 x 340, 780 x 304) no place holds the words whole clear of the finger's circle, and with it counted the words stepped onto the stats (880 px2), where they had only touched the circle's edge; everywhere else they already stand clear of it. There the finger passes under the words' edge for an instant once a turn |
| 50 | the subtitle beside the broken amulet's banner | on a phone turned sideways with her banner and a two-line objective up, the banner takes the middle under hers and the subtitle takes a narrow stretch in the corner for the three and a half seconds (four short lines) | seen in the banner's own picture, build 41 | listed (nothing lies over anything; on the live build the banner lay over hers) |
| 51 | the layout's own count against the check | in a fight on a phone turned sideways the game says "1 still meeting" (the party list's box over a fight button's box, 443 to 1,265 px2) where nothing drawn meets: the boxes of round and slanted things overlap at their empty corners | the game's own account, which since build 41 names what lies over what (`over`), read beside the check | listed (the count is stricter than the eye; the mend is shapes, not boxes) |
| 52 | the net itself: the sequence's panel in the sweep | read while its own line of words changes: 242 or 245 px tall on the same page from run to run, on the live build as on the new one | hudreport's UNEXPLAINED, build 41 (two cases a run, never the same two) | MENDED in the probe, 24 Dec 2026: the state holds the sequence at one moment (0.9 s a step), and a second state (`ev_sequenceSaid_run`) reads it with its line of words up; both the same on thirteen pages |
| 53 | EVERY PHONE WHOSE BROWSER KEEPS ITS BARS (not his Samsung after a tap: the game asks for the whole screen) | what is written in `vh` is a share of a larger page than the one seen: an item unlocked loses its title and half its Close button (17 px at each end on 384 x 650), an amulet's bigger view 18 px at each end, the bag turned sideways 17, and a quick moment's ring stands 24 to 83 px under its thing | READING THE STYLESHEET (docs/HUD-CODEREVIEW.md section 3c, L20), then measured on pages with bars (tools/hud/pagebars.mjs, BARS=) | MENDED in the patch of 24 Dec 2026 (`--pvh`, the page as it is seen; the ring's place in the page's own pixels) |
| 54 | episode 4 chapter 1's opening on a phone turned sideways, and on a 375 x 553 page | the drawn phone is taller than the page: 24 to 68 px cut at the top and the foot (62 at the top of the upright one) | L21; the sweep's new film states | MENDED in the patch: never taller than its page |
| 55 | a desktop, episode 5 chapter 4's on-rails game | closing the pause menu takes the mouse pointer, and every click then lands on one spot; the key I opens the bag over the game | L23, then a real mouse on build 171 | MENDED in the patch (main.js tryLock, invOpen: the rails beside the fight's mode); two checks of the engine test hold it (railsMouseFree, railsBagShut) |
| 56 | the bag on a page 320 px wide | the four worn slots cut 11 px at the window's sides | the windows' check, the day it stopped being blind sideways | MENDED in the patch: the figure's column gives way |
| 57 | THE BAG ON A PHONE TURNED SIDEWAYS, WITH AN ITEM TAPPED | the item's words stand in a strip 20 to 102 px tall, centred, so its name and what it does are cut off above where no scrolling reaches, and nothing says there is more (up to 133 px) | the windows' sweep, the day the bag was read with an item tapped (L34); seen in its picture | WAS OPEN, live from build 38 to 175. What it needs: the words begin at the top of their box (`align-items:flex-start` in the wide form); the box in the bag's row of `winfit` (`inner`), marked as one that scrolls by design (`--winOwn`), its mark read again as an item is tapped; and more room on a page 304 tall, where it is one line high. MENDED in build 176 (24 Dec 2026): all of it; the hint gives the words its line while they are up |
| 58 | a briefing that scrolls (the night's map on 375 x 553, 320 x 568, 740 x 340) | its "more below" mark is laid up to 8 px under the window's foot until he scrolls | briefcheck, reading the map while it comes in (L35) | OPEN: written (main.js evWinFit measured under winHold, as every other window), NOT TRIED |
| 59 | the episode card's map of ten episodes | its letters are drawn 5.8 px tall on a 384-wide page | the windows' check, once it read words inside a picture (L24) | listed (a look: larger letters need a taller picture) |

The options as they were put:

- **A · Stage 1 and 2 only**: everything examined, the net built, his phone's self-test live; then only the real faults it
  finds are fixed where they are. Lowest risk; the layout stays a layout of fixed numbers.
- **B · All five stages** (recommended): A first, then the layout made dynamic behind the net, a group at a time.
- **C · Nothing structural**: each case fixed as he reports it, as now.

Stage 1 is the same under A and B, and is his R81 and R86 ask as it stands: it is begun without waiting (it changes
nothing in the game); the stages that change the game wait on his word.

## 7 · The one scale, as built (stage 3)

**What it is.** shell.html stays written in plain px and rem: THE DESIGN AT FULL SIZE. At build time
`tools/hud/unitize.py` rewrites every length in the stylesheet (2,349 of them, in 49 properties) to follow two custom
properties: `46px` becomes `calc(46 * var(--u))`, `1.02rem` becomes `calc(1.02rem * var(--uk))`. `:root` sets them to
`1px` and `1`, so everywhere the page is exactly as written. The PLAY HUD's own roots (29 selectors, `HUD_ROOTS`: the
stats, the objective, the banner, the subtitle, the hint and prompts, every round button, the weapon's and the fight's
buttons, the party list, the marks) read them from ONE number main.js sets on `<html>`: `--hudK`.

**The number** (main.js `hudScaleSet`), from the page as it really is, never from a phone's name: the stylesheet's own
screen cases draw three layouts, each drawn for a smallest page: a short page (under 500 tall: 568 x 340), a narrow page
(under 640 wide: 360 x 780), any other (700 x 560). On a page at least that big `--hudK` is not set at all and every
pixel is as it always was. On a smaller page THE HUD GIVES UP ROOM FASTER THAN THE PAGE LOSES IT: for each part in a
hundred the page falls short of that size (the smaller of width and height), the HUD is `HUD_GIVE` (1.5) parts in a
hundred smaller, never under `HUD_KMIN` (0.75). Which layout a page gets is asked of the stylesheet's own two questions
(`matchMedia`), not written again.

**THE AMOUNT IS HIS (R92, 8 Dec 2026).** Build 28 drew the HUD at the page's own share (a give of 1, floor 0.8): his
Samsung page with both its bars (384 x 650) at 0.83. Shown that beside the layout before it, his tap was "Smaller
still" ("About a quarter smaller on that squeezed page"). Since build 29:

| page | build 28 | build 29 |
|---|---|---|
| 384 x 650 (Samsung Internet, both bars) | 0.83 | **0.75** |
| 384 x 704 (Chrome, its bar showing) | 0.90 | 0.85 |
| 375 x 553 (a small phone) | 0.80 | 0.75 (the floor) |
| 360 x 740 | 0.95 | 0.92 |
| 360 x 780 and bigger; a phone at full screen | 1 | 1 |
| a phone on its side, 568 x 320 | 0.94 | 0.91 |
| a desktop window of 700 x 560 or more | 1 | 1 |

**THE FLOOR IS A FINGER'S, NOT A TASTE: 0.75**, which is also exactly his page's scale. Under it something a finger
presses falls under 40 px (the net's own `small` limit): the weapon's reload button is 54 px at full size, 40.5 at
0.75, 38.9 at 0.72. The first two cuts of build 29 had floors of 0.7 and 0.72; the sweep of each refused it (`small` on
three to five buttons on every page under 630 tall). What a finger presses at 0.75: a round button 42 px (the distance
to its neighbour), the reload button 40.5, fire 61.5, a fight button 45 and 60, a party tile's row 40.

The words at the floor (measured on the game's own page, scratch dbg_hudk): the objective's label 8.6 px, its own words
11.3, the subtitle 12.7, the stats' names 12.2, a fight button's word 8.9, a party tile's name 9.4; the tile's small
title is 5.1 (6.8 at full size: the smallest words of the HUD at any scale; fault 16).

**Not rewritten:** hairlines (1.5px and under), shadows, glows, filters, letter-spacing, gradients, a move inside an
animation (so no animation the phone's compositor runs is touched). Rewritten after the checks found them standing at
full size beside shrunken things: borders over 1.5px (the party tile's arrows are drawn with borders), a WIDTH inside
an animation (the calling tile's).

**One scale, not two.** The first cut kept a second, gentler scale for things a finger presses. Dropped: a number that
mirrors another thing's size (the objective "148 px" clear of the buttons) stays true only while both follow the same
scale. At 0.8 a round button is 37 px on a 45 px pitch.

**Windows** (briefings, cards, the bag, menus, the title) are not scaled: each joins the roots when its own states are in
the sweep (stage 4). Proved untouched by claim (2) below.

**The proofs** (each a committed tool; each fails its run):

| tool | what it proves | how it is itself proved |
|---|---|---|
| `unitize.py` (in the build) | undoing the rewrite gives shell.html back to the byte; the page does not already use `--u`, `--uk`, `--hudK` | the build stops |
| `samedecl.mjs` | EVERY rewritten declaration (994 distinct, 1,926 in all) computes the same as the one written, asked of the browser itself; none refused. Needs no game state; runs in any browser (it is the `?hud` page's first test on his phone) | `PLANT=1` spoils one in 23 (a wrong number, an unreadable unit): 43 of 43 caught, none reported that was not spoiled |
| `samestyle.mjs` | the WHOLE page (every element, hidden windows too: about 1,200 elements x 480 properties, their `::before` and `::after`, their boxes) laid under the stylesheet as rewritten and as written, at the same instant: (1) where the scale is 1, nothing differs; (2) where it is under 1, only elements inside the scaled roots differ | (1) and (2) are each other's control: the same reading finds 160 to 206 differing elements at 0.83, all inside the roots |
| `scalecheck.mjs` | everything DRAWN on the HUD followed the scale (2,911 things over 54 states read at 1 and at 0.8): none stayed the same size | it found the arrows and (by reading) the calling tile before they were fixed |
| `hudsweep.mjs` + `hudreport.py --vs` | every thing against every other, every state, every page size, new build against today's: what is gone, what is NEW (a regression until explained), what is still there | planted faults: to come (§3 F) |

**What the scale does not mend** (the general logic's work, §8): on a page too short even at 0.8; the banner under the
right-hand buttons (every page); a phone on its side (the objective over the stats, the weapon's buttons over the round
ones).

**The amount is a taste, and his**: put to him as taps with before and after pictures of his Samsung page (8 Dec 2026);
his tap, R92: "Smaller still". Built as above (build 29).

## 8 · The general placing logic, as designed and as built for its first group (stage 4)

**BUILT (7 Dec 2026, main.js `hudFit`, src/hudlayout.json): the top of the screen and the fight's party list, and the
refusal's words.** Rows, in order: the objective, the fight's count, the banner (each `top`), the party list (`right`),
the subtitle (`own`: placed by its own fit, and from its row on a placed thing), the refusal's words (`foot`: the top
band's rule read upside down). What it settled as it was built, each from a picture or from reading its own code:
- a thing keeps to the free stretch that holds ITS OWN MIDDLE, or goes down; it never jumps sideways across another
  (the first cut took the widest stretch anywhere, and the count sprang to the screen's left edge);
- the least change: a thing that fits whole about its own middle only goes down; the stretch is laid on it only where
  it must be narrower or step aside;
- the clear space kept round a thing follows the HUD's scale, as the stylesheet's own gaps do (at 0.8, two things the
  design rests 10 px apart are 8 px apart, and still apart);
- what was remembered of a thing's size is forgotten when the page changes (a button measured at another scale);
- a thing found somewhere other than where the last solve left it has been moved by something else, and is solved for
  again (the objective's height reaches the count's own rule a frame late);
- WHAT A FINGER CAN PRESS NEVER SHRINKS: a round button drawn smaller by the scale keeps its 46 px pressable area
  (an unseen box grown by exactly what the drawing lost; nothing added at full size); the check measures what a press
  really reaches, not the drawn box.
  BUILD 29, three corrections of that, each found by the sweep of its own build at the smaller scale:
  (1) NEVER PAST HALF-WAY TO A NEIGHBOUR: two full areas 56 px apart overlap once the scale is under 0.82, and the
  button drawn under both its neighbours (the bag) kept only what was left between them (38 px at 0.75). Each area now
  grows by what the drawing lost or by half the space between two circles, whichever is less: every button keeps the
  smaller of 46 px and the distance to the next one. (2) MEASURED FROM THE BUTTON'S OWN EDGE: an inset is counted from
  inside the button's 1 px border, so the area was 2 px smaller than meant (build 28's "46" was 44; measured in
  quarter pixels, scratch dbg_press). (3) THE PARTY LIST'S ROWS TILE THE LIST (each reaches half the space to the
  next), and the space between tiles stops shrinking where the rows would come closer than 40 px, in the tall layout
  and in the short one from each one's own two numbers (`--tpG`). The numbers these rules mirror (56 and 46; 42 and 9;
  36 and 6) are in docs/HUD-CODEREVIEW.md's list; pressable neighbours found BY MEASURE (a registry row per group) is
  the right column's group's work.

**One registry.** `src/hudlayout.json`: every top-level thing of the page in one table, each with its kind: `fixed`
(stays where the hand expects: the stats, the round buttons, the foot's buttons, the stick), `fit` (gives way: the
objective, the count, the banner, the party list, the subtitle, the refusal, the hint, the prompts), `world` (follows a
place in the 3D picture), `effect`, `film`, `window`. The build reads the scaled roots from it, main.js its `fit` rows,
the sweep its `world` rows: no list is written twice. The sweep fails on a thing it finds that no row names, so a new
HUD element cannot go unregistered.

**One rule: each thing gives way to everything placed before it, by measure.** In the table's order, each `fit` thing is
first measured where today's stylesheet rests it. Clear of everything already placed, it stays exactly there (today's
pixels: no variable is set). Not clear, it gives in its own declared way:
- a thing of the TOP BAND (the objective, the count, the banner): the free stretch across the page at its height is
  found from what is already placed; it is centred in that stretch and wraps inside it; if the stretch is too narrow to
  read, it goes DOWN to just under what blocks it, and tries again;
- the PARTY LIST (the right edge, middle): the free stretch up and down its column is found; it moves to the nearest
  place that holds it;
- the subtitle keeps its own fit (the same idea, built first for R73: it joins the table as it is).
A give is a custom property on the thing's own layer (`--fitT`, `--fitL`, `--fitR`), read by its own rule with today's
expression as the fallback. No rule names another thing. A pair that meets is never mended as a pair.

**Why it cannot go round in circles:** one pass, in order; a thing depends only on those before it.

**When it runs:** when what is on screen changes (the page's size, the scale, which things are shown, their words), read
every 120 ms from the things' own boxes; a breathing button is kept clear at the largest it has been (as the subtitle's
fit already does).

**PLACED BEFORE IT IS FIRST DRAWN (build 29).** Build 28 read on the frame's clock, woken by the body's classes only. A
thing shown by ITS OWN class, under an entry animation that begins at nothing, was "not there" when asked (its opacity
0), so it was placed only after a frame of it had been drawn: the refusal's words stood two frames over the fight's
second button, then jumped aside (fixturetest's tagHudPhone and tagHudLowPhone, which measure in the very task the words
go up, stayed red on build 28: the harness was right). Two changes, both general:
- a change of the body's classes, or of a row's own (its host or its box: watched from the first reading that finds
  them), is READ IN THE SAME TASK, before the browser draws the frame (`hudFit.mo`, `hudFitNow`); the watcher is told
  of every write to `class`, so each is compared with the class the thing last had and an unchanged one costs nothing;
- a thing that is laid out and visible, and at nothing only under an animation or transition OF ITS OWN that is running
  and will end, counts as shown (`hudFitSeen`); a thing at nothing by its resting style does not, nor one under an
  animation that never ends.
The thing is measured where its entry animation has it at that instant (the refusal's words: 7 px low and 6 % small), so
its place settles by a few pixels as the animation ends: inside the animation's own movement. Measured (scratch
dbg_nofire, 390 x 844): at the instant the words go up they are clear of the second button by 9 px.

**The same proofs:** samestyle's claim (1) holds wherever nothing collides at rest (no variable set); the sweep against
the baseline shows each fault gone and none new; `hudreport.py` is the list.

## 8b · The minigames' group: their instructions (windows) and their running words (stage 4, second group)

**R93 first (8 Dec 2026): "Are the mini instructions window and its animations broken? Check thoroughly ... The minigame
illustration animations in its instructions windows".** Checked on the live build (29) against the build before any HUD
work (27), by three tools written for it and committed:
- `tools/hud/democheck.mjs` + `democmp.py`: every looping picture the page can draw (the 22 classes shell.html styles
  on `#evDemo`, read from the source), opened in a real briefing, every animation frozen at the same seven moments,
  every element measured (box, opacity, transform, colour) and the window photographed, at 384 x 650 and 390 x 844.
  Build 27 against build 29: 308 frozen moments, NOTHING of any picture differs, by number or by pixel.
- by reading the stylesheet: of the 71 animations the pictures use, the build rewrote lengths inside 2 (`dfill`, `dhold`:
  an animated width); both still animate (seen); 34 move by fixed pixels inside a transform, which the build never
  touches.
- each of the 22 seen by me, five moments each, drawn at three device pixels a point: all draw and move as designed.
- `tools/hud/briefcheck.mjs`: every chapter's own instructions (48 texts in 23 chapters, read from the chapter files) in
  the window on seven page sizes: 336 windows, build 27 against 29: none differs.
**So the HUD work broke nothing there. What the check found, all older than the HUD work:**
1. on a phone turned sideways (740 x 340) EVERY instructions window is taller than the page (344 to 470 px on 340):
   the title cut off above, START at the very foot, and for the longest words 10 px past it;
2. on the smallest upright phone (320 x 568) the longest instructions (e4c4's) are cut 14 px at each end;
3. the torch's round button is drawn OVER the window's top corner on every phone (a minigame hides the other round
   buttons; the torch's own show rule outweighs that one);
4. one picture drew badly: `guard` (e4c4, since v27.0): its "wave" was a 10 px ring grown twenty-two times, line and
   all: a band 28 px thick, half the window wide, swelling over the title and the words.
What a real Samsung Internet or Safari does with them cannot be run here: asked of him as a screenshot if he saw one.

**As built (build 30).**
- A BRIEFING IS A WINDOW (`src/hudlayout.json` `windows`): never scaled with the HUD; at full size wherever it fits
  its page; where it does not, its lengths follow its own number `--winK`, worked out by main.js `evWinFit` from its
  MEASURED height (no page size named), never under 0.55; its looping picture keeps its full size (`unscaled`). It
  stands above the round buttons (`#event.brief{z-index:10}`). Result (briefcheck): 336 windows, all fit; 285 exactly
  as on the live build; the 51 that changed are the ones that did not fit.
- `guard`'s wave is drawn at its full size and grown up to it (its line never thicker than written), inside its own
  picture.
- A RUNNING minigame's words (`#event:not(.brief) .evpanel`) follow the HUD's scale and are a row of the placing
  logic (band `slide`: up or down their own column to the nearest clear place); the dials are things that stay
  (`#evSteady`, `#evCraft`, `#evYield`, `#evBreath`, `#evGate`, `#evSurface`). The logic no longer stands down while a
  minigame runs; under a briefing it HOLDS (nothing solved, nothing put back), so nothing jumps as the window opens.
  The dials themselves are NOT scaled: their sizes are mirrored by numbers in main.js (a ring's radius, a drag's
  length), and a dial drawn smaller than the one the code plays would be a broken minigame.

## 8c · The windows: every one the game can open, checked and fitted (stage 4, third group)

**R94 (8 Dec 2026): "How about other custom windows that only appear in very specific chapters, such as the monk gallery
mode, vhoosing sakyant, choosing amulet, and other such windows? Any that i have not thought of or remembered? Check them
all thoroughly. It's your job to figure out these things that i may have missed".**

**THE LIST, taken from the source by a script, never from memory** (`tools/hud/winlist.py`: the page's top-level
things parsed from shell.html, the engine's screen states, the play kit's verbs and which chapter calls each). Twenty
windows: the title screen; the pause menu; the chapters' selector and its "start this chapter?" question; the
new-game question; the credits; the chapter card; the decision (and the decision with its countdown: e2c4, e2c5,
e4c3, e5c2); the outcome card; the finished-chapter card; the episode card; the run lost; the fight lost (e4c5's
"begin again"); the bag and its bigger view of one item; the Item Unlocked splash; a picture looked at (e4c4's old
photograph); the choice of one (e3c1's three Sak Yant, e4c1's three pieces for the shop); the gallery of old masters
(e3c3); a minigame's instructions (§8b). Also on the page, with no words or buttons of their own to check: the
showcase (e4c4's amulet in its burst of light), the ledger (a kit verb no chapter calls), the phone drawn in a film
(e5c2: a film's picture, not a window), the ?diag box.

**THE NET FOR THEM** (committed the day written):
- `tools/hud/wincheck.js`: one window read on the page it is open on, with no list of what a window holds: words or a
  button off the page, cut by a box that hides its overflow, covered, drawn over one another; a button only scrolling
  reaches; a box that scrolls with nothing to say so; a button under a finger's size (its unseen pressable area
  counted); its smallest letters, the smallest letters of a SENTENCE, how far it is drawn smaller.
- `tools/hud/winsweep.mjs`: every window opened on the fixture's page by the engine's own verbs, AS A PLAYER REACHES IT
  (the selector through the pause menu), with EVERY CHAPTER'S OWN WORDS laid in it (all 22 questions and their 88
  answers, the 88 outcomes and their teachings, the 22 lessons, the 22 chapter cards, every item, the five masters, the
  four episodes with ranks laid in), on twelve phone pages (320 x 553 to 430 x 932, three of them turned sideways) and
  five desktop windows: about 2,500 phone cases. A card is read once it has finished coming in.
- `tools/hud/winreport.py`: a sweep read window by window, and against a sweep of the build before (gone, NEW, still
  there); a sentence drawn smaller than before and under 11 px counts as NEW.

**WHAT THE CHECK FOUND ON THE LIVE BUILD (30). None of it new: each is as old as its window.** Of 2,496 phone cases,
1,345 had something wrong: 170 of 208 on a small phone turned sideways, 100 of 208 on his Samsung page (384 x 650),
48 of 208 on a tall phone (390 x 844: the finished card's stamp, and the chapters' list scrolling with nothing to
say so), 9 of 208 on the tallest (430 x 932: the stamp).
1. THE CHOICE OF ONE (the Sak Yant, the shop's piece): on a page 780 tall or less the list holds more than it shows
   and nothing says so; on his Samsung page (384 x 650) the third Sak Yant is wholly out of sight.
2. THE DECISION: the sheet rose to "84 px" from the top, the foot of the ONE round button there was when that was
   written; there are three, and on a short page the bag's button lay on Step back. On short and sideways pages an
   answer was under the fold of a sheet nobody knows scrolls.
3. THE OUTCOME CARD: Continue under the fold on short and sideways pages; its words ran under the round buttons.
4. THE FINISHED CARD: the red Sealed stamp over the last letters of CASE FILE COMPLETE on every phone (§6.1 #2); the
   lesson taller than the card on short pages, Continue under the fold (#3).
5. THE EPISODE CARD: its head 15 px above the top of a 384 x 650 page, where no scrolling goes; its fifth chapter's
   tile cut at the card's edge on every phone 390 wide or less; Continue under the fold.
6. THE ITEM'S BIGGER VIEW: "Drag to turn it" cut off on short pages; "Close" and its cross on two lines beside a
   long name.
7. THE BAG AND THE CHAPTERS' LIST scroll on short pages with nothing to say so (a row cut in half was the only sign).
8. THE GALLERY: sound, but its photo dots are 12 px across.
9. THE TITLE SCREEN: its card could not scroll. On a phone turned sideways START GAME was cut off at the page's foot
   (8 px of it showing on a 740 x 340 page) with Episodes, the controls and Credits under it and no way to reach
   them; on a short upright page (375 x 553, 320 x 553) Credits and the build's number were cut off.
10. THE RUN LOST: its red Lost stamp and its words under the round buttons that stay over its corner; Retry under
    the fold on short and sideways pages.
Clean on every page: the pause menu, the new-game question, the credits, the chapter card, Item Unlocked, the
picture, the fight lost.

**ONE RULE, as built (build 31; main.js `winFitOne`, the registry's `windows` and `winfit`):**
- A WINDOW IS AT FULL SIZE WHEREVER IT HOLDS EVERYTHING ON ITS PAGE. Where it does not, it is drawn smaller by exactly
  what it takes (its own number, `--winK`, from its measured height), BUT NEVER SO SMALL THAT ITS WORDS STOP BEING
  READABLE: never under three quarters (the HUD's floor, a finger's), no sentence under 11 px, no label under 9, and
  letters the design itself sets smaller than that never more than a tenth smaller. Where that is not enough IT SCROLLS
  AND SAYS SO: a mark (a fade and a chevron) at the foot of whatever really scrolls, a list inside it, the window or
  its layer, laid there by measure, gone once the end has been reached.
- UNDER WHAT STAYS ACROSS THE TOP, CLEAR OF WHAT STAYS OVER A CORNER (`under`, `clear`): the decision stops under the
  objective and keeps clear of the round buttons below them or beside them, whichever leaves it more room by the two
  areas measured (below on an upright phone; beside, drawn narrower, on one turned sideways). `beside`: a card's own
  pieces that would run under the round buttons are drawn shorter by the width measured.
- A window is fitted for where it comes to REST (its own animations that end are put at their end for the measure), in
  the task that shows it, when the page changes, when its fonts land and when its words are laid (the outcome card
  keeps room for its whole teaching before a letter is typed).
- `only: "cue"`: a window that is a list (the bag's grid, the chapters) is given the mark and nothing else.
- Beside the rule: the episode card's five tiles share the card's width; the finished card's stamp stands under its
  label on a phone; the item view's picture gives up height so its words fit; the title screen's card scrolls and is
  fitted like the rest, and its logo is no taller than two fifths of a page far wider than tall; what a finger
  presses in the decision and on the title keeps 40 px however small it is drawn; the gallery's dots take a press
  40 px tall.
- And one of the HUD's own: THE DECISION IS PLAY'S HUD WITH A SHEET OVER ITS FOOT, so the HUD stays placed under it
  (until now every state but play put each thing back to its rest: on a wide page the objective sprang back across the
  SANITY row for as long as a question was up; in the game since build 28).

**MY OWN THREE WRONG TURNS ON THE WAY, each caught before it went anywhere (said, as his rule on what is seen asks):**
1. One floor for every window (0.6): the three Sak Yant all stood on his page, in letters 8.5 px tall. The check
   passed it (nothing was cut or covered); seen in the first full-size picture. Hence the readable-size floor, and the
   check now records the smallest sentence and counts one drawn smaller than before, under 11 px, as a fault.
2. The mark hung on a box that does not scroll (the episode card hides what overflows it: its turning rays): it lay
   across the card's own Continue. Hence: only what really scrolls is given one.
3. "Every button in a fitted window keeps 40 px": a least height written on a column's piece takes away the one a
   column gives by itself, and the three Sak Yant cards were squeezed over one another. Caught by the sweep that
   followed (28 cases of words over words). Hence the two buttons are named one by one.

**THE SHORT FORM (build 32; his tap, R95, "Compact cards": "On short pages only: each card shows its name, RARE and
its power, so all three are seen at once. The long description opens for the one you tap. Tall phones and desktop
keep today's cards.").** A window's row in `winfit` may name `compact`: the part of it that takes the place of what
its short form leaves out. The fit starts every time from the FULL form; where that, drawn as small as its words
allow, still holds more than its page shows, the short form is tried (`.winCompact`, drawn by the stylesheet), and
KEPT ONLY IF IT SHOWS MORE OF THE WINDOW'S CARDS WHOLE AT ONCE than the full form did (counted: each card's foot
against its list's); else the window stays as it was. Never by a page's size. For the choice of one: each card a row
(drawing, name, rarity after the name as the next word on its line, power); the picked card's long words in ONE box
under the cards, which holds every description in its one cell (only the picked one seen), so it has the height of
the longest from the first moment and NOTHING MOVES WHEN A CARD IS TAPPED (two quick taps on a card confirm it: a
card that moved under the finger could have confirmed its neighbour). Until one is picked the box says "Pick one to
read about it." (`choose.read`, the one new line of words). Where the page cannot give the box its whole height it
keeps what there is (three lines at the least) and scrolls inside, with the mark, drawn low over a box that short.
A plain pick (a weekday and its colour) carries no long words and has no short form. THE FIRST CUT kept the short
form only where no list scrolled in it: the two smallest upright pages fell back to the full cards for want of 2
and 36 px, with 287 and 462 px of cards out of sight. Hence the count of what is seen whole, and the form drawn
close. BY THE SWEEP: the Sak Yant's list scrolls in 8 of 48 phone cases (36 on build 31), the shop's in 4 (20);
on 390 x 844 and up, and on every desktop window from 800 x 600, the full cards as before.

**A WINDOW ON ITS WAY OUT IS LEFT AS IT STANDS (build 33).** The first real Confirm on the live build 32 showed the
mark that says "more below" lit across the foot of the card being sealed: the choice of one seals before it goes, its
layer's change of class fitted it again with every animation at its end, and the seal's unseen rings, three times
their size there, made its list "hold more than it showed". A row's `still` names the classes that mean its window is
leaving; while one stands the window is not fitted and its marks are off. No sweep had pressed Confirm: a window
leaving is a state of its own. THE NET FOR IT: `falsecue` in wincheck.js (a mark is true only where words or a button
end more than 8 px below the foot of the box under it), read in every window from now on; and
`tools/hud/sealcheck.mjs`, which confirms every card of both choices on every page and reads the window while it
seals (build 32: 9 of 18 lit; build 33: 72 of 72 clean, each answered with the card picked).

**THE MARK NEEDS SOMETHING UNDER IT (build 34).** `falsecue`, the first time it read every window (build 33's own
sweep), found the episode card on a 384 x 650 page with its mark lit and the mark's fade across CONTINUE, every word
and the button in sight: what was "out of sight" was the air at the card's foot (the layer's padding, the card's own
padding and edge). Mine since build 31, which asked the question of the box's whole scroll length. winMoreSet takes
that air off first. The check itself was wrong 49 times in that reading (the bag's mark, lit and covered under the
item's bigger view inside the bag's own layer) and is narrower for it: a window's marks are those laid over a box
of its own, and what a box holds out of sight is read by the things in it (words, buttons, pictures), never by its
scroll length.

**WHAT IS LEFT, said plainly (also §6.1):** on the two smallest pages turned sideways (568 x 320, 740 x 340) the Sak
Yant's list still scrolls (marked): too short for a row of anything; with the sideways layouts to come. The
bag on a phone turned sideways has a strip 55 px tall for its slots and items (old; it needs a sideways layout of its
own). The gallery's arrows, thumbnails and Next are 27 to 36 px on a phone (old). The Close buttons of the selector,
the credits and the bag are 32 to 34 px tall (old; 80 px wide). A real Samsung Internet or Safari cannot be run here.

## 9 · Where it stands (kept as the work goes)

| piece | state |
|---|---|
| A · the list from the source | `tools/hudscan.py` (first cut: the counts of §1); the page's 60 top-level things listed from shell.html; the registry (§8) to come |
| B · the code read | the top group's 31 rules, the subtitle's fit, the popped words, main.js's 74 own writes of place and size: read. Build 41: the play HUD's 216 rules read one by one (docs/HUD-CODEREVIEW.md section 3b, leads L8 to L18): it found the broken amulet's banner (§6.1 row 44), the eye's word and press layer (45) and the amulet's number (47), none of which any sweep had shown. The windows', the minigame panels' and the cards' rules: READ, 24 Dec 2026, all 1,579 (section 3c, L20 to L36): rows 53 to 59 |
| C · enumerated | `hudsweep.mjs`: 61 game states (every HUD verb, every minigame's briefing and run, the chapters' own minigame setups, the decision) x 106 phone pages and 12 desktop windows; repeatable (the ghost stood down, moving parts held at two moments); resumable; a hard limit a case. WINDOWS: `winsweep.mjs` (§8c): all twenty, every chapter's own words in each (2,496 phone cases, 624 desktop). `briefcheck.mjs`: every chapter's own instructions. Every OTHER string of the sheet through its element (the HUD's own words): not yet |
| D · two methods agree | samedecl (from the rules) and samestyle (measured) agree on the rewrite. For collisions, since build 39: tools/hud/hudagree.py reads the game's own count of things still meeting beside the check's findings, case by case (it found the game counting near misses on fourteen pages; 11 sideways fight cases still disagree, listed) |
| E · pixels before and after | computed style and boxes of every element (stronger than pixels for this change). THE PIXEL BASELINE IS CLOSED (24 Dec 2026), by its own numbers. First run (build 41): two runs of ONE build differed in 35 of 64 cases. With everything that moves held (every animation, every number the game counts, the 3D picture taken out) two runs still differ in 47 of 70, by up to 2,943 px a case and up to 253 of 255 in a pixel: the same letters laid down a fraction of a pixel apart (the objective's line, one case looked at four times its size). Blurred by 2 px, 23 of the 70 still differ, and by then a real change of a colour or a shadow is hidden too. IN ITS PLACE, exact: `VS=<the other build> tools/hud/samestyle.mjs` lays the page, at one instant, under both builds' stylesheets and compares every property of every element: nothing is drawn and nothing moves between the two readings, so it has no noise at all. Its first use, the patch of 24 Dec against build 171: 71 cases on phone and desktop pages; what differs is the drawn phone, the bag, an item's bigger view (put back since) and, on a phone, the worn slots' grid, and nothing else. It does not see what the code draws or a change of the markup: the boxes do (hudreport.py --vs) |
| F · the net measured | samedecl's planted faults: 43 of 43. The sweep's own: tools/hud/hudplant.mjs, sixteen faults on two pages: 27 of 32 on its first run (a hole in the check, mended), 32 of 32 since (build 39's files). The windows' check: tools/hud/winplant.mjs, 24 Dec 2026: 38 OF 38 CAUGHT (eleven kinds, 6 with nothing to lay them on). Its first run (build 41): 24 of 34, 10 missed in three kinds, and ONE OF THE THREE WAS THE CHECK GONE BLIND: whatever lay past a window's SIDE was taken for something scrolling reaches, though these windows scroll only downward (mended: it found row 56 the same day); the other two were plants that were no fault as laid. As written then: a button pushed off the page's right edge is reported, but as out of sight (`fold`), not `off` (caught under another name: the plant's expectation is to widen); a button drawn 28 px across is not `small` in a window, where a press within a finger's reach of a small button is that button's (main.js pressAt: by design, so the plant is no fault as laid); and the false "more below" mark was caught in the menu and NOT in the decision's window (a blind spot or a plant that did not lay there: to read). Before it (it found by itself: his circled collision, my refusal regression's kin, the banner under buttons, every landscape fault, and four faults of the new logic before it shipped) |
| G · on his device | /hud.html live (the rewrite, asked of his own browser); ?diag shows the placing logic's own count of things still meeting and what a reading costs on that device |
| H · kept as a harness | 24 Dec 2026: a film's states and the night's map in its sweep, a seventh check (the windows' planted faults) and, with the patch, an eighth (three pages with a browser's bars): each part run by itself, THE HARNESS NOT YET RUN WHOLE WITH THEM. hudtest.mjs (`node runtests.mjs hud`, group release): the planted faults, the rewrite, every HUD state on four pages, nothing moving after it is drawn; since build 41 a sixth: the compact rows' three bars on one line with a worn amulet's number up (tools/hud/barscheck.mjs: a fault of alignment, which no check of what lies over what can see), and the phone test gives the page eleven kinds of device (R103, R104). Since build 40 a fifth: a phone is a phone whatever it says about hovering (tools/hud/phonetest.mjs: the one check that does not run on an honest lab phone) |
| I · robust tools | all of tools/hud committed the day written; one line a case as it comes; resumable; hard limits |
| THE NET'S KNOWN BLIND SPOTS | (1) a thing WHOLLY off the page is not reported by hudcheck, only one that sticks out (found build 29: the eye button, 23 px under the foot of a 568 x 320 page in build 28, was in no list until the smaller scale brought 1 px of it back); to mend with the right column's group, when the baseline is taken again. (2) `small` reads what a press reaches in whole pixels from the thing's middle: exact to 1 px. (3) transient states: read by `hudmotion.mjs` since build 30 (every placed thing on every drawn frame) for every state of the sweep; a window's own coming-in is read once it has finished. (4) A CHECK THAT FINDS NOTHING CUT OR COVERED PASSES A WINDOW DRAWN TOO SMALL TO READ (found build 31, in a picture): wincheck now records the smallest sentence, and winreport counts one drawn smaller than before and under 11 px. (5) wincheck stages a window's words on the fixture's page: a window whose LAYOUT depends on what a chapter's own code does around it (the HUD a chapter leaves up, a model that loads late) is read only as far as the fixture has it; the chapter card is read beside the three buttons the game leaves up. (6) samedecl's planted faults: 43 of 43 on build 31; 42 of 43 on build 30 (a clamp()'s bound no tested size brings into play). (7) a real Samsung Internet or Safari cannot be run here: /hud.html on his phone. (8) A PAGE WITH A BROWSER'S BARS (24 Dec 2026): every lab page is all page, so `vh` and the page seen were the same number in every sweep: BARS=<px> on any of them now (tools/hud/pagebars.mjs). (9) a case that runs out of time on a busy box was a fault: it is looked at once more at the end of the run, with three times the time (the eleven that made the harness red on build 171 are clean asked again by themselves) |
| the one scale (§7) | LIVE, build 28 (deploy 6b1733376c1ef922bbb667a0); ITS AMOUNT HIS since build 29 (R92, deploy 6b177e3079a73e7fb5fd03bf): a give of 1.5, floor 0.75 |
| the placing logic (§8) | LIVE for its first group, build 28: the objective, the count, the banner, the party list, the refusal's words; the subtitle as its own row. Build 30: a running minigame's words are rows, a dial a thing that stays; it holds under a briefing. Build 31: it stays at work under a decision. NEXT groups: the foot (the weapon's buttons against the round ones, the prompts, the hint), the right column (the eye's four hand-written cases, a seventh button past the page's foot), both of them on a phone turned sideways; the subtitle's own list from the registry |
| the windows' fit (§8b, §8c) | LIVE: a minigame's instructions, build 30 (deploy 6b17a4fc2fd77c76cb712785); every other window that holds words, build 31 (deploy 6b17d30bc2b23ceda86e3045). Build 32 (deploy 6b18225179d62993f04ecdb4): the choice of one in its short form where the full cards do not fit (his tap, R95), and a window fitted again when the objective above it changes height. Build 33 (deploy 6b183507403a8614243bbfea): a window that is leaving is left as it stands (build 32's mark over the card being sealed). Build 34 (deploy 6b1848dbab362fbb2321bfd3): the mark needs something under it (the episode card's, lit over CONTINUE on a 384 x 650 page since build 31). Left, each in §6.1: the bag on a phone turned sideways, the gallery's small controls, `evWinFit` under the same readable-size floor |
| `?hud` on his phone | LIVE as /hud.html: every rewritten length asked of his own browser; the layout check on the device itself is the game's own count (`still meeting`, on ?diag) |

## 10 · R97 to R99: the rest of it (8 Dec 2026; kept as the work goes)

His words: R97 "And for those items and tasks still not done, finish them"; R98 "Is the ui and all hud elements now
all completely responsive, dynamic ... With absolutely no issues? With also dynamic font sizes etc?" (answered: not
yet; this section is what is left); R99 "Look at how much space the sanity, awareness, wisdom hud are taking on such a
small layout".

**What the pictures of build 35 on seven pages turned sideways showed** (568 x 320 to 932 x 430; every HUD state,
each picture read full size; tools/hud/hudsweep.mjs SHOTS=all):
- the three stat rows, 280 x 150 px at full size, are 44 % of a 740 x 340 page's height; on 568 x 320 the objective,
  with no room beside them, lay across the middle of the picture;
- a weapon's buttons stand in the desktop's COLUMN on a page over 640 wide: ammo, reload and FIRE lie over the menu,
  the bag, the torch and the eye; on 568 x 320 (the phone's row) FIRE lies over the eye and the refusal's words over
  the ammo;
- the banner at the foot of 568 x 320 runs under two chapter buttons and over the subtitle;
- the decision's sheet shows no answer at all on 568 x 320 and lies over the WISDOM row on 740 x 340;
- with seven round buttons the lowest is wholly below the foot of a 740 x 340 page, and the check did not say so (its
  blind spot: a thing wholly off the page).

**The groups, in order. Each is built behind the net (a sweep of the build before as its baseline), its pictures read
full size, and goes live in a batch; R99 goes live alone, first.**

| group | what | state |
|---|---|---|
| G0 (R99) | THE STATS' SHORT FORM, by measure (the registry's `forms`; main.js hudFormsRead; shell.html `#stats.tight`): one line a row, taken where the full form would reach past three tenths of the page's height. `--statsRest`: what rests under the stats on a narrow page reads where they really end. THE SHORT PAGE'S SCALE: its reference page is the narrow page's, turned (780 x 360), so a phone is drawn at the same scale whichever way it is held | built; proofs below; live as build 36 |
| G1 | THE RIGHT EDGE ON A SHORT PAGE: a weapon's buttons take their ROW where their column would meet the round buttons (a form taken by `meets`); the round buttons FLOW (a column that wraps to a second column where its own runs out of room: band `flow`), so none is ever off the page or under another thing that stays. §6.1 #8, #9, #17 | built: build 37 (deploy 6b188d608159372dfb8e78a6); #8, #9 mended; #17 as designed (a light has no edge) |
| G2 | THE FOOT: the banner, the hint, the prompts and the refusal's words give way to what stays at the foot (the weapon's row, a chapter's buttons) by the foot band; the subtitle's own list of things to clear (`CAP_AVOID`) read from the registry. §6.1 #12, #31 | built: builds 37 and 38 (the foot's three rows give way only for what lies over them: `touch`; the subtitle's list from the registry); #12, #31 mended |
| G3 | THE WINDOWS' LEFTOVERS: the decision's sheet over the stats' last row on a wide page (new row 32) and with no answer in sight on the smallest; the bag on a phone turned sideways (#23); the gallery's arrows, thumbnails and Next (#24) and its three old `meet` cases; the Close buttons (#25); the episode card's labels (#26); a minigame's instructions under the windows' readable floor (#27); the Sak Yant's list on the two smallest pages turned sideways | built: build 38 (deploy 6b18af0a97a98d77061364ad): #23, #24, #25, #26, #27, #32 mended; the Sak Yant's three cards whole from 640 x 360 up, the full form with its mark on 568 x 320 |
| G4 | SMALL THINGS: a chapter button's five-letter word on its ring (#14); the party tile's small title (#16); the lotus dial unscaled (#19); the party list's hop on a call (#20); `#event`'s unscaled top padding (#21); the party tiles 36 px at full size on a short page (#10) | **built, builds 38 and 39**: #14 and #10 in build 38; #19 and #21 in build 39 (their rows say how); #20 not seen since build 37; #16 is his |
| G5 | THE NET: hudcheck's blind spot (a thing wholly off the page); `small` read in whole pixels (it reads 38 for a row of exactly 40); more pages turned sideways in the grid (a browser's bar over a sideways page: 780 x 304); the sweep's own planted faults (§9 F); the sweep kept as a harness (§9 H) | **built, build 39**: the check repaired by what its planted faults showed (32 of 32 caught on build 39's files); `small` read to a sixteenth of a pixel; 780 x 304 in the grid; hudplant.mjs, hudagree.py, wordsweep.mjs, hudtest.mjs; FRESH=1 (a state opened on the page it is read on) |
| G6 (R100) | THE STAT BARS COMPACT ON EVERY PHONE, upright and sideways (the registry's `phone`; main.js hudPhone), their three bars one width down the rows in a box of any width (`even`, hudFormEven) | **built, build 39** |
| G8 (R102, R101) | A PHONE IS TOLD BY ITS POINTER, never by whether it says it can hover (row 42): one answer, touchFirst(), for the subtitle's fit and the stat rows' phone form, the stylesheet's phone block on the same words, a net under it; the stat words' dark edge (row 13) | BUILT AND LIVE, build 40 (deploy `6b191a87bcc1b2984c017182`): docs/V30.0-E5C2-BUILD.md AF1 to AF7 |
| G7 | A RUNNING MINIGAME'S WORDS TAKE THE NEAREST CLEAR PLACE (row 34); a briefing that stands low under the HUD or an ordinary one (`lowUnder`, `lowOver`); a small phone turned sideways rests its objective beside the stats (568 x 320, 640 x 360) | **built, build 39** |
| G9 (R97's leftovers) | THE LAST OPEN ROWS, AND WHAT READING THE STYLESHEET RULE BY RULE FOUND: a running minigame's words in a short form (rows 35, 36); the phone turned during a minigame (37); the desktop's volume slider beside the stats (40); the refusal's words held up in the sweep (43); the broken amulet's banner a row (44); the eye's button while it asks (45); the number a point of sanity leaves as (46); a worn amulet's number in the compact rows (47) | **built, build 41**: docs/V30.0-E5C2-BUILD.md AG1 to AG12. Rows 41, 48, 49 and the hairs of 36 stay open, each with its reason |
| G10 (R103, R104) | THE PHONE TEST'S NET TAKES THE BROWSER AT ITS WORD AND A FINGER AT ITS TOUCH; A BROWSER'S BRAND NEVER MEANS A PHONE (Samsung's own page on its browser's name: the word "SamsungBrowser" is also on Windows PCs, DeX desks and televisions) | **built, build 41**: AG13, AG14; tools/hud/phonetest.mjs gives the page eleven kinds of device, four of them Samsung's browser as its own page says it names itself |

**G0 as built (build 36).**
- `forms` in src/hudlayout.json: `{ host: "#stats", cls: "tight", tall: 0.3, rest: "--statsRest", air: 30 }`.
  hudFormsRead lays the FULL form, measures its foot, and sets the class in the same task (nothing of the asking is
  drawn); read again only when the page changes (its size, its fonts). An upright phone's rows end 17 to 23 % down its
  page, a desktop window's 21 to 25 %: neither ever takes the short form. A page under 500 px tall does.
- The short form: the mark, the name, (beside SANITY its heartbeat, in the room the name leaves), the bar, the number,
  on one line; the bar is 42 % of the row and the number keeps three figures' width, so every bar starts and ends on
  the same line down the three rows. 76 px of rows in place of 134.
- Five rests on a narrow page mirrored the stats' height as "166px" (the objective, the banner under it, the fight's
  count, a running minigame's words, the surface's gauge), and the banner's rest on a wide page as "172px". Each now
  reads `var(--statsRest,166px)`: unset with the full form (every pixel as it was), written from the stats' real foot
  while the short form is on.
- HUD_REF.short 568 x 340 -> 780 x 360. The give (1.5) and the floor (0.75) are his and are not touched. What it
  changes: a short page under 780 wide or 360 tall is drawn smaller than before (740 x 340: 1 -> 0.92; 667 x 375:
  1 -> 0.78; 640 x 360 and 568 x 320: 0.75); a phone of 780 x 360 and up turned sideways is at full size, as before.
- PROOFS: samedecl 1,015 distinct rewritten declarations, 0 different, phone and desktop. At boot on three sideways
  pages the stats are drawn in the short form from their first frame (every frame read), and the form follows a turn
  of the phone both ways (scratch dbgform.mjs). The sweep, 19 states x 12 phone pages against build 34's (the same
  HUD as build 35's): the nine UPRIGHT pages the same to the pixel in 170 of 171 cases (the one that differs is a
  refusal's passing words caught by the baseline's reading and not by this one); the three sideways pages differ
  where the game says why (57 cases); faults GONE 11, NEW kinds 0, still there 7 (G1, G3, G5 above).
- AFTER IT WENT LIVE, on the released bytes (rel-b36): THE DESKTOP SWEEP against build 35's, 19 states on 12 windows:
  189 cases the same to the pixel; 38 differ where the game says why (the two short windows, 640 x 480 and
  1,600 x 500: another scale or the short form); 1 the refusal's passing words again. Faults GONE 8 (all in the
  640 x 480 window); NEW 1, there too: the fight's count meets the subtitle by 156 px2 while a call is up (a
  desktop's subtitle is not fitted by measure: §6.1 row 33).
- SEEN IN ITS PICTURES AND LEFT FOR ITS GROUP: on 568 x 320 the objective rests under the short stats (the narrow
  page's own rest) where it could stand beside them; the fullest state on that page (objective with its timer, the
  banner, a subtitle, seven buttons) is clear of everything but fills the middle of the picture.

## 11 · THE LAW OF THE HUD, whole, with what each build of it taught (moved from CLAUDE.md word for word, 24 Dec 2026; its bones stay there)

- THE HUD IS ONE DYNAMIC LAYOUT, NEVER A FIX AIMED AT ONE PHONE ("the UI endgame is to make all ui elements size and
  layout and placement completely and fully dynamic and responsive to all kinds of scenarios with a powerful collision
  and clipping logic ... regardless of phones, browsers or dekstop at all possible kinds of resolutions and aspect ratio
  , landscape or portrait ... even in the most extreme edge case"; of his Samsung page: "if we were to resize just based
  on this samsung example, it would have screwed up other phone sizes, browsers, and also screw up the desktop layouts
  too ... it becomes too specific and too much headache to maintain different layouts and fixed for different cases. But
  if it were truly dynamic in a perfect way, this wouldn't have been an issue", 7 Dec 2026, R82 and R83 of
  docs/V30.0-E5C2-PLAN.md). A HUD or screen change is never one more hard-coded number or one more screen case: sizes
  come from one scale worked out from the page as it really is (today's look kept wherever everything fits), places from
  one logic that measures what is drawn; a thing that must clear another reads where that other really is. His fear is
  SILENT BREAKAGE ("whether doing so will break many things silently until i find out by myself", R84): nothing of the
  HUD changes ahead of the net that would catch it. A COLLISION FOUND IS NEVER MENDED BY A RULE FOR THAT PAIR ("im not sure
  your fix is too specific or not, which will cause other issues further down the line", R89, as I began one for the
  party tiles and the objective): it goes onto the layout's list and is mended by the general logic. And WHAT IS SEEN IN
  A PICTURE IS SAID THE MOMENT IT IS SEEN, whatever was being looked for ("You dont see this overlap and collision?",
  R88: I saw it in my own check picture and went on reading the subtitle). The plan and its stages:
  docs/HUD-LAYOUT-PLAN.md (its §6: taken as the whole of it, the net first). (v30.0, R81 to R89) AS BUILT (build 28):
  shell.html is written at FULL SIZE in plain px and rem, and never for a phone: the build makes every length follow the
  one scale (tools/hud/unitize.py; main.js `hudScaleSet`). A HUD thing is a ROW of `src/hudlayout.json` (it stays, or
  it gives way in its band's way to everything placed before it: main.js `hudFit`), never a rule about two things. A give
  is taken only if it clears everything and stays on the page, else the thing rests where it did (never worse than
  before); it keeps its own middle or goes down, never sideways across another; what a finger presses keeps its size
  when its drawing shrinks. Every such change is proved by the HUD's own net (Testing) against a baseline of the build
  before it. SINCE BUILD 29 (R92, his tap "Smaller still"): on a page smaller than its layout was drawn for, the HUD
  gives up room one and a half times as fast as the page loses it (his Samsung page with both bars, 384 x 650: three
  quarters), and THE FLOOR IS A FINGER'S, 0.75: under it something he presses is under 40 px (two smaller floors were
  refused by the sweep of their own builds). A pressable thing reaches half-way to its neighbour and no further,
  measured from its own edge. And A THING THAT APPEARS IS PLACED BEFORE IT IS FIRST DRAWN: a change of the body's
  classes or of a row's own is read in the same task (main.js `hudFitNow`), and a thing still fading in counts as
  there (`hudFitSeen`): on build 28 the refusal's words stood two frames over a fight button before stepping aside,
  and the harness that measures in that very task (fixturetest tagHudPhone) was right to stay red.
  SINCE BUILDS 30 AND 31 (R93, R94): A WINDOW IS FITTED TO ITS PAGE BY MEASURE (main.js `winFitOne`, a minigame's
  instructions `evWinFit`; the registry's `windows` and `winfit`): at full size wherever it holds everything; drawn
  smaller by exactly what it takes (`--winK`), NEVER SO SMALL THAT ITS WORDS STOP BEING READABLE (never under three
  quarters, no sentence under 11 px, no label under 9); and where that is not enough it scrolls AND SAYS SO (the mark
  at the foot of what scrolls). A new window is a row of `winfit`, never a rule for one phone. It stands under what
  stays across the page's top and clear of the round buttons AND THEIR LABELS, below or beside them, whichever leaves
  it more room. Learned the hard way, each caught before it went live: one floor for every window drew the three Sak
  Yant in letters 8.5 px tall (a check that finds nothing cut or covered passes a window too small to read: the
  smallest sentence is now recorded and counted); a least height is never written on "every button of a window" (a
  column's piece loses the one the column gives it, and the Sak Yant cards were squeezed over one another); the mark
  is given only to a box that really scrolls. A PROBE OPENS A WINDOW AS A PLAYER REACHES IT (the selector through the
  pause menu; an item's bigger view only where the bag offers it): two of the sweep's "faults" were its own. And A
  THING THE LOGIC PLACED DOES NOT MOVE AFTER IT IS FIRST DRAWN with nothing new on the page to move it for
  (tools/hud/hudmotion.mjs: two such hops had been live since build 28).
  SINCE BUILD 32 (R95, his tap "Compact cards"): A WINDOW MAY HAVE A SHORT FORM, named in its row (`compact`) and
  TAKEN ONLY BY MEASURE: where its full form, drawn as small as its words allow, still holds more than its page
  shows, and its short form then shows MORE OF ITS CARDS WHOLE AT ONCE (a count, each card's foot against its
  list's); else it stays as it was; never by a page's size (main.js `winFitHeld`; the choice of one: each card a
  row, the picked card's long words in one box under them). WHAT A TAP OPENS MUST NOT MOVE WHAT IS TAPPED: that box
  holds every description in its one cell and so has the height of the longest from the first moment (two quick
  taps on a card confirm it; a card that moved under the finger could have confirmed its neighbour). "Does it fit
  whole" was the wrong question for the short form (the two smallest pages missed it by 2 and 36 px and fell back
  to cards with hundreds of pixels out of sight): ask which form shows more.
  SINCE BUILD 33: A WINDOW ON ITS WAY OUT IS LEFT AS IT STANDS (a row's `still`: the classes that mean it is
  leaving; not fitted while one stands, its marks off): build 32 fitted the choice of one again under its own seal,
  with every animation at its end, and the seal's unseen rings lit "more below" over the card being sealed. A
  WINDOW LEAVING IS A STATE OF ITS OWN AND IS IN THE NET (tools/hud/sealcheck.mjs: every card confirmed on every
  page, the window read while it seals); A MARK MUST HAVE SOMETHING UNDER IT (wincheck `falsecue`). And THE CHECK
  BY THE THING ITSELF ON THE LIVE BUILD, a real tap on the real button, is made for every ask however green the
  sweeps are: it found this an hour after they had all passed.
  SINCE BUILD 34: WHAT IS OUT OF SIGHT MUST BE SOMETHING. The foot of a box is air (its padding; a card's padding
  and edge under its last line): asked of the box's whole scroll length, "is there more below" lit the mark over
  CONTINUE on the episode card with everything in sight (since build 31, on his own page size). The engine takes
  the air off (main.js `winMoreSet`); the check reads what a box hides BY THE THINGS IN IT, words, buttons and
  pictures, never by its scroll length. A NEW CHECK IS POINTED AT EVERYTHING THE DAY IT IS WRITTEN (it found this
  on its first full reading), AND ITS FALSE FINDINGS ARE READ AS CAREFULLY AS ITS TRUE ONES (49 of its first 55 were
  its own, told apart by one picture). And fixturetest is run WITH NOTHING BESIDE IT: one of its checks judges a
  picture against the picture's own noise, and went red beside a sweep and beside a build, never alone.
  SINCE BUILD 36 (R99: "Look at how much space the sanity, awareness, wisdom hud are taking on such a small layout"):
  A HUD THING THAT STAYS MAY HAVE A SHORT FORM, a row of the registry's `forms`, drawn by the stylesheet under its
  class and TAKEN ONLY BY MEASURE (main.js `hudFormsRead`: where its full form would reach further down the page
  than the row's share of the page's height; the stats: one line a row past three tenths), never by a page's name
  (HIS ONE EXCEPTION, R100: the stats' short form on every phone, always);
  the full form is laid, measured and the class decided in one task, before anything is drawn. A NUMBER THAT MIRRORS
  ANOTHER THING'S SIZE IS READ FROM THE THING where the thing can change form (`--statsRest`: the five rests that
  were "166px" under the stats). A REFERENCE PAGE IS A CLAIM THAT THE LAYOUT FITS IT: the short page's was 568 x 340,
  never looked at with everything on it; it is the narrow page's, turned (780 x 360), so a phone is drawn at the
  same scale whichever way it is held (the give and the floor are his, untouched). And IN A REPORT A CHANGE IS
  EXPLAINED ONLY BY A DIFFERENCE from the baseline (another scale, give, form or window fit), never by a state
  ("the scale is under 1 there" waved through every change on the very pages his phone has: tools/hud/hudreport.py).
  SINCE BUILDS 37 AND 38 (R97: "And for those items and tasks still not done, finish them"; a page turned
  sideways): THE ROUND BUTTONS ARE A FLOW (the registry's first row, `items`; main.js `hudFitFlow`): each stays
  exactly where it rests while it is on the page and nothing that stays lies over its own circle; the rest go into
  a second column from its top; a column ends at the first thing in its way. A FORM MAY BE TAKEN BY MEETING
  (`forms`, `meets`: a weapon's buttons take their row where their column would meet a round button at rest). A
  THING AT REST GIVES WAY FOR WHAT LIES OVER IT, NOT FOR WHAT STANDS NEAR (a row's `touch`): the design's own
  clearances are smaller than any clear space a logic keeps, and three cuts of build 37 forgot it (a button slid
  under FIRE; a desktop's label near the stats sent five buttons into the picture; and, LIVE for a day, the walk
  hint squeezed beside a weapon's buttons on every upright phone). A WINDOW'S SHORT FORM, for any window
  (`compact: true`, `count`): taken where it shows more of what it counts whole, each no smaller than a finger;
  IT MAY NOT SQUEEZE ONE OF THEM (the bag's wide form was taken on a 320 x 553 page for four worn slots shown
  whole, with the ten carried ones pressed into a strip); where both forms show as many, the one DRAWN LARGER.
  `underIf`: a window stands under these too where it then still shows all it holds, else it is solved again
  without them (never worse than before). A box that scrolls by design in a form says so (`--winOwn`) and is not
  counted as room the window lacks. A PRESS WITHIN A FINGER'S REACH OF A SMALL BUTTON IS THAT BUTTON'S (main.js
  `pressAt`: one rule for every window, no button named or redrawn). THE NET, learned the hard way: A THING LEFT
  OUT OF A COMPARISON BY NAME IS A THING NOT COMPARED (I told the report to ignore the walk hint because two runs
  disagreed about it, and the hint is where the fault was: mend the probe so the runs agree); A ROW OR A RULE
  GETS ITS STATE IN THE NET THE DAY IT IS WRITTEN (the badge and the prompt went live as rows no sweep had shown;
  the decision with no objective up read the stats and no case had one); a probe holds up what the game's own
  timers take away (states.mjs HINT_ON); and THE CHECK'S OWN STRENGTH IS MEASURED BY PLANTED FAULTS
  (tools/hud/hudplant.mjs: sixteen ways of spoiling the HUD, laid and read in one task of the page): its first
  run caught 27 of 32 and showed that `off` had only ever fired by a rounding's leftovers (every thing was
  trimmed at the page's own edge before it was asked whether it was off the page). A release is built AGAIN from
  the corrected source whenever a sweep refuses something after it was built: build 38 was, twice.
  SINCE BUILD 39 (R97, R100; the stat bars compact on every phone: its own rule below): A THING THAT SLIDES (a running
  minigame's words) KEEPS ITS ORDER BETWEEN ITS NEIGHBOURS WHERE A PLACE THERE HAS NOTHING OVER ANYTHING; WHERE IT HAS
  NOT, NOTHING OVER ANYTHING COMES BEFORE THE ORDER: it takes the clear place NEAREST ITS REST, in its own column past
  a neighbour or beside whatever is placed, asked with the clear space and then for a place that merely touches
  nothing (main.js `hudFitRight`). "Above or below by its middle" alone was fragile: a box 25 px shorter flipped
  which side of its dial it belonged on, and two cases were worse than the live build (never shipped: A CHANGE IS
  COMPARED WITH THE BASELINE CASE BY CASE, by the area lying over things, and a case that is worse is a refusal
  whatever the totals say). "Beside the thing most in its way" chose the stats' corner, not the dial: a search
  names no thing, it takes the nearest clear place. A BRIEFING THAT STANDS LOW stands under the stats and the
  objective where the page holds it whole there, else it is an ordinary briefing while it is up (`lowUnder`,
  `lowOver`); what the top of the page says is placed under a briefing when it is new (`hudFitTopSig`). A NARROW
  PAGE THAT IS WIDE FOR ITS HEIGHT IS NOT AN UPRIGHT PHONE (568 x 320, 640 x 360): a rule written "640 px wide or
  less" for upright phones is scoped by the page's SHAPE too. A DIAL IS DRAWN WHOLE ON ITS PAGE (the lotus hung
  10 px off a sideways page's foot). A SHORT FORM IS LOOKED AT ON EVERY WIDTH BEFORE IT IS TAKEN EVERYWHERE: the
  stats' was drawn for the box his own page gives it and pushed its longest row out to the right on every other
  phone width; rows that must line up share ONE measured width (`even`, `hudFormEven`). AND THE SWEEP READS A STATE
  ON THE PAGE IT WAS OPENED ON where a thing takes its size from the page as it opens (tools/hud/hudsweep.mjs
  FRESH=1): opened on a tall page and then resized, the steady ring was read 117 px across where a player's is 96.
  SINCE BUILD 41 (R97's leftovers): A ROW THAT SLIDES MAY HAVE A SHORT FORM (the registry row's `short`: a running
  minigame's words without their title), TAKEN ONLY WHERE THE FULL FORM, PLACED AS WELL AS THE PAGE ALLOWS, STILL LIES
  OVER SOMETHING, laid and solved again in one task; NEVER FOR A PANEL DRAWN IN A WINDOW (a layer that dims the page
  stands over the HUD by design: `hudFitWindow`); NOTHING OF IT CARRIED from one minigame or page to the next. Three
  cuts were refused by their own sweeps before that held. A THING THAT DOES NOT NARROW IS NOT HELD BY A STRETCH
  NARROWER THAN ITSELF (it goes on down), and a row may say how far (`limit`). A THING THAT BEATS FOR EVER (the eye's
  button asking) is measured before its beat and judged at the largest of it from the first instant (`hudFitRect`,
  `hudFitBeat`); what a finger presses does not beat with the drawing. A HUD THING WITH NO STATE IN THE NET IS NOT IN
  THE NET: the broken amulet's banner lay over the objective on most phones and no sweep had ever raised it; found by
  READING THE STYLESHEET RULE BY RULE (docs/HUD-CODEREVIEW.md section 3b), which also found a layer the stylesheet
  generated (`::after` with words: IN NO LIST, so nothing kept clear of it and no check could see it: the eye's word
  is a real piece now) and a fault of ALIGNMENT, which no check of what lies over what can see (a worn amulet's
  number pushed sanity's bar out of line: its own check, tools/hud/barscheck.mjs). A THING THROWN FOR A SECOND (the
  number a point of sanity leaves as) is placed as it is made, against what the layout has placed, by where its
  animation really shows it. A MEND IS LOOKED AT IN ITS OWN PICTURE BEFORE IT IS BUILT ON: four of this build's first
  mends were refused that way (the bars a fifth shorter and "AWARENE..." cut; the number on top of the figures; the
  short words on an iPhone that had no fault; the party list drawn over the menu button).
