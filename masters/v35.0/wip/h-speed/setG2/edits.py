# edits.py : read by lay.py. Each: the old words (found exactly once) and the new
FILES = []

# a mirrored eye is as wide as the eye it mirrors
edit('masters/v33.0/parts/b_world.js',[
("        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);\n",
 "        cam.fov = camera.fov; cam.aspect = camera.aspect; cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);      // (25 Dec 2026, H-SPEED: how wide it sees was never said, and stood at the library's 50 degrees and a square: how fine a thing is drawn in the glass (cutTick) was worked out by that, whatever the lens)\n"),
("cam.lookAt(lookP); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();",
 "cam.lookAt(lookP); cam.fov = camera.fov; cam.aspect = camera.aspect; cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();"),
])
