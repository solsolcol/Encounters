# The farm: every check, and every still, without the rented card

*"Find ways to speed it up and parallelize the work"*, *"Without compromising any quality of the work"* (Chad, R232 and R233), *"Make full use of all the cores and gpu and machines you have active"* (R245, 24 Dec 2026). The first rented machine is for the release and for what must be seen MOVING. Everything else runs elsewhere, asked for by one tool, `tools/farm/farm.py`:

- **GitHub's machines**: twenty at once, for nothing, since the repository is public (4 cores, 16 GB, no card; GitHub's own limits: 20 at once on a free account, 40 on Pro, 60 on Team, no limit in minutes). `.github/workflows/farm.yml` runs there, `tools/farm/machine.sh` is what each does. They draw in software by Mesa's own driver: the same picture as the card's, twice as fast as the browser's own.
- **The second rented machine**, while there is one: with the card, on lanes of its own (`tools/farm/card.py`). `farm.py card2 on <session>` says there is one, `card2 held "<why>"` that it takes nothing for a while, `card2 off` that it is gone (BEFORE it is stopped). A build's own suite is parted between the two rented machines (`tools/farm/card/on`: "parted", since 25 Dec 2026, 05:55): its drawn tests here, the fifty that look at no picture on the first, behind the release, four minutes. None on GitHub: the suites of four builds, each overtaken by the next, had stood there with 123 jobs that took a machine each only to leave.

- **The first rented machine** (`FARM_CARD=card1`, `farm.py card1 on <session> | held "<why>" | off`): it makes and checks every build, and between two builds it is a farm like the second, and a better one: twenty-two jobs at once, films and exact pictures three at the most. While a build is made there (`/root/release.on`) only what opens no browser begins, on half its cores, and when the build needs them all everything in hand stands still (`hush` in card.py) and goes on by itself.

**NOBODY CHOOSES WHERE (MAIN, 25 Dec 2026). One line for everything: `farm.py ask "<name>" "<command>" --patch x.diff --by H-X`, and the farm knows the place by the command:**

