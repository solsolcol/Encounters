# The farm: every check, and every still, without the rented card

*"Find ways to speed it up and parallelize the work"*, *"Without compromising any quality of the work"* (Chad, R232 and R233), *"Make full use of all the cores and gpu and machines you have active"* (R245, 24 Dec 2026). The first rented machine is for the release and for what must be seen MOVING. Everything else runs elsewhere, asked for by one tool, `tools/farm/farm.py`:

- **GitHub's machines**: twenty at once, for nothing, since the repository is public (4 cores, 16 GB, no card; GitHub's own limits: 20 at once on a free account, 40 on Pro, 60 on Team, no limit in minutes). `.github/workflows/farm.yml` runs there, `tools/farm/machine.sh` is what each does. They draw in software by Mesa's own driver: the same picture as the card's, twice as fast as the browser's own.
- **The second rented machine**, while there is one: with the card, on lanes of its own (`tools/farm/card.py`). `/tmp/enc-farm/card2.json` on our own machine says there is one (`{"session": "<id>"}`, and `"held": "<why>"` when it takes nothing); take that file away BEFORE the machine is stopped.

## Stills of any film, before and after a change

```
python3 -I tools/farm/farm.py film e5c4 --patch x.diff --by H-X                         all the chapter's films
python3 -I tools/farm/farm.py film e5c4 endA=40-60 turn --patch x.diff --by H-X         only what was touched
```

A still of the whole page as the player sees it (picture, bars, captions, buttons) every three seconds (`--every 1` for closer), phone and desktop, at full size (780 x 1688, 1280 x 720), of the newest pushed commit AS IT IS and WITH THE PATCH (or `--build 205 --vs 199`; without a patch, only as it is). In `/tmp/enc-farm/films/<chapter>-<ask>/`:

| | |
|---|---|
| `pairs/` | as it is beside new, full size, only where something changed: for whoever made it |
| `judge/` | the same pairs numbered, X and Y by lot, nothing that tells: **the folder a blind judge is given**. `judge-key.json` lies beside it, not for him; his answer is opened by `farm.py judged <folder> 1X 2Y 3=` |
| `changed.txt`, `words.txt` | how much of every still changed; errors, films longer or shorter than they were |
| `new/`, `old/` | every still (`page/`), and sheets of them |

"As it is" is kept for everybody and not filmed twice while nothing the chapter is made of has changed.

**What it costs, measured (24 Dec 2026, e5c4):** a picture drawn in software takes 1.4 s on a phone's shape and 4.4 s on a desktop's WHATEVER ITS SIZE, so nothing is made smaller; everything between two stills is played undrawn, 0.8 ms a step; two pictures are drawn a still, the second kept. An opening 40 to 60 s, the same page's next film ready in 3 to 10. All seven films (638 s), both screens, 418 stills: 31 machine-minutes, three to four minutes on 17 free machines. The whole game's 250 films: about twenty minutes on all twenty. Against the card's own pictures of the same seconds: 43.9 dB, 0.990 alike, brightness 0.25 of 255 apart; side by side at full size they cannot be told apart.

**STILLS: GITHUB. MOTION: THE CARD.** How a thing moves is judged from the card's films, only the seconds that changed (`tools/gpu/rec.mjs`, `recany.mjs`); how it moves by number is the motion check's, which draws nothing and runs here too.

## Checks

**Any agent asks for itself**, in the background; a line a job as it ends:

