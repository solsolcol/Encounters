# the colour sheet of a plain body, as a PNG: sheetof.py <plain .glb> <out .png>
import json, struct, sys, io
from PIL import Image
b = open(sys.argv[1], 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); B = b[20 + jl + 8:]; v = J['bufferViews'][J['images'][0]['bufferView']]; o = v.get('byteOffset', 0); Image.open(io.BytesIO(B[o:o + v['byteLength']])).convert('RGB').save(sys.argv[2])
