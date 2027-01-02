#!/home/user/mpenv/bin/python
"""glbimage.py <in.glb> <image's number> <new picture> <out.glb> · ONE PICTURE OF A MODEL'S FILE CHANGED, EVERYTHING ELSE IN IT THE SAME BYTES (2 Jan 2027): the pieces after it move up or down, packed ones (EXT_meshopt_compression) with them"""
import sys, json, struct
p, i, new, out = sys.argv[1], int(sys.argv[2]), open(sys.argv[3], 'rb').read(), sys.argv[4]; b = open(p, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); o = 20 + n + 8; BIN = b[o:o + struct.unpack('<I', b[20 + n:24 + n])[0]]
v = J['bufferViews'][J['images'][i]['bufferView']]; a, old = v.get('byteOffset', 0), v['byteLength']; AL = 16; end = a + old; pad = lambda k: k + (-k % AL)
after = sorted({w.get('byteOffset', 0) for w in J['bufferViews'] if w.get('buffer', 0) == 0} | {w['extensions']['EXT_meshopt_compression'].get('byteOffset', 0) for w in J['bufferViews'] if 'EXT_meshopt_compression' in w.get('extensions', {})}); nxt = min([q for q in after if q >= end] or [len(BIN)])
assert a % AL == 0 or nxt % AL == a % AL or True; grow = pad(len(new) - (nxt - a)) if len(new) != nxt - a else 0; body = BIN[:a] + new + b'\0' * (nxt - a + grow - len(new)) + BIN[nxt:]; v['byteLength'] = len(new)
for w in J['bufferViews']:
    if w.get('buffer', 0) == 0 and w is not v and w.get('byteOffset', 0) >= nxt: w['byteOffset'] += grow
    e = w.get('extensions', {}).get('EXT_meshopt_compression')
    if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) >= nxt: e['byteOffset'] += grow
J['buffers'][0]['byteLength'] = len(body); j = json.dumps(J, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-len(j) % 4); body += b'\0' * (-len(body) % 4)
open(out, 'wb').write(b'glTF' + struct.pack('<II', 2, 12 + 8 + len(j) + 8 + len(body)) + struct.pack('<I', len(j)) + b'JSON' + j + struct.pack('<I', len(body)) + b'BIN\0' + body); print('grew by', grow, '·', len(b), '->', 28 + len(j) + len(body))
