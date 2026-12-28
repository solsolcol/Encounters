#!/bin/bash
# give.sh : my hand-over folder made from my tree: patch.diff against the commit in BASE, the data that is no text, lay.sh
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; H=$S/ag/h-body; R=/home/user/Encounters; C=$(cat $H/BASE); G=$H/give; T=$H/tmp-give; rm -rf $H/tmp-give; mkdir -p $T/a $T/b $G
F="src/faces/body.mjs src/faces/cast.mjs src/faces/index.mjs src/faces/mix.mjs masters/v33.0/parts/c_zface.js masters/v34.0/faces/chapter.sh masters/v34.0/faces/act docs/SEAMS.md docs/ANIMATION-LIBRARY.md"
git -C $R archive $C $F | tar xf - -C $T/a; cp -r $T/a/. $T/b/
for f in body cast index mix; do cp $H/enc/src/faces/$f.mjs $T/b/src/faces/$f.mjs; done; cp $H/enc/src/faces/stand.mjs $T/b/src/faces/stand.mjs; cp $H/enc/masters/v33.0/parts/c_zface.js $T/b/masters/v33.0/parts/c_zface.js
M=masters/v34.0/faces; for f in act4.py pack3.mjs pack4.mjs make.sh README-body.txt; do cp $H/m/$M/act/$f $T/b/$M/act/$f; done; python3 $H/run/chap.py $T/a/$M/chapter.sh $T/b/$M/chapter.sh; chmod --reference=$T/a/$M/chapter.sh $T/b/$M/chapter.sh; mkdir -p $T/b/$M/data; cp $H/m/$M/act/answers.json $T/b/$M/data/e5c5-answers.json; mkdir -p $T/b/docs/research $T/b/docs/v34-notes; cp $H/give/V34.0-BODIES.md $T/b/docs/research/V34.0-BODIES.md; cp $H/give/older-bodies.md $T/b/docs/v34-notes/older-bodies.md
python3 - "$T/b/docs/SEAMS.md" <<'PY'
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); a="docs/V34.0-FACES-PLAN.md, docs/FACE-STANDARD.md section 5; fixturetest facesAbsent"; assert s.count(a)==1
s=s.replace(a,"THE BODY WITH IT (24 Dec 2026, H-BODY): where the chapter's `stance` answers `turn: 1`, the trunk goes with the head, the weight stands on one leg and changes as the talk turns, a feeling is in the shoulders and the chest, a breath that is heard is seen (`airs`), a listener nods, a foot follows a big look; the arms are always the takes' own; the person's own share: `carry`, `slow`, `leg`, `level`; numbers and sources: docs/research/V34.0-BODIES.md. FOR A CHAPTER WHOSE PEOPLE HAVE NO RECORDED FACE: `ctx.faces.stand(THREE, { camera, said, feels, how, who })` answers { off, on } (src/faces/stand.mjs): weight on a leg, a breath before a line, a chest that goes with the head, a listener who nods, laid over the takes as they are and taken off bone for bone; every call and number: docs/v34-notes/older-bodies.md. "+a); open(p,'w',encoding='utf-8').write(s)
PY
(cd $T; diff -ruN a b > $G/patch.diff); cp $H/m/$M/data/e5c5-bodies.json.gz $G/e5c5-bodies.json.gz
cat > $G/lay.sh <<'L'
#!/bin/bash
# lay.sh <the project's tree> : H-BODY's second layer laid on it: the patch, the bodies' data, the finale's lines made again by the project's own recipe, the chapter assembled. Prints the three sums that must come out (sha1.txt)
set -e; G=$(cd "$(dirname "$0")" && pwd); cd "$1"; patch -p1 --dry-run < "$G/patch.diff" > /dev/null; patch -p1 < "$G/patch.diff" | grep -v "^patching" || true
cp "$G/e5c5-bodies.json.gz" masters/v34.0/faces/data/e5c5-bodies.json.gz; W=$(mktemp -d); sh masters/v34.0/faces/chapter.sh e5c5 "$W" | tail -n 2 || true; cp "$W/faces-e5c5.json" assets/faces-e5c5.json; rm -r "$W"
python3 -I masters/v33.0/assemble.py | tail -n 1; sha1sum assets/faces-e5c5.json src/chapters/e5/e5c5.js src/faces/body.mjs src/faces/cast.mjs src/faces/index.mjs src/faces/mix.mjs src/faces/stand.mjs masters/v33.0/parts/c_zface.js | tee "$G/laid.txt"; cmp "$G/laid.txt" "$G/sha1.txt" && echo "AS IT WAS MADE"
L
chmod +x $G/lay.sh; grep -c "" $G/patch.diff; grep "^diff\|^+++" $G/patch.diff | cut -c1-120 | grep "+++" ; rm -rf $H/tmp-give
