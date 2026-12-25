# Breath, weight on a leg, a listener who answers, a resting stance: how an older chapter gets them (H-BODY, 24 Dec 2026)

**One call: `ctx.faces.stand`** (src/faces/stand.mjs, in my parcel). It is the finale's own code and numbers for people whose heads cannot move. `ctx.faces` is in every chapter's kit already: nothing to declare, nothing to download; a chapter that does not call it is exactly as it was. No take, look, place or line changes; what it lays comes off bone for bone every frame. Tried on e5c4 (nine people), e5c1 and e4c3: feet stay where they stand (one lifts 1.6 cm when it steps round), every head keeps facing where it faced, nothing left behind. NOT tried: chapters 1 to e3c5, whose people are not made by mkPerson (step 1 says what they need).

## The calls

1. **Once, in `build()`, after the people exist.** Name only the two or three a film is about, never a crowd.
   ```js
   const BODY = ctx.faces.stand(THREE, { camera, said: (id) => SAID[id] || [], feels: (id) => FEELS[id] || [], who: {
     lily: { P: () => cast.lily, seed: 5, leg: 0.75 },                                            // a woman
     ryan: { P: () => cast.ryan, seed: 3, leg: 0.5 },                                             // a man
     pho:  { P: () => cast.pho,  seed: 7, leg: 0.4, level: true, nods: 0.6, slow: 1.35, carry: 0 } } });   // calm, old: slower, fewer nods, shoulders never one lower, no feeling in them
   ```
   A person made before mkPerson needs `{ group, head, cur, acts }`: `head` the head's bone, `cur` the name of the take playing, `acts` its actions by name. `headRest` is read off the skin by itself.
