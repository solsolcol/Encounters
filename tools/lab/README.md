# tools/lab · a film directed in an open browser (v33.0, 22 Dec 2026)

A chapter's film is changed and seen in seconds, without a build: a browser is left open on the last build's snapshot with the chapter as assembled now laid over it (tools/probes/lab.mjs), and
these ask it for pictures and measures. `export LABHOME=<a scratch folder>` first; run from the repo root. Written for episode 5 chapter 5 (the names of its films are in the tools).

- `sh tools/lab/labstart.sh n W=1280 H=720 MINS=300` a desktop's; `... q PHONE=1 DPR=1.5 MINS=300` a phone's. `ENC_DIST=<snapshot>` for another build's engine. Stopped by `touch $LABHOME/lab/n/in/stop`.
- `python3 tools/lab/fshots.py n o 12.5,40` the opening film photographed at moments of its own clock.
- `python3 tools/lab/xfilm.py n h "<js giving {T, X}>" "1=1.5;2=T.zv55m2+4"` any other film, at moments of ITS clock (the lab's own film stays at 43 s, so its captions and its fade never lie over it).
- `python3 tools/lab/xend.py n A - "1=1.5;2=T.link+10"` an ending.
- `python3 tools/lab/lean.py n knock "<js giving {T, X}>" 0.1` how far each person's back leans from upright, frame by frame, played in order (Chad's R104: a flinch laid on again each frame).
- `python3 tools/lab/doorclip.py n knock "<js>"` their posed skin against every door's leaf as it swings (R87).
- `python3 tools/lab/headoff.py n A zavier "T.zv55a3+2"` how far a drawn head is from where the close shots aim.
- `W=880 python3 tools/lab/sheet.py out.jpg 2 <pictures>` pictures laid side by side.

Added 22 Dec 2026 from the session's scratch folder; each line is the file's own first comment line:

- `python3 tools/lab/bodyjerk.py <lab> <film expr giving a film X or "cur"> <t0> <t1> [fps]` every person of a film stepped as it plays, frame by frame (no drawing): each head, hip and foot read against what carries them
- `python3 tools/lab/carsweep.py <lab>` the taxi's body swept along its whole way in the opening against EVERY triangle drawn near it (not a list of things I thought of)
- `python3 tools/lab/pillar.py <lab>` the taxi's real mesh (and the cabin's, where it stands in for it) against every solid of the porch and the street, through the opening
- `python3 tools/lab/view.py <lab> <film second> <ex,ey,ez> <lx,ly,lz> <vertical fov> <out.jpg> [who]` the film's moment seen from ANYWHERE. With `who` the eye and the look are offsets from that person's place, turned with them (x their left, z before them)
- `python3 tools/lab/handframe.py <lab>` her right hand's own frame, from its skin: the palm's normal, the fingers' way, its size, in the hand bone's frame; and what the pulling pose makes of it
- `python3 tools/lab/handtwist.py` (no comment line in the file; from its code) her pulling arm's bones turned by a few test angles in the opening, each read back
- `python3 tools/lab/loopread.py` (no comment line in the file; from its code) Cheryl's and Zavier's walking takes read for their length, pace and the worst moment inside the loop
- `python3 tools/lab/loopfind.py <lab> <who> <take> [tmin] [tmax]` the two moments of a take that meet best: every joint's turn, the hips' height, and how fast each is moving there
- `python3 tools/lab/stance.py <lab> <who> <take>` how fast a walk really goes: each foot's own speed back over the ground while it is planted
- `python3 tools/lab/texmem.py <lab>` every picture the chapter holds on the graphics chip: its size there with its smaller copies, and what draws it
- `python3 tools/lab/fcheck.py <lab> [film ...]` the standing check's measuring half run in an open lab

## Several at work at once (23 Dec 2026, R159)

`sh aglab.sh <agent> <lab> [PHONE=1 W=390 H=844 MINS=60 ...]` opens a lab on an agent's OWN copy of the parts (scratch `ag/<agent>/parts`, assembled with `ENC_PARTS=... assemble.py --out ...`),
over the last build's snapshot with the new asset files beside it; at most three labs at once and only with 3 GB of memory free (each browser on the finale holds 2.6 GB); it waits its turn and says
`open`. `sh aglab.sh stop <lab>` closes it. A lab at rest draws nothing (tools/probes/lab.mjs holds the page's frames between requests: before that an idle lab ate a whole core). The copies here are
the scratch folder's own scripts as they stand; they carry that session's scratch path at their top.
