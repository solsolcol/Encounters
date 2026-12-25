# THE WORKFLOW · how all work on this game runs

Written 24 Dec 2026 at Chad's word (R226 of docs/V33.0-E5C5-PLAN.md): *"With everything you know now and learnt, i think you need to update the entire project rules so that what you learnt today is never lost ... You must ensure the entire most efficient workflow is remembered for all future sessions, all the best practices"*. He had taught it piece by piece for months and was tired of it: *"Parallelize your work, this is the fucking 99999th time im saying it"*; *"Fucking hell you should have known how to maximize your resources instead of me teaching you"*; *"You don't think you need to go back and check on everything before i asked for it?"*.

CLAUDE.md's first section is the one-screen law. This is the manual behind it: every command, number and trap. **Read it whole at the start of a session, and again after a memory loss. When something here is found wrong or a faster way is found, mend it here the same hour.**

---

## 1. The law

1. **A checked build is live at once.** *"Put it live automatically, you should not need my permission for it."* Nothing he asked for waits for a second opinion, a photograph or a tidy record. The one thing that may stop a build is the motion check or the merge gate refusing it.
2. **Nothing slow is ever waited on.** Not a deploy, a photograph, a probe, a check, a generation, an agent. It goes in the background and the next piece is begun in the same step. *"Dont get bottlenecked by waiting for photos and probes."* If I catch myself with a `sleep` and nothing else running, I have done it wrong.
3. **As many agents as the work divides into, each different, all at once, each with everything I have.** *"Spawn as many agents as possible working in parallel ... with proper full context and all md and rules provided to them just like what you have access to."* So they are FORKS of the session (section 3): the whole conversation, this file, CLAUDE.md, the repository, every tool and connector, the rented machine.
4. **What was made side by side is merged as if it were hostile.** Read line by line, reviewed by a second reader, gated against loss, checked in motion, judged blind (section 6). *"With the heavy parallel work, it becomes even more important to check for clashes, regression, bugs, code review, merge problems."*
5. **Everything heavy runs on the one rented graphics card**, for me and for every agent; never a second one; never idle while it is billed; stopped the moment nothing is ready for it (section 4). *"Everything runs on the gpu, it is charged by hour, maximize it."* *"Allow all subagents and parallel tasks to all run on gpu."*
6. **Every service he connected is used, side by side, each for what it is best at** (section 8).
7. **I find out what is needed; he does not teach it.** *"It should have been your job to find out what you need to make things at that level."* A guard, a check, a faster tool, a look back over old work: before he asks.
8. **His words first.** Each message goes word for word into the plan's section 0 and the checklist, and is pushed, before any work on it (`tools/rec.py`, section 10).

---

## 2. The first ten minutes of a session

1. `git status`, `git log -5`, the plan's last rows (docs/V33.0-E5C5-PLAN.md section 0), `cat tools/live.json` (what is live), docs/V34.0-MERGE-AUDIT.md's last rows, the task list.
2. Anything half done is picked up first; every message of his since the last record is recorded.
3. If the work needs a browser, films, checks, light, a build or agents (nearly always): rent the machine and run `tools/gpu/up.sh` (section 4). It takes about a minute while the next steps go on.
4. Split the work (section 3) and start the agents in ONE message.
5. Build, check, ship the first thing that is ready. Then the next.

---