2. **`BODY.off()`: the first line of a frame**, before the mixers, `armsBack` and `lookBack` (first line of `peopleTick`, and of whatever poses people in a film's frame).
3. **`BODY.on(id, t, seg)`: the last line**, after the last look (`gazeTick`) and before the picture is drawn. `id` the film's name, `'play'` in play; `t` that film's clock (in play the chapter's); `seg` a number that goes up at every cut, so a stance is set at once on a cut and eased everywhere else.
4. **`said`: who speaks from when to when on that clock**, in order. From a film's own table: `Object.keys(T).filter(k => LINES[k]).map(k => [who(LINES[k][0]), T[k], T[k] + SECS[k]]).sort((a, b) => a[1] - b[1])`. The player's lines go in too, under a name nobody has (`'me'`): people nod to him and shift as he ends.
5. **`feels`, only where the story has it**: `[['ryan', 12.0, 'uneasy'], ['ryan', 30.5, 'terrified', 0.8]]`. Names and what each does: mix.mjs `CARRY` (terrified, frightened, uneasy, sick, near tears, hurt, ashamed, tired, relieved, concerned).

## The numbers it lays (all measured on people; sources in docs/research/V34.0-BODIES.md)

| what | how much | when |
|---|---|---|
| breath before a line | shoulders up 1.3 degrees at three lines in four, half a degree at the rest; the chest opens by 0.7 of it | from 0.42 s before the first word, after a third of a second's quiet; down over a second and a half |
| weight on one leg (`leg` 1) | hips 4 cm over that foot, pelvis 4.4 degrees, shoulders 2.6 the other way, the free knee as the leg asks; come to over 1.4 s, given up in 0.45 s before a step | changes legs as the talk turns: 0.27 of the times somebody begins or the other ends, 0.54 after two seconds of quiet, never twice in 5 s, once at the latest in 16 s; each change 2.1 to 2.9 s |
| the chest goes with the head | 68 % of a turn past 4.5 degrees, the hips most of that, a foot past 8 degrees of hips; seated 9 degrees at most, walking 7 | 0.1 s after the head, the hips 0.2 |
| a listener nods | 3.0 degrees once, 2.6 slowly, 2.4 twice | at half of the other's line ends, a quarter of a second before the last word is out, and inside a line over 4.2 s; never within 4 s, never over their own words |
| close pictures | the hips' shift a quarter of its size once the head is 30 % of the picture's height | so the head stays in the frame it was given |
| far people | none of it under a twenty-eighth of the picture's height, whole from a fifteenth | costs nothing |

## Who gets `leg: 0`, and who is left out

`leg: 0` for anybody who holds or carries something, leans, stands behind a desk, or whose hands rest on a thing. **Left out of `who` altogether**: the dead, the possessed, anybody still on purpose, a monk or a master while he chants or blesses, anybody in a wai or a prostration (their hands and faces are the shot).

## A resting stance: the take itself put right, once (tools/carriage.mjs)

Every library take was made on another body. Laid on ours, the shoes point down or hang, the feet stand open like a dancer's, the body tips forward from the ankles, the shoulders sit at the ears, the arms hang off the sides. No layer of code mends that: **the take is corrected once, in the model's own file, by the project's recipe**, and every film and all of play has it. The finale's two people had all of it for weeks; a blind judge gave the corrected bodies 29 pairs of 29.

1. **Read first**: `node tools/gpu/ask.mjs tools/gpu/q/feet.js` (each shoe over the floor on the posed skin; whole soles between -0.5 and 0.5 cm is standing), `node tools/stance.mjs <file> <take>`, `node tools/gaitsym.mjs <file> <walk>`, and one picture of each standing person from the side.
2. **Then one line a person in the chapter's own recipe** (the finale's: masters/v33.0/people/calm.sh; the thigh's length in centimetres as the game draws them):
   ```sh
   node tools/carriage.mjs assets/x.glb assets/x.glb --cm 40 "Idle=toes=9,12;sole;lean=1.8@0" "Idle_3=on=Idle:0;neck=1;arms=7.5,4" "Walk=tall=16;neck=4;arms=8,-5"
   ```
   `on=<Take>:<seconds>` is for a take whose legs the chapter borrows from another (c_cast.js `mix`): it is then measured as it is worn.
3. **People's numbers**: feet 14 degrees apart in all (7 a side); hips 1 to 3 degrees before the ankles; the knee that bears the weight bent 10 degrees as they walk, 18 at the most; an arm's whole swing 34 degrees at an easy pace, its elbow between 15 and 45; standing, upper arms 7 to 10 degrees off the ribs. **Shoulders**: both joints about 7 cm under the neck's on a grown man (the line from neck to shoulder falls 20 to 23 degrees; at 10 to 13 he shrugs): `tools/shoulders.mjs`, and never lower than that.
4. **After it**: the shade under each shoe is laid by how high the ankle stands (`ank`, b_worldz_people.js in the finale): read it again. A walk's hands may now reach a door they cleared: the motion check's `door` and `skin`. And a change between two takes that now lie close together must still be eased (c_yfilm.js easePeople, `tk`).
5. Run twice, the recipe must change nothing the second time (the tool says so by its numbers). **A sacred person, the dead, a body posed on purpose: not touched. Chad's own models (R200, v12.4): only on his word.**

## What to look at after laying it

1. The motion check's `snap` and `glide` on every film touched, then jointscan and armclip.
2. Each person from in front AND from the side, full size. From the side is where mine failed: hands that read well from in front stood off the body.
3. The face in close pictures: a collar bone turned by code drags the skin of a neck and jaw (mine went 65 mm). This call moves them by 6 degrees at the most, in terror.
4. The head's place in tight frames.

**Do not bend an arm or close hands by code on any body.** Cheryl's held hands took a search on her own skin and three rounds of pictures, and were thrown out; so were her bent elbows, and Zavier's. Where a body wants its hands together, take a take that has them (docs/ANIMATION-LIBRARY.md).

**Cost**: 0.07 to 0.15 ms a person a frame on a desktop's processor, so about half a millisecond a person on a middling phone.
