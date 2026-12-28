#!/bin/bash
# finish.sh <folder of the heads as heads.sh made them> <out folder> [who ...] · FROM A HEAD AS heads.sh MAKES IT TO THE FILE THE GAME CARRIES (HEADS, 28 Dec 2026, v35.0). Four steps a person, each its own tool, each leaving every other byte of the file where it was; two minutes and a half for the nine at home:
#   1 the mouth       tools/face/mouthnew.mjs: two level rows of teeth, their gums, a tongue, one bag sewn to the lips' own edge; how low the rows stand is read off that very face at real moments of its own lines (masters/v34.0/faces/data/e5c4-moments.json.gz, taken off a build by tools/gpu/mouths.mjs's way of asking)
#   2 the boy alone   ryanhead.py: his brows and lids (his hair is as it was made: a blind judge would rather have it)
#   2b Mei Ling alone  tools/face/softfold.py: the step of her cheek beside each corner of her mouth, lit as soft skin
#   2c the eyes        tools/face/eyewhole.py, eyes.json: the whole of a painted iris goes with a look (its rim lagged and stood on the white as a grey disc), and three rims and smudges painted beside one are gone
#   2d Auntie Lily alone  tools/face/necktone.py: her neck and chest, painted the colour of sand under a pink face, take the hue of her cheeks
#   3 the shirt       mend.sh: armpits, collar and sleeves (tools/cloth.py; a file that has been through is left as it is)
#   3b the jaw        tools/face/jawties.py: the skin under it follows the head as one piece (it tore into shards as a head turned: 100 to 730 square millimetres a head, now 11 to 240), and the pit of the throat hangs on the chest, not on the shoulders (as an arm rose to speak it folded over: a black slit)
#   3c Desmond alone   tools/face/nearpaint.sh: seen from two hands' breadths, in the lift of episode 5 chapter 3 (HEADS2, 28 Dec 2026): the shade of his glasses' arms, painted as a black wire at each temple, and the nicks under his brows' ends made the skin beside them; the edge of his shirt drawn finer than the sheet's dots
#   4 the list        tools/face/listpack.mjs: what a phone draws its movements from, summed here once and kept in the file, so that nobody waits for it to be summed again. `W`: movements nobody of theirs ever makes
# Then: cp <out>/*.glb assets/, tools/face/facecheck on each (it opens a packed file by itself), and tools/face/pass.json goes in with them.
#   PY: a python with numpy, scipy and cv2; ENC_DEPS and FACE_ND: the folder whose node_modules hold meshoptimizer and gltf-transform
set -e; cd "$(dirname "$0")/../../.."; IN=$(cd "$1" && pwd); mkdir -p "$2"; OUT=$(cd "$2" && pwd); shift 2; PY=${PY:-python3}; export ENC_DEPS=${ENC_DEPS:-/home/user/deps} FACE_ND=${FACE_ND:-${ENC_DEPS:-/home/user/deps}}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
MEND=${MEND:-masters/v32.0/people/mend.sh}; W=cheekPuff,jawLeft,jawRight,mouthLeft,mouthRight,foldNaso,foldCrow,foldNose,foldUnder,foldChin
MUTE=cheekSquint,jawOpen,jawForward,mouthClose,mouthFunnel,mouthPucker,mouthShrugLower,mouthShrugUpper,mouthUpperUp,mouthDimple,mouthSmile      # (two who never speak in this chapter carry nothing of a voice: c_zzface.js MUTE54, the same names)
$PY - "$T" <<'P'
import sys, json, gzip
for k, v in json.load(gzip.open('masters/v34.0/faces/data/e5c4-moments.json.gz')).items(): json.dump(v, open('%s/%s.json' % (sys.argv[1], k), 'w'))
P
#      file          whose moments, how much of the upper row shows under the lip, of the lower over it (millimetres)
row() { case $1 in ryan) echo p54ryanhf ryan 3.0 0.9;; lily) echo p53lilyhf lily 2.9 1.0;; rose) echo p54rosehf rose 2.9 1.0;; benny) echo p54bennyhf benny 2.9 1.0;; jason) echo p54jasonhf jason 3.0 0.9;; meiling) echo p54meilinghf meiling 3.0 0.9;; desmond) echo p53desmondhf desmond 3.1 0.9;; mala) echo p4malahf meiling 3.0 0.9;; ravi) echo p4ravihf desmond 2.2 1.0;; *) echo "nobody called $1" >&2; exit 1;; esac; }
for p in ${@:-ryan lily rose benny jason meiling desmond mala ravi}; do set -- $(row $p); f=$1
  node tools/face/mouthnew.mjs "$IN/$f.glb" "$T/$f.glb" "$T/$2.json" --show=$3 --low=$4 $([ $p = mala ] || [ $p = ravi ] || echo --out=4.5)
  if [ $p = ryan ]; then mkdir -p "$T/r"; $PY masters/v32.0/people/ryanhead.py "$T/$f.glb" assets/p54ryan.glb "$T/r"; mv "$T/r/$f.glb" "$T/$f.glb"; fi
  if [ $p = meiling ]; then $PY tools/face/softfold.py "$T/$f.glb" "$T/$f.soft" --at='-21,617;45,617'; mv "$T/$f.soft" "$T/$f.glb"; fi
  $PY tools/face/eyewhole.py "$T/$f.glb" "$T/$f.eye" --eyes="$($PY -c "import json;print(json.dumps(json.load(open('masters/v32.0/people/eyes.json'))['$p']))")"; mv "$T/$f.eye" "$T/$f.glb"
  if [ $p = lily ]; then $PY tools/face/necktone.py "$T/$f.glb" "$T/$f.neck"; mv "$T/$f.neck" "$T/$f.glb"; fi
  if [ -f "$MEND" ]; then PY=$PY sh "$MEND" "$T/$f.glb"; fi
  $PY tools/face/jawties.py "$T/$f.glb" "$T/$f.jaw"; mv "$T/$f.jaw" "$T/$f.glb"
  if [ $p = desmond ]; then PY=$PY FACE_ND=$FACE_ND bash tools/face/nearpaint.sh "$T/$f.glb" "$T/$f.near" masters/v34.0/faces/rig/eyes/desmond54-lm.npy 49.5,17.4,7,1.7,-20 56,14.6,3.2,2 57,-0.5,4.5,2.8 72,6.2,14,3,17 -68,6.4,15,3.4,-17 -55.5,13.6,6,1.7 -49.5,-1.2,5,1.8 -45,17.9,4.5,1.0; mv "$T/$f.near" "$T/$f.glb"; fi
  case $p in mala|ravi) N=$W,$MUTE;; *) N=$W;; esac; node tools/face/listpack.mjs "$T/$f.glb" "$OUT/$f.glb" --without=$N
done
