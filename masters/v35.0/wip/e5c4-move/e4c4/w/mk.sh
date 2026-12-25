#!/bin/bash
# mk.sh <last step> [name]: a tree of this chapter's own files at the tip with PLAN-B's mend, my steps over it, assembled as out/e4c4.<name>.js
W=$(cd "$(dirname "$0")" && pwd); R=/home/user/Encounters; n=${2:-$1}; rm -rf "$W/tree"; mkdir -p "$W/tree/masters" "$W/tree/tools" "$W/out"
cp -r $R/masters/v27.0/parts "$W/p.tmp" && mkdir -p "$W/tree/masters/v27.0" && mv "$W/p.tmp" "$W/tree/masters/v27.0/parts"; cp -r $R/masters/v27.0/pinned "$W/tree/masters/v27.0/"; cp $R/masters/v27.0/assemble.py $R/masters/v27.0/*.json "$W/tree/masters/v27.0/"; cp $R/tools/*.py $R/tools/*.mjs "$W/tree/tools/"; for l in assets node_modules build.py src package.json; do ln -s $R/$l "$W/tree/$l"; done
if (cd "$W/tree" && patch -p1 -s -f --dry-run < "$W/pb.parts.diff" > /dev/null 2>&1); then (cd "$W/tree" && patch -p1 -s --no-backup-if-mismatch < "$W/pb.parts.diff") || exit 1; else echo "(PLAN-B's mend is in the tree already)"; fi
for k in $(seq 1 $1); do python3 -I "$W/s$k.py" || exit 1; done
cd "$W/tree" && timeout 50 python3 -I tools/assemble.py --chapter e4c4 --parts "$W/tree/masters/v27.0/parts" --out "$W/out/e4c4.$n.js" 2>&1 | grep -v "^wrote" | cut -c1-300; sha1sum "$W/out/e4c4.$n.js" | cut -c1-12; node --check "$W/out/e4c4.$n.js" 2>&1 | head -4 | cut -c1-200