- **A piece that is not in the tree yet:** `farm.py check --patch x.diff --by H-X`: laid on the last pushed commit, a patch of parts put together there, built; the motion check, the faces on their lines, every chapter's data and names, the text. 155 s from asking to the last word, with neither the tree nor a rented machine touched.
- **A harness:** `farm.py harness walk` (a chapter a machine), `inv menu`, `all`; with `--patch`, `--build N` or `--commit <id>`. ASK WHAT THE CHANGE CAN BREAK: `all --patch` leaves out what the patch cannot reach (one chapter's own files: 20 jobs, not 41) and says so.
- **Any command:** `farm.py ask "<name>" "<command>" ["<name>" "<command>" ...]`, `--with my.mjs` (a script of one's own: `node farm-with/my.mjs`), `--mins 90`, `--light` where only the source is read. What it leaves in `$FARM_OUT` comes home with `farm.py files <ask>`, every word with `farm.py words <ask>`.
- **Where:** `--on card2`, `--on github`; unsaid it is GitHub, or the second machine by itself when more than 25 jobs wait there. An ask to that machine ends with code 3 (asked, not answered here) and prints the one call that reads its words. `farm.py busy` says who holds GitHub's machines.
- **AN ASK NO LONGER WANTED: `farm.py drop <ask>`.** NEVER CANCEL A RUN on GitHub: "cancelled" can send Chad a mail as "failed" does.

**By itself, at every push with a new BUILD number:**

- on GitHub the build and its motion check, the same parcel as the first rented machine's (`tools/farm/build.sh`, 122 s); `tools/conveyor.py` ships whichever is here first. So a build goes live with every card switched off. The two machines' builds are the same byte for byte;
- on GitHub all the harnesses but the five below, drawn. `farm.py builds --watch` (under Monitor) says a line only where something is red that was green for the build before, or green again, and writes the table at the foot of this page. A chapter is not walked again when nothing it is made of has changed;
- on the second rented machine the five that need a card (`python3 -I /root/farm/card.py builds` there): the engine's test (79 minutes on GitHub's machine, 14 on the card), `step`, `cine`, `leak` and the HUD test's stillness: they read a moment after a fixed wait, and a machine that draws in software is not there yet.

**UNDRAWN (`tools/farm/nodraw.mjs`).** Fourteen harnesses that look at no picture (census, final, inv, menu, motion, pile, restart, resume, sanity, state, step, tick, title, the walks) run with nothing drawn when an agent asks for them: every page's graphics are answered in the page itself, every line of the game's own code runs as ever, and their answers are the same line by line (each compared on one build, 24 Dec 2026), in half to four fifths of the time. ghost, hosted, perf, sound, cine and leak are not the same undrawn, so they are always drawn. What an undrawn run cannot hear is a shader that does not compile: a build's own suite is always drawn; `--drawn` asks for it by hand.

## What we learned of the machines

- **ON A RENTED MACHINE A CROWD IS SLOWER THAN A QUEUE.** It is a sandbox, and it is the sandbox's kernel that a crowd wears out. Measured over 190 stretches of ten seconds on the 32-core one, the pages' and the card's real work: 4 to 7 browsers open 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 between 1.3 and 2.0. One browser's share: 0.93 of a core, 0.41, 0.13, 0.08 and less. The same chapter's walk took 200 s in the crowd and 20 s after it; `cine` 684 s and 142. So the machine itself gives out the places (`tools/gpu/seat.sh`), whoever opens the browser.
- **On GitHub's machines memory runs out first**: one heavy thing a machine (a chapter drawn in software holds 6 to 12 GB, the finale's walk more than there is). They have no ffmpeg (`tools/farm/encoder.sh` fetches one in 4 s).
- **What it may never do:** end red (a red run sends Chad a mail: every step ends well whatever a check says, and the verdict is in the words); hold a secret; deploy; write to the repository. All of it is public: nothing private in a command, a patch, or what a check prints.
- A list of more than ten jobs takes eight machines at the most, fewer where other lists are at work (films ask for more: many short pieces, somebody waiting to look): before that rule a check of two and a half minutes was answered after twenty, behind five suites.
- A RED FROM A SLOW MACHINE IS READ BEFORE IT IS BELIEVED: the game, or the slowness? A harness that only ran out of its waiting time on the second machine is asked once more by itself.
- On a rented machine never stop every browser (`pkill chrome`): others work beside you; stop your own by the folder's name they carry.
- A change to `farm.yml` goes through `check-jsonschema --builtin-schema vendor.github-workflows` and `actionlint` (both from pip) before it is pushed: a file GitHub cannot read is a red run.

## The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds` (docs/WORKFLOW.md, "The farm"): every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `step`, `cine` and `leak` are not here: they need the rented card.

**Red as they stand:** 
- `hud` (build 199): RED: exit 1 · a phone is a phone whatever it says (951 s): phonetest: 11 check(s) FAILED
- `walk e5c5` (build 202): RED: exit 1 · page.waitForFunction: Timeout 180000ms exceeded.

| | 199 | 200 | 202 | 203 |
|---|---|---|---|---|
| hud | **RED** |  |  |  |
| walk ch3 | 96 s | 85 s |  |  |
| walk e2c1 | 113 s | 130 s |  |  |
| walk e2c2 | 280 s | 163 s |  |  |
| walk e2c3 | 127 s | 113 s |  |  |
| walk e2c4 | 134 s | 146 s |  |  |
| walk e2c5 | 107 s | 105 s |  |  |
| walk e3c1 | 162 s | 141 s |  |  |
| walk e3c2 | 109 s | 87 s |  |  |
| walk e3c3 | 131 s | 122 s |  |  |
| walk e3c4 | 125 s | 103 s |  |  |
| walk e3c5 | 80 s | 111 s |  |  |
| walk e4c1 | 106 s |  |  |  |
| walk e4c2 | 82 s |  |  |  |
| walk e4c3 | 175 s |  |  |  |
| walk e4c4 | 125 s |  |  |  |
| walk e4c5 | 110 s |  |  |  |
| walk e5c1 | 136 s |  |  |  |
| walk e5c2 | 105 s |  |  |  |
| walk e5c3 | 76 s |  |  |  |
| walk e5c4 | 279 s |  |  |  |
| walk e5c5 | **RED** |  | **RED** |  |
| resume | 344 s |  | 501 s | 358 s |
| final | 217 s |  |  | 203 s |
| restart | 260 s |  |  | 203 s |
| inv | 286 s |  |  | 308 s |
| menu | 193 s |  |  | 191 s |
| sound | 204 s |  |  | 160 s |
| tick | 198 s |  |  |  |
| perf | 128 s |  |  |  |
| sanity | 129 s |  |  |  |
| pile | 168 s |  |  |  |
| state | 115 s |  |  |  |
| census | 58 s |  |  |  |
| chapter | 1 s |  |  |  |
| csp | 27 s |  |  |  |
| ghost | 46 s |  |  |  |
| hosted | 69 s |  |  |  |
| motion | 67 s |  |  |  |
| text | 26 s |  |  |  |
| title | 147 s |  |  |  |
