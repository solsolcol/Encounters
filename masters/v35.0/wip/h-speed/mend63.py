# mend63.py <folder>/ : a mirrored eye is as wide as the lens it mirrors, wherever the page is wider than it is high (a phone held upright stays as it is, to the last point)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);\n",
 "        cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect);      // (25 Dec 2026, H-SPEED: how wide this eye sees was never said: it stood at the library's 50 degrees and a square whatever the lens, and how finely a thing is drawn in the glass (cutTick) went by that. A page higher than it is wide keeps the square: nothing in it looks better)\n        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);\n"),
("cam.lookAt(lookP); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();",
 "cam.lookAt(lookP); cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect); /* (as wide as the lens on a page wider than high, 25 Dec 2026: whoever stood at a desktop's sides had no reflection in the wet road, pplShow; the square holds all an upright phone shows) */ cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld();"),
])
