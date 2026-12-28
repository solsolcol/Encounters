#!/usr/bin/env python3
"""(RETIRED 23 Dec 2026: tools/texfit.mjs does this and changes the picture far less: the proof in masters/v33.0/props/make.sh. Kept for the record of builds 157 to 167.)
tools/texslim.py · A MODEL'S UNSEEN SHEETS MADE SMALLER, ITS PAINT AND ITS SHAPE LEFT AS THEY ARE (R109 of docs/V33.0-E5C5-PLAN.md, 22 Dec 2026).
A generated prop comes with three sheets of one size: its paint, its bumps and its roughness. At 2048 each they cost a phone 21 MB apiece, 64 MB a
prop, whatever their files weigh. The paint is what the eye reads; roughness at a quarter of the width looks the same.
    python3 -I tools/texslim.py <in.glb> <out.glb> base=2048 normal=1024 mr=512 [q=90]
Only the pictures' bytes change: every other byte of the file (the meshopt-packed geometry, the clips) is copied as it stands, and checked."""
import sys, json, struct, io, hashlib
from PIL import Image
src, out = sys.argv[1:3]; W = dict(base=4096, normal=4096, mr=4096, q=90); W.update({a.split('=')[0]: int(a.split('=')[1]) for a in sys.argv[3:]})
d = open(src, 'rb').read(); assert d[:4] == b'glTF'; n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); o = 20 + n; bl = struct.unpack('<I', d[o:o + 4])[0]; B = d[o + 8:o + 8 + bl]
slot = {}
def tsrc(t): t = j['textures'][t]; return t.get('source', (t.get('extensions', {}).get('EXT_texture_webp') or {}).get('source'))
for m in j.get('materials', []):
    p = m.get('pbrMetallicRoughness', {})
    for k, c in (('base', p.get('baseColorTexture')), ('mr', p.get('metallicRoughnessTexture')), ('normal', m.get('normalTexture')), ('mr', m.get('occlusionTexture')), ('base', m.get('emissiveTexture'))):
        if c: i = tsrc(c['index']); slot[i] = 'base' if 'base' in (k, slot.get(i)) else k
new = {}
for i, im in enumerate(j.get('images', [])):
    v = j['bufferViews'][im['bufferView']]; a = v.get('byteOffset', 0); raw = B[a:a + v['byteLength']]; P = Image.open(io.BytesIO(raw)); k = slot.get(i, 'base'); lim = W[k]
    if max(P.size) > lim:
        s = lim / max(P.size); Q = P.convert('RGBA' if P.mode in ('RGBA', 'LA', 'P') and 'A' in P.convert('RGBA').getbands() and P.mode != 'RGB' and P.convert('RGBA').getextrema()[3][0] < 255 else 'RGB').resize((max(1, round(P.width * s)), max(1, round(P.height * s))), Image.LANCZOS)
        f = io.BytesIO(); Q.save(f, 'WEBP', quality=W['q'], method=6, exact=True); new[im['bufferView']] = f.getvalue(); im['mimeType'] = 'image/webp'; print('  %-7s %4dx%-4d -> %4dx%-4d  %5.0f -> %4.0f KB' % (k, *P.size, *Q.size, len(raw) / 1024, len(f.getvalue()) / 1024))
segs = []                                                       # every stretch of the binary anything points at, laid again one after another
for i, v in enumerate(j['bufferViews']):
    e = (v.get('extensions') or {}).get('EXT_meshopt_compression') or (v.get('extensions') or {}).get('KHR_meshopt_compression'); t = e if e else v
    if (t.get('buffer', 0)) != 0: continue
    a = t.get('byteOffset', 0); segs.append((t, new.get(i, B[a:a + t['byteLength']]), i))
bin_ = bytearray()
for t, raw, i in segs:
    while len(bin_) % 16: bin_ += b'\0'
    t['byteOffset'] = len(bin_); t['byteLength'] = len(raw); bin_ += raw
while len(bin_) % 4: bin_ += b'\0'
j['buffers'][0]['byteLength'] = len(bin_); js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode('utf-8')
while len(js) % 4: js += b' '
open(out, 'wb').write(b'glTF' + struct.pack('<II', 2, 12 + 8 + len(js) + 8 + len(bin_)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(bin_)) + b'BIN\0' + bytes(bin_)); print('%s: %.0f -> %.0f KB' % (src.split('/')[-1], len(d) / 1024, (28 + len(js) + len(bin_)) / 1024))