### WHEN THE MACHINE RESTARTS (R253, 25 Dec 2026, Chad: "I already told u to be well prepared for these sudden restarts and sudden crashes")
It restarts without a word, and then: every file is still here; every background program is stopped (the conveyor, wip.py, the farm's feed); every agent is stopped. An agent that began FRESH (a judge) goes on when written to (SendMessage: "go on from exactly where you were"); a FORK of the session may not ("part of its transcript is missing": all nineteen, that day), but its transcript can be READ.
1. `python3 -I tools/back.py <scratchpad>`: one screen: the time, the disk, the branch, what is live, what runs, and every lane's agent, last word and NEXT.
2. Record the message that is waiting; then the conveyor (a fresh address, section 6) and `(setsid nohup env ENC_COAUTHOR=... python3 -I tools/wip.py <scratchpad> --every 600 > <scratchpad>/wip.log 2>&1 &)`.
3. Write to every agent. The ones that cannot go on: a new fork each, in ONE message, its brief four lines: which lane, "read S/ag/RESTART.md and take over", what is its own now, what MAIN has taken over itself. RESTART.md (in masters/v35.0/wip/ too) tells it how: `tools/lastwords.py <the old id> 60 700`, its folder's STATE.md, nothing done twice, no ask asked again: GitHub's and the cards' jobs went on. Then LANES.json gets the new ids.
4. What was under way in MAIN's own hands: `git status`, then the last build's words.
READY FOR IT BEFORE IT COMES: every lane writes STATE.md at every step (NOW, NEXT, the exact command); wip.py carries each lane's notes, patches and small scripts to masters/v35.0/wip/ on GitHub every ten minutes, so that a machine REPLACED (its disk gone too) loses ten minutes: `python3 -I tools/wip.py <new scratchpad> --back`. A second machine that stops answering is choking on browsers nobody owns: `python3 /root/sweep.py` there.

## 3. Agents

**How many.** As many as there are pieces that do not touch each other: ten to thirteen ran at once on 24 Dec 2026. Never one agent for a list of small things that one script does; never two agents in the same file at the same time.

**What kind.** `Agent` with `subagent_type: "fork"`: it inherits the whole conversation and runs on the session's own model and effort. A fresh `general-purpose` agent is only for somebody who must NOT know (a blind judge, section 7).

**The brief** (every line of it, each time):
- its name and its folder (`$S/ag/<name>`, `$S` the scratchpad) and what it hands back there: `patch.diff` against HEAD, notes in `$S/hero/<name>.md`, and what it did NOT check;
- the goal in his words, what is already known, what was ruled out;
- which files are its own; a shared file is never edited in the main tree: it works on its own copy (`ENC_PARTS=<its parts> python3 -I masters/v33.0/assemble.py --out <its chapter>`), and lays its patch by text anchors that must match exactly once or stop;
- the rented machine is its workshop: `$S/gpu/HOWTO.md` (copy this file's section 4), jobs of two or three minutes in the queue; it never rents and never stops a machine;
- room: under 300 MB on the working machine; nothing heavy runs there;
- no questions, no agents of its own, no commits, no pushes, no deploys, no paid generation without saying the price first;
- a finding is sent the moment it is proved, one message each: cause (file:line), how a player meets it, since which build, the smallest mend;
- it finishes with one short report.

**While they run** I do the work only I can do: his words, direction, reading patches, merging, shipping. A message to a running agent costs it nothing: steer early.

**What it hands over** (H-MOVE's way, the best of the day): a folder with `patch.diff`, the files it adds, and `lay.sh`, which checks, applies and copies them onto the tree in one go; the finished chapter's sha1, so what was laid can be held against what was tested; and ten lines: what it brings, its checks with their numbers, what it did NOT check.

**When one hands in**: section 6. A finished agent is told what became of its piece only if it must go on.

**An agent stops at 200 turns** with a half-sentence for a report: it is not finished. Send it one message with what is left, numbered, and it goes on where it stood.

**What went wrong with agents**: two put their long jobs outside the queue and choked the machine for everybody; one ran a tool of the main tree and overwrote its record; one fixed a thing three hours old while the main tree had moved on (anchors, not line numbers, saved it); two found the same fault. So: own copies, the queue, anchors, pieces that do not overlap.

---

**THE NARROW PLACE IS WHOEVER MERGES: PUT MORE HANDS THERE** (24 Dec 2026, Chad's R236: "Parallelize the work further, how else to be even more efficient"). With fourteen agents at work a finished piece waited 25 to 30 minutes for the main session to read, lay, check, film and judge it; from the push to live it took 2.5. So two MERGING DESKS stand between the agents and the main session, forks of it, each with a tree of its own: **desk A takes what is seen** (reads every line, lays it on the tip, runs the checks on the farm, films before and after, looks, has it judged blind, throws out what loses), **desk B takes what must not be seen** (speed, loading, tools: reads it as somebody who wants it to be wrong, proves the pictures the same, measures the gain). Every agent hands to a desk, never to the main session. A desk hands over one parcel at a time: one diff on the tip, twelve lines (what, the judge's count, the checks, the removed lines, what is not checked). The main session reads the diff and pushes. **What stays with the main session: Chad's own asks, first and at once, outside every queue** (his taxi seat, R235: 15 minutes from his picture to live), his answers, the records, and the last reading of every line that goes in.

**The law of both desks** (measured by desk B, 19:30 to 21:20 of that evening): (1) NOTHING IS HANDED OVER THAT IS NOT LAID ON THE NEWEST VERSION, ITS CHECK GREEN, ITS PAIRS MADE AND JUDGED: then the main session's part is a read and a push. (2) A DESK WAKES ITS JUDGE ITSELF, the minute the pairs lie (SendMessage to a judge: the folder and nothing else, never what is new or what changed; "send your answer to <the desk> by SendMessage, one line a pair, then the four lists"); a judge who has seen a scene twice is changed for another. (3) A SUITE ON GITHUB TAKES EIGHT OF THE TWENTY MACHINES AT THE MOST, what overflows goes to the second rented machine: a piece's four-job check never waits behind one.
The numbers: from the push to live 2 to 2.5 minutes (builds 192 to 200); from ready to live 3 minutes at best, 9 to 14 as a rule, 18 to 27 where a piece waited to be read or had to be made again on a newer version. The longest wait of the evening was for a judge (the lids: ready 19:51, judged 21:21), because nobody starts one until somebody asks.
The rented machine was no bottleneck (middle wait 80 s, a job under two minutes); GitHub's twenty machines became one at 20:55: a check of 2.5 minutes answered after 15 to 20, behind five whole suites asked within forty minutes.

## 4. The rented machine

**One only, the cheapest:** Higgsfield's L40S, 71 credits an hour, billed by the second. *"Rent the cheapest gpu"* (R203); *"Is it necessary to rent a second one? I didnt say that"* (R216). Its cost goes in docs/V34.0-GPU-LOG.md and in the report.

**Start.** Tools by ToolSearch: `mcp__Higgsfield__gpu_rent`, `gpu_rental`, `gpu_rental_exec`, `gpu_rental_stop`, `media_upload`.
1. `gpu_rent` { gpu_type: "L40S", gpu_count: 1, kind: "compute", max_credits_per_hour: 71, auto_pause_minutes: 10, idempotency_key: <new> }, then `gpu_rental` until it is working.
   **THE FIRST QUESTION TO IT IS WHETHER IT IS QUICK**, before anything is set up: `curl -sSf -o /root/speed.py https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu/speed.py && python3 /root/speed.py` (five seconds). Machines of one name, one card and one price stand on different hosts. One core's plain work, measured on the three we had on 25 Dec 2026: the first, 20 cores, 948 (3.58 GHz); the one of 32 cores 529 (2.72 GHz), where a chapter's walk took 330 seconds and sixteen pages never did more than 8.6 cores of real work, however many cores it had; the one that took its place, 20 cores at 71 credits, 854 (2.97 GHz): the same walk 20 seconds. **Under 700 it is given back at once and another rented. Quick cores are what our work needs, not many.**
2. `gpu_rental_exec`: `cd /workspace; B=<branch>; curl -sSf -o up.sh https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu/up.sh && (setsid nohup bash up.sh $B > /root/up.log 2>&1 &); sleep 20; tail -n 3 /root/up.log` and again until `UP_READY`: about a minute, from the archive every build leaves in `/workspace/up` (`pack.sh`: the system's packages, the tools, the project, the driver's compiled programs; the live build itself comes from the site, `live.py`, 8 seconds). Where that archive is missing or broken it does everything from the network as before, 15 minutes, and says THE OLD WAY. Six lanes then wait for work, more where the machine has more cores.
3. `gpu_rental_stop` by hand the moment nothing is ready for it. It also stops itself after ten idle minutes.

**What stands on it.** `/root/enc` the project (a clean clone; `git pull` there, never edit), `/root/dist` the newest build, `/root/me` mine, `/root/<agent>` each agent's; `/root/env.sh` (node, the browser, the card's switches: `source` it before any direct call); python with opencv `/root/mp/bin/python`; `/workspace` outlives the machine, everything else dies with it.

**Work goes through the queue** (`tools/gpu/queue.sh`, six lanes): write `/root/jobs/<NN>-<name>.sh`, the lowest number first; its words are in `/root/done/<name>.log`, starts and ends in `/root/runner.log`. A release goes first (`/root/release.on`). Every lane but the first waits while 16 browser pages live. Jobs numbered 50 and over want quiet (real taps, a picture against its own noise) and go two at a time. Jobs are two or three minutes; a long sweep is cut into many.

**What we learned of it, measured:**
- `nproc` says 4 and lies: about **18 cores** work at full speed (16 processes together ran at 16 times one). Its memory is 900 GB. Count browser PAGES, not lanes (the check is quickest at PAGES=8): 45 pages at once made everybody ten times slower.
- **A FILE IS NEVER WRITTEN INTO IN A COPY MADE WITH `cp -al`** (24 Dec 2026, evening; two faults, one of them live for nine builds): such a copy shares every file with its fellows until a new file is put in its place. An agent's build wrote the memory of what it had packed into the one all copies share, the next real build believed it, and from 187 to 195 the finale had none of its new footsteps and breaths: 28 sounds, silent for every player, and every check green, for no check reads a pack. So: write beside and move over (`put` in build.py, `os.replace`, `mv`; python's `open(p, 'w')` and a shell's `>` write INTO the file), and WHAT A BUILD CARRIES IS READ BACK OUT OF IT (build.py's pack_holds: a pack that does not hold exactly its sounds stops the build). When something new is "live", ask the live file for it, not the build's word.
- It is a sandbox (gVisor): its inner network is very slow (5 MB through localhost took 550 ms). Hand big things over by files in memory (`/dev/shm`), never by fetch.
- **THE MACHINE HAS SO MANY PLACES FOR BROWSERS AND NO MORE: eight on 32 cores, six on 20, whoever opens them** (`tools/gpu/seat.sh`, 24 Dec 2026). It is the sandbox's kernel that a crowd wears out, not the cores: the real work of all pages together was 5.1 cores with 4 to 7 browsers open, 3.9 with 8 to 11, 1.7 with 12 to 15, 1.3 to 2.0 with 16 to 43; the same chapter's walk took 200 s in the crowd and 20 s after it. env.sh gives seat.sh as the browser's own path, so every script waits at the door by itself, and a place comes back when its browser ends or dies (thirty asked for at once with twelve places: twelve together at the most, six killed in the middle, none lost, 24 s). A release's check never waits. `echo 10 > /root/seats`: another number, at once; `/dev/shm/enc-seats/log`: who waited, how long.
- **STILLS: GITHUB, FOR NOTHING. MOTION: THE CARD.** `python3 -I tools/farm/farm.py film <chapter> [<film>=<from>-<to> ...] --patch x.diff --by H-X` (docs/FARM.md): a still of the whole page every three seconds, phone and desktop at full size, as it is and as it would be, and the pairs for a blind judge. The card's own picture (43.9 dB, not to be told apart by eye); 1.4 s a picture on a phone's shape, 4.4 on a desktop's, everything between two stills played undrawn; a whole chapter in three to four minutes on 17 free machines. How a thing MOVES is judged from the card's films, only the seconds that changed.
- A command through the connector is cut at 60 to 90 seconds: long work is started detached (`setsid nohup ... &`) and looked at.
- A `pkill -f` or a `ps | grep` whose words stand in my own command finds my own shell (it killed two of mine, and started a second watcher): a long worker writes its number into a file (`/root/watch.pid`) and refuses to start twice.
- THE MACHINE'S COPY OF THE PROJECT IS LAID LEVEL, NEVER PULLED (`git fetch origin +refs/heads/B:refs/remotes/origin/B && git reset --hard refs/remotes/origin/B`): copies made by hard link share its history files, and at build 201 a `git pull` "would not reconcile" and stopped the build before it began, while the watcher, reading the answers of the build
  before, said "passed". Whoever reads an answer first removes the last one.
- A picture that misses ONE thing (a face, a carpet) was the card's OpenGL driver, 1 or 2 in 100, never the game: Vulkan since 18:19 UTC of 24 Dec 2026 (env.sh). Films older than that carry such blinks: do not mend the game for them.
- THE PRICE OF MORE CORES, asked by renting with a limit too low (the refusal names the price, nothing is rented): an L40S with 16 reserved cores 85.16 credits an hour, with 32 104.04 (about 1.18 a core), 64 not offered, two cards 142. 32 are real and all ours (30 of 32 busy with nine lanes and 25 pages). A SECOND MACHINE only at his word (R239), set up with
  HELPER=1; jobs of the harnesses go there by `farm.py ask --on card2`.
- MORE CORES AND MEMORY are chosen when RENTING (`gpu_rent` cpu, memory_gib), never on a machine that runs (his R229). Memory: 30 of 902 GB used, no need. Cores: it reserves 4 and lends 16 more for nothing; 10 to 17 of the 20 were busy with six lanes while the card stood at 22 to 38 %, so cores are what runs out first. Extra reserved cores are paid by the hour at a price only Higgsfield's own picker shows.
- THE CARD'S VIDEO ENCODER IS NOT FOR A CROWD (H-BASE, 24 Dec 2026): on the 32-core machine twenty recorders asking it at once took 14.8 s for 385 pictures, 3.0 s by libx264 on cores that stood idle, and every page on the card waited with them, its opening most of all (a film 100 to 270 s, 35 to 70 after). On the 20-core one the same twenty films of the finale,
  four recorders: 201 recorder-seconds by the card, 233 by the processor (a release beside it): a draw. So rec.mjs and recany.mjs press by the processor where a machine has 24 cores or more, by the card where it has fewer; both sides of a judge's pair are filmed on one machine.
- THE CARD'S MEMORY RUNS OUT BEFORE ITS SPEED: 46 GB carried twenty pages of older chapters; at twenty-one some lost their drawing ("CONTEXT LOST") and a page that did is thrown away, never gone on with. nvidia-smi asked by every waiting program took a quarter of the machine: one asks for all (recany.mjs, FREE).
- Its home folder is a network disk: what is read and written all the time (a browser's profile, its store of drawing programs, builds) belongs in `/root` or `/dev/shm`.
- Pictures drawn in software (no `REAL_GPU=1 GPU_ARGS=...`) take seconds each and block everybody.

**Files there and home.** Code goes by git (push, pull). Everything else by `media_upload` addresses: ask six at once (`r1.tar` to `r6.tar`), then `python3 -I tools/gpu/slots.py <the six ids>` hands them to the machine by one short command (r2 to r6). Each address takes one upload (`If-None-Match: *`). A file sent that way is open to anyone with its link: nothing private, no photograph of anybody, nothing of Zavier's reference, no key.

---

## 5. The fast tools

| For | Tool | How fast (24 Dec 2026) |
|---|---|---|
| a whole build, its check and its films | by itself at a push (tools/gpu/watch.sh); by hand `tools/gpu/all.sh "<PUT address>" ["<PUT address for the films>"] "film=from-to" ...` | build 8 s (`npm run build` is tools/build.mjs: only what changed is read again, the checks side by side), check 24 s, films after it |
| the motion check, 26 films | `QUICK=1 PAGES=8 node tools/filmcheck/filmcheck.mjs` (`feed.mjs`, `glstub.js`: several browsers, the graphics answered in the page, nothing fetched it never reads) | was 142 s and more; the same numbers to the last bit |
| THE SAME CHECK WHILE A PIECE IS BEING MADE: any chapter, on any machine, NO BROWSER | `PLAIN=1 CH=e4c2 ENC_DIST=<a build> [FRAME=phone] [CHFILE=<the chapter as it will be>] node tools/filmcheck/filmcheck.mjs [film ...]` (`plainpage.mjs`: the built game in plain Node, a process a film; PLAN-B's find); one moment of a film picture by picture, before a mend and after it: `PLAIN=1 ... node tools/filmcheck/see.mjs e3c3 trance 33.2 33.4 owner`; what the shared people and camera would do to a chapter before a line is written: `TRY=people,camera` | the browser's own answers (the finale and the tree chapter, both screens, to the last digit) and the same twice over and every planted fault; one film 20 to 60 s even here with the machine full, a chapter about a minute; nobody waits for a browser's place. EVERY AGENT ASKS IT FIRST; the check a build has on the rented machine stays the gate, and it alone writes the pass |
| A QUESTION ASKED INSIDE A CHAPTER WHILE A PIECE IS BEING MADE, NO BROWSER, NO CARD: how near his hand comes to her door, how fast a look goes round, who stands in the picture at 36.2 s, tried on both screens before a second is written | `CH=e5c1 ENC_DIST=<a build> [CHFILE=<the chapter as it will be>] [FRAME=phone] node tools/filmcheck/ask.mjs <question.js> [another.js ...]`: the question is run in the chapter's own closure; `FILM('endB')` gives a film of episode 5 begun, to be laid at any second in any order; `await PLAY('devotee', (t, W) => ..., from, to)` plays one of episodes 1 to 4 and asks at every picture; `NDC(...)`, `YAW()` | 8 to 20 s at home, as many at once as there are cores: e5c1's three doors, two turns and five looks were solved with it in an evening, no film drawn |
| the check again on a build that stands | `tools/gpu/recheck.sh "<PUT address>"` | no new build |
| a film, every picture | `node tools/gpu/rec.mjs <out> <film> <from> <to>` (`CAP=shm`, the default: the browser writes each raw picture into memory, ffmpeg presses it: by the card on the small machine, by the processor where there are 24 cores or more) | 9 to 12 ms a picture: 4 to 5 times the old way; this working machine: 2,000 ms |
| any OLDER chapter's film as it is played, on a phone and a desktop, and what is seen in play | `source /root/env.sh; ENC_DIST=<build> SHEETS=<folder> bash tools/gpu/recall.sh <out> e4c2:exam e4c1` (a film, a chapter, or `all`; `PHONE=10 DESK=9` recorders; one alone: `node tools/gpu/recany.mjs <out> e4c2:exam`) | 9 to 12 ms a picture; the chapter's page is opened once a recorder and the chapter begun again before each film; 312 films (4 h 33 min) in 72 minutes beside other work. THE BEFORE of the twenty-four: machine 2, `/workspace/base/<chapter>/`, the build it is of `/workspace/base/_dist199` (docs/V35.0-BEFORE.md) |
| how long each person and each thing stands inside the picture, today and after an older film is cut again (R241) | `node tools/net/seen.mjs e4c5 --new <the chapter's file as it will be>` (`--only "ending C"` while it is being cut; `--jobs 4` on the rented machine): the net's stepper, plain Node, a phone and a desktop. A SHOT THAT WINS ITS PAIR BUT SHOWS SOMEBODY LESS THAN HALF AS LONG AS TODAY IS NOT DONE YET: the time is given back by the cut, never by undoing the picture that won | a whole chapter, both pages, before and after: 25 to 60 s |
| a question to the running game | `node tools/gpu/ask.mjs <file.js>` (examples in tools/gpu/q) | 0.5 s where it was 17 |
| HOW LONG A PLAYER WAITS FOR A CHAPTER | `CH=e4c1 FROM=e3c5 SLOW=4 ENC_DIST=<a build> OUT=<dir> node tools/probes/startwait.mjs` on the rented machine (`SLOW=4`: the page's own work at a mid phone's speed; `SAVE=<phase>`: Continue; `NEWGAME=1`). THE NUMBER THAT COUNTS IS THE ONE FROM THE CHAPTER BEFORE (`FROM`): a page opened fresh at `?ch=` has made most of the chapter behind its title and tells a fifth of the wait (e4c1: 5.6 s fresh, 33.8 s from e3c5, one build, one machine, 25 Dec 2026). A browser WITHOUT a graphics chip (GitHub's machines) waits for the chip's work in the page's own time: never its seconds. By function: `tools/probes/loadprof.mjs` (`WHOLE=1`) | under a minute each |
| the pictures a chapter draws itself as it is built (signs, shops' stock, papers, walls): a quicker way of drawing one, the same points? | `CH=e4c1 ENC_DIST=<a build> OUT=<a.txt> node tools/probes/canvasprint.mjs`, the same for the other build, then `diff <(sort a.txt) <(sort b.txt)` | half a minute a build |
| what a frame costs, before and after a change | `tools/farm/farm.py ask "frames" 'bash tools/farm/frames.sh time 4' --with x.diff` (GitHub's machines are quiet: the page's own milliseconds, `4` a mid phone's speed; `prof` by function; `CH=` any chapter); on the card `tools/gpu/hsgpu.mjs` (what it is asked for, pass by pass, and all it holds in memory), `tools/gpu/hsprof.mjs` | a quarter of an hour; never on a machine others are working on: only counts are true there |
| IS IT ALL THE SAME? asked of every change to how things are drawn, in what order, or where they stand, before it goes anywhere | `BASE=<the build before> ENC_DIST=<the build> node tools/gpu/hsame.mjs <chapter>`: every film from first second to last, every ending, every phase of play with a look all round and at each of its marks, a phone AND a desktop, three pictures a second at full size (one point one level brighter is seen). It says THE SAME TO THE LAST POINT, or which seconds changed, how much and where (and what the build before moves by itself), or NOT PROVED where a page brought nothing back; its exit is 0, 1 or 3. Never chosen moments: build 219 went live on sixty that were the same to the point, and between two of them a corridor stood dark for two seconds on a desktop | about six minutes for the finale |
| is anything set for one eye and read by another (a glass, the wet road, a second lens) | the same tool with `EVERY=1 FIRST=tools/gpu/q/eyes.js LAST=tools/gpu/q/eyes.last.js` (and `DESK=1` for the desktop): everything the picture is drawn with, held to what its own eye would have been given | five minutes a screen |
| a few moments at full size, to be looked at | `tools/gpu/hsame.mjs <chapter> <film>=<seconds>` for each build, the SAME list of moments, the base twice, then `python3 tools/gpu/hsame.py <a> <b>`: every point, every bone. With `EVAL=tools/gpu/q/...` it asks instead: `overdraw` (how often each point is painted), `order` and `plain` (what to draw last; who keeps the old order), `crowd` (bodies outside the picture), `twice` (one picture held twice), `steps` (light that jumps on somebody), `orders` (one instant drawn in three orders: does the order change a point), `gputime`, `paint` | a minute for forty moments |
| the page itself, for any script of one's own | `import { openChapter } from './tools/gpu/open.mjs'` : a page that stands open is lent by `pool.mjs` (started by up.sh; the same build, screen and flags, else one is opened as before; `POOL=0`: always its own). **One's own cut of the chapter, `CHFILE=<file>`, is laid in the standing page, and `PRE=` runs in one too: neither needs a page of its own any more, so leave `POOL=0` out.** (`AGAIN=1`: a recorder gives its page back for the next recorder. Off until it is proven that nothing of the last film stays in the pictures) | 0.1 s where it was 12 to 25; another cut 4 to 16 s and a quarter of the processor |
| strips and pairs from films | `row.py`, `pairs.py` (section 7) | |

**The browser** (his R221 to R223 and R227: "what kind of chromium or playwright or tools are you using ... Can it be even better?"). Google's own Chrome for Testing in the new headless mode, driven by Playwright, drawing on the card through ANGLE's VULKAN path. Its switches stand in ONE file, `tools/gpu/env.sh`, which every script and the queue read; change them there and nowhere else. Why these and no other, measured on 24 Dec 2026 (docs/research/V34.0-GPU-TOOLS.md): the lean browsers of GitHub (Lightpanda, Obscura, Moli) have no 3D at all, by their own word; the lean Chromes (headless shell, sparticuz) draw this game no faster; the card's OpenGL path leaves a whole wall or a face out of 1 or 2 pictures of every 100 without a word, Vulkan none in 1,060 (with the pictures painted on 2D canvases kept in the page's own memory, `--disable-accelerated-2d-canvas`: without that flag most pages opened with black walls). What made filming 4 to 5 times faster was how a picture LEAVES the browser (raw, through memory, packed by the card's own video encoder), and what is still slow is OPENING a page, not drawing it.

**A trap of kept builds** (H-BROWSER): with `ENC_DISTLINK=1` a kept build shares each file's bytes with `assets/`. A recipe that writes INTO an old .glb, .json or sound (`open(..., 'wb')`, `cat >`) changes that file in every kept build that has it, under its old name. Write a new file beside it, then `mv` it over; never write into the old one.

**A model made again needs its lighter lists cut again** (H-SPEED). `assets/w55cuts.glb` holds lighter lists of other files' own triangles (the street's and the lobby's things, the two leads for the soft focus). A shape made again (a lead's body or face, a car; not its paint, its weights or its takes) no longer fits them and is drawn whole, with no word: 144,000 triangles more in every soft-focus frame from build 173 to 197. They are cut again by themselves whenever the chapter is assembled; by hand `node tools/cutlists.mjs e5c5` (no browser; only what has changed, 0.2 s when nothing has, one to four seconds a body; the same models always give the same bytes). `build.py` stops until it is done.

**Where time hides** (each was found by measuring, never by guessing): the build made 188,000 searches in python (49 s, now 1 s: one table read once); the deploy asked the live site 895 questions one after another (90 s, now 3) and laid the files one by one inside Netlify (290 s in all, now 75); the finale searched 31 bodies at every loading for a fault that is not there (8.8 s of work, now 0.26). When something is slow: time its parts first, then mend the largest.

---

## 6. From an agent's folder to the live site

**THE CONVEYOR (R228): a push is a build.** `tools/gpu/watch.sh` runs on the rented machine (up.sh starts it): a push that brings a new `BUILD` number in build.py is built, checked and sent home to the next free address; its films (tools/gpu/films.txt) are job 02 of the queue from then on (tools/gpu/films.sh), on a copy of that build, sent to the address after it, and the watcher looks up again at once: the next push is begun while they are made (until 24 Dec 2026, 21:34, it waited up to six minutes behind them). They give way: no next film is taken while a newer build is being made, and once a newer one is live those not begun are let be. The pairs are laid against the last build that was filmed whole. `tools/conveyor.py <fresh deploy address> <the addresses' links in order>` runs at home under the Monitor tool and puts each build live as it lands (LIVE, REFUSED, FILMS: one line each). So steps 6 and 7 below are one act: raise BUILD, commit, push. **ONLY THE MAIN SESSION DOES IT, AFTER IT HAS READ THE WHOLE PATCH** (R160, "Dont u need to review each agent's code and work too"; 24 Dec 2026, 22:45: I had told four agents to carry their own judged work live and to be read afterwards; the session's own permission check stopped the fifth message, rightly, and all were called back). An agent films, checks and has its work judged, then hands over one clean diff; the main session reads it, merges it, pushes it and marks the commit as read: `git rev-parse HEAD >> $SHIPDIR/read.txt`. Without that line the conveyor holds the build and says HELD. Its price: two addresses a build (`slots.py`), and a fresh deploy address every 27 minutes. (Ten addresses fill the asker's record with 40,000 words' worth: a small helper asks for them, `slots.py --record` reads its record.) After its films the machine lays the moments of tools/gpu/pairs.txt beside the same moments of the build before, in an order drawn by lot, and sends them with the films (`SHIPDIR/pairs-<build>`, the key beside it): a blind judge can begin the minute a build is live. Every file whose name does not carry its hash (index.html, _headers, hud.html) goes home with every build: a build once stayed behind for the one that had not. A build that takes something away on purpose says so in its commit, a line `Gone, meant: a, b`. The working tree may go on to the next build at once: the gate reads the build's own commit.

**One conveyor at a time, and room on the disk** (25 Dec 2026): it stops by itself at twenty-seven minutes and says so; until then a second one is never started beside it (they share the list of addresses, not their locks). What an older chapter's build must say stands in its commit, each in a line of its own: `Chapters: e2c1 (what)`, `Films: e5c4`, `Unstepped: e2c1 (why)` where it has no table for the motion check, `Gone, meant: a, b (why)` for names inside a function that go: run `python3 -I tools/mergegate.py <the live commit>` BEFORE the push. This working machine has one to two gigabytes free: nobody keeps a copy of the tree, a build or films here.

**What a player sees is entered as a player enters it** (25 Dec 2026, R230's real cause): a picture that is to answer a report of his is taken from the title (Continue, or the selector), never from `?ch=`, first of all.

**Try it before you number it.** The motion check answers for the graphics itself, so a shader that does not compile, or a picture gone wrong, passes it. A change to what is DRAWN is pushed without a new BUILD number (watch.sh leaves it alone) and tried on the card: `bash tools/gpu/try.sh <commit> "node tools/gpu/edge.mjs"` builds it in a folder of its own and runs the question there.

1. **Read the patch, every line, what it removes too.** `git apply --check` first. A thing I do not understand is asked, not merged.
2. **A second reader** (the fork H-REVIEW) reads every patch against its neighbours: who else writes this bone, this number, this file; seeks, cuts, skips, replays, Continue; a file that never lands; a lost graphics context; phones' limits; other chapters.
3. **Merge one piece at a time** into the parts, `python3 -I masters/v33.0/assemble.py`, `node --check`, the piece's own tests. AFTER ANY PATCH IS LAID, whatever chapter it touched: `git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched` (a patch of parts: the chapter's file is put together; a patch made against the chapter's file: its change is carried into the parts). Since 24 Dec 2026 ALL twenty-five chapters are made of parts (the sixteen once written in one file: `masters/up/<key>/parts/`, masters/up/README.md) and every build refuses a chapter whose file is not the very file its parts make. WHAT A COMMIT MUST SAY, each in a line of its own, or the gates stop the build: `Chapters: e5c4 (what)` for every older chapter it changes (tools/mergegate.py then reads it name by name; without the line one changed byte stops it), `Films: e5c4, e5c5` for the films to be made after it, `Gone, meant: a, b` for anything taken away on purpose (an older chapter: never, R241), `Unstepped: e3c4 (why)` for a chapter with no table for the motion check.
4. **The gate:** `python3 -I tools/mergegate.py <the live build's ref>`: every function, constant, film, spoken line, sound, word, asset, engine verb, harness and doc the game had against what it has. It must say `THE GATE: nothing lost`; a thing meant to go is named (`--gone=a,b`). It stands inside the deploy too: a build that lost something is not sent. **A NEW GUARD IS RUN ONCE ON THE RELEASE MACHINE'S OWN COPY (`cd /root/enc; . /root/env.sh; ENC_DIST=/root/dist ...`) BEFORE IT STANDS IN THE GATE**, never only here or in a farm job's whole tree: that machine keeps some folders of the project and no others (tools/gpu/up.sh `folders`), and the inventory's stage, asked there for the first time by build 243, was refused for twenty-four chapters for one page it could not find (25 Dec 2026, 06:58). A guard that reads a folder says so when it is not there, and names it in that list.
5. **Commit and push** (several agents share the tree): `(flock /tmp/enc-git.lock env ENC_COAUTHOR="<this session's name>" timeout 280 sh tools/gitsave.sh "vNN.0: <what>" <only the paths meant>)`. `build.py` BUILD goes up with every build that goes live.
6. **On the machine:** `cd /root/enc && git checkout -q -- . && git pull -q; bash tools/gpu/all.sh "$(cat /root/u/r2)" "open=5-60" ...`
7. **At home, started at the same moment, in the background:** a fresh deploy address from the Netlify connector (`deploy-site`, 30 minutes; a command argument only, never a file), then `SHIPDIR=$S/gpu python3 -I tools/ship.py <the results' link> "<deploy address>" --say "<what is new, one line>"`. It waits for the results, refuses if the motion check did not pass, proves every file, deploys, compares every served file with the build, writes the records (tracker, CLAUDE.md's LIVE NOW, tools/live.json), clears old snapshots, commits, pushes. Push to live: about five minutes, none of them mine.
8. **A pass belongs to a whole build** (every file's name carries its hash), never to a chapter alone.
9. **Refused?** Read the NEW lines. The game's fault: mend, push, again. The check's own fault: mend the tool, `recheck.sh`.
10. **While it ships**, look at the films and send them to a judge; what loses is taken out in the next build.

Two or three pieces go into one build when they are ready together; nothing waits for a third.

**THE LIFT DESK (v35.0): AN OLDER CHAPTER'S PIECES, LAID AND ASKED ALL AT ONCE.** `sh tools/lift.sh <chapter>[,<chapter> ...] <piece> [<piece> ...]`: the pieces in their order (a `.diff`; or a recipe, `'run:bash masters/v32.0/people/stand.sh'`, for bodies made again; `<piece>.said` beside a diff holds what its commit must say, `Gone, meant: ...`) on the branch's last pushed commit, in a copy of its own on a farm's machine, NEVER ON THE WORKING ONE: one job on the second rented machine while it takes asks (3 to 7 minutes), else on GitHub (15 to 30; its page comes home by itself). Put together, built once, and asked everything side by side, each chapter for itself: the build's nine, the merge gate, chaptertest, askscan, the seams' table, the faces, the motion check on both frames, the net with the chapter's allow files, the inventory as it runs, the words on the page, the ways in (`--only a,b`, `--skip a,b`: what somebody has asked already is not asked again). ONE PAGE comes back, GREEN or RED: every finding names the piece that brought it, and what was there before any piece is told apart as today's own. It merges nothing. Whoever read the pieces lays the same ones by the same code, `sh tools/lift.sh --lay <chapter> <the pieces> --sha1 <the page's>`, and is told whether the chapter is the one that was asked.

---

## 7. Finding what is wrong

**Judges who do not know.** I never score my own pictures (from the video he sent: docs/research/V34.0-VIDEO-BayOupeBCAU.md). `pairs.py <out> <seed> <films before> <films after> open:15:1.2:4 ...` lays the same moments of two builds one over the other in an order drawn by lot, the key kept aside; a FRESH general-purpose agent (never a fork) judges each pair and names the faults with their place; then the key is opened. **What loses is thrown away**, place by place. On its first day the judge refused a light I had looked at and liked: violet edges on every wooden frame. Its report is read for the faults in both rows as well. It costs some 300,000 tokens for ten pairs: six to ten pairs that matter, each opened once; the seconds are the FILM's, checked before the strips are made (three of mine once showed a taxi instead of a walk).

**Hunters.** After a day of merges, forks that only read and prove: the faces, the flow (endings, saves, sound), the world and light, the older chapters against two days ago, what is missing (every thing in every scene, counted), the recipes, the merges. On 24 Dec 2026 they found 25 faults that every test had passed, several plain to see: black shoes, wounds on a neck, a button that said the opposite of what it did.

**Every change gets a verdict.** `python3 -I tools/hunkledger.py make <ref> <folder>` numbers every changed piece since a ref and deals them to readers; each writes sound, meant or FAULT with a reason; `check <folder>` says what nobody has read. *"Checking every changes, updates, code, merges."*

**Looking back.** `python3 -I tools/mergepast.py --patches <folder>`: every line agents ever handed in, looked for in the game today.

**The motion check** (tools/filmcheck, its README): 26 films stepped 30 times a second: lens, snaps, trembling, gliding, pace, walls, doors, the car, seats, distance, faces, eyes, no smile on Zavier, every body's shade. A fault of a kind he has named goes into it the same day.

**A real performance is checked with its sound on**: a face timed on a lab machine twitched at the first word on every real phone (tools/face/lates.mjs holds it now).

**A mend is a change**: it goes through the same road. Several of that day's faults were made by the mend of another.

---

## 8. Which service for what, all at once

| Service | Best for | Notes |
|---|---|---|
| **Higgsfield, the rented card** | everything heavy: builds, checks, films, light bakes, Blender Cycles on OptiX, any model that must be run | section 4 |
| **Higgsfield, generating** | reference pictures (GPT Image), material maps (0.12 credit a picture), pictures made larger, a finished body cut into parts, bodies from several views | prices and catches: docs/research/V34.0-HIGGSFIELD-TOOLS.md. **Never a video for the game** (R192 to R194) |
| **Meshy** | a person: picture to body, its rig, its animations; props; text to motion | docs/ANIMATION-LIBRARY.md first; the standing rules on bodies and hands; a job's files live three days |
| **Blender** (bpy 5 in a venv) | meshes, light baked for a place or a body, paint laid out again, simplifying | never faces' acting (docs/research/V34.0-HIGGSFIELD-BLENDER.md) |
| **ElevenLabs** | voices, music, effects; several takes side by side | the Audio pipeline in CLAUDE.md; check the balance, never estimate |
| **Netlify** | the live site | `ship.py` alone deploys |
| **GitHub** | the code, and the road to the rented machine; `gh api` | public: no secret, no photograph of anybody |
| **Google Drive, Sheets** | the text sheet | docs/EDITING-TEXT.md |
| **Web search, public projects** | how others do it, before a second try at anything (R134, R178) | written down with source and licence |

Work that waits on a service (a generation, a rig, a bake) is started first and picked up when it lands; its place in the queue costs nothing.

**What each study found** is in section 11: read the one that fits before starting a craft again.

---

## 9. What to do while something runs

There is always one of these: the next message of his; the next patch to read; the next piece to split off; a judge to send; the films of the last build to look at; the records; the checklist; the old chapters' list; the room on the disk (`df -h /`: under 2 GB free, clear finished agents' films and snapshots; never a source, his files or a tool).

---

## 10. Records, one command each

- His message: `python3 -I tools/rec.py "<his words>" "<what is done with it>" "<ask>=<state>" ...` (plan section 0, checklist, push). Later: `tools/rec.py --state <R> <n> <state> "<note>"`. States: live, said, rule, you, open, now.
- The checklist page: `python3 -I masters/v33.0/asks/asks.py <out.html>`, then republished.
- The release's own records: `ship.py`. What a release was: docs/HISTORY.md at its end. A lesson: docs/LEARNINGS.md. A fault of a merge: docs/V34.0-MERGE-AUDIT.md. A standing rule of his: CLAUDE.md. A better way to work: this file.
- The rented minutes: docs/V34.0-GPU-LOG.md.

---

## 11. What was studied, and where it is

| Question | Read |
|---|---|
| What can Higgsfield do for a 3D game, at what price | docs/research/V34.0-HIGGSFIELD-TOOLS.md; the whole site read (2,776 pages): V34.0-HIGGSFIELD-SITE.md |
| Its Blender page and add-on; Blender and a rented card in our 3D | V34.0-HIGGSFIELD-BLENDER-PAGE.md, V34.0-HIGGSFIELD-BLENDER.md |
| Games others made with an agent, Blender and Higgsfield, and how | V34.0-HIGGSFIELD-CASES.md, V34.0-VIDEO-BayOupeBCAU.md |
| How a face acts like a real one | V34.0-FACES-LEARNT.md first (the numbers), then -MIND (how a face behaves), -DRIVE (from a voice to a face), -CAPTURE (a performance without a studio), -STATE (the state of the art), -HIGGSFIELD-FACES, -AAA-HEADS |
| How our expression engine is built, and every new person's face | docs/FACE-STANDARD.md, docs/V34.0-FACES-PLAN.md; -FACES-ENGINE, -FACES-RIG, -FACES-SURFACE, -FACES-CAST |
| How a film is shot | V34.0-LENS.md (Until Dawn's camera measured), V33.0-CINEMATOGRAPHY.md, V33.0-UNTILDAWN.md, docs/V33.0-E5C5-SHOTS.md |
| Light on people and rooms | masters/v34.0/light/README.md, masters/v33.0/light |
| Walks | tools/gaitsym.mjs, docs/ANIMATION-LIBRARY.md, masters/v34.0 notes in docs/v34-notes/ |
| What the agents of 24 Dec 2026 wrote as they worked | docs/v34-notes/ |

**The conclusions, in one breath.** Nothing on sale makes a 3D face act: the best faces are recorded from real people, so ours wear a real performer's recorded brows, lids, cheeks, head and body, second by second, under our own voices, small and slow for Zavier. A picture reads as real when a person is lit by the place they stand in, has a shade under them and hair with strands, and when the camera is held by somebody: it breathes, stands still unless a push means something, and lets a cut land where the eye does not expect it. A walk is even left and right, its feet hold the ground, its pace is the moment's. And what tells good from bad is a stranger with two pictures, not the one who made them.
