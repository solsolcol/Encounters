# The bodies' own soft shade (`assets/p55sky.glb`, key `p55sky`; build 179, 24 Dec 2026)

**What it is.** For every point of six bodies of episode 5 chapter 5, four small numbers: how open the air over that point is, and which way the opening lies. A chin shades the neck under it, a brow its eyes, hair a cheek, a sleeve an arm, one leg the other. The bodies' own files are not touched: this stands beside them, one mesh a body named
`<file>__<mesh>`, and is laid on their geometry as `aSky` when they land (masters/v33.0/parts/b_worldz_people.js `plSky`). 1.24 MB to download; about 3 MB of graphics memory for the six bodies and 1 MB for the street's crowd.

**Whose.** p55cheryl, p55cherylh, p55zav, p55zavh, p55clerk (each standing in Idle_3) and p55drv (in his seat).

**When it is made again.** Whenever one of those six files is made again so that its POINTS change (people.sh, faces.sh, newface.sh, anything that cuts, welds, orders or re-exports the mesh): `sh masters/v34.0/light/make.sh <a scratch folder>` from the repo root, about six minutes. Not when only a take or a picture in the file changes: her walk of R207 was
laid in p55cheryl.glb the same day and its 34,171 points are the same numbers in the same order (compared). What goes wrong otherwise: a body whose COUNT of points changed is drawn wholly open (flat, never wrong), but one whose points were only put in ANOTHER ORDER keeps its count and would be shaded in the wrong places, and nothing warns of it: so
after any mesh work on these six, run it.

**How.** `dump.mjs` writes a body posed as it stands; `sky.cpp` traces 256 ways out of every point; `skymend.mjs` lays that together with the same pose traced knowing of layers and with five more poses (what an arm, a hand or a leg touches in one pose is not black for good; nothing that was open is changed; the head keeps its plain trace: BUG 1 of HUNT-WORLD, 24 Dec 2026, the night clerk's neck); `packsky.mjs` packs them. Switches in the game (b_worldz_people.js `PL`): `k` 0 takes the place's light off the people, `sheen` 0 the hair's shine; `foot` 0 in a_head.js GRADES gives the old blacks back.

# The light on people where the walls keep their own (`assets/w55ltp.glb`, key `w55ltp`) and what a place gives back (`assets/w55env.glb`, key `w55env`; the evening of 24 Dec 2026)

**`w55ltp`, 84 KB.** Three coarse volumes in the same form as the hotel's (masters/v33.0/light), read by the PEOPLE alone: the lift's car (5 x 6 x 5 points; groups `panel`, `door`), room 1203 (12 x 5 x 8; as r914's: `lampA lampB main win door bath tv`), the porch and the street before it (9 x 5 x 9; `porch lobby street`; not by day).
Room 1205 has none: nobody stands in it in any film or in play (every film read second by second for who stands where). The lobby by day is the lobby's own grid with its glass front at the sky's strength. The taxi has the cabin's own six sides.

**`w55env`, 88 KB.** Eight places seen all round from their middle, true light (`env.py`), laid by as what a surface of four roughnesses gives back (`filter.py`: 96 x 48, 48 x 24, 24 x 12, 16 x 8): r914 r916 c9 c12 lobby lobbyd (by day) lift9 r1203. One table on the graphics chip, 96 x 48 x 32, 1.2 MB, read once a point: by the hotel's polished things (roughness
under 0.56: b_world.js rlHook), by eyes, lips, hair, skin and cloth (b_worldz_people.js plEnv). Its strength follows the place's own lamps as they burn (`evLevel`).

**Made again:** `sh masters/v34.0/light/places.sh <folder> <python with bpy>`. The boxes given to export.js: r914 `[1.0,-0.05,-27.86,8.05,2.7,-23.55]`, r916 `[1.0,-0.05,-32.06,8.05,2.7,-27.75]`, c9 `[-1.1,-0.05,-33.15,1.12,2.75,5.0]`, c12 `[-1.12,-0.05,-113.15,1.1,2.75,-75.0]`, lobby `[-6.2,-0.05,69.9,6.2,3.75,83.4]`,
r1203 `[-8.05,-0.05,-86.86,-1.0,2.7,-82.55]`, lift9 `[-1.3,-0.05,1.0,1.3,2.75,5.2]`, front `[-16,-1.2,79.0,16,6.0,116.0]`.

**The shade of a body on the floor** needs no file (b_worldz_people.js plFloor): each limb a capsule, from the joints, every frame.
