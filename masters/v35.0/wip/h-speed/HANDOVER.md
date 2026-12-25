# H-SPEED · HANDOVER (25 Dec 2026, 08:10 UTC, at Chad's word R260: his week of usage at 93 %; to be gone on with on Monday)

For a new helper who has the project from GitHub and this folder's TEXT files only. STATE.md is the whole log, newest last.

## 1. What this lane is for
What a frame costs a phone, and the wait: R157 ("do not cause sudden stutter, pauses or performance drops"), always at no cost to the picture. The piece in hand: THE FINALE'S HEAT (episode 5 chapter 5). After it: episode 5 chapter 4's cost for its lift.

## 2. THE PIECE IN HAND: SEE-119.diff (this folder's top; sha1 99453ca93d23...; made over e2726816, build 246 in it)
What it does: WHAT CANNOT BE SEEN IS NOT SENT TO THE CARD (the engine's 119th seam, `render: { onlySeen: true }`; playUnder is the 118th). Asked thing by thing of the card itself, nine drawings in ten in the hotel's rooms showed not one point: the street, the far city, the other room, all drawn behind the walls. Each thing is asked by its own box, each body by its bones, and the finale lays a map of its places and openings (b_world.js `CELL55`): the other side of a shut door or a wall is not drawn; through a window or an open door, only what stands in that cone.
MAIN has read it whole and found it sound. His three asks: the number is 119 everywhere (done); nothing that can be left out whole holds a light (none does, and a guard is laid: `lay55`); the proof on both screens over the newest tip (section 3).
Its files (15): src/main.js, tools/patchthree.mjs, fixturetest.mjs, masters/v33.0/parts/b_world.js and a_head.js, docs/SEAMS.md, docs/WORKFLOW.md, docs/V35.0-COSTS.md (new), tools/gpu/unseen.mjs (new, the proof), cost.mjs (new), hsame.mjs, still.mjs, q/held.js and held.py (new), tools/probes/e5c5whole.mjs.
Two faults of the game's own mended in it:
- HER MIRROR STOOD BLACK at the edge of a desktop's picture (ending A at 46.7 s, D at 42): his mirror hangs back to back with hers, makes no picture of its own, yet set the one picture the two share to its own size, which empties it, between hers being made and being shown. A mirror's size is set only as its picture is about to be made now.
- thin bright hairs of the street's light along the foot and corners of the window walls, under the lifts' doors and round the corridor's fire door: closed at their source.
And in tools/patchthree.mjs one line of three's own copy (`copyFramebufferToTexture` chooses its unit first), for H-LIGHT's warning, which only the lab's undrawn frames ever gave.

THE COMMIT'S WORDS:
    v34.0: what cannot be seen is not sent to the card (the 119th seam): a phone's frame in the finale's rooms, knock, mirror and endings two to three times cheaper, the picture the same; her mirror no longer black at the edge of a desktop's picture
    Chapters: e5c5
    Films: none retimed, none reshot
    Gone, meant: none
What a player sees change: a cooler, smoother phone in the rooms, the knock, the mirror and the endings; the two faults above gone; nothing else.

## 3. What is proved, and what is not
PROVED WHOLE, on build 246's tree (60404397 + this patch; the game's code to the letter: only the costs' document has new numbers since), machine 1, 25 Dec 08:13: every film, ending and phase of play, two instants a second, phone (390 x 844 at 2) AND desktop (1280 x 720), 2,390 instants on each: NOTHING THAT WAS LEFT OUT WOULD HAVE SHOWN A POINT. The opening 237, his room 40, hers 40, the knock 72 and 50, the mirror 75 and 63, the three glimpses 13 each, the lobby, the lift, the corridor, the front, the room again 40 each, the question 4, ending A 453, B 408, C 330, D 379. The same before it on 245 (tree s6), where the black mirror was found and mended.
The checks, on 245 with the same code: the motion check on both frames PASSED (26 films, 0 new), the faces on their lines PASSED, every chapter's data and names green, chapter, text and fixture green (the fixture's new tests: `seenSeam`, `copyTwice`). chaptertest green on 246.
NOT DONE: the motion check over 246 with this patch (the release's own road does it); a real phone (nobody here can); ending C's and D's milliseconds on 246 (B's too: the table has them from 233's tree, the same rule).

## 4. The milliseconds (the page's own time a frame at a mid phone's speed; the rule on and off by turns in one run, machine 1; the first five rows on build 246's tree, 25 Dec 08:13, B, C and D on the tree of 06:33 with the same rule)
| | without | with | spared |
|---|---|---|---|
| the opening, 5 to 108 s | 75.9 | 59.6 | 21 % |
| his room, play | 42.2 | 21.3 | 50 % |
| the knock | 35.6 | 13.3 | 63 % |
| the mirror | 32.1 | 12.7 | 61 % |
| ending A | 29.2 | 11.2 | 62 % |
| ending B | 26.1 | 10.0 | 62 % |
| ending C | 27.9 | 10.9 | 61 % |
| ending D | 29.1 | 11.3 | 61 % |
Drawings a frame, phone: his room 245 to 59, hers 243 to 57, the knock 251 to 106, the mirror 345 to 114, A 293 to 105, B 277 to 107, C 324 to 138, D 300 to 112, the opening 251 to 162.

## 5. THE EXACT NEXT COMMANDS
Into the game (the merging session; ten minutes):
    git apply --check SEE-119.diff && git apply SEE-119.diff && python3 -I masters/v33.0/assemble.py      # (in the project's folder; if it does not lie, --3way: only b_world.js and main.js are likely to have moved)
    node chaptertest.mjs; node runtests.mjs fixture text      # chapter: green on 245 and 246; text green; fixture: green on 245
    then the release road of docs/WORKFLOW.md section 6 (a new BUILD number, the motion check on both frames, the merge gate)
If b_world.js or main.js have moved so far that it does not lie: the parcel is cut by one command from its edits, `sh see/recut.sh <commit>`: see/m0.py (three's copy), m1.py (the engine), m2.py (the finale's map, the cracks), m3.py (the engine's test, SEAMS, WORKFLOW), sure.py (what a shader moves; the cheap asking; the guard for lights; the mirror's size), setN/lay.py (the night's meter and cost tools), see/unseen.mjs and see/costs.md copied in. It stops at the first place it does not find exactly once. The folder's own path stands at the top of recut.sh, mkdiff.sh, costsdoc.py and setN/lay.py: put the new one there first.
The proof again on a rented machine (tools/gpu/up.sh has set it up; the scripts are in machine/, copied to /root/h-speed/):
    bash mks.sh s8 <full commit id> /root/h-speed/SEE-119.diff      # a tree with the patch, built
    bash proof.sh s8            # both screens, every film, ending and phase, two instants a second; s8/kept/{ph,dk}-*.txt; six to fifteen minutes. "nothing that was left out would have shown a point" is what is wanted; "painted in another order" and "pinholes" are explained in section 6
    bash flip.sh s8             # the table of section 4 again, twenty minutes on a quiet machine
Without a rented machine: `python3 -I tools/farm/farm.py ask "<name>" "PROVE=2 node tools/gpu/unseen.mjs e5c5 A=0-60" --patch SEE-119.diff` (a part of a film a job).

## 6. Learnt, tried, and not worth it
- LONE POINTS ARE NOT ALWAYS SOMETHING LEFT OUT: who stands in front is drawn first BY MATERIALS, and a material's place in that order goes by its farthest thing (patchthree.mjs `byReach`); leave out an unseen far thing and two surfaces that meet at one depth change turns: 1 to 11 lone points along a joint. The proof asks it exactly since tool7.py: everything drawn as ever but for what the rule left out; the same to the last point = nothing left out shows. A pinhole is a crack of the set through which a left-out thing glinted: 1 to 3 points; with the rule the glint is gone.
- Tighter reach for bodies (encReach under half a metre): nothing gained. The taxi's panes as openings: the street's lots span the whole street, nothing falls out. Letting the opening's pictures go after it: the most the chip ever holds does not fall (all is there under the first curtain), and each must be read again for a replay. Holding the world still behind the last card: it moves and shows through the card.
- A thing moved inside itself is asked every time, one that cannot move only by its own place (sure.py): without it the asking cost 2 ms.
- On these machines: never `pkill -f`; an environment name HOLD makes a browser stand still (seat.sh reads it).

## 7. THE MEMORY OF A WHOLE NIGHT: done
Four nights played through (builds 232, 233), a reading every ten seconds: nothing grows (pictures 840 to 844 MB, shapes 105, programs 316 from first to last, the page's memory 67, 67, 68, 70 MB by quarters), no frame grows dearer. A fifth with the rule, to ending B: through, no error, nothing late to the chip. Written in docs/V35.0-COSTS.md (in the diff). `METER=10 OPEN=whole NOSHOT=1 node tools/probes/e5c5whole.mjs`, read with tools/gpu/q/held.py.

## 8. EPISODE 5 CHAPTER 4, for its lift: E5C4-ONE-LINE.diff (this folder's top; sha1 8edcdae93c8b...; needs SEE-119.diff first)
`render: { freePictures: true, far: 400, restHidden: true, onlySeen: true }`. restHidden (what is hidden is not gone through): its opening 61.7 to 53.2 ms (13.8 %), play 82.4 to 69.9 (15.2 %, on a loaded machine). onlySeen: nothing on the page's side (0.3 ms of 31.7), but whole bodies out of the picture were drawn: up to 1.5 million triangles of 2.5 a frame spared on the chip. Proved with the rule on a phone, 873 instants, nothing left out; NOT yet on a desktop: `DESK=1 PROVE=2 node tools/gpu/unseen.mjs e5c4`. Its frame by function (opening, a mid phone): choosing what is in the picture 15.6 ms of 62.8, setting programs 16.3, the walk for every thing's place 11.6. It goes in with the chapter's lift, not by itself (an older chapter's file). E54.diff and E54r.diff are the last helper's trial of the whole lift's cost: superseded by the accepted pieces.

## 9. What else lies here
E.diff: set E (`ctx.cullBySphere`, a crowd not in the picture is not posed; e4c3's play 48.0 to 38.7 ms): accepted by MAIN, waits for e4c3's lift. setN/: the meter and cost tools, inside SEE-119.diff already. mend50.py (set D): 192 MB of e5c2's pictures let go after its last film: ready, left at MAIN's word. Every other .diff is an older cut, live or superseded (STATE.md says which). No picture or other file that is not text is needed: seeshots*/ are proofs already read, *.glb and see/up*.bin were on their way to a machine; three.try.js is made again by `node tools/patchthree.mjs`.
