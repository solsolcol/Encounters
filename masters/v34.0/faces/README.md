# The faces (R170): the research and its proofs

The eight pieces of the research of 24 December 2026, each with its report in docs/research (V34.0-FACES-*.md) and its own code here. Nothing here is in the game: study pieces,
measures and proofs, kept so that the build that follows starts from them. No video, no photograph and no name of a real person is kept (the measures of real people are numbers).

- engine/ : the mixer and the track decoder as a small module with its tests (`node test.mjs`, `node test.mjs --prove`), the vertex step (written, not compiled), the measures of three.js's shapes
- surface/ : the sheet of lines and blood drawn from a head's landmarks (sheet.py), the shader's arithmetic, the pictures of what is recommended (t9_her.jpg, t9_zav.jpg)
- mind/ : the director's note and its reader (run.mjs), the feelings as muscles in time (feelings.json), the check by numbers and its planted faults
- capture/ : a performance read off a video and laid on a head: the tracker's run (track), its points solved onto a head's own shapes (solve), the cleaning, the combined face (hybrid)
- drive/ : a recorded line made into a whole moving face on this machine, no graphics card, no fee: NVIDIA Audio2Face-3D v3.0's open network run in numpy and onnxruntime (a2f3run), its skin solved onto 52 shapes with the lips' own gap kept (solve2, lock, final), the script's words laid on the take (align), an actor's shapes carried onto another head (transfer), the new lips in today's format (tolip55; ten lines ready in out/lip55-new.json). The network's own files are not here (724,844,664 bytes; its address and checksum are in the report's section 8; licence: NVIDIA Open Model License, a credit line and a copy of it wherever shapes made from its files ship)
- state/ : another face and ours read by ONE instrument in the same units (measure, ours, ourdraw, table: how often and how far each part of a face moves; calib: what the instrument can be trusted on). No picture of another game is kept
- cast/ : everyone in the game who speaks (CAST.md to read, CAST.json for scripts): how long and how near each face is seen, what the face recipe makes of them, what each costs, in what order. run/ : THE BUILT GAME IN PLAIN NODE, no browser (page.mjs: jsdom for the page, stand-ins for the graphics chip and the sound, our own clock): all 25 chapters' films stepped in a quarter of an hour of one core (scanch.mjs); it draws nothing
- engine/score.mjs, mix.mjs, testmix.mjs, likereal.mjs (24 Dec 2026): THE TWO STUDY PIECES MADE ONE, what the game's engine will be made from: a line's note and its words into its score (offline), the score, the voice's track and the scene into a face at any moment (the phone's), eleven checks with twelve planted faults, and the measure against real people
- notes/e5c5.txt : the acting note of every line of the finale, checked by notes/notecheck.py
- engine/pack.mjs with tools/face/voice/rows.py : every line's score and its voice's track into one text file a chapter
- trial/ (24 Dec 2026) : THE FINALE WITH THE ENGINE IN IT, as a copy: `node trial/make.mjs <faces.json> <out.js>` puts the engine, trial/c_zface.js and six small joins into a copy of the chapter's parts and assembles it; `trial/node.mjs`
  steps every film of that copy in plain Node with the motion check's own page.js (the whole finale in about eight minutes on a busy machine, no browser) and writes every face at every step; `trial/read.mjs` says how much each does, in
  millimetres. Nothing of the game is touched. The eyes are the finale's own (eyesGo, R169), fed to the engine
