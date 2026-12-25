#!/usr/bin/env python3
"""fetchref.py <status.json> [...]: every COMPLETED picture in a saved ElevenLabs run-status reply fetched to
masters/v31.0/src/props/refs/<name>-a<n>.png, the thing and its number found from props/refsessions.json (a thing's
sessions in order: a1, a2 ...). The signed link is read from the reply and handed to curl as an argument, never written
anywhere. A picture already on disk is not fetched again."""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'src', 'props', 'refs'); os.makedirs(OUT, exist_ok=True)
S = json.load(open(os.path.join(HERE, 'refsessions.json')))
who = {s: (k, i + 1) for k, ss in S.items() for i, s in enumerate(ss)}
got, run = [], []
for p in sys.argv[1:]:
    txt = open(p, encoding='utf-8').read()
    d = json.loads(txt[txt.index('{'):txt.rindex('}') + 1])
    for g in d.get('generations', []):
        u = g.get('content_url') or ''
        m = re.search(r'/content_generation/([A-Za-z0-9]+)/([A-Za-z0-9]+)/content\.png', u)
        if g.get('status') != 'completed' or not m: run.append((g.get('id'), g.get('status'))); continue
        if m.group(1) not in who: continue
        k, n = who[m.group(1)]; out = os.path.join(OUT, '%s-a%d.png' % (k, n))
        if os.path.exists(out) and os.path.getsize(out) > 10000: continue
        r = subprocess.run(['curl', '-sS', '--fail', '-o', out, u], capture_output=True, text=True)
        got.append('%s-a%d %s' % (k, n, 'ok' if r.returncode == 0 else 'FAILED ' + r.stderr.strip()[:60]))
print('fetched', len(got), ' '.join(got)); print('not done', run)
