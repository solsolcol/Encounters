# H-LIGHT: people lit by the place they stand in (began 15:09 UTC 24 Dec 2026) · folder $S/ag/h-light
WHAT IT IS. One light for skin, eyes, hair and cloth, old head or new: the hotel's own traced light (the grid the walls already take) read where each person stands, six ways, at three heights (head, hips, shoes),
handed to every material of that person as uniforms; and each body's OWN SHADE traced into four bytes a point. NO SECOND SYSTEM: a new head takes both by the lines below. Names are fixed now; numbers are still being set.

## The lines (GLSL and names)
- attribute `aSky` (vec4, signed bytes, normalized): xyz = the way the point is open (in the file's own bind space, turned with the skin like a normal), w = how open (1 nothing of the body over it). A mesh without it: no line needed, it counts as open.
  Made by one command for any rigged file: $S/ag/h-light/sky/ (dump.mjs poses it, sky traces it; a head of 27,000 points: 5 s). H-HEAD, H-HAIR: hand me your file in hero/drop and I bake it, or run it yourselves (README there soon).
- uniforms, a person's own: `uPlA[6]`, `uPlB[6]`, `uPlC[6]` (vec3: light arriving from +x, -x, +y, -y, +z, -z of the WORLD at the head, the hips, the shoes; irradiance as three.js counts it, so diffuse = albedo / PI x it),
  `uPlY` (their three heights, world y), `uPlK` (x: on 0..1; y: what stays of the stage's own lights while it is on; z: strength; w: the knee).
- functions you may call in a fragment shader after the hook is laid: `plE(n)` light arriving on a surface facing n (world); `plPass(l)` 0..1 how much of a light coming FROM l gets past the body itself (soft own shadow: chin on neck, brow on eyes, nose, hair);
  `plShade(albedo)` the own shade as a colour (skin's shade is warm, never black); `plO` how open, `plN` normal, `plD` the open way (all world).
- the hook: `plHook(sh, U)` in onBeforeCompile (it patches skinnormal_vertex, project_vertex, normal_fragment_maps, lights_fragment_begin, lights_fragment_maps). U = plU().
H-SKIN: your skin may take `irradiance` as it stands after `#include <lights_fragment_maps>` (it is the place's by then) and blur or wrap it as you like; the face's own cast shadow, if yours is finer than plPass, multiplies ONLY the film's two
hand-held lights (uFlKC the key, uFcC the face light) on your own head: never the place's light, which already carries the shade.
The numbers of our shots for your bench (the three cubes a person, every shot you grabbed): hero/drop/place-light.json, and the same code as a module: hero/drop/place-light.mjs, both within the hour.
