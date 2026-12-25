# The farm: every check, and every still, without the rented card

*"Find ways to speed it up and parallelize the work"*, *"Without compromising any quality of the work"* (Chad, R232 and R233), *"Make full use of all the cores and gpu and machines you have active"* (R245, 24 Dec 2026). The first rented machine is for the release and for what must be seen MOVING. Everything else runs elsewhere, asked for by one tool, `tools/farm/farm.py`:

- **GitHub's machines**: twenty at once, for nothing, since the repository is public (4 cores, 16 GB, no card; GitHub's own limits: 20 at once on a free account, 40 on Pro, 60 on Team, no limit in minutes). `.github/workflows/farm.yml` runs there, `tools/farm/machine.sh` is what each does. They draw in software by Mesa's own driver: the same picture as the card's, twice as fast as the browser's own.
- **The second rented machine**, while there is one: with the card, on lanes of its own (`tools/farm/card.py`). `farm.py card2 on <session>` says there is one, `card2 held "<why>"` that it takes nothing for a while, `card2 off` that it is gone (BEFORE it is stopped). While it is on, a build's own suite is split (`card2 half`, since 25 Dec 2026, 00:51): its 20 drawn tests there, the 46 that look at no picture on GitHub's machines, eight at a time and in nobody's way (`farm.py list free`); `card2 whole` gives it all of them again.

- **The first rented machine's lane for films and exact pictures** (`FARM_CARD=card1`, `farm.py card1 on <session> | held "<why>" | off`, since 25 Dec 2026, 02:42): three jobs at once at the most, and nothing new begins while a build is being made or checked there (`/root/release.on`).

**NOBODY CHOOSES WHERE (MAIN, 25 Dec 2026). One line for everything: `farm.py ask "<name>" "<command>" --patch x.diff --by H-X`, and the farm knows the place by the command:**

| what | where |
|---|---|
| a moving film, pictures held to the last digit (`tools/gpu/rec.mjs`, `recany.mjs`, `hsame.mjs`; a script of your own that films: `--on card1`) | the first machine's lane |
| stills by `farm.py film`, and whatever leaves pictures you fetch with `farm.py files` (`--on github`: only GitHub's files come home by themselves) | GitHub |
| the five tests that need a card (`fixture`, `step`, `cine`, `leak`, `hud motion`) | the second machine |
| everything else | GitHub; the second machine only while GitHub's twenty are all at work AND it would answer sooner. What opens no browser (the net, the inventory, every chapter's data) passes its lanes, so that is where its idle cores go |

