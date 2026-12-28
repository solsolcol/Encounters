#!/bin/sh
# mend.sh <file.glb> [<file.glb> ...] : ALL THAT WAS MENDED IN THE BODIES OF EPISODE 5 CHAPTERS 3 AND 4, ON ANY ONE FILE OF THEIRS, IN ITS PLACE (28 Dec 2026, v35.0): a head made anew (p5*hf, p5*h), a near body put together from an older file. By the file's name:
#   a near body (p54ryan ...)      how it stands and how its arms hang (its own line of arms.sh), then its cloth (tools/cloth.py: the armpits, the collar, the sleeves)
#   a full one (p54ryanh, p54ryanhf ...)   its cloth alone: it wears the near one's takes
# A file that has been through says so (asset.extras) and is left as it is, so the command may stand at the end of any recipe. PY: a python with numpy, scipy and cv2. The whole set from the files as they came: arms.sh, then cloth.sh.
set -e; cd "$(dirname "$0")/../../.."; HERE=masters/v32.0/people; [ $# -gt 0 ] || { sed -n 2,5p "$HERE/mend.sh"; exit 1; }
has() { node -e 'const b=require("fs").readFileSync(process.argv[1]);const j=JSON.parse(b.slice(20,20+b.readUInt32LE(12)));process.exit((j.asset.extras||{})[process.argv[2]]?0:1)' "$1" "$2"; }
for f in "$@"; do k=$(basename "$f" .glb); k=${k%%.*}; T=$(mktemp -d); did=
  l=$(grep "^node tools/carriage.mjs assets/$k.glb " $HERE/arms.sh || true)
  if [ -n "$l" ] && ! has "$f" carriage; then O=$T IN=$f MARK=carriage sh -c "$(echo "$l" | sed "s#assets/$k.glb#\"\$IN\"#")"; mv "$T/$k.glb" "$f"; did=1; fi
  case $k in p53lily*|p54lily*) full=p53lilyh;; p53desmond*|p54desmond*) full=p53desmondh;; p53pim*) full=p53pimh;; p54ryan*|p54jason*|p54benny*|p54rose*|p54meiling*) full=${k%h}; full=${full%hf}h;; *) full=;; esac
  if [ -n "$full" ] && ! has "$f" cloth; then case $k in *h|*hf) like=;; *) like="--like assets/$full.glb";; esac; ${PY:-python3} tools/cloth.py "$f" "$T/$k.glb" $like; mv "$T/$k.glb" "$f"; did=1; fi
  [ -n "$did" ] && echo "$f: mended" || echo "$f: nothing to do (it has been through, or it is nobody's here)"
done
