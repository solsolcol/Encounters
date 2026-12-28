#!/bin/sh
# parcel 1, laid from the repo root: sh <this folder>/1.sh     (the diff; and her two mended files, each a new file in the old one's place)
set -e; D=$(cd "$(dirname "$0")" && pwd); T=$D/../../hunt-gone/patch-tailor
[ "$(sha1sum assets/p55cherylh.glb | cut -c1-12)" = 65ef441faa59 ] && [ "$(sha1sum assets/p55cheryl.glb | cut -c1-12)" = ed71f10dd6b4 ] || { echo "her files are not the ones this was made from: run masters/v33.0/people/tailor.sh on the new ones"; exit 1; }
git apply --check $D/1.diff && git apply $D/1.diff
for f in assets/p55cherylh.glb assets/p55cheryl.glb tools/tailor.mjs masters/v33.0/people/tailor.sh masters/v33.0/people/people.sh; do cp $T/$f $f.new && mv $f.new $f; done
sha1sum assets/p55cherylh.glb assets/p55cheryl.glb | cut -c1-12 | tr '\n' ' '; python3 -I masters/v33.0/assemble.py | tail -n 1 | cut -c1-100
