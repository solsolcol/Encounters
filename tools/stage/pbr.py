"""pbr.py <paints.json> <ph_place.glb> ... · THE PHYSICAL NOTES LAID INTO A PLACE'S FILE, NOTHING ELSE OF IT TOUCHED (2 Jan 2027, Chad's R454: "There is no proper physical based rendering in our game").
A place's shapes and its worked-out light are in the game already; only what its paints say of themselves changes: how rough, how much a metal, which skin, how its tiles lie (kit.py surf_of: pb, sf, su, bk, bx, ce). The file's own words are opened, those six written beside what stands there, and closed again: not a point, not a number of its shapes is packed anew.
   <runner> surf            makes <paints.json> and the place's surroundings (masters/up/e2c1/tekong/set.py)
   pbr.py a.json b.glb ...  lays them; says what it could not match"""
import hashlib, json, os, struct, subprocess, sys
WORDS = ('pb', 'sf', 'su', 'bk', 'bx', 'ce'); BUMP = {'metal': .10, 'wood': .35, 'paint': .35, 'wall': .8}      # (how strong the relief of a plain finish stands: brushed steel gives back a room drawn out, not crumpled: the Golden Mile's lift doors, 2 Jan 2027)
def parts(p):
    b = open(p, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; return b, json.loads(b[20:20 + n]), b[20 + n:]
def lay(paints, glb):
    T = json.load(open(paints)); b, J, rest = parts(glb); miss = []; n = 0
    for m in J.get('materials', []):
        k = m.get('name', '').replace('mat:', ''); e = m.get('extras')
        if not e or 'col' not in e or e.get('unlit'): continue
        t = T.get(k)
        if t is None:      # (plain paints that were joined into one, each point with its own colour: as rough as what it gave back says)
            r = .2 if e.get('lod', 9) < 2 else .42 if e.get('shine') else .7; me = .85 if e.get('f0', 0) > .2 else 0
            if not e.get('vc'): miss.append(k); continue
            f = 'metal' if me else 'wall' if r > .55 else 'paint'; t = dict(pb=[r, me], sf='ph_sf' + f, su=2, bx=1, bk={'metal': .5, 'wall': .8, 'paint': .6}[f])
        if t.get('bx'): t = {**t, 'bk': BUMP[t['sf'][5:]]}
        for w in WORDS: e.pop(w, None)
        e.update({w: t[w] for w in WORDS if w in t}); n += 1
    j = json.dumps(J, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-len(j) % 4); o = b[:8] + struct.pack('<I', 20 + len(j) + len(rest)) + struct.pack('<I', len(j)) + b[16:20] + j + rest
    if o != b or True:
        was = hashlib.sha1(b).hexdigest()[:12]; open(glb + '.new', 'wb').write(o); os.replace(glb + '.new', glb); r = subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'laid.mjs'), 'noted', glb, was], capture_output=True, text=True)
        if r.returncode: open(glb, 'wb').write(b); sys.exit(r.stdout.strip() or r.stderr[-300:])      # (the file stays as it was)
    print(os.path.basename(glb), n, 'paints', '%+d bytes' % (len(o) - len(b)), 'NOT MATCHED ' + ' '.join(miss) if miss else ''); return miss
if __name__ == '__main__': sys.exit(1 if [m for g in sys.argv[2:] for m in lay(sys.argv[1], g)] else 0)
