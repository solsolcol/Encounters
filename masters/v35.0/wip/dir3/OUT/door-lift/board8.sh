#!/bin/bash
# board8.sh <film> <log> [n shots]: the film's storyboard, eight of GitHub's machines (four parts, two pages), with the door copy's own diff
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd $D/door || exit 1; N=${3:-17}
git add -N masters src 2>/dev/null; git diff --binary HEAD -- . ':!src/chapters/e5/e5c3.js' ':!assets' ':!masters/v34.0/faces/data' ':!masters/v31.0/voices' > $D/OUT/door-lift/door.diff; ls -la $D/OUT/door-lift/door.diff | awk '{print $5}'; C=$(git log -1 --format=%H); cd /home/user/Encounters || exit 1; A=(); q=$(( (N + 3) / 4 ))
for w in phone desk; do for k in 0 1 2 3; do a=$(( k * q + 1 )); b=$(( a + q - 1 )); [ $a -gt $N ] && continue; [ $b -gt $N ] && b=$N; A+=("$1 $w $a-$b" "curl -sSfL $(cat $D/OUT/door-lift/dglb.link) | tar x; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-120; bash tools/films/board.sh e5c3 $1 one=$w shots=$a-$b"); done; done
timeout 1700 python3 -I tools/farm/farm.py ask "${A[@]}" --patch $D/OUT/door-lift/door.diff --commit $C --by DIR3 --on github --mins 25 --twice > $2 2>&1
