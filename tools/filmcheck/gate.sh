#!/bin/bash
# gate.sh <the files a build changes, a path a line> <the folder of its answers> · THE MOTION CHECK OF WHAT ELSE A BUILD TOUCHES (v35.0, 24 Dec 2026, the older chapters' turn: R240, "be very careful not to break anything, and be sure the framings are perfect on mobile and desktop"), beside the finale's own run on a desktop's
# frame, which tools/gpu/all.sh and tools/farm/build.sh make themselves: THE FINALE ON AN UPRIGHT PHONE'S FRAME, always (its `mirror` lens stepped there from build 194 to 205 where a desktop's stood still); and EVERY OTHER CHAPTER WHOSE OWN BUILT FILE IS NEW (assets/<key>.<hash>.js among those files), on both frames.
#   ENC_DIST=<the build> [PAGES=4 pages a run] [AT=1 runs at once] bash tools/filmcheck/gate.sh /root/over.txt /root/res
# Leaves <folder>/filmcheck-<key>[-phone].txt (each run's words) and passes/ (pass-phone.json of the finale, <key>/pass.json and <key>/pass-phone.json of the others). Exit 1 where one did not pass. gate.py says at home whether a build has all it must have (tools/ship.py, tools/netlifydeploy.py).
cd "$(dirname "$0")/../.." || exit 1; O=$1; R=$2; H=tools/filmcheck; mkdir -p "$R/passes"; BAD=$(mktemp); trap 'rm -f "$BAD"' EXIT
one() { local K=$1 F=$2 N=$1${2:+-$2} T=pass${2:+-$2}.json L=$H/$1 P=$R/passes/$1; [ "$K" = e5c5 ] && L=$H P=$R/passes; rm -f "$L/$T"; CH=$K FRAME=$F QUICK=1 PAGES=${PAGES:-4} timeout ${LIMIT:-400} node $H/filmcheck.mjs > "$R/filmcheck-$N.txt" 2>&1; echo "CHECK_EXIT $?" >> "$R/filmcheck-$N.txt"
  if [ -f "$L/$T" ]; then mkdir -p "$P"; cp "$L/$T" "$P/"; else echo "$N" >> "$BAD"; fi; echo "$N: $(grep -E 'PASSED|refused|no table|DID NOT|rror' "$R/filmcheck-$N.txt" | tail -n 1 | cut -c1-200)"; }
Q=("e5c5 phone"); for K in $(sed -nE 's#^(\./)?assets/(ch[1-5]|e[0-9]+c[0-9]+)\.[0-9a-f]{10}\.js$#\2#p' "$O" | sort -u | grep -vx e5c5); do Q+=("$K" "$K phone"); done
for q in "${Q[@]}"; do while [ "$(jobs -rp | wc -l)" -ge "${AT:-1}" ]; do sleep 0.3; done; one $q & done; wait; [ ! -s "$BAD" ]
