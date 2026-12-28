#!/usr/bin/env python3
"""tools/probes/e5c4said.py (v32.0, R35: "There must be a lot of voicelines ... To make this whole game feel alive") ·
WHAT THE GAME SAID IN A RUN, READ. e5c4bot.mjs (and e5c4boss.mjs) write <OUT>/voice.json: every line started, by the
game's own clock. With the script (masters/v32.0/script/lines.json: who says each, its pool, its measured length):

    python3 -I tools/probes/e5c4said.py <OUT>/voice.json [<OUT2>/voice.json ...]

  - how many lines, a minute; who said how many; the pools drawn and how often
  - THE SHARE OF THE RUN WITH SOMEBODY SPEAKING (each line's measured length laid from its start), and every stretch of
    8 s or more with nobody speaking (where, in seconds of the run): "alive" is not "never quiet", but a game that says
    nothing for half a minute is not what he asked for
  - a line said twice inside 30 s (a bag that is too small for how often it is drawn)
  - any two lines whose lengths overlap (one voice at a time: v5.30) by more than 0.3 s; a cry is laid over on purpose
    (pools ugh, gasp, faint) and is counted apart
A log entry is [the game's clock, key] or, since build 60, [the game's clock, key, the chapter's clock]. MEASURED ON THE
GAME'S CLOCK (since build 61, the voice player is busy on it too: on a box or a phone under ten frames a second the game
runs slower than the voices, and a fast phone's talk is what is judged); `--wall` measures on the chapter's clock. An entry '-cut' is the line before it taken down at that moment (a look, a cry):
its length ends there.
Exit 0 always: it reports, the reader judges (and writes what he changed and why into the tracker)."""
import json, os, sys, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
L = {r['key']: r for r in json.load(open(os.path.join(ROOT, 'masters', 'v32.0', 'script', 'lines.json'), encoding='utf-8'))['lines']}
CRY = {'ugh', 'gasp', 'faint'}

def read(path):
    D = json.load(open(path)); raw = D['log']
    two = WALL and all(len(e) >= 3 for e in raw) and raw
    ent = [(float(e[2]) if two else float(e[0]), e[1]) for e in raw]
    if not ent: print(path, ': nothing was said'); return
    cutAt = {}; log = []
    for t, k in ent:
        if k == '-cut':
            if log: cutAt[len(log) - 1] = t
        else: log.append((t, k))
    if two: t0, t1 = log[0][0], max(t for t, _ in ent)
    else: t0, t1 = D.get('t0') or log[0][0], D.get('t1') or log[-1][0]
    span = max(1e-6, t1 - t0)
    print('  (measured on %s)' % ("the chapter's clock" if two else "the game's clock: lengths and gaps read short under its slow motion"))
    secs = lambda k: float(L.get(k, {}).get('secs') or max(0.8, len(L.get(k, {}).get('text', '').split()) / 2.3))
    print('%s: %d lines in %.0f s (%.1f a minute)' % (path, len(log), span, 60 * len(log) / span))
    who = collections.Counter(L.get(k, {}).get('who', '?') for _, k in log); print('  who:', dict(who.most_common()))
    pool = collections.Counter(L.get(k, {}).get('pool', L.get(k, {}).get('at', '?')) for _, k in log); print('  pools:', dict(pool.most_common()))
    # the share with somebody speaking, and the quiet stretches
    iv = sorted((t, min(t + secs(k), cutAt.get(i, 1e9)), k) for i, (t, k) in enumerate(log))
    if cutAt: print('  lines taken down by a look or a cry: %d' % len(cutAt))
    covered, end, quiet = 0.0, t0, []
    for a, b, k in iv:
        if a - end >= 8: quiet.append((end - t0, a - t0))
        covered += max(0.0, b - max(a, end)); end = max(end, b)
    if t1 - end >= 8: quiet.append((end - t0, t1 - t0))
    print('  somebody speaking %.0f %% of the run; stretches of 8 s or more with nobody speaking: %s' % (100 * covered / span, ', '.join('%.0f-%.0f s' % q for q in quiet) or 'none'))
    last, twice = {}, []
    for t, k in log:
        if k in last and t - last[k] < 30: twice.append('%s at %.0f and %.0f s' % (k, last[k] - t0, t - t0))
        last[k] = t
    print('  said twice inside 30 s:', '; '.join(twice) or 'none')
    over, laid = [], 0
    for i in range(len(iv) - 1):
        a, b, k = iv[i]; a2, b2, k2 = iv[i + 1]
        if b - a2 > 0.3:
            if L.get(k2, {}).get('pool') in CRY or L.get(k, {}).get('pool') in CRY: laid += 1
            else: over.append('%s (%.1f s long, from %.1f) under %s at %.1f s' % (k, b - a, a - t0, k2, a2 - t0))
    print('  one voice at a time: %d overlaps of more than 0.3 s%s; a cry laid over a line %d times' % (len(over), (': ' + '; '.join(over[:8])) if over else '', laid))

WALL = '--wall' in sys.argv
for p in [a for a in sys.argv[1:] if not a.startswith('--')]: read(p)
