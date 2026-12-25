# The wait before the finale, a little shorter, by three small cuts that touch nothing on the title (H-LOAD, 25 Dec 2026)

**What is changed** (the finale alone; 7 files, 8 of the live lines written again, each beside its place):
1. `b_worldx_life.js`: the street's people are set on the ground by the same sums, but their whole family is asked for its place once a body and not at every point of its skin.
2. `c_cast.js`, one line: the two heaviest files of the chapter (8 and 7 MB, the two people's full bodies) are asked for with all the others. They were asked for only once their lighter bodies stood, so they came last, everything else waiting for them.
3. The engine rests under the black (seam 117, `render: { curtainRest: true }`, opt-in, the finale alone declares it): while a loading screen stands over the world its frame is worked out four times a second instead of thirty. Nothing is drawn there either way. A frame that is wanted (`forceDraw`, the two at
   the end) comes when it is asked for; the loading word, the clock and the sounds do not hang on it. `src/main.js`, four places: the count of loading screens that stand (`curtainsUp`), up in `whenWorldReady` and down in its `lift`; the frame's own gap; `restFrame()` asked as a screen goes up, so that set F's rest is never a quarter of a second old.

**Measured, old build and new by turns on one quiet machine (GitHub's, no drawing chip; the first run of each job left out, it pays for a cold store):** START to the film at a quarter speed 58.9 s before, 55.4 and 56.0 after; at a sixth 68.0 before, 62.8 and 63.3 after; of the page's own work 45.8 to 42.7 s and
58.6 to 53.3. At full speed no difference to be measured there (56.0, 56.2, 56.5).

**The same picture:** every film and phase of the finale, both screens, 6,910 pictures at their full size against the build before (tools/gpu/hsame.mjs): 50 of 52 pieces the same to the last point; the opening, on both screens, has single points that move in 12 and 19 of its 340 pictures, by 0.05 and 0.15 of a level over a
square at the most. (What the build before moves by itself is being read; it will be said here.)

**Tests:** resume, restart, state, cine, title green on the second machine; the new pair in fixturetest (curtainRestAbsent: 14 frames and more in two seconds where nothing is declared; curtainRest: 3 to 10 where it is) green by itself on this build; the whole of fixturetest on the second machine now.

**Cannot reach any other chapter:** the two parts are the finale's own; the engine's gap asks for a word only the finale says; `curtainsUp` and `restFrame()` are counted and asked for all, and change nothing by themselves.

Lay: `bash lay.sh` (over build 229 or later: it stands on set F).
