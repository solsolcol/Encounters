#!/usr/bin/env python3
"""inventory_allow.py <chapter> <the inventory's own words, a file> "<his words, and what stands there now>" [--only <text>] · WRITES WHAT WAS REPLACED ON PURPOSE INTO docs/inventory/allow.json (2 Jan 2027). Every line the inventory names as GONE is written down exactly as it says it, with its numbers, so that it lets through that one thing and nothing else; a line that is there already stays as it is.
Only after tools/place/stands.js has said that something stands wherever his stood, and the pictures were looked at beside his own: the reason given here is read by whoever asks later what became of it."""
import json, sys
R = '/home/user/Encounters/'; ch, src, why = sys.argv[1:4]; only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else ''
if len(why) < 40: sys.exit('the reason is too short to be one')
p = R + 'docs/inventory/allow.json'; raw = open(p, encoding='utf-8').read(); A = json.loads(raw); had = {q['what'] for q in A.get(ch, [])}
new = []
for l in open(src, encoding='utf-8'):
    l = l.strip()
    if not l.startswith('GONE'): continue
    w = l[4:].strip()
    if w in had or (only and only not in w): continue
    had.add(w); new.append({'what': w, 'his': why})
A.setdefault(ch, []).extend(new); open(p, 'w', encoding='utf-8').write(json.dumps(A, indent=1, ensure_ascii=False) + ('\n' if raw.endswith('\n') else '')); print(ch, len(new), 'lines written,', len(A[ch]), 'in all')
