# the colour sheet of a plain body, as a PNG: sheetof.py <plain .glb> <out .png>
import json, struct, sys, io
from PIL import Image
b = open(sys.argv[1], 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]; t_ = next((J['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']] for m in J.get('materials', []) if 'baseColorTexture' in m.get('pbrMetallicRoughness', {})), None); v = J['bufferViews'][J['images'][t_.get('source', t_.get('extensions', {}).get('EXT_texture_webp', {}).get('source', 0)) if t_ else 0]['bufferView']]; o = v.get('byteOffset', 0); Image.open(io.BytesIO(B[o:o + v['byteLength']])).convert('RGB').save(sys.argv[2])
