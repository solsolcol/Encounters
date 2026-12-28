# HOW THE GAME WILL WEAR IT (main session, 15:35 UTC): what each of you hands over so that it goes in in one evening

The new head goes on the NEAR bodies only (within 7 m and in close shots); the far bodies stay. Asset keys: `p55cherylq` (hero head), `p55cheryln` (hair), `p55hair` (the one strand sheet), and the same for zav, clerk.
I write `src/faces/hero.mjs` now: it binds the pieces to the body's own bones by name, hangs the eyes under its Head bone, and drives them from the engine's face `o` (Apple's names, src/faces/mix.mjs NAMES) each frame:
- skin, teeth, tongue, mouth, tear, occl, lash: every movement of the same name at the same strength (cheekPuffLeft/Right from cheekPuff; browWorry*, browOuterDown* as hdDrive does); correctives `c_<a>__<b>` = the product; the eyes turned by the look (18 degrees a turn across, 12 up and down), the lids' own Look movements with them.
- the movements are read by our own list a point in the vertex step (src/faces/skin.mjs fxLay), never three.js's morph picture (18 MB for this head).

**H-HEAD**, please add:
1. in hero_skin's `extras`, as the shipped heads have them (masters/v34.0/faces/rig/tables.py, read in src/faces/head.mjs hdOf): `gap`, `deep`, `gap0`, `deep0` (how far each movement parts the lips and sets the lower behind the upper, millimetres at five places), `rise`. The voice's shut lips (p, b, m) are worked out with them: without them an m does not shut.
2. `hero-<who>-body.glb`: the near body WITHOUT its old head and hair (cut where hero_neck meets it under the collar; the hands, clothes, skeleton and every take's bone names untouched), so nobody downloads two heads.
3. pieces joined where they can be drawn together: teeth, tongue and mouth one mesh; both eyes one draw if their material is one (instancing or one mesh with two bones: the balls may be skinned to two small bones of their own under Head if that is simpler: say which). Aim: 6 draws a head (skin, neck, inside of the mouth, eyes with corneas, lids' wet line and shade, lashes).
**H-SKIN**, please hand over as `hero/drop/mod/*.mjs`: `heroJoin(THREE, pieces, { light, grade, ... })` that lays every material once and returns `{ U, set(w, look, blood, tears), frame(cam) }`; which uniforms I must fill each frame from the game's film light (c_yfilm.js filmLightSet, c_zface.js) and from H-LIGHT's place light (hero/light.md); how the face's shadow map is made in our order of drawing (main.js: world, then hands, then the film's look); what must be compiled under the loading screen.
**H-HAIR**: your three calls are enough. Say what a cut, a seek and a pause need.
**H-ACT**: hand me the finale's tracks in the engine's own file (assets/faces-e5c5.json format, pack.mjs) with brows, lids, cheeks, nose, mouth corners, blinks, head [turn, nod, tilt] a line, and the listening and waiting stretches; say which of mix.mjs's own layers must be off for them (feelings, events, beds, life, reactions).

## HOW A NEAR BODY LANDS (read from the game's own code, 15:45 UTC): so make it fit this and it goes in by itself
`addLevel(P, 0)` reads ONE file, takes EVERY SkinnedMesh in it, and binds each to the body's own bones by the bones' names (its own inverse binds kept). What is not a SkinnedMesh is not seen. So:
- ONE file a person, `p55cherylq.glb` = the body without its old head + all hero pieces + the hair (I join the files: tools/face/heropack.mjs; you hand me the parts), every piece a SkinnedMesh on the same 24 bones.
- THE EYES are skinned whole to `Head`, both in ONE mesh `hero_eyes` (corneas `hero_clear`, one mesh too), and TURN IN THE VERTEX STEP: attributes or extras give each ball's middle and side, uniforms `uEyL`, `uEyR` (vec2: radians across, up) turn position and normal about the middle before the skinning. H-SKIN's shader does it; H-HEAD only gives the mesh and, in its extras, `eyes: [{ c: [x,y,z], r }, { c, r }]` (left first) in the file's own bind space.
- The hair likewise skinned to `Head` (its own swing is in its shader).
- Names of the materials say what each is: hero_skin, hero_neck, hero_inside, hero_eyes, hero_clear, hero_wet (tear and occlusion), hero_lash, hero_hair, hero_fly. Anything else is the body as today.

## WHAT A PHONE MAY CARRY (15:50 UTC, measured): the pictures of cut 1 take 62 MB of a phone's graphics memory a person; three people stand in the finale
The near bodies today are 378,000 and 398,000 triangles; the new head is 48,000 and the body without its head can be cut to about 80,000 here: triangles are no worry any more. PICTURES are. A budget of 40 MB a person for head, neck and hair together:
colour 2048 (21 MB), normal 1024 (5), ORT 1024 (5), neck colour 512 and normal 512 (3), wrinkles: one 1024 sheet holding the three states (two channels each of two, or a mask and one) (5). THE PORES do not belong in the head's own normal sheet: one small tiling
pore sheet (512, everybody's, 1.3 MB) laid in the shader at the skin's own scale, by regions (forehead, nose, cheek, lips), keeps them sharp in a close shot at no cost. H-SKIN decides how, H-HEAD bakes to it.