A browser's test takes three to six times as long in the second machine's crowd (the text's: 26 s on GitHub, 181 there; a walk 105 and 336), which is why GitHub comes first. What a rented machine answered is read there, by the one call the ask prints; its python3 is the one that reads pictures.

**One glance at all of it:** `python3 -I tools/farm/farm.py now` (GitHub: what runs, what waits, the oldest, whose), and on either rented machine `python3 -I /root/farm/card.py now` (its cores: real work beside the kernel's, its browsers, what runs and waits).

**THE ORDER OF THE LINE** (24 Dec 2026): 0 the finale's judge folders, 1 the finale's checks, 2 the net, 3 older chapters' stills, 4 older chapters' checks, and last of all the newest build's own suite, which answers after the build is live; by who asks (`OLDER` in farm.py) and for what, `--rank` by hand. GitHub gives its machines in the order things were pushed, so everything but the finale's judge folders waits AT HOME until few enough jobs wait there, the finale's checks until under fourteen, the rest until under six (the program says so, and pushes by itself when its turn comes): a judge's folder never stands behind more than those few; the rented machines keep the same order, and within a rank who waits longest goes first (each further job of one ask counts as asked twenty seconds later, so a list of sixty does not stand before everybody's one). A release's own check never waits. **An ask knows its answers by its own id**, which stands behind the name of each of its jobs on GitHub: until 25 Dec 2026, 02:31, it went by the names, and every check's four jobs have the same ones (H-LOAD's find: 16 of that night's 220 asks had been answered from somebody else's run). **Asked twice is done once:** the same change on the same tree with the same command gives the answer that is there or coming (`--twice` to have it again). **An older ask of the same name overtaken by a newer patch is taken back** (`--keep` to keep both): so one `--by` for all variants of one piece.

**ONE TURN IN GITHUB'S LINE, NOT TWO** (25 Dec 2026, 03:08). A run's jobs are laid out by a first small one, its plan, which stood in the line by itself: at 03:00 five minutes for the plan and as long again for the jobs. Now an ask of one job is done by the machine that planned it, and a check's few short parts (motion check, faces, data, text, inventory, net: six at the most, eight minutes together) are done side by side on one machine, laid out and built once; each part keeps its own words, verdict and line. A build's own suite, which nobody waits for, holds three machines at the most (it was eight, and four suites one behind another, each overtaken by the next, had stood before every agent's check). What was overtaken or taken back goes before it lays anything out.

**An ask that could not be sent says so and leaves nothing behind**: it looks up that it is on the branch, tries three times, then takes its files out of the index and off the disk and ends with `THIS ASK DID NOT GO OUT`. (Two of DESK A's had lain staged and unsent, cut off behind somebody's long push.)

A waiting ask need not be asked again: run it in the background, it pushes itself. Of two asks of the same owner for the same jobs in the line at home the older leaves it by itself (exit 4). While it waits it looks every 45 seconds whether the second machine would answer it sooner, and goes there.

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

- **A piece that is not in the tree yet:** `farm.py check --patch x.diff --by H-X`: laid on the last pushed commit, a patch of parts put together there, built; the motion check on both frames (the finale's and its faces, unless the patch changes nothing but older chapters' own files; and each touched chapter's that has a table), every chapter's data and names, the text. With neither the tree nor a rented machine touched.
  OF AN OLDER CHAPTER'S PIECE ALSO THAT NOTHING IN IT IS GONE (R241, R242: `inventory e5c4`, `tools/inventory.mjs` with its phases, its films and its rooms as they run, 10 to 75 s a chapter, no browser): what went by accident is red, by name. What is meant to go stands in `docs/inventory/allow.json` with his own words beside it, IN THE SAME PATCH.
- **A harness:** `farm.py harness walk` (a chapter a machine), `inv menu`, `all`; with `--patch`, `--build N` or `--commit <id>`. ASK WHAT THE CHANGE CAN BREAK: `all --patch` leaves out what the patch cannot reach (one chapter's own files: 20 jobs, not 41) and says so.
- **Any command:** `farm.py ask "<name>" "<command>" ["<name>" "<command>" ...]`, `--with my.mjs` (a script of one's own: `node farm-with/my.mjs`), `--mins 90`, `--light` where only the source is read. What it leaves in `$FARM_OUT` comes home with `farm.py files <ask>`, every word with `farm.py words <ask>`.
- **Where:** nothing to say: the table above, and the ask says which and why (`--on` by hand only for a reason of your own). An ask to a rented machine ends with code 3 (asked, not answered here) and prints the one call that reads its words. `farm.py busy` says run by run who holds GitHub's machines. A waiting program that stopped is gone on with: `farm.py wait <ask>`, a film with the same words and `--asked <as it is>,<new>`.
- **AN ASK NO LONGER WANTED: `farm.py drop <ask>`.** NEVER CANCEL A RUN on GitHub: "cancelled" can send Chad a mail as "failed" does.

**By itself, at every push with a new BUILD number:**

- on GitHub the build and its motion check, the same parcel as the first rented machine's (`tools/farm/build.sh`, 122 s); `tools/conveyor.py` ships whichever is here first. So a build goes live with every card switched off. The two machines' builds are the same byte for byte;
- on the second rented machine the drawn ones (`python3 -I /root/farm/card.py builds` there says build by build what each answered), behind everything somebody waits for, and beginning with what has waited longest for an answer. A newer build takes over what an older one still waits for; a red one is asked of the build before by itself, to find since when;
- on GitHub what looks at no picture, 13 to 60 s each (`farm.py builds --watch` under Monitor says what turned red). A test whose turn comes after a newer build has been pushed leaves itself to it. And the inventory of the older chapters, an episode a machine, when a chapter's own files, what is kept of it or the list of what may go have changed since it was last held (how the ENGINE draws and moves them is the net's, on every build);
- with that machine off, on GitHub all of them but five (the engine's test: 79 minutes there, 14 on the card; `step`, `cine`, `leak` and the HUD test's stillness: they read a moment after a fixed wait, and a machine that draws in software is not there yet). `farm.py builds --watch` (under Monitor) then says a line only where something is red that was green for the build before, or green again, and writes the table at the foot of this page.

**UNDRAWN (`tools/farm/nodraw.mjs`).** Fourteen harnesses that look at no picture (census, final, inv, menu, motion, pile, restart, resume, sanity, state, step, tick, title, the walks) run with nothing drawn when an agent asks for them: every page's graphics are answered in the page itself, every line of the game's own code runs as ever, and their answers are the same line by line (each compared on one build, 24 Dec 2026), in half to four fifths of the time. ghost, hosted, perf, sound, cine and leak are not the same undrawn, so they are always drawn. What an undrawn run cannot hear is a shader that does not compile: a build's own suite is always drawn; `--drawn` asks for it by hand.

## What we learned of the machines

- **ON A RENTED MACHINE A CROWD IS SLOWER THAN A QUEUE.** It is a sandbox, and it is the sandbox's kernel that a crowd wears out. Measured over 190 stretches of ten seconds on the 32-core one, the pages' and the card's real work: 4 to 7 browsers open 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 between 1.3 and 2.0. One browser's share: 0.93 of a core, 0.41, 0.13, 0.08 and less. The same chapter's walk took 200 s in the crowd and 20 s after it; `cine` 684 s and 142. So the machine itself gives out the places (`tools/gpu/seat.sh`), whoever opens the browser.
- **What opens no browser of the door's** (plain node: the net, the faces on their lines, every chapter's data; and the motion check, which runs in Lightpanda there, on a phone's frame as well) goes past the second machine's lanes, held by its cores alone. The other tests that draw nothing were tried in Lightpanda too (25 Dec 2026): census, motion, state, sanity, tick and the light chapters' walks pass in it, the heavy chapters' do not (a model's body not read, a page lost), so they stay with Chrome, on GitHub, 13 to 15 s each on a machine of their own.
- **Places at the door of the 32-core machine: SIXTEEN** (`/root/seats`; its lanes 17), since 25 Dec 2026, 02:42. Measured that night with 13 to 35 jobs waiting (cores of real work, cores of the sandbox's kernel, real work of one browser): 8 places 7.9, 5.9, 0.77; 12 places 6.8, 9.6, 0.59; 16 places 8.8, 9.9, 0.58; 24 places 6.3, 15.2, 0.27. So at sixteen the machine does the most, each job about a quarter slower than among eight, and at twenty-four everything stands in its own way. Browsers cannot fill its cores (19 of 32 at the best, half of that the kernel); what opens none can, and passes the lanes. Three doors stand one behind another: the merging desks, the finale, the older chapters.
- **THE CARD THAT DOES NOT ANSWER IS CHOKING ON BROWSERS NOBODY OWNS: `python3 /root/enc/tools/farm/sweep.py`** (ends every browser there; a job in the middle of a page is asked again). 25 Dec 2026, 05:15: 939 processes, a page that did not open in 240 s, 80 ms for the kernel to say what one process does. Since then card.py sees to it itself: a job
  that ends, or passes its time, takes with it everybody it began, found by their fathers and never by a name; twice a minute a browser whose opener is gone, or anything of a job that is over, is ended; and while the machine is FULL nothing new begins on it, neither a job nor a browser at the door nor a page of plain Node. Full is what the machine says itself, every
  two seconds: more than 5 ms to read one process's line (0.3 to 2 ms is a machine at work, with eighteen pages and a hundred programs of plain Node; 6 ms at three hundred of them), or a kernel that takes more than 12 cores and over twice the pages' own work. `card.py now` says FULL; `/root/farm/feed.err` when, and why.
- **A still is drawn twice before it is taken.** Against one drawn eight or sixteen times 0.1 % of the pixels of a quiet picture differ by more than 8 of 255, 1 to 2 % where something moves (its trail is not quite whole). Both sides are drawn alike, so what differs between them is the change.
- **A page costs the same whether it draws or not** (four motion checks at once: 6 cores of work, 7 of kernel), and no setting of the browser tried changed it (its worker threads, its memory's tidying, four cores each: 109 to 119 s all of them).
- **GitHub lets all of us together ask 15,000 questions an hour.** At 23:34 that evening thirty waiting programs had used them up and every one of them stopped. Since then one answer serves everybody for twenty seconds, and a refusal is waited out.
- **GitHub cuts a note at 4,096 letters**, and an ask's words come home as notes: a wait reads their last 32,000 letters, `farm.py words <ask> [<name>]` all of them, out of the job's own files (kept three days). Until 25 Dec 2026, 03:15, long words had come home in pieces without a sign of it.
- **On GitHub's machines memory runs out first**: one heavy thing a machine (a chapter drawn in software holds 6 to 12 GB, the finale's walk more than there is). They have no ffmpeg (`tools/farm/encoder.sh` fetches one in 4 s).
- **What it may never do:** end red (a red run sends Chad a mail: every step ends well whatever a check says, and the verdict is in the words); hold a secret; deploy; write to the repository. All of it is public: nothing private in a command, a patch, or what a check prints.
- A list of more than ten jobs takes eight machines at the most, fewer where other lists are at work (films ask for more: many short pieces, somebody waiting to look): before that rule a check of two and a half minutes was answered after twenty, behind five suites.
- A RED FROM A SLOW MACHINE IS READ BEFORE IT IS BELIEVED: the game, or the slowness? A harness that only ran out of its waiting time on the second machine is asked once more by itself.
- On a rented machine never stop every browser (`pkill chrome`): others work beside you; stop your own by the folder's name they carry.
- A change to `farm.yml` goes through `check-jsonschema --builtin-schema vendor.github-workflows` and `actionlint` (both from pip) before it is pushed: a file GitHub cannot read is a red run.

## The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds`; all above this line is written by hand. Every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `fixture`, `step`, `cine`, `leak` and the HUD test's stillness are not here: they run on the second rented machine.

**Red as they stand:** 
- `hud` (build 199): RED: exit 1 · a phone is a phone whatever it says (951 s): phonetest: 11 check(s) FAILED
- `walk e5c5` (build 202): RED: exit 1 · page.waitForFunction: Timeout 180000ms exceeded.

| | 199 | 200 | 202 | 203 | 213 | 215 | 216 | 218 |
|---|---|---|---|---|---|---|---|---|
| hud | **RED** |  |  |  |  |  |  |  |
| walk ch3 | 96 s | 85 s |  |  |  |  | 15 s |  |
| walk e2c1 | 113 s | 130 s |  |  | 17 s | 16 s |  | 16 s |
| walk e2c2 | 280 s | 163 s |  |  |  |  | 17 s | 15 s |
| walk e2c3 | 127 s | 113 s |  |  | 15 s |  | 16 s |  |
| walk e2c4 | 134 s | 146 s |  |  | 14 s |  | 14 s |  |
| walk e2c5 | 107 s | 105 s |  |  |  | 14 s |  | 14 s |
| walk e3c1 | 162 s | 141 s |  |  | 20 s |  | 18 s | 20 s |
| walk e3c2 | 109 s | 87 s |  |  | 15 s | 17 s |  |  |
| walk e3c3 | 131 s | 122 s |  |  |  |  | 17 s |  |
| walk e3c4 | 125 s | 103 s |  |  |  |  | 17 s |  |
| walk e3c5 | 80 s | 111 s |  |  |  |  | 16 s |  |
| walk e4c1 | 106 s |  |  |  |  |  | 23 s |  |
| walk e4c2 | 82 s |  |  |  |  |  | 18 s |  |
| walk e4c3 | 175 s |  |  |  |  |  | 36 s |  |
| walk e4c4 | 125 s |  |  |  |  |  | 22 s |  |
| walk e4c5 | 110 s |  |  |  |  |  | 22 s |  |
| walk e5c1 | 136 s |  |  |  |  |  | 19 s |  |
| walk e5c2 | 105 s |  |  |  |  |  | 17 s |  |
| walk e5c3 | 76 s |  |  |  |  |  | 17 s |  |
| walk e5c4 | 279 s |  |  |  |  |  | 110 s |  |
| walk e5c5 | **RED** |  | **RED** |  |  |  |  |  |
| resume | 344 s |  | 501 s | 358 s |  |  | 67 s |  |
| final | 217 s |  |  | 203 s |  |  | 42 s |  |
| restart | 260 s |  |  | 203 s |  |  | 76 s |  |
| inv | 286 s |  |  | 308 s |  |  | 45 s |  |
| menu | 193 s |  |  | 191 s |  |  |  |  |
| sound | 204 s |  |  | 160 s |  |  |  |  |
| tick | 198 s |  |  |  |  |  |  |  |
| perf | 128 s |  |  |  |  |  |  |  |
| sanity | 129 s |  |  |  |  |  |  |  |
| pile | 168 s |  |  |  |  |  |  |  |
| state | 115 s |  |  |  |  |  |  |  |
| census | 58 s |  |  |  |  |  |  |  |
| chapter | 1 s |  |  |  |  |  |  |  |
| csp | 27 s |  |  |  |  |  |  |  |
| ghost | 46 s |  |  |  |  |  |  |  |
| hosted | 69 s |  |  |  |  |  |  |  |
| motion | 67 s |  |  |  |  |  |  |  |
| net e4c3 |  |  |  |  |  |  | 107 s |  |
| net e4c5 |  |  |  |  |  |  | 51 s |  |
| net e5c1 |  |  |  |  |  |  | 74 s |  |
| net e5c2 |  |  |  |  |  |  | 41 s |  |
| net e5c3 ch1 |  |  |  |  |  |  | 32 s |  |
| net e5c4 |  |  |  |  |  |  | 43 s |  |
| text | 26 s |  |  |  |  |  |  |  |
| title | 147 s |  |  |  |  |  |  |  |
