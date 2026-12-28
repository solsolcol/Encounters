#!/bin/sh
# masters/v35.0/him/near.sh [out .glb] · MASTER ZAVIER'S NEAR BODY FOR THE OLDER CHAPTERS' FILMS (R291, 28 Dec 2026): from the finale's own assets/p55zavh.glb, which is not touched.
#   1 tools/bodynear.mjs   his hair by 0.15 mm, his hands by 0.2, his cloth by 0.3, his legs by 0.5: 296,529 triangles to 98,120 (a pixel of the nearest picture is half a millimetre)
#   2 tools/face/listpack.mjs   his movements as the short list a phone draws from (34 MB of mostly noughts never opened), without those no older chapter asks of him (src/people/himself.mjs SELF.without: the same names)
#   3 marks of paint that are faults of the file, found on it straight on and named by thirteen readers of his close pictures ("black specks under the nostrils, like nose hair", "a brown smear at the mouth's corner", "a brown smudge on the forehead"): tools/face/spots.py the wisp beside his left nostril and the two smudges past the corners of his mouth,
#     tools/face/edgemend.py the two hard upright edges at his temples where the sheet was mended under his fringe and not beside it. 5,000 of the sheet's four million points; his model, his hair, his brows, his eyes, his moles and his face are what they were (R200)
# Then: tools/face/facecheck assets/p55zavn.glb (42 of 42, 28 Dec 2026). ENC_DEPS: node's packages; FACE_PY: a python with numpy, scipy and opencv
set -e; cd /home/user/Encounters; OUT=${1:-assets/p55zavn.glb}; export ENC_DEPS=${ENC_DEPS:-/home/user/deps}; MP=${FACE_PY:-/home/user/mpenv/bin/python}; R=$PWD; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; case $OUT in /*) ;; *) OUT=$R/$OUT;; esac
node /tmp/claude-0/s/917798009212/scratchpad/ag/move/nearhands/bodynear.mjs assets/p55zavh.glb "$T/a.glb" head=0.15,hands=0.2,cloth=0.3,legs=0.5
node tools/face/listpack.mjs "$T/a.glb" "$T/b.glb" --without=jawLeft,jawRight,mouthLeft,mouthRight,foldNaso,foldCrow,foldNose,foldUnder,foldChin
mkdir "$T/dump"; cp tools/face/facedump.mjs tools/face/glbspot.mjs "$ENC_DEPS/"; (cd "$ENC_DEPS" && node facedump.mjs "$R/assets/p55zavh.glb" "$T/dump")
$MP tools/face/spots.py "$T/dump" "$T/s1.png" -9.0,-45.8,3.6,1.6,0.95,nostril-wisp -6.2,-45.2,1.6,1.2,0.5,nostril-edge -25.8,-71.0,5.2,5.4,0.75,mouth-left 28.8,-68.2,4.8,6.4,0.75,mouth-right
$MP tools/face/edgemend.py "$T/dump" "$T/s1.png" "$T/s2.png" 49.75,56.0,10.5,30.5 -45.45,-52.5,17.5,30.0,0.9
$MP tools/face/flecks.py "$T/dump" "$T/s2.png" "$T/s3.png"      # (4: the light flecks in his dark hair, "white flecks in Zavier's hair", are the hair round them: 680 texels of the sheet, and the bare sheet beside his hair's charts)
(cd "$ENC_DEPS" && node glbspot.mjs "$T/b.glb" "$T/c.glb" sheet="$T/s3.png"); cp "$T/c.glb" "$OUT.n"; mv "$OUT.n" "$OUT"; sha256sum "$OUT" | cut -c1-16
