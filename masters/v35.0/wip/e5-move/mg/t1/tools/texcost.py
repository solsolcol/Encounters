#!/usr/bin/env python3
"""tools/texcost.py · WHAT A CHAPTER'S PICTURES COST A PHONE'S GRAPHICS MEMORY. Every asset the chapter names, read from its own file: each
picture's size, four bytes a pixel and a third more for its smaller copies. Written for R109 of docs/V33.0-E5C5-PLAN.md (the pause in the
finale's opening on his phone), on the GUESS that the finale held too much; the same count over other chapters (22 Dec 2026) says it does
not explain the pause: e5c5 712 MB, e5c3 811, e5c4 1,892, e4c5 2,135, e4c3 2,386, and none of those was reported to pause. A count of the
files' own pictures, not of what a phone is sent (a lighter body, a sheet drawn smaller); good for comparing chapters, not as a budget.
    python3 -I tools/texcost.py <chapter key> [--top 40]        (from the repo root)"""
import sys, re, os, json, struct, io
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); sys.path.insert(0, os.path.join(ROOT))
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ch = sys.argv[1]; top = int(sys.argv[sys.argv.index('--top') + 1]) if '--top' in sys.argv else 40
src = next(os.path.join(d, ch + '.js') for d, _, fs in os.walk(os.path.join(ROOT, 'src/chapters')) if ch + '.js' in fs); s = open(src, encoding='utf-8').read()
b = open(os.path.join(ROOT, 'build.py'), encoding='utf-8').read(); table = {}
for m in re.finditer(r"""['"](\w+)['"]\s*:\s*\(?\s*['"]([\w./-]+\.(?:glb|webp|png|jpg|jpeg))['"]""", b): table[m.group(1)] = m.group(2)
used = sorted(k for k in table if re.search(r"['\"]%s['\"]|\b%s\s*:" % (k, k), s))
rows = []
def cost(w, h): return w * h * 4 * 4 / 3 / 1048576
for k in used:
    f = next((p for p in (os.path.join(ROOT, 'assets', table[k]), os.path.join(ROOT, table[k])) if os.path.exists(p)), None)
    if not f: continue
    if f.endswith('.glb'):
        d = open(f, 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); off = 20 + n + 8; mats = {}
        for mi, m in enumerate(j.get('materials', [])):
            def walk(o, p=''):
                for a, c in (o.items() if isinstance(o, dict) else []):
                    if a.endswith('Texture') and isinstance(c, dict) and 'index' in c:
                        t = j['textures'][c['index']]; si = t.get('source', (t.get('extensions', {}).get('EXT_texture_webp') or {}).get('source')); mats.setdefault(si, set()).add(a.replace('Texture', ''))
                    walk(c)
            walk(m)
        for i, im in enumerate(j.get('images', [])):
            if 'bufferView' not in im: continue
            v = j['bufferViews'][im['bufferView']]; o = off + v.get('byteOffset', 0)
            try: w, h = Image.open(io.BytesIO(d[o:o + v['byteLength']])).size
            except Exception: continue
            rows.append((cost(w, h), k, w, h, '+'.join(sorted(mats.get(i, {'?'}))), v['byteLength'] / 1024))
    else:
        try: w, h = Image.open(f).size
        except Exception: continue
        rows.append((cost(w, h), k, w, h, 'picture', os.path.getsize(f) / 1024))
rows.sort(reverse=True); by = {}
for r in rows: by[r[1]] = by.get(r[1], 0) + r[0]
print('%s: %d assets, %d pictures, %.0f MB' % (ch, len(used), len(rows), sum(r[0] for r in rows))); c = 0
for r in rows[:top]: c += r[0]; print('%6.1f MB (%5.0f)  %-14s %5dx%-5d %-34s %6.0f KB' % (r[0], c, r[1], r[2], r[3], r[4], r[5]))
print('BY MODEL:', '  '.join('%s %.0f' % (k, v) for k, v in sorted(by.items(), key=lambda q: -q[1])[:36]))
