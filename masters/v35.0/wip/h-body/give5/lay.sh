#!/bin/sh
# lay.sh : ZAVIER'S ARMS, THE SECOND CUT, and the shade traced again over the bodies as they then stand (H-BODY, 25 Dec 2026). From the repository's root. Two files by a new name and a move, the words by a patch; nothing is laid if a file is not the one it was cut over
set -e
G="$(cd "$(dirname "$0")" && pwd)"; is() { [ "$(sha1sum "$1" | cut -c1-12)" = "$2" ] || { echo "NOT LAID: $1 is $(sha1sum "$1" | cut -c1-12), not $2"; exit 1; }; }
is assets/p55zav.glb d19802e5ec54; [ "$(sha1sum assets/p55sky.glb | cut -c1-12)" = 9a88dda07dc3 ] || is assets/p55sky.glb 4ea9d11ad38a; is assets/p55cheryl.glb c00c3a9e932b; is assets/p55clerk.glb c54a7d236bc8
is "$G/files/assets/p55zav.glb" b4cee0d832a5; is "$G/files/assets/p55sky.glb" 3623eabd5226
git apply --check "$G/text.diff"
for f in p55zav p55sky; do cp "$G/files/assets/$f.glb" assets/.$f.new && mv assets/.$f.new assets/$f.glb; done
git apply "$G/text.diff"
is assets/p55zav.glb b4cee0d832a5; is assets/p55sky.glb 3623eabd5226
echo "laid: his body, the shade over all of them, their seams' table (its line of files), calm.sh, tools/carriage.mjs, tools/standsee.mjs, docs/research/V34.0-BODIES.md"
