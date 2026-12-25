# e5c4 "The Thing In The Tree": the movement, FINAL (cut 11, 25 Dec 2026, E5C4-MOVE)
LAY IT: `git apply e5c4-move.11.diff` (sha1 d1f4649b4cf9; lies on the tip 04f76e18; 13 files, no assembled chapter in it), then the two bodies (`cp final/assets/p54lily.glb assets/.a.glb && mv -f assets/.a.glb assets/p54lily.glb`, the same for p54rose), then
`git status --porcelain | grep -v "^??" | cut -c4- | grep -v "tools/farm" | python3 -I tools/assemble.py --touched`: the chapter must read 51f260309d5f. After it is live: `node tools/net/net.mjs write e5c4`.
READ SINCE .8 (which was read whole and accepted): 9-hold.diff (ending A's hold let go and taken again), 10-scream.diff, 11-door.diff.
THE COMMIT'S LINES
Chapters: e5c4 (every one of the nine walks, turns, runs, stands, falls and comes in at his door as people do; the lens turns as a head does)
Films: e5c4
Gone, meant: lineWalkF, walkF, walkPathF, DOOR_GAP, comeIn, cum, doorOrder, lane, nrB, pathIn, pathLen, pathOut, ry0, ryA, ryEnd, ryW, stopRun, tArr, tK, turnTo (the old laws of walking, running and passing the door, and the names inside them: journey, waysApart, lineWays, morningWays and runWay do their work)
WHAT A PLAYER SEES CHANGE
- nobody slides, snaps round, passes through another or walks on the spot: 756 known motion faults (753 on a phone) to none; 27 rows are meant (Uncle Benny hitting the ground, the half second after the scream), each with its reason
- the scream: heads first, then a real run, each at a moment of their own; two look back; Uncle Benny lies ON the footway, in a shade of his own body, and three come back to him
- the mornings: they come in at his door one after another, the lens waits with them; ending A's hold: his eyes no longer jump when the player lets go
- Auntie Lily and Auntie Rose stand upright over their feet; Jason stands up
CHECKS, all on 51f260309d5f: the motion check PASSED on both frames (25044647, 0 new, 0 known, 27 meant) · the net THE SAME, 184 allowed on 43 rows (25044708) · chaptertest, namescan, inventory: nothing gone · no line, sound or thing gone · 17 new strips read full size (in11/)
JUDGED: cut 8, nineteen pairs: 13 for the new, 3 the same, 3 for today's; those three made again: judge-e5c4-11 (three pairs, X and Y; ASK.txt inside; key judge-e5c4-11.key.json beside it): THE ONE THING STILL TO DO
