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
