# edits.py : read by lay.py. Each: the old words (found exactly once) and the new
FILES = []

# a strength of light nobody has ever seen, taken out
edit('masters/v33.0/parts/b_world.js',[
("        filmLightAim(cam, 1.9);                                                       // (the people in the glass lit for the glass's own eye: c_cast.js)\n",""),
])
edit('masters/v33.0/parts/c_cast.js',[
("and his reflection spoke out of the dark). `k`: the key's strength in it (a mirror's glass takes some of the light away) */\n",
 "and his reflection spoke out of the dark) */\n"),
("    function filmLightAim(cam, k = 1) {\n      FLU.kc.value.copy(flKey).multiplyScalar(k); { const g = k > 1 ? 1 + (k - 1) * 0.5 : k; for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0] * g, flFace.g * f[1] * g, flFace.b * f[2] * g); } }\n",
 "    function filmLightAim(cam) {\n      FLU.kc.value.copy(flKey); for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0], flFace.g * f[1], flFace.b * f[2]); }\n"),
])

# the side the light stands on eases by the picture's own lens, also while a glass or the wet road is in the picture
edit('masters/v33.0/parts/c_cast.js',[
("FLU.rc.value.copy(flRim); cam.getWorldPosition(_flP); { const cut = dt >= 1 || _flP.distanceTo(flWas) > 0.35, w = L.side || 1; flWas.copy(_flP); flSide = cut ? w : flSide + (w - flSide) * e; }      // (which side they stand on: at once on a cut, and within a shot over the same half second as their colours)\n",
 "FLU.rc.value.copy(flRim); if (!MIR.busy) { cam.getWorldPosition(_flP); const cut = dt >= 1 || _flP.distanceTo(flWas) > 0.35, w = L.side || 1; flWas.copy(_flP); flSide = cut ? w : flSide + (w - flSide) * e; }      // (which side they stand on: at once on a cut, and within a shot over the same half second as their colours. By the picture's own lens alone, 25 Dec 2026: a glass's eye, metres off, read as a cut in every frame that held a glass, and there the side stepped)\n"),
])

# a mirrored eye is as wide as the lens it mirrors, wherever the page is wider than it is high (a phone held upright stays as it is, to the last point)
edit('masters/v33.0/parts/b_world.js',[
("        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);\n",
 "        cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect);      // (25 Dec 2026, H-SPEED: how wide this eye sees was never said: it stood at the library's 50 degrees and a square whatever the lens, and how finely a thing is drawn in the glass (cutTick) went by that. A page higher than it is wide keeps the square: nothing in it looks better)\n        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);\n"),
("cam.lookAt(lookP); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();",
 "cam.lookAt(lookP); cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect); /* (as wide as the lens on a page wider than high, 25 Dec 2026: whoever stood at a desktop's sides had no reflection in the wet road, pplShow; the square holds all an upright phone shows) */ cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();"),
])

# the timing probe on a desktop's page
edit('tools/gpu/hsprof.mjs',[
("ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })",
 "ctx = await b.newContext(process.env.DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })"),
("[SLOW=4] [DRAW=1] [PROF=1]","[SLOW=4] [DESK=1: a desktop's page, not a phone's] [DRAW=1] [PROF=1]"),
])
