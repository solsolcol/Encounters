#!/bin/sh
# v33.0 · THE FACES THAT MOVE (R69 to R74: "facial animations"; the night clerk's added 22 Dec 2026 from R103's checklist). A body's own mesh, nothing remodelled: its mouth and
# eyes made finer, the lips parted along their own line, a mouth behind them, eleven shapes (tools/face/facerig.py), each file written with every other byte of its body as it was.
#   sh masters/v33.0/people/faces.sh clerk        writes assets/p55clerk.glb (his one file: takes, body and face)
# Hers (assets/p55cherylh.glb, her full body) and Zavier's (assets/p55zavh.glb) were made the same way: SC 0.81, LASH 1 and SC his own (to3d.py prints it), LASH 0.5.
# THE STEPS, each looked at before the next: the body written plain (glbplain) · its arrays (readhead) · its face straight on, unlit (rface) · 478 points on that picture (lm.py,
# MediaPipe) · laid on the skin in metres (to3d: it prints the body's scale) · the shapes (facerig) · the painted lashes taken off the lids (lidpaint) · LOOKED AT (rrig: rest, open,
# round, a three quarter talking) · packed (facepack.py, facepack.mjs). Tools' homes on this machine: Blender's python /home/user/bpyenv, MediaPipe's /home/user/mpenv, node's /home/user/deps.
set -e
cd "$(dirname "$0")/../../.."; ROOT=$(pwd); T=$ROOT/tools/face; MP=/home/user/mpenv/bin/python; BP=/home/user/bpyenv/bin/python; ND=/home/user/deps
case "$1" in clerk) IN=assets/p55clerk.glb; SC=0.86; LASH=0.42;; *) echo "who? (clerk)"; exit 1;; esac
F=$ROOT/masters/v33.0/src/people/face-$1; mkdir -p "$F"
# (it takes the body WITHOUT a face: run clerk.sh first, which writes his file again from e4devg's)
cp tools/glbplain.mjs "$ND/"
(cd "$ND" && node glbplain.mjs "$ROOT/$IN" "$F/plain.glb")
python3 -I "$T/readhead.py" "$F/plain.glb" "$F/full.npz"
$BP "$T/rface.py" "$F/plain.glb" "$F/front.png" front 1024 flat 0.30 > "$F/front.log" 2>&1
$MP "$T/lm.py" "$F/front.png" "$F/lm.json" "$F/lm.png"
python3 -I "$T/to3d.py" "$F/full.npz" "$F/plain.glb" "$F/lm.json" "$F/front.log" 1024 0.30 "$F/lm3d.npy"
python3 - "$F" <<'PY'
import json, struct, sys, glob
from PIL import Image
F = sys.argv[1]; b = open(F + '/plain.glb', 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]
im = J['images'][0]; v = J['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); open(F + '/tex0', 'wb').write(B[o:o + v['byteLength']]); Image.open(F + '/tex0').convert('RGB').save(F + '/tex.png')
PY
LASH=$LASH $MP "$T/facerig.py" "$F/full.npz" "$F/lm3d.npy" "$F/rig.npz" $SC "$F/tex.png"
$MP "$T/lidpaint.py" "$F/full.npz" "$F/lm3d.npy" "$F/tex.png" "$F/tex2.png" $SC
echo '[{"name":"rest","view":"front","m":{},"scale":0.24},{"name":"open","view":"front","m":{"jaw":0.6,"wide":0.2},"scale":0.24},{"name":"round","view":"front","m":{"jaw":0.3,"round":0.8},"scale":0.24},{"name":"talkq","view":"q1","m":{"jaw":0.35,"wide":0.5,"smile":0.4},"scale":0.24}]' > "$F/shots.json"
$BP "$T/rrig.py" "$F/rig.npz" "$F/tex2.png" "$F/see-" "$F/shots.json" 640 20 > "$F/see.log" 2>&1
$MP "$T/facepack.py" "$F/rig.npz" "$F/pack"; cp "$T/facepack.mjs" "$ND/"
(cd "$ND" && node facepack.mjs "$F/plain.glb" "$F/pack" "$F/tex2.png" "$F/out.glb")
echo "made $F/out.glb: look at $F/see-*.png, then: cp $F/out.glb $IN"
