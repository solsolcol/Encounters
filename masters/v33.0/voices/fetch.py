#!/usr/bin/env python3
"""v33.0 · voices/fetch.py: the generator's finished takes onto this machine (the sound's fetch.py, for the voices).

    python3 -I masters/v33.0/voices/fetch.py --map <json> [--key sessions] --out <dir> <status-result.json> [more ...]

`--map` is a record whose `--key` (default `sessions`) maps a NAME to that name's list of session ids (audition.json:
"ry.jack.A": [..]; sessions.json: "zv54g1": [..]). A take's file is <out>/<name>_<a|b|...>.mp3, its letter the session's
place in the list. Each other argument is a run-status result as the connector returned it (the harness keeps a large
one in its own tool-results folder).

A SIGNED LINK IS NEVER WRITTEN ANYWHERE: it goes to curl as an argument and nowhere else; this prints names, sizes and
lengths only. A take already on disk (over 400 bytes) is left."""
import json, os, subprocess, sys, urllib.parse


def secs(path):
    try:
        out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                             capture_output=True, text=True, timeout=30).stdout.strip()
        return float(out)
    except Exception:
        return 0.0


def fromTranscript(path):
    """(21 Dec 2026) the run-status results the connector returned INLINE, read back out of the session's own record (one JSON
    object a line): a small result is never saved to a file, and this script writes no link anywhere"""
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
            if 'generation_links' not in line: continue
            try: yield from walk(json.loads(line))
            except ValueError: continue


def main(argv):
    mp = key = out = None; files = []; key = 'sessions'; i = 0
    while i < len(argv):
        a = argv[i]
        if a == '--map': mp = argv[i + 1]; i += 2
        elif a == '--key': key = argv[i + 1]; i += 2
        elif a == '--out': out = argv[i + 1]; i += 2
        elif a == '--transcript': files.extend(fromTranscript(argv[i + 1])); i += 2
        else: files.append(a); i += 1
    if not mp or not out or not files: sys.exit(__doc__)
    SESS = json.load(open(mp, encoding='utf-8'))[key]
    WHO = {}
    for name, lst in SESS.items():
        for j, sid in enumerate(lst): WHO[sid] = (name, 'abcdefghijklmnop'[j])
    os.makedirs(out, exist_ok=True)
    got = skipped = failed = waiting = other = 0
    for f in files:
        d = f if isinstance(f, dict) else json.load(open(f, encoding='utf-8'))
        state = {g['id']: g.get('status') for g in d.get('generations', [])}
        for L in d.get('generation_links', []):
            url = L.get('download_url') or ''
            parts = urllib.parse.urlsplit(url).path.split('/')
            sid = parts[-3] if len(parts) >= 3 else ''
            if sid not in WHO: other += 1; continue
            name, letter = WHO[sid]
            path = os.path.join(out, '%s_%s.mp3' % (name, letter))
            if os.path.exists(path) and os.path.getsize(path) > 400: skipped += 1; continue
            r = subprocess.run(['curl', '-sS', '--fail', '--max-time', '120', '-o', path, url], capture_output=True, text=True)
            if r.returncode != 0 or not os.path.exists(path) or os.path.getsize(path) < 400:
                print('  FAILED %s_%s (curl %d)' % (name, letter, r.returncode)); failed += 1
                if os.path.exists(path): os.remove(path)
                continue
            print('  %-22s %7d bytes  %.2f s' % ('%s_%s' % (name, letter), os.path.getsize(path), secs(path)))
            got += 1
        done = set(urllib.parse.urlsplit(L.get('download_url') or '').path.split('/')[-2] for L in d.get('generation_links', []))
        for gid, st in state.items():
            if isinstance(f, dict): break      # (an older run in the session's record may belong to another map)
            if st != 'completed' or gid not in done: waiting += 1; print('  not finished:', gid, st)
    print('fetched %d, already here %d, failed %d, not finished %d, not of this map %d' % (got, skipped, failed, waiting, other))
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
