#!/bin/sh
# shade.sh <key> <a scratch folder> · A CHAPTER'S BODIES' OWN SOFT SHADE (for the finale alone, as masters/v34.0/light/make.sh, until v35.0), made again from the shipped bodies (read, never written). From anywhere; about a minute a body on two cores.
# Which bodies, each with the file its takes are in, the take it stands in and more poses it moves through: <the chapter's masters folder>/light/light.json, `shade`.
# RUN IT AGAIN WHENEVER A BODY'S FILE IS MADE AGAIN, its points or only a take of it: a body whose count of points no longer matches is drawn as wholly open, and one that only stands otherwise wears the shade of the arms it had (build 228 hung Zavier's arms by his sides: his left sleeve went near black, and nothing said so).
# The file holds the sha1 of every body and takes' file it was traced over; chaptertest is red until they are the ones that ship.
# EACH BODY IS TRACED IN THE TAKE IT STANDS IN, THEN AGAIN KNOWING OF LAYERS (`under`), THEN IN MORE POSES IT MOVES THROUGH; skymend.mjs, the last step, lays them together (HUNT-WORLD, 24 Dec 2026: build 179 went live with the first trace alone, and whatever an arm, a hand or a leg touched in that one pose
# was black for good, and whatever dipped a hair under another layer: wounds on the night clerk's neck, a hole in his shirt, the insides of Zavier's sleeves). A new body gets poses of its own, its arms and its legs away from it in some of them.
# THE LAST: skysoft.mjs (26 Dec 2026), on arms, hands and legs alone: the mean of all the poses, and spread softly along the skin (blotches like bruises on Cheryl's arms, a hand's shade left on her trousers without the hand). The numbers are written finer since: x 31 and x 63 (the chapter's shader reads them so: b_worldz_people.js).
#   OUT=<file> writes another file than the game's; SKY=<a built tracer> where there is no compiler (g++ -O3 -ffast-math -fopenmp -static -march=x86-64-v3 -o sky masters/v34.0/light/sky.cpp, elsewhere); MEND=0 leaves the last step out (to see what it does)
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); cd "$R"; K=${1:?whose light: a chapter}; W=${2:?a scratch folder}; mkdir -p "$W"; L=masters/v34.0/light; T="python3 -I tools/light/table.py $K"; FILE=$($T shade)
if [ -n "$SKY" ]; then cp "$SKY" "$W/sky"; else g++ -O3 -march=native -ffast-math -fopenmp -o "$W/sky" $L/sky.cpp; fi; $T bodies > "$W/bodies.txt"; P=; H=
print() { echo "$1:$(sha1sum assets/$1.glb | cut -c1-12)"; }
pose() { node $L/dump.mjs assets/$1.glb assets/$2.glb ${3%:*} ${3#*:} "$4" < /dev/null; }
while read -r j; do set -- $j
  b=$1; f=$2; t=$3; shift 3; o="$W/$b"; P="$P $b=$o"; H="$H $(print $b) $(print $f)"; pose $b $f $t "$o"; nice -n 10 "$W/sky" "$o.bin" "$o.sky" 256; [ "${MEND:-1}" = 0 ] && continue
  nice -n 10 "$W/sky" "$o.bin" "$o.u.sky" 256 under; i=0; M=; for t in "$@"; do i=$((i + 1)); pose $b $f $t "$o.$i"; nice -n 10 "$W/sky" "$o.$i.bin" "$o.$i.sky" 128 under; rm -f "$o.$i.bin"; M="$M $o.$i"; done
  node $L/skymend.mjs assets/$b.glb "$o" "$o.u" $M < /dev/null; Q=$($T spots $b); [ "$Q" = "[]" ] || node $L/skyspot.mjs assets/$b.glb "$o" "$Q" < /dev/null; node $L/skysoft.mjs assets/$b.glb "$o" "$o.u" $M < /dev/null; done < "$W/bodies.txt"
OVER="$H" node $L/packsky.mjs "${OUT:-assets/$FILE.glb}" $P
