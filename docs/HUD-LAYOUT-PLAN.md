# The HUD and every screen: examined whole, then made dynamic (plan, 7 Dec 2026)

Status: **PLAN ONLY. Nothing in the game has changed for this.** Stage 1 (the examination) changes no pixel; the stages
after it wait on his pick (§6). Read with docs/V30.0-E5C2-PLAN.md §0 (R81 to R86, his words in full).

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

| # | where | what | found by |
|---|---|---|---|
| 1 | e4c5's fight, every phone page under about 742 px tall | the party tiles over the objective box and its count | his eye (R88); then hudcheck by itself (fixture, 375 x 553 and 384 x 650) |
| 2 | every chapter's finished card, phones 390 wide | the red "Sealed" stamp over the last letter of "CASE FILE COMPLETE" | my eye, build 27's card pictures |
| 3 | the finished card on pages 553 tall (and e3c5 on 672) | the lesson still taller than the card after the words step down: it scrolls, the button under the fold | tools/probes/cardfit.mjs |
| 4 | LEAD, not yet verified in a real chapter | the presence banner (366 px wide, under the objective) runs under the right column's lower buttons (the torch, the eye, a chapter's own): 16 to 46 px of a button covered | hudcheck on the fixture (which has both a ghost and every button) |
| 5 | LEAD | something of the stats drawn 7 to 10 px above the page's top at moments (a heartbeat spike or a rising number) | hudcheck (`off #stats`) |

The options as they were put:

- **A · Stage 1 and 2 only**: everything examined, the net built, his phone's self-test live; then only the real faults it
  finds are fixed where they are. Lowest risk; the layout stays a layout of fixed numbers.
- **B · All five stages** (recommended): A first, then the layout made dynamic behind the net, a group at a time.
- **C · Nothing structural**: each case fixed as he reports it, as now.

Stage 1 is the same under A and B, and is his R81 and R86 ask as it stands: it is begun without waiting (it changes
nothing in the game); the stages that change the game wait on his word.
