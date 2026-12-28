#!/usr/bin/env python3
# room.py <list.json> <out dir> <lab> [<lab> ...] : each entry {name, who, take, t, az, el, at, off, span, fov, lvl, mode} photographed in each standing page; files <name>-<lab>.jpg; two labs: laid side by side as <name>.jpg
import json, sys, os, time, base64, pathlib
L = json.load(open(sys.argv[1])); O = os.path.abspath(sys.argv[2]); LB = sys.argv[3:]; os.makedirs(O, exist_ok=True); J = open('/root/body/x/room.js').read(); want = []
for k in LB:
    for i, q in enumerate(L):
        n = f"{int(time.time()*1000)%100000000:08d}-{i:03d}"; d = f'/root/body/lab/{k}/in/'
        open(d + '.' + n, 'w').write(json.dumps({'js': 'const Q = ' + json.dumps(q) + ';\n' + J, 'wait': q.get('wait')})); os.rename(d + '.' + n, d + n + '.json'); want.append((k, n, q['name'])); time.sleep(0.0015)
t0 = time.time(); left = list(want); bad = 0
while left and time.time() - t0 < float(os.environ.get('MOST', '50')):
    for w in list(left):
        k, n, nm = w; f = f'/root/body/lab/{k}/out/{n}.txt'
        if not os.path.exists(f): continue
        time.sleep(0.01); s = open(f).read(); left.remove(w); i = s.find('base64,')
        if i < 0: print(nm, k, s[:300]); bad += 1; continue
        open(f'{O}/{nm}-{k}.jpg', 'wb').write(base64.b64decode(s[i+7:s.rfind('"')])); os.remove(f)
    time.sleep(0.1)
print(len(want) - len(left), 'of', len(want), 'in', round(time.time() - t0, 1), 's; bad', bad)
if len(LB) == 2:
    import cv2, numpy as np
    for q in L:
        a, b = [cv2.imread(f"{O}/{q['name']}-{k}.jpg") for k in LB]
        if a is None or b is None: continue
        cv2.imwrite(f"{O}/{q['name']}.jpg", np.concatenate([a, np.full((a.shape[0], 8, 3), 255, np.uint8), b], 1), [1, 92]); [os.remove(f"{O}/{q['name']}-{k}.jpg") for k in LB]
