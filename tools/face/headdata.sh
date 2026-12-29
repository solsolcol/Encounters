#!/bin/sh
# headdata.sh <plain or whole body .glb> <work dir>: what every other tool here reads of a face, made from its body alone: full.npz (its skin), front.png (its face straight on), lm3d.npy (478 points of it, on the skin), tex.png (its sheet)
T=$(cd "$(dirname "$0")" && pwd); B=$(realpath "$1"); W=$(realpath "$2"); MP=${FACE_PY:-/home/user/mpenv/bin/python}; BP=${FACE_BPY:-/home/user/bpyenv/bin/python}; ND=${FACE_ND:-/home/user/deps}
cp "$T/../glbplain.mjs" "$ND/"; (cd "$ND" && node glbplain.mjs "$B" "$W/plain.glb") || exit 1
python3 -I "$T/readhead.py" "$W/plain.glb" "$W/full.npz" || exit 2
$BP "$T/rface.py" "$W/plain.glb" "$W/front.png" front 1024 flat 0.30 > "$W/front.log" 2>&1 || exit 3
$MP "$T/lm.py" "$W/front.png" "$W/lm.json" "$W/lm.png" || exit 4
python3 -I "$T/to3d.py" "$W/full.npz" "$W/plain.glb" "$W/lm.json" "$W/front.log" 1024 0.30 "$W/lm3d.npy" || exit 5
python3 - "$W" <<'PY'
import json, struct, sys
from PIL import Image
F = sys.argv[1]; b = open(F + '/plain.glb', 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]
t = next((J['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']] for m in J.get('materials', []) if 'baseColorTexture' in m.get('pbrMetallicRoughness', {})), None); im = J['images'][t.get('source', t.get('extensions', {}).get('EXT_texture_webp', {}).get('source', 0)) if t else 0];      # (the painted one, wherever in the file it stands)
v = J['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); open(F + '/tex0', 'wb').write(B[o:o + v['byteLength']]); Image.open(F + '/tex0').convert('RGB').save(F + '/tex.png')
PY
rm -f "$W/tex0" "$W/lm.png"; echo HEADDATA
