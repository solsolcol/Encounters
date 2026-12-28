#!/usr/bin/env python3
"""v35.0 · sound/film/fetch.py · the takes of takes.json from ElevenLabs onto this machine (as ../fetch.py, for this folder's own list).
    python3 -I masters/v32.0/sound/film/fetch.py <a status result as the connector gave it, a file> [more ...]
raw/<name>_<a|b|c>.mp3, the letter its session's place in takes.json. A signed link goes to curl and nowhere else: names, sizes and lengths only are printed. A take already here is left."""
import json, os, subprocess, sys, urllib.parse
H = os.path.dirname(os.path.abspath(__file__)); RAW = os.path.join(H, 'raw'); os.makedirs(RAW, exist_ok=True)
WHO = {s: (t['name'], 'abcdefgh'[i]) for t in json.load(open(os.path.join(H, 'takes.json')))['takes'] for i, s in enumerate(t['sessions'])}
got = here = 0
for f in sys.argv[1:]:
    for L in json.load(open(f)).get('generation_links', []):
        parts = urllib.parse.urlsplit(L['download_url']).path.split('/'); sid = parts[-3] if len(parts) > 2 else ''
        if sid not in WHO: print('  not in takes.json:', sid); continue
        out = os.path.join(RAW, '%s_%s.mp3' % WHO[sid])
        if os.path.exists(out) and os.path.getsize(out) > 400: here += 1; continue
        r = subprocess.run(['curl', '-sS', '--fail', '--max-time', '120', '-o', out, L['download_url']], capture_output=True, text=True)
        if r.returncode or not os.path.exists(out) or os.path.getsize(out) < 400: print('  FAILED', *WHO[sid]); os.path.exists(out) and os.remove(out); continue
        d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip()
        print('  %-14s %7d bytes  %s s' % ('%s_%s' % WHO[sid], os.path.getsize(out), d[:5])); got += 1
print('fetched %d, already here %d, missing %s' % (got, here, [n + '_' + l for n, l in WHO.values() if not os.path.exists(os.path.join(RAW, n + '_' + l + '.mp3'))]))