| what | where |
|---|---|
| a moving film, pictures held to the last digit (`tools/gpu/rec.mjs`, `recany.mjs`, `hsame.mjs`; a script of your own that films: `--on card1`) | the first machine |
| stills by `farm.py film`, and whatever leaves pictures you fetch with `farm.py files` (`--on github`: only GitHub's files come home by themselves) | GitHub |
| the five tests that need a card (`fixture`, `step`, `cine`, `leak`, `hud motion`) | the second machine |
| everything else | WHICHEVER OF THE THREE ANSWERS FIRST, by what stands before it there and how long such a job takes there (`weigh` in farm.py). What opens no browser (the net, the inventory, every chapter's data) passes the lanes of the rented ones, so that is where their idle cores go |

A chapter's walk takes 40 s on the first machine, 105 on GitHub, 330 in the second machine's crowd. What a rented machine answered is read there, by the one call the ask prints; its python3 is the one that reads pictures.

**NOTHING WAITS ON GITHUB WHILE A RENTED MACHINE HAS ROOM** (MAIN, 25 Dec 2026, on Chad's "Are you making full use of all the machines, cores and gpu": the first machine had stood empty while 212 of our jobs waited there). Whoever waits for an ask looks to it for all of us, twice a minute, one at a time (`balance` in farm.py; by hand `farm.py balance`): what has stood on GitHub for 45 seconds and would begin on a rented machine within a minute and a half is taken back there and laid here, in one push, as `<ask>m`; the ask's own program says at once where its words are now. Stills stay, and what was asked with `--on github`.

**One glance at all of it:** `python3 -I tools/farm/farm.py now` (GitHub: what runs, what waits, the oldest, whose), and on either rented machine `python3 -I /root/farm/card.py now` (its cores: real work beside the kernel's, its browsers, what runs and waits).

**THE ORDER OF THE LINE** (24 Dec 2026): 0 the finale's judge folders, 1 the finale's checks, 2 the net, 3 older chapters' stills, 4 older chapters' checks, and last of all the newest build's own suite, which answers after the build is live; by who asks (`OLDER` in farm.py) and for what, `--rank` by hand. GitHub gives its machines in the order things were pushed, so everything but the finale's judge folders waits AT HOME until few enough jobs wait there, the finale's checks until under fourteen, the rest until under six (the program says so, and pushes by itself when its turn comes): a judge's folder never stands behind more than those few; the rented machines keep the same order, and within a rank who waits longest goes first (each further job of one ask counts as asked twenty seconds later, so a list of sixty does not stand before everybody's one). A release's own check never waits. **An ask knows its answers by its own id**, which stands behind the name of each of its jobs on GitHub: until 25 Dec 2026, 02:31, it went by the names, and every check's four jobs have the same ones (H-LOAD's find: 16 of that night's 220 asks had been answered from somebody else's run). **Asked twice is done once:** the same change on the same tree with the same command gives the answer that is there or coming (`--twice` to have it again). **An older ask of the same name overtaken by a newer patch is taken back** (`--keep` to keep both): so one `--by` for all variants of one piece.

**ONE TURN IN GITHUB'S LINE, NOT TWO** (25 Dec 2026, 03:08). A run's jobs are laid out by a first small one, its plan, which stood in the line by itself: at 03:00 five minutes for the plan and as long again for the jobs. Now an ask of one job is done by the machine that planned it, and a check's few short parts (motion check, faces, data, text, inventory, net: six at the most, eight minutes together) are done side by side on one machine, laid out and built once; each part keeps its own words, verdict and line. A build's own suite, which nobody waits for, holds three machines at the most (it was eight, and four suites one behind another, each overtaken by the next, had stood before every agent's check). What was overtaken or taken back goes before it lays anything out.

**An ask that could not be sent says so and leaves nothing behind**: it looks up that it is on the branch, tries three times, then takes its files out of the index and off the disk and ends with `THIS ASK DID NOT GO OUT`. (Two of DESK A's had lain staged and unsent, cut off behind somebody's long push.)

A waiting ask need not be asked again: run it in the background, it pushes itself. Of two asks of the same owner for the same jobs in the line at home the older leaves it by itself (exit 4). While it waits it looks every 30 seconds whether a rented machine would answer it sooner, and goes there.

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
- on the first rented machine, the moment the release is out, what looks at no picture, 13 to 170 s each (`card.py builds` there; `card.py now` says what is red in the newest three). A test whose turn comes after a newer build has been pushed leaves itself to it. And the inventory of the older chapters, an episode a machine, when a chapter's own files, what is kept of it or the list of what may go have changed since it was last held (how the ENGINE draws and moves them is the net's, on every build);
- with that machine off, on GitHub all of them but five (the engine's test: 79 minutes there, 14 on the card; `step`, `cine`, `leak` and the HUD test's stillness: they read a moment after a fixed wait, and a machine that draws in software is not there yet). `farm.py builds --watch` (under Monitor) then says a line only where something is red that was green for the build before, or green again, and writes the table at the foot of this page.

**A BUILD THAT WILL NOT GO OUT GIVES BACK WHAT IT HOLDS** (25 Dec 2026: 243, refused, had filmed for a quarter of an hour the very content of 244 beside 244): refused at home, or overtaken before it went out, its number and commit are written into `tools/gpu/refused.txt` (`tools/conveyor.py`) and pushed; both machines read it with every push, and its recorders and its suite end THEMSELVES, by that word. A build that did go live keeps its older films though a newer one is live.

**WHAT MAKES NO FILES LEAVES GITHUB'S LINE BY ITSELF** for a rented machine that would begin it within a minute and a half: looked at every minute (`farm.py balance`; the conveyor asks, and whoever waits for an ask). `--on github` keeps there only what leaves files (stills, a list made anew), for those come home by themselves from GitHub alone.

**A SECOND MACHINE FROM NOTHING, OR AGAIN AFTER ONE WAS LOST:** `tools/gpu/speed.py`, `tools/gpu/up.sh` with `HELPER=1`, then `tools/farm/newbox.sh <commit>`: two minutes, with the lanes' folders as they were last kept (`newbox.sh keep <folder> ...`); at home `farm.py card2 on <session>`. While there is none, `tools/farm/card/on` says `alone` and the first does a build's whole suite. On 25 Dec 2026 at 07:43:42 one was gone from one second to the next ("runtime_failed") with everything on its disk: in that second a trial had ended a job, which adopts what its children leave behind, and those children, by SIGKILL from outside. Whether that was the cause is not known; nothing is ended from outside there since.

**UNDRAWN (`tools/farm/nodraw.mjs`).** Fourteen harnesses that look at no picture (census, final, inv, menu, motion, pile, restart, resume, sanity, state, step, tick, title, the walks) run with nothing drawn when an agent asks for them: every page's graphics are answered in the page itself, every line of the game's own code runs as ever, and their answers are the same line by line (each compared on one build, 24 Dec 2026), in half to four fifths of the time. ghost, hosted, perf, sound, cine and leak are not the same undrawn, so they are always drawn. What an undrawn run cannot hear is a shader that does not compile: a build's own suite is always drawn; `--drawn` asks for it by hand.

## What we learned of the machines

- **ON A RENTED MACHINE A CROWD IS SLOWER THAN A QUEUE.** It is a sandbox, and it is the sandbox's kernel that a crowd wears out. Measured over 190 stretches of ten seconds on the 32-core one, the pages' and the card's real work: 4 to 7 browsers open 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 between 1.3 and 2.0. One browser's share: 0.93 of a core, 0.41, 0.13, 0.08 and less. The same chapter's walk took 200 s in the crowd and 20 s after it; `cine` 684 s and 142. So the machine itself gives out the places (`tools/gpu/seat.sh`), whoever opens the browser.
- **What opens no browser of the door's** (plain node: the net, the faces on their lines, every chapter's data; and the motion check, which runs in Lightpanda there, on a phone's frame as well) goes past the second machine's lanes, held by its cores alone. The other tests that draw nothing were tried in Lightpanda too (25 Dec 2026): census, motion, state, sanity, tick and the light chapters' walks pass in it, the heavy chapters' do not (a model's body not read, a page lost), so they stay with Chrome, on GitHub, 13 to 15 s each on a machine of their own.
- **"31 % BUSY" WAS A FULL MACHINE** (25 Dec 2026, 06:23 to 07:00). A sandbox's own clock stands still at eight to eleven cores whatever is laid on top: twenty plain sums begun beside its work took eight and a half cores by their own speed, and the clock did not move. More places made it worse (20 to 33 browsers: real work 2.1 cores to 1.5; a plain sum took 5.6 times its time).
  So the farm lets the next job begin while A PLAIN SUM STILL TAKES NEARLY ITS TIME ON AN EMPTY MACHINE (up to 2.2 times: 1.6 is every core at work, more is a queue), five or fewer at a time, and nothing past 3.6 (`FULL`); a motion check counts as the pages it opens, four in a farm job (132 pages of plain Node had stood on twenty cores). `card.py now` says it; `/root/farm/pulse.log` keeps it, a line every half minute.
  What it brought, in jobs done in ten minutes: the first machine 18 at 06:44, 62 at 06:51; the second 13 at 06:23, 49 at 06:51; 52 and 26 waiting became 0 and 1. Two of the farm's own faults were in it: it asked every process by name every two seconds (5 to 7 s of the kernel's time a round, with 1,340 of them), and left 648 dead ones uncounted for.
- **What the kernel is asked, counted** (`strace -f -c`): a page of plain Node, 60,611 look-ups of files that are not there, on the network disk: its library stands in memory now (tools/gpu/env.sh: 14.5 s a check to 11.5). A walk in Chrome, 1.15 million calls in 280 s: 407,000 waits of one thread for another, 260,000 messages between its processes, 82,000 of memory given back, and only 9,000 files opened: it is its forty threads talking sixty times a second, not files, so a shared tree brings nothing there.
- **THE DOOR HAS EIGHTEEN PLACES ON EACH MACHINE** (`/root/seats`; `/root/farm/lanes` 60, `/root/farm/browsers` 99), three of them kept on the first for its own releases and films. Thirty and forty-four were tried on 25 Dec 2026 and both machines became SLOWER, for the reason in the next line. Three doors stand one behind another: the merging desks, the finale, the older chapters.
- **WHAT WEARS A MACHINE OUT IS THREADS** (counted from `/proc/loadavg`, the pages' real work beside them, two hours of both machines): one to two thousand threads, 8 cores of real work; 2,500, 4.9; four to five thousand, 3.3 to 4.6; seven thousand, 1.8. A browser is about 120 of them, a motion check in plain Node 8 to 16 pages. On the first machine 16 to 19 browsers did the most work (8.0 cores), 28 and more only 3.0. So past 3,500 threads nothing new begins but the first six jobs, and a motion check opens four pages, no more (`PAGES=4`).
- **THE CARD THAT DOES NOT ANSWER IS CHOKING ON BROWSERS NOBODY OWNS: `python3 /root/enc/tools/farm/sweep.py`** (ends every browser there; a job in the middle of a page is asked again). 25 Dec 2026, 05:15: 939 processes, a page that did not open in 240 s, 80 ms for the kernel to say what one process does. Since then card.py sees to it itself: a job
  that ends, or passes its time, takes with it everybody it began, found by their fathers and never by a name; twice a minute a browser whose opener is gone, or anything of a job that is over, is ended; and while the machine is FULL nothing new begins on it, neither a job nor a browser at the door nor a page of plain Node. Full is what the machine says itself, every
  two seconds: more than 5 ms to read one process's line (0.3 to 2 ms is a machine at work, with eighteen pages and a hundred programs of plain Node; 6 ms at three hundred of them), or a kernel that takes more than 12 cores and over twice the pages' own work. `card.py now` says FULL; `/root/farm/feed.err` when, and why.
- **TWO RENTED MACHINES OF THE SAME NAME ARE NOT THE SAME MACHINE** (25 Dec 2026): `tools/gpu/speed.py` tells a quick one from a slow one in five seconds, before anything is set up on it (docs/WORKFLOW.md section 4). The first (20 cores): seventeen jobs at once are 11 cores of real work and 1 to 5 of kernel, a chapter's walk 35 to 45 s, a build's whole undrawn suite, fifty jobs, in four minutes. The
  second of that night (32 cores, half as quick each): the same walk 330 s; its pages did 8.6 cores of real work at sixteen places at the door, 7.6 at twenty, 6.7 at twenty-four, 5.7 at twenty-eight. The one that took its place at 06:05 (20 quick cores): a walk alone 20 s, nine at once 19 to 23 s each.
- **`/workspace` DOES NOT CARRY A FILE FROM ONE RUNNING MACHINE TO ANOTHER** (25 Dec 2026, 06:05 to 06:18): each sees it as it was when it was started, and its own writes; what the other lays there is seen only by a machine rented later. From one to the other goes a file by an upload address (`tools/gpu/slots.py`), 450 MB at the most in one (1,240 MB were refused): `split -b 450M`.
- **A still is drawn twice before it is taken.** Against one drawn eight or sixteen times 0.1 % of the pixels of a quiet picture differ by more than 8 of 255, 1 to 2 % where something moves (its trail is not quite whole). Both sides are drawn alike, so what differs between them is the change.
- **A page costs the same whether it draws or not** (four motion checks at once: 6 cores of work, 7 of kernel), and no setting of the browser tried changed it (its worker threads, its memory's tidying, four cores each: 109 to 119 s all of them).
- **GitHub lets all of us together ask 15,000 questions an hour.** At 23:34 that evening thirty waiting programs had used them up and every one of them stopped. Since then one answer serves everybody for twenty seconds, and a refusal is waited out.
- **GitHub cuts a note at 4,096 letters**, and an ask's words come home as notes: a wait reads their last 32,000 letters, `farm.py words <ask> [<name>]` all of them, out of the job's own files (kept three days). Until 25 Dec 2026, 03:15, long words had come home in pieces without a sign of it.
- **On GitHub's machines memory runs out first**: one heavy thing a machine (a chapter drawn in software holds 6 to 12 GB, the finale's walk more than there is). They have no ffmpeg (`tools/farm/encoder.sh` fetches one in 4 s).
- **What it may never do:** end red (a red run sends Chad a mail: every step ends well whatever a check says, and the verdict is in the words); hold a secret; deploy; write to the repository. All of it is public: nothing private in a command, a patch, or what a check prints.
- A list of more than ten jobs takes eight machines at the most, fewer where other lists are at work (films ask for more: many short pieces, somebody waiting to look): before that rule a check of two and a half minutes was answered after twenty, behind five suites.
- A RED FROM A SLOW MACHINE IS READ BEFORE IT IS BELIEVED: the game, or the slowness? For a build's own suite the machine does it itself (`card.py`, 25 Dec 2026, after three reds of build 242 of which two were the crowd's): a browser test that is red or late is asked ONCE MORE IN A QUIET MACHINE (it begins under 2,200 threads, and little is begun beside it), and only then is it red, "twice"; the first one's words stay beside it (`words-first.txt`).
- On a rented machine never stop every browser (`pkill chrome`): others work beside you; stop your own by the folder's name they carry.
- A change to `farm.yml` goes through `check-jsonschema --builtin-schema vendor.github-workflows` and `actionlint` (both from pip) before it is pushed: a file GitHub cannot read is a red run.

## The harnesses, build by build

Written by `python3 -I tools/farm/farm.py builds`; all above this line is written by hand. Every push with a new BUILD number runs them on GitHub's machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `fixture`, `step`, `cine`, `leak` and the HUD test's stillness are not here: they run on the second rented machine.

**Red as they stand:** none

| | 213 | 215 | 216 | 218 | 231 | 233 | 234 | 235 | 237 | 238 |
|---|---|---|---|---|---|---|---|---|---|---|
| hud bars |  |  |  |  |  |  | 18 s |  |  |  |
| hud phone |  |  |  |  |  |  | 339 s |  |  |  |
| hud planted |  |  |  |  |  |  | 40 s |  |  |  |
| hud realpage |  |  |  |  |  |  | 742 s |  |  |  |
| hud rewrite |  |  |  |  |  |  | 10 s |  |  |  |
| hud states |  |  |  |  |  |  | 327 s |  |  |  |
| hud windows |  |  |  |  |  |  | 25 s |  |  |  |
| walk ch3 |  |  | 15 s |  | 15 s | 16 s | 123 s | 16 s | 16 s | 15 s |
| walk e2c1 | 17 s | 16 s |  | 16 s | 15 s | 16 s |  | 16 s | 16 s | 15 s |
| walk e2c2 |  |  | 17 s | 15 s |  |  |  | 15 s |  |  |
| walk e2c3 | 15 s |  | 16 s |  |  | 15 s |  | 16 s |  | 15 s |
| walk e2c4 | 14 s |  | 14 s |  |  | 17 s |  | 15 s |  |  |
| walk e2c5 |  | 14 s |  | 14 s |  | 15 s |  | 15 s |  |  |
| walk e3c1 | 20 s |  | 18 s | 20 s |  | 17 s |  | 19 s |  |  |
| walk e3c2 | 15 s | 17 s |  |  |  | 16 s |  |  |  |  |
| walk e3c3 |  |  | 17 s |  |  | 17 s |  |  |  |  |
| walk e3c4 |  |  | 17 s |  |  |  |  |  |  |  |
| walk e3c5 |  |  | 16 s |  |  |  |  |  |  |  |
| walk e4c1 |  |  | 23 s |  |  |  |  |  |  |  |
| walk e4c2 |  |  | 18 s |  |  |  |  |  |  |  |
| walk e4c3 |  |  | 36 s |  |  |  |  |  |  |  |
| walk e4c4 |  |  | 22 s |  |  |  |  |  |  |  |
| walk e4c5 |  |  | 22 s |  |  |  |  |  |  |  |
| walk e5c1 |  |  | 19 s |  |  |  |  |  |  |  |
| walk e5c2 |  |  | 17 s |  |  |  |  |  |  |  |
| walk e5c3 |  |  | 17 s |  |  |  |  |  |  |  |
| walk e5c4 |  |  | 110 s |  |  |  |  |  |  |  |
| resume |  |  | 67 s |  |  |  |  |  |  |  |
| final |  |  | 42 s |  |  |  |  |  |  |  |
| restart |  |  | 76 s |  |  |  |  |  |  |  |
| inv |  |  | 45 s |  |  |  |  |  |  |  |
| net e4c3 |  |  | 107 s |  |  |  |  |  |  |  |
| net e4c5 |  |  | 51 s |  |  |  |  |  |  |  |
| net e5c1 |  |  | 74 s |  |  |  |  |  |  |  |
| net e5c2 |  |  | 41 s |  |  |  |  |  |  |  |
| net e5c3 ch1 |  |  | 32 s |  |  |  |  |  |  |  |
| net e5c4 |  |  | 43 s |  |  |  |  |  |  |  |
