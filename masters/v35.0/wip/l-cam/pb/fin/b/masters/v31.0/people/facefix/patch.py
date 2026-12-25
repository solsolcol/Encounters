# R63 scratch: put a new paint sheet into a GLB whose image is the first thing in buffer 0, moving every later piece by the same amount.
import json, struct, sys
src, webp, out = sys.argv[1:4]
b = open(src, 'rb').read()
magic, ver, length = struct.unpack('<III', b[:12]); jl, jt = struct.unpack('<II', b[12:20]); J = json.loads(b[20:20 + jl])
bl, bt = struct.unpack('<II', b[20 + jl:28 + jl]); BIN = b[28 + jl:28 + jl + bl]
assert magic == 0x46546C67 and jt == 0x4E4F534A and bt == 0x004E4942
iv = J['images'][0]['bufferView']; V = J['bufferViews'][iv]
assert V['buffer'] == 0 and V.get('byteOffset', 0) == 0
oldL = V['byteLength']; pad4 = lambda n: (n + 3) & ~3
img = open(webp, 'rb').read(); newL = len(img)
delta = pad4(newL) - pad4(oldL)
others = [v for i, v in enumerate(J['bufferViews']) if i != iv and v.get('buffer') == 0]
assert all(v.get('byteOffset', 0) >= pad4(oldL) for v in others), 'a view of buffer 0 lies inside the image'
for v in others: v['byteOffset'] = v.get('byteOffset', 0) + delta
moved = 0
for v in J['bufferViews']:
    e = v.get('extensions', {}).get('EXT_meshopt_compression')
    if e and e['buffer'] == 0:
        assert e['byteOffset'] >= pad4(oldL); e['byteOffset'] += delta; moved += 1
V['byteLength'] = newL
NB = img + b'\x00' * (pad4(newL) - newL) + BIN[pad4(oldL):]
J['buffers'][0]['byteLength'] = len(NB)
js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (pad4(len(js)) - len(js))
NB += b'\x00' * (pad4(len(NB)) - len(NB))
o = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(NB)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(NB), 0x004E4942) + NB
open(out, 'wb').write(o)
print(out, 'old', len(b), 'new', len(o), 'image', oldL, '->', newL, 'views moved', len(others) + moved, 'delta', delta)
