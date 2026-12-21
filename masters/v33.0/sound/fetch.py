#!/usr/bin/env python3
"""v33.0 · fetch.py (the last chapter's, unchanged but for its path): the generator's finished takes onto this machine.

    python3 -I masters/v33.0/sound/fetch.py <status-result.json> [more ...]
    python3 -I masters/v33.0/sound/fetch.py --transcript <session.jsonl> [more files ...]   (results returned inline)

Each argument is a run-status result as the connector returned it (the harness keeps a large one
in its own tool-results folder). A take's file is named by sessions.json: the sound's name and
the take's letter (its place in that sound's list of sessions): raw/<name>_<a|b|...>.mp3.

A SIGNED LINK IS NEVER WRITTEN ANYWHERE: it goes to curl as an argument and nowhere else; this
script prints names, sizes and lengths only. A take already on disk (over 400 bytes) is left."""
import json, os, subprocess, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'raw')
SESS = json.load(open(os.path.join(HERE, 'sessions.json')))['sessions']
WHO = {}
for name, lst in SESS.items():
    for i, sid in enumerate(lst):
        WHO[sid] = (name, 'abcdefgh'[i])

def secs(path):
    try:
        out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                             capture_output=True, text=True, timeout=30).stdout.strip()
        return float(out)
    except Exception:
        return 0.0

def fromTranscript(path):
    """(21 Dec 2026) the run-status results the connector returned INLINE, read back out of the session's own record (the
    harness's transcript, one JSON object a line): a small result is never saved to a file, and its links are written nowhere
    by this script either; each result that carries generation_links is yielded as the connector gave it"""
    def walk(o):
        if isinstance(o, dict):
            for v in o.values(): yield from walk(v)
        elif isinstance(o, list):
            for v in o: yield from walk(v)
        elif isinstance(o, str) and '"generation_links"' in o:
            try:
                d = json.loads(o)
                if isinstance(d, dict) and 'generation_links' in d: yield d
            except ValueError:
                pass
    with open(path, encoding='utf-8') as fh:
        for line in fh:
            if '"generation_links' not in line and 'generation_links' not in line: continue
            try: yield from walk(json.loads(line))
            except ValueError: continue

def main(files):
    os.makedirs(RAW, exist_ok=True)
    got = skipped = failed = waiting = 0
    if files[:1] == ['--transcript']:
        results = list(fromTranscript(files[1])); files = files[2:]
    else:
        results = []
    for f in list(files) + results:
        d = f if isinstance(f, dict) else json.load(open(f))
        state = {g['id']: g.get('status') for g in d.get('generations', [])}
        for L in d.get('generation_links', []):
            url = L.get('download_url') or ''
            parts = urllib.parse.urlsplit(url).path.split('/')
            sid = parts[-3] if len(parts) >= 3 else ''
            if sid not in WHO:
                if isinstance(f, dict): continue          # (a transcript holds every chapter's runs: only this record's are wanted)
                print('  not in sessions.json:', sid); failed += 1; continue
            name, letter = WHO[sid]
            out = os.path.join(RAW, '%s_%s.mp3' % (name, letter))
            if os.path.exists(out) and os.path.getsize(out) > 400:
                skipped += 1; continue
            r = subprocess.run(['curl', '-sS', '--fail', '--max-time', '120', '-o', out, url],
                               capture_output=True, text=True)
            if r.returncode != 0 or not os.path.exists(out) or os.path.getsize(out) < 400:
                print('  FAILED %s_%s (curl %d)' % (name, letter, r.returncode)); failed += 1
                if os.path.exists(out): os.remove(out)
                continue
            print('  %-16s %7d bytes  %.2f s' % ('%s_%s' % (name, letter), os.path.getsize(out), secs(out)))
            got += 1
        done = set(urllib.parse.urlsplit(L.get('download_url') or '').path.split('/')[-2] for L in d.get('generation_links', []))
        for gid, st in state.items():
            if isinstance(f, dict): break                 # (an older run in the transcript may have been fetched by another record)
            if st != 'completed' or gid not in done:
                waiting += 1; print('  not finished:', gid, st)
    print('fetched %d, already here %d, failed %d, not finished %d' % (got, skipped, failed, waiting))
    return 1 if failed else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
