# L-CAM, fifth hand-over (25 Dec 2026, 02:00): the hand behind the lens worn by e5c4 and e5c3

## Lay them in this order (each proved with `git apply` on the branch as it stands, and tools/assemble.py makes the very files filmed)
1. `1-seam.diff`: the seam itself: the judge's four mends and two of my own (src/films/over.mjs, heads.mjs; fixturetest.mjs; docs/SEAMS.md; tools/lens). No chapter but e5c4, e5c3 and the fixture wears it: every other is the same by construction.
2. e5c4: E5C4-MOVE's out/e5c4-move.diff (5adefbdbdbf2), then `2-e5c4-life.diff` (z_tail.js LIFE54, d_play.js, tools/net/allow/e5c4-2.json).
3. e5c3: PLAN-B's pieces, accepted/e5c3-move.diff, then `3-e5c3-life.diff` (z_tail.js LIFE53, d_play.js, tools/net/allow/e5c3-2.json).
Before cutting again: `bash ch/level.sh e5c4 e5c3` (a diff made against an older branch takes back what others laid in fixturetest.mjs and SEAMS.md).

## The seam's mends
1. A face is placed only where today's picture cuts it, or has it under a bar, or nearer an edge than a tenth of the height; whoever stands whole is left, and the picture with them.
2. His torch and every light hung on the lens stay where the film has them: an added close is as bright as its own wide.
3. A close picture's place is refused when anybody else is cut by its edge, half hidden behind the head, or has the top of the head over a bar (nine sides, two distances).
4. `at: 'left' | 'right'` in a `cut`: the side it looks into is settled before its first picture; the head is followed a third of a second late.
5. (mine) A thing held up before the lens (a telephone) is what the hand turns round, and the nearer it is the less the hand drifts: his telephone in e5c3's ending B had been carried half out of a phone's picture; now it moves 3 % of the width at most.
6. (mine) In an added close only whoever stands in that picture is given the full body: through so long a lens everybody within six metres read as near, and nine full bodies were drawn (found by the net). A chapter's `filmCut` has to say so: e5c4's d_play.js is the example.

## The strengths
| film | hand | float | focus | place | look | |
|---|---|---|---|---|---|---|
| e5c4 opening | 1.0 | 1 | yes | | night 0.4 | four closes: Ryan 20.9 to 24.0, Desmond 41.7 to 45.8, Auntie Lily 52.4 to 57.0, Ryan 78.2 to 80.9 |
| e5c4 fence | 1.1 | 1 | yes | 9 | night 0.5 | |
| e5c4 turn | 1.5 | | yes | | night 0.5 | still until he looks round |
| e5c4 endings A, B, C, D | 1.1, 1.2, 1.3, 1.4 | 1 | yes | 9 | night 0.5 | 0.5 where he walks (D 0.6 from 21 to 30 s: Uncle Benny's fall); the mornings 0.8, film |
| e5c3 opening | 0.6 | 1 | the spirit house | | street 0.4 | the window: 0.3, plain |
| e5c3 lift | 1.0 | 1 | yes | 6 | film | 508's door: none |
| e5c3 ending A | 0.8 (0.65, then 0.45, 0.4, 0.3) | 1 | yes | 6 | film | |
| e5c3 ending B | 0.6 | 1 | yes | 6 | film | |
| e5c3 endings C, D | 0.5 | 1 | yes | 6 | | nothing at all from 508 to the lobby |

## What it costs a picture (the page's own time on a phone's page, four times slower than the machine; the same seconds, two or three runs each)
e5c4's opening, 18 to 62 s: 23.6, 20.6 and 24.3 ms without; 24.9, 21.8, 26.3 and 27.6 with: one to two and a half. e5c3's opening and lift, 2 to 34 s: 10.5 and 11.4 without, 11.5 and 13.7 with: about one, up to two. Films only; play is untouched. The graphics card's share is not in it.
