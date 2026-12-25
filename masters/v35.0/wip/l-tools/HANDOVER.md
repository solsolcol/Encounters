# L-TOOLS: HANDOVER (25 Dec 2026, 08:20 UTC, tip 65747621)

For a new helper who knows nothing. You need the project on GitHub (solsolcol/encounters, branch claude/vigilant-maxwell-frsy11) and this folder's text files, no more. Below, F is this folder as you find it: F=<path>. Every command is run from the project's own folder.

## What the lane is for
Every older chapter is being lifted to the finale's level, nothing removed (docs/V35.0-ALL-CHAPTERS-PLAN.md; Chad's R238 to R244). This lane keeps the two tools between a helper's work and the live game:
1. THE MOTION CHECK, tools/filmcheck/ (its README.md first): steps every film of a chapter thirty times a second and tells what a viewer would see as broken. A chapter's lists: allow.json (meant), baseline.json and baseline-phone.json (known, to be mended, may only shrink).
2. THE LIFT DESK, tools/lift.sh (the head of tools/lift.py first): lays the pieces of a parcel over the newest tip in a tree of its own, builds, asks every check at once, writes ONE page: green, or which piece brought what. Its word to MAIN is one line: nothing gone, or what is.
Rules of the lane: commit nothing (MAIN reads each diff, merges, pushes, deploys); nothing heavy on the working machine (its disk is full: no build there); a check runs on the farm (tools/farm/farm.py) or in a tree of its own, never writing into the shared one; never cancel a GitHub run; rent no machine.

## Where it stands
MERGED, nothing left to do: the exact check and 46 lists (49fffe90), the shorter lists of the 244 chapters (14e69688), the lift desk with the ways-in test and the inventories, chapter 2's altar on Continue (build 246). The desk over all 24 live chapters: nothing gone in any.

### PIECE 1: the guard "never landed". READY TO MERGE
File: 1-never-landed.patch, sha1 75eecd35a032, over 65747621 (filmcheck.mjs, page.js, README.md of tools/filmcheck).
What it does: before each film the check waits, by name, for everybody of the chapter's table, every door it names and every file the chapter asked for (the taxi, his bag). Who has not come in four minutes (LANDMS=<ms> for another wait): that film is NOT READ, in every chapter and the finale; no pass is written, exit 1, and --rebase lays no list. Why: on 25 Dec the gate of episode 5 chapter 1 had PASSED with Grandmaster Pho nowhere in its eight films.
PROVED (first rented machine, beside /root/enc, 08:00 UTC): the live finale PASSED whole on both frames (26 films, 0 known, 14 meant, 68 s and 62 s: no slower). Without Zavier's body, and without the taxi: 26 films not read, exit 1, no pass. Older chapters: e5c3 without Desmond and e4c4 without Pho the same, no list written. Live ch1 to ch5, e2c1, e5c1 to e5c4 on both frames: nothing lacking, nothing new.
LEFT: to merge it. (The other fourteen live chapters, e2c2 to e4c5, were not read with it: the second rented machine died with those jobs. The run in piece 2 reads them.)
NEXT COMMANDS:

    git apply --check $F/1-never-landed.patch && git apply $F/1-never-landed.patch
    # if it does not lie any more, the same edits by their words (it stops at the first it cannot find):  python3 -I $F/ex3/edit6.py tools/filmcheck/
    node --check tools/filmcheck/filmcheck.mjs && git diff --stat        # three files

COMMIT: "filmcheck: a film read without one of its people, a door or a file of the chapter is not read, in every chapter and the finale; no pass and no list is written from such a run (proved with Zavier and the taxi taken out of the finale, Desmond out of e5c3, Pho out of e4c4)"

