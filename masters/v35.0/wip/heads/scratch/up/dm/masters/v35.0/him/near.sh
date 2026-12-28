#!/bin/sh
# masters/v35.0/him/near.sh [out .glb] · MASTER ZAVIER'S NEAR BODY FOR THE OLDER CHAPTERS' FILMS (R291, 28 Dec 2026): from the finale's own assets/p55zavh.glb, which is not touched.
#   1 tools/bodynear.mjs   his hair by 0.15 mm, his hands by 0.2, his cloth by 0.3, his legs by 0.5: 296,529 triangles to 98,120 (a pixel of the nearest picture is half a millimetre)
#   2 tools/face/listpack.mjs   his movements as the short list a phone draws from (34 MB of mostly noughts never opened), without those no older chapter asks of him (src/people/himself.mjs SELF.without: the same names)
# Then: tools/face/facecheck assets/p55zavn.glb (42 of 42, 28 Dec 2026). The same bytes every time: sha256 f9f93936e85cba90...
set -e; cd "$(dirname "$0")/../../.."; OUT=${1:-assets/p55zavn.glb}; export ENC_DEPS=${ENC_DEPS:-/home/user/deps}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
node tools/bodynear.mjs assets/p55zavh.glb "$T/a.glb" head=0.15,hands=0.2,cloth=0.3,legs=0.5
node tools/face/listpack.mjs "$T/a.glb" "$T/b.glb" --without=jawLeft,jawRight,mouthLeft,mouthRight,foldNaso,foldCrow,foldNose,foldUnder,foldChin
mv "$T/b.glb" "$OUT"; sha256sum "$OUT" | cut -c1-16
