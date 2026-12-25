#!/bin/sh
# lay.sh : THE ARMS AND THE WEIGHT, laid on the newest tip (H-BODY, 25 Dec 2026). Run from the repository's root. Three bodies by a new name and a move, the words by a patch; nothing is laid if a file is not the one it was cut over
set -e
G="$(cd "$(dirname "$0")" && pwd)"; is() { [ "$(sha1sum "$1" | cut -c1-12)" = "$2" ] || { echo "NOT LAID: $1 is $(sha1sum "$1" | cut -c1-12), not $2"; exit 1; }; }
is assets/p55cheryl.glb 48e6acd05f37; is assets/p55zav.glb c77f941453ee; is assets/p55clerk.glb 74f8508a7e38
is "$G/files/assets/p55cheryl.glb" c00c3a9e932b; is "$G/files/assets/p55zav.glb" d19802e5ec54; is "$G/files/assets/p55clerk.glb" c54a7d236bc8
git apply --check "$G/text.diff"
for f in p55cheryl p55zav p55clerk; do cp "$G/files/assets/$f.glb" assets/.$f.new && mv assets/.$f.new assets/$f.glb; done
git apply "$G/text.diff"
is assets/p55cheryl.glb c00c3a9e932b; is assets/p55zav.glb d19802e5ec54; is assets/p55clerk.glb c54a7d236bc8
echo "laid: three bodies, their seams' table (its line of files), the clerk's face pass, calm.sh and clerk.sh, tools/carriage.mjs and five new tools, docs/research/V34.0-BODIES.md; assemble says 7ce1f1a03622 over build 227"