### PIECE 2: known.mjs and docs/V35.0-KNOWN-SEEN.md. WRITTEN, NOT YET PROVED
File: 2-known-seen.patch, sha1 041816499f1f, lies OVER PIECE 1 on 65747621 (known.mjs new, docs/V35.0-KNOWN-SEEN.md new, filmcheck.mjs, page.js, README.md, tools/lift.py).
What MAIN asked: from every known list what can be SEEN, worst first (how far over its limit, times how much of the picture the person fills), film, second, who, which part, one line each, twenty a chapter at most and the sums; the check's end and the desk's page carry the same lines; a table of all 24 as the movement lanes' order of work; no limit touched, no list longer.
What is in it: `node tools/filmcheck/known.mjs [chapter ...] [--top 20] [--md] [--from <folder of answers>]`; page.js writes `big` on each fault (the most of the picture's height the person fills); every run ends with its five worst and says the worst on its last line (which still begins with PASSED: or NOTHING NEW:, tools/ship.py and tools/gpu/verdict.py read it); the desk's page has them before "To lay".
WORKS: known.mjs on today's lists: 2,155 faults seen in 21 chapters (e4c4 389, e3c3 303, e4c5 276, e3c4 154, e4c1 152, ch5 144 ...). The page in the patch is made from the lists, which do not hold `big` yet, and says so: somebody far off stands too high in it.
NEVER RUN: `big`, the check's new end, the desk's new end.
NEXT COMMANDS, piece 1 merged or laid first (about 12 minutes on GitHub's free machines, nothing rented):

    git apply --check $F/2-known-seen.patch && git apply $F/2-known-seen.patch        # or by its words:  python3 -I $F/ex4/edit7.py ./
    git add -N tools/filmcheck/known.mjs docs/V35.0-KNOWN-SEEN.md        # two new files: without this the next line leaves them out
    git diff --binary HEAD > /tmp/both.patch        # what is not on GitHub yet goes with the ask (look that it holds only these pieces)
    set --; for k in e4c4 e4c5 e3c3 e4c1 e3c5 e3c4 e4c2 e4c3 e3c1 e3c2 ch5 ch1 ch3 e2c5 e2c2 e2c4 e2c1 e2c3 ch4 ch2 e5c1 e5c2 e5c3 e5c4; do set -- "$@" "seen $k" "bash farm-with/seen.sh $k"; done
    python3 -I tools/farm/farm.py ask "$@" --patch /tmp/both.patch --with $F/ex4/seen.sh --by LTOOLS --mins 25 --on github        # in the background; it prints its id. (THE FAULT OF THE LAST TRY, 25080422-LTOOLSseen: the command left out "farm-with/", all 24 ended with "No such file")
    python3 -I tools/farm/farm.py files <id>; mkdir -p /tmp/seen; find /tmp/enc-farm/<id>/files -name "*.json" -exec cp {} /tmp/seen/ \;        # 48 files, <chapter>-desk.json and -phone.json
    python3 -I $F/ex4/same-seen.py /tmp/seen        # both numbers 0: what is seen did not change
    node tools/filmcheck/known.mjs --from /tmp/seen --md > docs/V35.0-KNOWN-SEEN.md        # the page with how much of the picture each fills
Then the finale once on each frame, TWO asks (two jobs of one ask on a rented machine share one tree and both write pass.json): "node tools/filmcheck/filmcheck.mjs" with QUICK=1 PAGES=4, and the same with FRAME=phone; the last line must begin with PASSED:. The first desk page asked after the merge shows the desk's new end.
COMMIT: "filmcheck: known.mjs, what still stands on the known lists and can be seen, worst first; every run and the lift desk's page end with it; docs/V35.0-KNOWN-SEEN.md, the movement lanes' order of work (no limit touched, no list longer)"

### STANDING DUTIES
- A parcel of an older chapter lands: `sh tools/lift.sh <chapter> <piece.diff> [<piece.diff> ...]` (add --on github where no rented machine stands); one line to MAIN: nothing gone, or what is. Waiting when the week ended: E5-MOVE's e4c5, e4c3, e4c2, e4c1; e4c4's movement; PLAN-A's five; PLAN-C's thirteen; PLAN-B's seven.
- A build that changed an older chapter's films is live: its known lists laid again, shorter, from the LIVE file: `python3 -I tools/farm/farm.py ask "lists <ch>" "bash farm-with/lists2.sh <ch>" --with $F/ex2/lists2.sh --by LTOOLS --on github`, `farm.py files <id>`, then <ch>-baseline.json and <ch>-baseline-phone.json go to tools/filmcheck/<ch>/baseline.json and baseline-phone.json, one diff to MAIN.

## Tried, and not worth doing again
- Counting a file the film itself asks for as it goes (the finale's w55season): it can never land while the film is stepped; it stopped a healthy finale.
- Reading older chapters in Chrome: plain Node gives the same rows to the last digit (e3c2, ch1, e2c5 held against each other); PLAIN=1. A machine choked with browsers kills them and proves nothing.
- Laying each list on two machines: 46 lists came out the same to the last digit.
- A longer curtain to settle a crowd: what settled it is one count of pictures and a row of chances for each picture (merged).
- Writing `big` into the 46 lists at once: refused by me, parcels in flight carry changes to those files; each list gets it as it is laid again.
- Two jobs that write pass.json or a list in one ask on a rented machine: they share a tree; one ask each, or --on github.

## Files
Worth keeping (text, about 200 KB): this file, STATE.md, the two patches, ex2/lists2.sh, ex3/ (edit6.py, make.sh, prove.sh, sweep.sh), ex4/ (edit7.py, known.mjs, make.sh, seen.sh, same-seen.py, V35.0-KNOWN-SEEN.md). The two make.sh hold this machine's paths and only cut the patches again; edit6.py and edit7.py do the same from any place. Not worth saving: w/, ex/, out/, now/, pa/, ex2's answers (older scratch, all of it merged). No file here that is not text is needed; the live build itself is what Netlify serves, and the farm brings its own.
