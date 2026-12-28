#!/bin/bash
# nearpaint.sh <head .glb> <out .glb> <its landmarks .npy> [<x,y,rx,ry[,degrees]> ...] · A FINISHED HEAD'S PAINT MADE FIT TO BE SEEN FROM TWO HANDS' BREADTHS (HEADS2, 28 Dec 2026; Desmond in the lift of episode 5 chapter 3): the dark strokes named by where they lie taken off the skin (strokes.py), the edge of the shirt round the neck drawn finer than the sheet's dots (neckline.py),
#   and the sheet put back in place of the one it had (sheetback.py): every other byte of the file is what it was, its points, its movements, its list. A packed head (listpack.mjs) is read by itself. Then: facecheck on it, and its pass.   PY: a python with numpy, scipy and cv2; FACE_ND: the folder whose node_modules hold gltf-transform, sharp, meshoptimizer
set -e; T=$(cd "$(dirname "$0")" && pwd); IN=$(readlink -f "$1"); OUT=$(readlink -f "$(dirname "$2")")/$(basename "$2"); LM=$(readlink -f "$3"); shift 3; PY=${PY:-python3}; ND=${FACE_ND:-/home/user/deps}; export ENC_DEPS=$ND; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; G=$IN
nd() { local z="zz-$$-$(basename "$1")"; cp "$T/$1" "$ND/$z"; (cd "$ND"; node "$z" "${@:2}") || { rm -f "$ND/$z"; return 1; }; rm -f "$ND/$z"; }      # (a tool that needs gltf-transform runs from the folder that has it)
if grep -a -q '"name":"fxd"' "$IN"; then G=$D/open.glb; node "$T/listpack.mjs" "$IN" "$G" --open > "$D/log" 2>&1 || { cat "$D/log"; exit 1; }; fi
nd facedump.mjs "$G" "$D" > "$D/log" 2>&1 || { tail -n 5 "$D/log"; exit 1; }; nd ../glbplain.mjs "$IN" "$D/plain.glb" > "$D/log" 2>&1 || { tail -n 5 "$D/log"; exit 1; }; $PY -I "$T/readhead.py" "$D/plain.glb" "$D/mesh.npz" > /dev/null
$PY - "$T" "$IN" "$D" <<'P'
import sys, json, struct, io; from PIL import Image
T, IN, D = sys.argv[1:4]; b = open(IN, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]; m = next(m for m in J['materials'] if m.get('name') == 'face'); t = J['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']]; i = t.get('source', (t.get('extensions') or {}).get('EXT_texture_webp', {}).get('source')); v = J['bufferViews'][J['images'][i]['bufferView']]; o = v.get('byteOffset', 0); raw = B[o:o + v['byteLength']]; open(D + '/was.bin', 'wb').write(raw); Image.open(io.BytesIO(raw)).convert('RGB').save(D + '/was.png')
P
S=$D/was.png; if [ $# -gt 0 ]; then $PY "$T/strokes.py" "$D" "$S" "$D/s1.png" "$@" | tail -n 1; S=$D/s1.png; fi
SC=$($PY -c "import json,sys; print(json.load(open(sys.argv[1]+'/index.json'))['scale'])" "$D"); CHIN=$($PY -c "import numpy as np,sys; print(float(np.nanmin(np.load(sys.argv[1])[:, 1])*1000))" "$LM"); $PY "$T/neckline.py" "$D/mesh.npz" "$S" "$D/s2.png" $SC $CHIN | tail -n 1
$PY - "$T" "$IN" "$D" "$OUT" <<'P'
import sys, io, os; from PIL import Image; T, IN, D, OUT = sys.argv[1:5]; sys.path.insert(0, T); from sheetback import back
b = io.BytesIO(); Image.open(D + '/s2.png').convert('RGB').save(b, 'WEBP', quality=95, method=6); back(IN, OUT + '.t', open(D + '/was.bin', 'rb').read(), b.getvalue()); os.replace(OUT + '.t', OUT)
P
