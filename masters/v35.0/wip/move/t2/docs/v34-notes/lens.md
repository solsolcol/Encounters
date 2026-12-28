# H-LENS · notes as it goes (24 Dec 2026)
Until Dawn's recordings were no longer on this machine: its film was read where it stands (the Internet Archive's public PS4 longplay), by a rented machine, no picture kept. Seconds of Part 1: 500 to 1,400 (p1a, p1b), 1,880 to 2,210 (t1), 2,560 to 2,860 (t2), 3,560 to 3,890 (t3), 4,000 to 4,300 (t4); Part 3 2,400 to 2,900; Part 4 1,500 to 1,900. Ours: the films the card took of build 179c, and the lens itself out of the chapter (track.mjs).
Instrument: cam.py (background followed picture by picture, people masked out: two segmenters; a cut is where nothing of the last picture is found again: all 19 of the opening's cuts found, none false).
Theirs, talking scenes (t1 to t4): shots 2.8 to 4.4 s in the middle, a quarter under 2 to 2.9, a tenth over 8.5 to 14. 45 to 65 of 100 standing shots do not push; pushes in 20 to 33, out 12 to 33; size of the push 0.05 to 0.5 % a second. Float aside 0.3 to 0.9 % of the height a second. Hand aside 0.08 to 0.22 % of the height RMS at 0.1 to 0.35 Hz, 0.05 to 0.19 at 0.35 to 0.8, 0.014 to 0.065 at 0.8 to 1.6, 0.006 to 0.02 at 1.6 to 3.2; up and down a third of that; roll 0.02 to 0.03 degrees.
Ours before: 4 shots in 5 push in, 1.3 % a second; nothing at all over 0.8 Hz.
Cuts: theirs 21 % within 0.6 s of a line's start, spread; ours 45 %, more than half of those in one tenth of a second (0.12 to 0.15 s before the line).
Blows: 2 to 9 % of the height in 0.07 to 0.25 s, roll 1 to 3.7 degrees, no spring back. Ours 1.3 % and 0.2 degrees.
Faces: theirs 35/41/50 % of the height across; ours 16/19/22 on a phone (41 % of its width), 17 to 20 on a desktop.

## Built and read (24 Dec 2026, about 18:05 UTC)
- The whole study with its table: the patch's `docs/research/V34.0-LENS.md`. The patch: `ag/h-lens/patch.diff`; the same edits laid on any newer parts: `python3 -I ag/h-lens/apply.py <parts folder>` (it refuses if a string is not there exactly once).
- The instruments: the patch's `tools/lens/` (README). They read either game with one ruler.
- My two motion-check runs of 17:36 and 17:43 wrote `tools/filmcheck/last.json` in the main tree (swept into commits 065255f3 and aa5b0a1e). Nothing reads it for the deploy (pass.json does). The last one that is not mine is in ba9d5150.
