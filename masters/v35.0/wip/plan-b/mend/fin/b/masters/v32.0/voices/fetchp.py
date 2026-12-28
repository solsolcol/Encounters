#!/usr/bin/env python3
"""v32.0 · voices/fetchp.py: THE LINES' TAKES ONTO THIS MACHINE, EACH MATCHED TO ITS LINE BY ITS PROMPT.

    python3 -I masters/v32.0/voices/fetchp.py <status-result.json> [more ...]

Each argument is a run-status result as the connector returned it (the harness keeps a large one in its own tool-results
folder). A generation's `prompt` is its line's own (prompts.json: every line's prompt is one no other line has), so a take
needs no record of which node made it. Takes are lettered in the order they are first seen and kept in takes.json
(key -> [generation ids]): raw/<key>_<a|b|...>.mp3. A generation that failed is counted and named by its line (re-run
unchanged: v24.3). A SIGNED LINK IS NEVER WRITTEN ANYWHERE: it goes to curl as an argument and nowhere else."""
import json, os, subprocess, sys, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'raw'); TK = os.path.join(HERE, 'takes.json')
P = json.load(open(os.path.join(HERE, 'prompts.json'), encoding='utf-8'))
BY = {}
for k, v in P.items(): BY.setdefault(v['prompt'], []).append(k)
# (15 Dec 2026: Mei Ling's cry and Auntie Rose's scream in ending D are both "[screaming] Aaah!", in two voices. A generation
#  is matched to its prompt's line; where two lines share a prompt, to the one already holding that generation, else to the
#  one with the fewest takes: the line still being said)
def lineOf(g, T):
    ks = BY.get(g.get('prompt')) or []
    if len(ks) < 2: return ks[0] if ks else None
    for k in ks:
        if g.get('id') in T.get(k, []): return k
    return min(ks, key=lambda k: len(T.get(k, [])))


def secs(path):
    try: return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True, timeout=30).stdout.strip())
    except Exception: return 0.0


def main(files):
    os.makedirs(RAW, exist_ok=True)
    T = json.load(open(TK)) if os.path.exists(TK) else {}
    got = here = failed = other = waiting = 0; bad = []
    for f in files:
        d = json.load(open(f, encoding='utf-8'))
        link = {L.get('generation_id'): (L.get('download_url') or '') for L in d.get('generation_links', [])}
        for g in sorted(d.get('generations', []), key=lambda g: (int(g.get('created_at_unix_ms') or 0), g.get('id'))):
            k = lineOf(g, T)
            if not k: other += 1; continue
            st = g.get('status')
            if st == 'failed': failed += 1; bad.append('%s (%s)' % (k, (g.get('error_message') or g.get('failure_reason') or '')[:60])); continue
            if st != 'completed' or not link.get(g['id']): waiting += 1; continue
            ids = T.setdefault(k, [])
            if g['id'] not in ids: ids.append(g['id'])
            path = os.path.join(RAW, '%s_%s.mp3' % (k, 'abcdefghij'[ids.index(g['id'])]))
            if os.path.exists(path) and os.path.getsize(path) > 400: here += 1; continue
            r = subprocess.run(['curl', '-sS', '--fail', '--max-time', '120', '-o', path, link[g['id']]], capture_output=True, text=True)
            if r.returncode != 0 or not os.path.exists(path) or os.path.getsize(path) < 400:
                print('  FAILED to fetch %s (curl %d)' % (os.path.basename(path), r.returncode)); failed += 1
                if os.path.exists(path): os.remove(path)
                continue
            got += 1
    json.dump(T, open(TK, 'w'), indent=0)
    print('fetched %d, already here %d, failed %d, not finished %d, not a line %d; lines with a take: %d of %d (two takes: %d)' % (
        got, here, failed, waiting, other, len(T), len(P), sum(1 for v in T.values() if len(v) >= 2)))
    for b in bad: print('  failed at the generator:', b)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
