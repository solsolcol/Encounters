# known.py <tree> : F-CAST's nine rows of known limits into tools/face/standard.json (their reasons as MAIN read them), with the three his hand-over adds (lid_red of Benny, Jason, Mei Ling)
import json, sys, hashlib, os
R = sys.argv[1]; P = os.path.dirname(os.path.abspath(__file__)) + '/../../f-cast/PARCELS/nine-known.json'
K = json.load(open(P)); f = R + '/tools/face/standard.json'; raw = open(f, encoding='utf-8').read(); S = json.loads(raw)
red = {'p54bennyhf.glb': 1.08, 'p54jasonhf.glb': 1.07, 'p54meilinghf.glb': 1.09}
for h, r in K.items():
    b = open(R + '/assets/' + r['file'], 'rb').read(); assert hashlib.sha256(b).hexdigest()[:16] == h, r['file']
    if r['file'] in red: r['limits']['lid_red'] = "the lid's own skin as delivered, a hair redder than the skin over it (%.2f times, at most 1.07); seen a sixth of a second in a blink" % red[r['file']]
    S['known'][h] = r
print(raw[:200]); json.dump(S, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(len(S['known']) - 1, 'rows')
