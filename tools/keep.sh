#!/bin/bash
# keep.sh · WHAT IS READY FOR THE OLDER CHAPTERS IS KEPT ON GITHUB, NOT ONLY IN THIS SESSION'S SCRATCH (R238: "save everything frequently and be very wary of potential restarts and crashes", 25 Dec 2026).
#   bash tools/keep.sh <the session's scratchpad>      copies every accepted patch (text, never a body or a picture) into masters/v35.0/accepted/, newer over older; what is there and gone from the scratch stays. Commit it with the records.
#   After a restart: the patches lie there with their README; each is cut with its context against the build its first lines name (git apply --3way), and goes in as docs/V35.0-ALL-CHAPTERS-PLAN.md section 6 says.
S=$1; D=$(cd "$(dirname "$0")/.." && pwd)/masters/v35.0/accepted; mkdir -p "$D"; [ -d "$S/accepted" ] || { echo "no shelf at $S/accepted" >&2; exit 1; }
put() { [ -f "$1" ] || return 0; [ "$(stat -c %s "$1")" -lt 3000000 ] || { echo "too big for here: $1"; return 0; }; cmp -s "$1" "$D/$2" || { cp "$1" "$D/$2" && echo "kept $2"; }; }
for f in "$S"/accepted/*.diff "$S"/accepted/README.md; do put "$f" "$(basename "$f")"; done
for f in "$S"/ag/plan-b/mend/final/*.diff; do b=$(basename "$f"); [ "$b" = all7.diff ] || put "$f" "mend-$b"; done
for f in "$S"/ag/plan-c/hand/*.diff "$S"/ag/plan-c/final/*.diff; do put "$f" "mend-$(basename "$f")"; done
for f in "$S"/ag/e5-move/out/e5c?.diff; do put "$f" "move-$(basename "$f")"; done
for f in "$S"/ag/l-cam/hand6/*.diff; do put "$f" "camera-$(basename "$f")"; done
put "$S/ag/f-cast/nine/home/f-cast.diff" heads-e5c4.diff; du -sh "$D" | cut -f1
