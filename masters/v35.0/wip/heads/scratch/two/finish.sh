#!/bin/bash
# finish.sh <folder of the heads as heads.sh made them> <out folder> [who ...] · FROM A HEAD AS heads.sh MAKES IT TO THE FILE THE GAME CARRIES (HEADS, 28 Dec 2026, v35.0). Five steps a person, each its own tool, each leaving every other byte of the file where it was; two minutes and a half for the nine at home:
#   1 the mouth       tools/face/mouthnew.mjs: two level rows of teeth, their gums, a tongue, one bag sewn to the lips' own edge; how low the rows stand is read off that very face at real moments of its own lines (masters/v34.0/faces/data/e5c4-moments.json.gz, taken off a build by tools/gpu/mouths.mjs's way of asking)
#   2 the boy alone   ryanhead.py: his brows, lids and fringe (and the fringe of his lighter body, assets/p54ryan.glb: one that has been through says so and is left as it is)
#   2b Mei Ling alone  tools/face/softfold.py: the step of her cheek beside each corner of her mouth, lit as soft skin
#   3 the shirt       mend.sh: armpits, collar and sleeves (tools/cloth.py; a file that has been through is left as it is)
#   3b the jaw        tools/face/jawties.py: the skin under it follows the head as one piece (it tore into shards as a head turned: 100 to 730 square millimetres a head, now 11 to 240), and the pit of the throat hangs on the chest, not on the shoulders (as an arm rose to speak it folded over: a black slit)
#   4 the list        tools/face/listpack.mjs: what a phone draws its movements from, summed here once and kept in the file, so that nobody waits for it to be summed again. `W`: movements nobody of theirs ever makes
#   5 the triangles   tools/listsin.mjs (LENS): lighter lists of the same points behind the file's own, for the picture of somebody small and for the soft focus's depth (c_zzface.js listPick54, main.js focusLists); the nine's lighter bodies (assets/p54<who>.glb) get the depth's list alone. In between, tools/face/halve.mjs: the body's own first list, half its triangles and a quarter of a millimetre off, becomes the body (a fifth of the file, two fifths of its points). After it the engine must know of lists (main.js listsParsed), or a file is drawn twice over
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
for p in ${@:-ryan lily rose benny jason meiling desmond mala ravi}; do set -- $(row $p); f=$1; case $p in ryan) H=1.72;; lily) H=1.51;; rose) H=1.54;; benny) H=1.66;; jason) H=1.68;; meiling) H=1.62;; desmond) H=1.71;; mala) H=1.57;; ravi) H=1.69;; esac      # (how tall each stands in the game, metres)
  node tools/face/mouthnew.mjs "$IN/$f.glb" "$T/$f.glb" "$T/$2.json" --show=$3 --low=$4
  if [ $p = ryan ]; then mkdir -p "$T/r"; $PY masters/v32.0/people/ryanhead.py "$T/$f.glb" assets/p54ryan.glb "$T/r"; mv "$T/r/$f.glb" "$T/$f.glb"; mv "$T/r/p54ryan.glb" "$OUT/p54ryan.glb"; fi
  if [ $p = meiling ]; then $PY tools/face/softfold.py "$T/$f.glb" "$T/$f.soft" --at='-21,617;45,617'; mv "$T/$f.soft" "$T/$f.glb"; fi
  if [ -f "$MEND" ]; then PY=$PY sh "$MEND" "$T/$f.glb"; fi
  $PY tools/face/jawties.py "$T/$f.glb" "$T/$f.jaw"; mv "$T/$f.jaw" "$T/$f.glb"
  case $p in mala|ravi) N=$W,$MUTE;; *) N=$W;; esac; node tools/face/listpack.mjs "$T/$f.glb" "$T/$f.pk.glb" --without=$N
  node tools/listsin.mjs "$T/$f.pk.glb" "$T/$f.l1.glb" --tall=$H; node tools/face/halve.mjs "$T/$f.l1.glb" "$T/$f.l2.glb"; node tools/listsin.mjs "$T/$f.l2.glb" "$OUT/$f.glb" --tall=$H; L="$OUT/p54$p.glb"; [ -f "$L" ] || L=assets/p54$p.glb; node tools/listsin.mjs "$L" "$T/$p.l.glb" --tall=$H --depth; mv "$T/$p.l.glb" "$OUT/p54$p.glb"
done
