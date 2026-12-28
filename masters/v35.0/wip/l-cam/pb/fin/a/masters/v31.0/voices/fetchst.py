#!/usr/bin/env python3
"""fetchst.py <status.json> [...]: every COMPLETED take in a saved ElevenLabs run-status reply fetched to
masters/v31.0/voices/raw/<key>_<letter>.mp3, the line and letter found from voices/sessions.json (a line's sessions in
order: a, b, c ...). The signed link is read from the reply and handed to curl as an argument, never written anywhere.
A take already on disk is not fetched again. Prints what it fetched, what is still running and what failed."""
import json, os, re, subprocess, sys
V = os.environ.get('VDIR', '/home/user/Encounters/masters/v31.0/voices')
S = json.load(open(os.path.join(V, 'sessions.json')))
who = {s: (k, 'abcdefgh'[i]) for k, ss in S.items() for i, s in enumerate(ss)}
got, run, bad = [], [], []
for p in sys.argv[1:]:
    txt = open(p, encoding='utf-8').read()
    try: d = json.loads(txt)
    except Exception:
        # a saved reply may be wrapped; take the outermost JSON object
        d = json.loads(txt[txt.index('{'):txt.rindex('}') + 1])
    for g in d.get('generations', []):
        u = g.get('thumbnail_url') or ''
        m = re.search(r'/content_generation/([A-Za-z0-9]+)/([A-Za-z0-9]+)/content\.mp3', u or g.get('content_url', '') or '')
        sid = m.group(1) if m else None
        if g.get('status') != 'completed':
            (bad if g.get('status') == 'failed' else run).append((who.get(sid, ('?', '?')), g.get('status'), g.get('id'))); continue
        if sid not in who: bad.append((('?', '?'), 'unknown session', sid)); continue
        k, l = who[sid]; out = os.path.join(V, 'raw', '%s_%s.mp3' % (k, l))
        if os.path.exists(out) and os.path.getsize(out) > 1000: continue
        r = subprocess.run(['curl', '-sS', '--fail', '-o', out, u], capture_output=True, text=True)
        if r.returncode == 0: got.append('%s_%s %.2fs' % (k, l, g.get('duration_secs') or 0))
        else: bad.append(((k, l), 'fetch failed', r.stderr.strip()[:80]))
print('fetched', len(got), ' '.join(got))
print('running', len(run), run)
print('failed', len(bad), bad)
