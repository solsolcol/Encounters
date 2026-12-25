G=("1.10 LOADING, SMOOTHNESS, A PHONE'S MEMORY","")
R=[
("The opening drawn once under the curtain, shot by shot","no pause, no stutter in the first film","R40, R66, R77, R108, R109","engine `stage.preroll` (107); d_play.js PRE55, `prePlay`","declares a preroll","PRE55's generator to the films' kit: 'every cut of these films, then each second and a half'","5 to 12 s of the wait at most (PREROLL_CAP 12 s)","tools/probes/glstate.mjs: nothing first drawn in a film"),
("Every body's paint, programs and lists ready before the curtain lifts","-","R40, R66","`worldReady`, `cutLay`, `feetWarm`, warm; src/lightseeds.json (nine chapters have seeds: ch1, ch3, ch4, e2c1 to e2c4, e5c5)","seeds written per chapter","`ready()` pieces with each module","none","perf harness; e5c5stall.mjs"),
("Lighter lists of far things, and of bodies for the depth pass","half the triangles, the same picture","R157","tools/cutlists.mjs, `w55cuts.glb`, CUT55, `cutLay`, `cutPick`, `cutDepth`; engine `depthLod` (108)","`lodTick`, `stockLod` since e4c1","lists module (2.2)","1.4 MB; saves up to 1.5 million triangles a frame","tools/probes/e5c5same.mjs; samecut"),
("A body's twin points found once, not at every loading","8.8 s of work gone","H-SPEED","a_twins.js TWINS55; tools/twins.mjs; assemble edits on `twinsFast`","each chapter searches its bodies at every loading","in the shared people; the table made by the build","none","loadprobe"),
("Pictures at the size they are seen","less memory","R157","tools/texfit.mjs, texsame.mjs","by hand","tool","-","texsame"),
("Pictures freed when their place is left","a phone that does not lose its page","e5c1 R120, R121","`render.freePictures` (e4c3 on); `freeLeft`","declares it","none","-","memprobe"),
("Sounds let go when their film is done","-","R125","SPENT, `letGo`","copied since e5c1","sound kit","-","sndstat"),
("Shaders kept and asked for ahead; lists sent only when changed","a frame's cost down, a shorter wait","H-SPEED setA (proved, with DESK B), H-LOAD patch 1 (held: 51.0 to 42.1 s, its pre-roll must cover 122 of 122 shots)","main.js; engine-wide","all chapters at once","none","-","hsame over every chapter; e5c5stall"),
("Nothing written into an old file, nothing fetched twice","-","law","build.py `put`, pack_holds","-","none","-","build"),
("Fewer triangles where nobody can see them, never on a face","-","v15","tools","-","none","-","hsame"),
("A page whose graphics the phone has taken away comes back by itself, once","no black page after a call","builds 188, 190; e5c2 R120, R121","main.js","has it","none","none","probe"),
("The phone's own diary","long frames of a film, what the device said of itself","R109, e5c2 R102","`?diag`; main.js stallMark","has it","none","none","his screenshot"),
]
