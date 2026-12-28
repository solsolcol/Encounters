# HUNT-FACES (R224, 24 Dec 2026): what was wrong in the moving faces, whole

Read top to bottom: src/faces/{index,mix,track,head,skin,lids,surface,cast}.mjs; masters/v33.0/parts/c_zface.js, now and as it stood in build 168 (645dce49); c_cast.js where the file lands and the frame's order; c_play.js where a line is said; main.js `ctx.faces` and `voiceAt`; assets/faces-e5c5.json against its reader, the registry, SECS and the 144 sound files. Everything run was run in Node on the three real heads with the films' real times. No picture was looked at, and nothing was run in a browser by me.

## Faults
1. LIVE in build 179. As a voice begins late, which it does on every device, the performance was put back with the lips in one picture: brows and corners thrown at the first word. cast.mjs byEar, mix.mjs playedAt. Merged 85f9fbdf.
2. One clock for everybody (HELD): with two people in the picture and the film standing still, both faces dead. No scene of the finale has it today (only she is drawn where a film waits). Merged 85f9fbdf.
3. In play: a performance in at full weight at the first word, `enter` holding the lips a third of a second. Merged 258ce68b.
4. Mine, made by the mend of 1. A film shown twice in one sitting (an ending again from its card): its first picture is the face the last showing ended on. patch3.diff (cast.mjs, 2 lines). NOT IN.
5. Since build 179. While the other voice speaks through him (zv55v1 to v12) the notes' own face is skipped for a damped talker's: eyes held wide 0.23 -> 0.07, brow 0.17 -> 0.04, nostrils 0.10 -> 0, the quickest brow 0.93 a second for 0.23. patch4.diff (mix.mjs, one condition). NOT IN. A question of look as well: H-ACT damped those lines on purpose; judged here by the notes' words ("open, steady, sure") and by numbers.

## The check that sees them: tools/face/lates.mjs
`node tools/face/lates.mjs e5c5 [late play still again story round lips]`: about 20 s, no browser, exit 1 past a limit. On the faces of build 179 (28102ba3): 10 of its 17 lines are faults. On the tree with patch3 and patch4: all 17 pass. Without patch3: exit 1 on `again`.
`lates/times.mjs` reads the films' times again off a build (needs a browser). The times now in lates/e5c5.json were taken at 17:17 UTC from the machine's build by the script it was made from. times.mjs itself has not run yet: its job waits in the machine's queue, its words will be in /root/done/12-hunt-faces.log.

## Found sound
- 144 lines: file, registry, SECS, score, lips, performance agree in length; every key present both ways; every line said aloud by the three has lips, notes and a performance.
- Nothing out of range or not a number: every film at steps of 0.1, 0.033 and 0.01 s (970,000 faces, with patch3 and patch4 in), 380 made-up stories; the same face for the same moment.
- Lips meet on every m, b and p of the three heads (3,757 pictures, none open past 0.6 mm).
- Skin's lines, blood and wet over every film: in range, never thrown.
- A line gone, no lips, no performances, no scores, no moments between, an empty file, no file yet: nothing throws.
- Play: the player walking round her at 2.6 m/s, 0.6 m off: her eyes at most 129 degrees a second (limit 140).
- The lids' and lashes' code moved into the engine is the finale's own to the letter.

## Not faults, worth knowing
- `lid(d, k)` is not a number for a blink of strength 0; no line has one.
- A startle over a performance lays the shapes no performer has twice (0.12 -> 0.17): not seen.
- "Played to the lens" (R180) does not reach a performance: a face small in a wide shot plays at life size.
- The feelings written for his two typed replies (zv55a5, zv55a6) are read by nobody: "Message" shuts the whole face's score. The moments written between them do play.
- `life` (149 KB of the file, 30 KB as sent) is read by nobody while `alive` is 0 for all three; the notes' own events under a performance are 232 KB, 43 as sent.

## Not done by me
In a browser: skip, menu, hidden tab, Continue into each phase, another chapter and back, a lost graphics context (H-REVIEW's queue). skin.mjs and surface.mjs as drawn: the engine test's facesDrawn and facesLight, not run again.
