# The title does the curtain's work (H-LOAD, 25 Dec 2026): the wait before a chapter is spent while he reads the title

**What a player had.** All of a chapter's making ready (every picture sent to the graphics chip, every paint's program made, every thing drawn once, every shot of its opening film) began when START was pressed, however long the title had stood there with nothing
to do; and a CONTINUE into another chapter built that whole world first. @@WAITS@@

**What it does now.** The same steps, in the same order, are done on the title, a hundredth of a second at a time, the page given back between them, none at all for a moment after a finger has touched it. START takes the work up where it stands and does the rest at full
speed; where nothing is left, the film begins. A title whose save stands in the finale turns to the finale by itself once its button is up. `?opt=titleWarm:0,saveAhead:0` is today's way, for comparing.

## File by file

**src/main.js** (406 lines in, 105 out: each of those stands again beside its place). In the order they stand:
1. *A world built a piece at a time* (`half`, `halfHeld`, `halfDue`; `halfTurn`, `halfEnd`, `halfDone`, `halfBroke`, `saveSoon`; `rebuildStage` cut into `stageOut` and `stageIn`; `setChapter(key, pieces)`; `ctx.due`; seam 115). The page boots in chapter 1 as ever, so its button comes as early as
   ever; 120 ms later, once, and only where the saved chapter's build is cut (the finale's alone), the title turns to that chapter and builds it in pieces. While it is half built the engine's frame does nothing and no file's bytes are handed over (`assetBytes`), so nothing of the chapter runs before its last
   line, as when the build was one breath. A press, a menu or another chapter finishes what is left in one breath, under the black. A build that breaks half way is told, what it had laid is taken out of the world, and it is built again whole. Never a way to be locked out: the chapter's name is written down as
   this begins and struck out once the title stands calm or a run is entered; a title that finds the mark of one that never got that far (a phone that cannot hold the finale) leaves the chapter to CONTINUE, as today.
2. *The title's work itself* (`warm`, `titleWork`, `warmBegin`, `warmHolds`, `warmWritten`, `warmDrop`, `warmRest`, `warmPieces`, `roomDraw`, `progsKnown`, `gpuCalm`, `warmExtras`, `warmFrames`; `warmWorld`, `warmLightStates`, `warmGeometry`, `focusWarm` taught to do some things only). `warmWorld` is the
   curtain's own list of steps, unchanged in what it does; on the title each step is done first a few things at a time in a room of their own that has the world's lights, fog and air (three chooses the very same programs for them), as many a piece as fill 11 ms on the device it runs on. `warmHolds` says whether
   all that stands is what the last warm made ready, thing by thing by its paint's look: only then is the curtain's warm spared. One warm at a time; picking another chapter lets it go.
3. *The opening's shots* (`prerollRun`, `prerollHold`, `prerollSlow`): drawn on the title too; cut short by START, the world is put back that instant and they go on under the curtain from the shot they stood at.
4. *The graphics taken away and given back* (a phone does it to a page left behind another app): the title's work begins again from the first, one work and not two beside each other.
5. *Pictures waiting for the check of the picture road* go off a few a turn, in their order, not 150 in one breath (`picTurn`); a chapter's pictures are let go of the page's memory a few at a time on the title (`picsFreeing`).
6. *The film's sounds* are unpacked on the title (`sndAhead`); a film that is there at once waits, muted never, up to 1.5 s for the browser's sound to wake (`soundAwake`), and the chapter's own music is not cut in for the tenth of a second before the film (`musicHush`, `musicUp`); a title that has turned to the
   finale goes on sounding as the title (`musicCh`).
7. *The curtain* (`whenWorldReady`): what the film does not show (the figure in the equipment panel, the models he carries) waits for the chapter's card after it; a stage may say it has more to do (`stage.more`) and is asked again at once; the loading word is drawn before the first heavy piece; the number and the
   line under it count all of the work, not the files alone, and never go back.
8. *The engine rests under the black* (seam 116, `render.curtainRest`, the finale alone): four frames a second there, a frame that is wanted comes when it is asked for. And on the title the world's places are worked out four times a second, not at every frame.

**src/chapters/e5/e5c5.js**, from its parts (the file is the assembler's, byte for byte): *b_world.js*: the mirrors' own warm handed over a pass at a time (`mirrorPasses`), and made again if the chip was lost (170 programs of 290 came back before); *b_worldx_life.js*: the street's people set on the ground by the same
numbers, their family asked for its place once and not at every point; *c_cast.js, c_yfilm.js, d_play.js*: the bodies dressed a slice a call, the two heaviest files asked for with the rest, the opening's shots counted so that they can be taken up again; *a_head.js*: the word `curtainRest: true`.

**src/faces/**: *beside.mjs*, new: a piece of work done by a worker, by the function's own text; *head, skin, surface, cast*: what a moving face needs worked out once (half a second and more of a slow phone's time a face) is asked of it as the body lands; no worker, or no answer in ten seconds: made in the page as ever.
The numbers are the same functions' own.

**tools/pieces.mjs**, new, and **build.py** (6 lines): the finale's text is cut as the site is built, never in src/: the same build with a place to stop before each statement, and in the few functions named at its top. It refuses what it cannot keep the meaning of. Not a line added, so an error's line is still the
source's. `--prove` holds what it must cut and what it must refuse; **chaptertest.mjs** runs it on every push and tries it on the finale.

**shell.html**: the line under the loading word, wherever it stands, and a small light that runs along it, moved by the browser itself.

**Tests**: *fixturetest.mjs* (nine new: titleWarms, startFindsItDone, stageMore, warmPasses, startCutsItShort, filmWaitsForSound, curtainRest and the two Absents); *resumetest.mjs* 7e (six new: theFinaleIsCut, titleTurnsToTheSave with a stop after every statement, markStruckOut, aTitleThatFellLeavesIt,
newGameHalfWayBeginsAtOne, aBuildThatBreaksIsBuiltWhole); *waystest.mjs*: one line, so that its wrapper passes `pieces` on. **docs/SEAMS.md**: the four new rows. **tools/probes/**: e5c5stall (START after the title's work or at once), startwait, otherpaths, titlestands, slicecost, worldprint.

## Measured
@@MEASURED@@
