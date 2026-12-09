"""v30.0 (R122) · tools/probes/crashsweep.mjs READ: for every chapter, its two pictures before the graphics crash against
the same two after it. A world that came back whole differs only where things move (people walking, a flame, traffic, the
heartbeat line): a small share of pixels. One that lost pictures comes back DARKER or blank in whole regions. Per view:
its mean brightness before and after (and the change), the share of pixels changed by more than 40 of 255, the share
changed by more than 40 in the lower two thirds (the world, under the HUD's top), and the chapter's blank canvases before
and after (the row's own count). FLAG: brightness down by 6 % or more, or over 12 % of the world's pixels changed, or more
blank canvases after than before, or the chapter did not finish.
    python3 -I tools/probes/crashread.py <sweep dir>"""
import json, os, sys
import numpy as np
from PIL import Image
D = sys.argv[1]
rows = [json.loads(l) for l in open(os.path.join(D, 'rows.jsonl')) if l.strip()]
print(f"{'chapter':8} {'view':7} {'bright':>14} {'chg%':>6} {'world%':>7} {'blank b/a':>10}  flag")
flags = 0
for r in rows:
    k = r['key']
    if not r.get('ok'):
        print(f"{k:8} {'-':7} {'':>14} {'':>6} {'':>7} {'':>10}  FLAG: {r.get('error', 'not ok')}"); flags += 1; continue
    bb, ba = r.get('before', {}).get('blank', 0), r.get('after', {}).get('blank', 0)
    for v in ('ahead', 'behind'):
        pa, pb = os.path.join(D, f'{k}_before_{v}.png'), os.path.join(D, f'{k}_after_{v}.png')
        if not (os.path.exists(pa) and os.path.exists(pb)): print(k, v, 'MISSING PICTURES'); flags += 1; continue
        a = np.asarray(Image.open(pa).convert('RGB')).astype(np.int16); b = np.asarray(Image.open(pb).convert('RGB')).astype(np.int16)
        if a.shape != b.shape: print(k, v, 'SIZE DIFFERS'); flags += 1; continue
        la, lb = a.mean(), b.mean(); d = np.abs(a - b).max(axis=2)
        h = a.shape[0]; world = d[h // 3:, :]
        chg, wchg = (d > 40).mean() * 100, (world > 40).mean() * 100
        drop = (la - lb) / max(la, 1) * 100
        why = []
        if drop >= 6: why.append(f'darker {drop:.0f}%')
        if wchg > 12: why.append(f'world changed {wchg:.0f}%')
        if ba > bb: why.append(f'blank canvases {bb}->{ba}')
        if why: flags += 1
        print(f"{k:8} {v:7} {la:6.1f}->{lb:6.1f} {chg:6.1f} {wchg:7.1f} {bb:>4}/{ba:<4}  {'FLAG: ' + ', '.join(why) if why else ''}")
    if r.get('errors'): print(f"{'':8} errors: {r['errors'][:3]}")
print(len(rows), 'chapters read,', flags, 'flagged')
