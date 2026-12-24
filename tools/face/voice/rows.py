# tools/face/voice/rows.py · FINISHED LINES (speak.py) AS PLAIN NUMBERS for the packer (masters/v34.0/faces/engine/pack.mjs): python3 tools/face/voice/rows.py <out.json> [--from <folder>] <line> ... | @<chapter>
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from net import HOME
from speak import registry
A = sys.argv[1:]; src = (A.pop(A.index('--from') + 1), A.remove('--from'))[0] if '--from' in A else HOME + 'faces'; out = A.pop(0); V = registry(); K = [k for a in A for k in ([i for i, r in V.items() if r.get('ch') == a[1:] and r.get('who')] if a.startswith('@') else [a])]; O, no = {}, []
for k in K:
    f = f'{src}/{k}.npz'
    if not os.path.exists(f): no.append(k); continue
    Z = np.load(f); O[k] = dict(names=[str(n) for n in Z['names']], rate=30, w=np.round(Z['w'][::2], 3).tolist(), gap=np.round(Z['lip'][::2].astype(float), 2).tolist(), say=json.loads(str(Z['say'])))
json.dump(O, open(out, 'w')); print(f'{len(O)} lines written' + (f"; not made yet: {' '.join(no)}" if no else ''))
