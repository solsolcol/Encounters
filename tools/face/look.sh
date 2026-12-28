#!/bin/bash
# tools/face/look.sh <chapter> <film>=<s>,<s>... · A CHANGE TO SOMEBODY'S FACE, SEEN BEFORE AND AFTER ON ONE OF THE FREE MACHINES (FACES, 28 Dec 2026): the pushed commit's build and the same with the change laid on it, the same moments of both, full size on a phone (DESK=1: a desktop), and the
#   chapter's own checks on the second. Asked with:  python3 -I tools/farm/farm.py ask "e5c3 faces" 'bash farm-with/look.sh e5c3 door=2,6 A=8,20' --with look.sh,change.diff,files.txt --by FACES --mins 40
#   change.diff: text only (git diff, no .glb in it). files.txt: one a line, <where it goes> <where it is>: git:<path in the commit> (a model the checkout leaves out), or https://...
# What comes home: <film>-<screen>-<s>-0.jpg (before) and -1.jpg (after), and checks.txt
set -u; C=$1; shift; H=$PWD; O=$FARM_OUT; T0=$SECONDS; say() { echo "$((SECONDS - T0))s $*"; }; X=$(ls farm-with/*.diff | head -1)
mv dist distA; git apply --whitespace=nowarn "$X" || { echo "the change does not lie on this commit"; exit 1; }
[ -f farm-with/files.txt ] && while read -r to from; do [ -n "$to" ] || continue; mkdir -p "$(dirname "$to")"; case $from in git:*) git show "HEAD:${from#git:}" > "$to.new";; *) curl -sSfL -o "$to.new" "$from";; esac && mv "$to.new" "$to" && say "$to $(stat -c %s "$to")"; done < farm-with/files.txt
for z in farm-with/*.zip; do [ -f "$z" ] && unzip -o -q -j "$z" -d assets && say "$(unzip -l "$z" | tail -n 1)"; done
git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched > /tmp/as.txt 2>&1; tail -n 2 /tmp/as.txt | cut -c1-160
ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/b.txt 2>&1; [ -f dist/index.html ] || { tail -n 12 /tmp/b.txt; exit 1; }; say "built"; mv dist distB
SEE=$H/farm-with/see.mjs; [ -f "$SEE" ] || SEE=$H/tools/place/see.mjs; mkdir -p $O/p
(OPTQ=place:0 ENC_DIST=$H/distA node $SEE $C $O/pA "$@" > $O/a.txt 2>&1 &) ; OPTQ=place:0 ENC_DIST=$H/distB node $SEE $C $O/pB "$@" > $O/b.txt 2>&1
for i in $(seq 1 120); do grep -q "DONE" $O/a.txt && break; sleep 3; done; for f in $O/pA/*-0.jpg; do cp "$f" $O/p/; done; for f in $O/pB/*-0.jpg; do q=$(basename "$f" -0.jpg); cp "$f" $O/p/$q-1.jpg; done; say "pictures: $(ls $O/p | wc -l)"; grep -h "PAGEERROR\|BROKEN\|CONSOLE\|over before\|did not" $O/a.txt $O/b.txt | sort | uniq -c | head -8 | cut -c1-240; rm -rf $O/pA $O/pB
if [ -z "${NOCHECK:-}" ]; then for f in desk phone; do env CH=$C $([ $f = phone ] && echo FRAME=phone) QUICK=1 PAGES=2 ENC_DIST=$H/distB node tools/filmcheck/filmcheck.mjs > $O/motion-$f.txt 2>&1; echo "motion check $f: exit $?"; grep "NEW" $O/motion-$f.txt | head -12 | cut -c1-220; tail -n 2 $O/motion-$f.txt | cut -c1-200; done; fi
say done
