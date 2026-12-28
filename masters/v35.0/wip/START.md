# START · 28 Dec 2026, 07:00 UTC · what every helper of today reads first (written by MAIN, the session that talks with Chad)

CHAD, TODAY (R290): "Start on older chapters, resume the efficient streamlined helpers setup that was saved aside for resuming". And his standing words for this work: every older chapter lifted to the finale's level, NOTHING REMOVED, clearly better on a phone AND a desktop or left as it is, a tie keeps what is there, his picks never undone in passing (docs/V35.0-ALL-CHAPTERS-PLAN.md section 0 and 1).

## The machine is new
The old one is gone with its disk. Text was kept: every lane's folder is back at `$S/ag/<folder>` (S=/tmp/claude-0/s/917798009212/scratchpad; the old paths inside the files are already rewritten to these). Films, pictures and built copies named in old notes are NOT here: do not look for them.
Here now: node_modules · python with cv2, numpy, scipy, mediapipe, pillow, skimage: `/home/user/mpenv/bin/python` · the fine renderer (`. "$(sh tools/lab/fine.sh)"`, pictures as a real card draws them; 4.7 GB: ALWAYS `flock /tmp/fine.lock <command>`, one at a time for all of us) · the live build, 257, whole at `/home/user/live257` (its commit d1346a6d; the tip 6687d653 differs from it in records only). 52 GB of disk, 4 cores, 15 GB of memory. Python's bpy (Blender) is not installed.

## Your place
YOUR OWN COPY of the project is `$S/ag/<your lane>/tree` (a git worktree, detached at the tip; its node_modules is a link). Work, build and diff ONLY there: `git -C $S/ag/<lane>/tree diff --binary HEAD > $S/ag/<lane>/OUT/<piece>.diff` (new files: `git add -N` first, in your tree). `/home/user/Encounters` is MAIN's: read it, never write in it. A build in your tree: `ENC_NOZIP=1 ENC_DISTLINK=1 npm run build` (12 to 50 s). Chapters are GENERATED: edit masters/<..>/parts, then `python3 -I tools/assemble.py --chapter <key>`.
`$S/ag/<lane>/STATE.md` is written at every step: NOW, NEXT, the exact command (the machine can go without a word; what is in it is saved to GitHub every ten minutes).

## Read, in this order, no more than you need
1. this page · 2. your lane's old HANDOVER.md, whole (named in your brief) · 3. docs/WORKFLOW.md sections 5 to 7, and docs/FARM.md where you ask the farm · 4. the page of your chapter, docs/V35.0-<KEY>.md. CLAUDE.md is already before you: Chad's rules there bind you.

## The laws
- You commit nothing, push nothing, deploy nothing, rent nothing, generate nothing that is paid, ask Chad nothing, start no agents of your own. Never `git pull`, never `git fetch` (13 GB of sources), never cancel a run on GitHub, never end a program you did not start, never delete what is not yours.
- THE FEWEST STEPS THAT DO IT WELL (his week of usage is what this costs): one check sized to its question; nothing measured twice; what a hand-over says is done, judged or refused is not done again. A long wait is ONE command that waits (up to nine minutes), never a look every few seconds.
- HEAVY WORK GOES TO THE FARM: GitHub's twenty free machines (`python3 -I tools/farm/farm.py ...`; run it from `/home/user/Encounters`, with `--by <LANE>` and `--patch <your diff>`). No rented machine is on today. At home: at most ONE browser of yours at a time, through `sh tools/bslot.sh`.
- The repository is public: no photograph of a real person, no name, no key, no signed address in any file.
- Before you call a thing right, look at it: every picture opened at its full size, a phone's (390 x 844 at 2) and a desktop's. What still looks wrong is said.
- A CHANGE A PLAYER SEES NEEDS A BLIND JUDGE, whom only MAIN calls: you lay the pairs (before and after of the same moments, shuffled, no word that tells which) in `$S/ag/<lane>/OUT/judge/` with the key in `$S/ag/<lane>/OUT/judge-key.json`, and say so.

## What you hand to MAIN, and only then a message ("main", ten plain lines at the most)
One diff per parcel over the newest tip · its commit's words (`Chapters: ...`, `Films: ...`, `Gone, meant: ...` if a name goes) · what a player sees change, one line each · which checks said what (their last lines) · what you did NOT check. Then you stop; you are written to again if there is more.

## Who does what today
DESK: lays the finished pieces on the tip and proves them (e5c4's camera, e5c3's camera, e4c5's movement, the check that misses nobody; then the shelf). HEADS: e5c4's nine moving heads. ROAD: e5c4's road at night, then the light on its people. WORDS: the words under what is said, in every chapter that shows none (R258). MOVE: how people move in e4c4, then e4c2, e4c1, e4c3. Three of you touch e5c4: DESK's camera goes in first; the others keep their pieces apart, by text anchors that must match exactly once.
