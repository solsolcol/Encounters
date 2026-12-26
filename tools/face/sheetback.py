# tools/face/sheetback.py: a sheet of paint put back into a body's file in place of the one it had (every other byte of the file as it was; the same sheet shared by its pieces stays one)
import json, os, struct
def back(IN, OUT, old_sheet, enc):
    raw = [old_sheet]
    f = open(IN, 'rb').read(); n0 = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + n0]); B = bytearray(f[20 + n0 + 8:]); done = 0
    for im in j['images']:
        bv = j['bufferViews'][im['bufferView']]; o = bv.get('byteOffset', 0)
        if bytes(B[o:o + bv['byteLength']]) == raw[0]:
            if not done:
                while len(B) % 4: B.append(0)
                at = len(B); B += enc
            old = (o, len(raw[0])); bv['byteOffset'] = at; bv['byteLength'] = len(enc); im['mimeType'] = 'image/webp'; done += 1
    assert done, 'the sheet was not found in the file'
    cutn = old[1] // 4 * 4; o0 = old[0]; B = B[:o0] + B[o0 + cutn:]
    for bv in j['bufferViews']:
        if bv.get('buffer', 0) == 0 and bv.get('byteOffset', 0) > o0: bv['byteOffset'] -= cutn
        e = (bv.get('extensions') or {}).get('EXT_meshopt_compression')
        if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) > o0: e['byteOffset'] -= cutn
    while len(B) % 4: B.append(0)
    j['buffers'][0]['byteLength'] = len(B); js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(js) + 8 + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + bytes(B)); print(os.path.basename(IN), len(f), 'to', os.path.getsize(OUT), 'bytes')
