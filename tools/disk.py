#!/usr/bin/env python3
"""disk.py · WHO FILLS THE WORKING MACHINE'S DISK (MAIN, 25 Dec 2026: at 07:28 a helper's copy of 751 MB left 0 free, and everybody's writing failed). It only looks and says; IT NEVER DELETES ANYTHING.
   python3 -I tools/disk.py <the session's scratchpad>      one look: what is free, and every folder that holds more than 300 MB of its OWN: a file that has another name outside the folder (a hard link: a build's snapshot, a tree laid from another) is left out, for taking the folder away would free nothing of it
   Said in tools/wip.py's round, in its log; and by tools/conveyor.py the moment less than 700 MB are free."""
import json, os, sys, time
from pathlib import Path
R = Path(__file__).resolve().parent.parent; LOW, MUCH = 700, 300
def free(p=R): s = os.statvfs(p); return s.f_bavail * s.f_frsize // 1048576
def own(d):
    """MB of the files that lie nowhere else"""
    n, seen, st = 0, {}, [str(d)]; dev = os.lstat(d).st_dev if os.path.lexists(d) else None      # (None: gone since the list was made, a helper's own temporary folder, 28 Dec 2026)
    if dev is None: return 0
    while st:
        try: it = list(os.scandir(st.pop()))
        except OSError: continue
        for e in it:
            try:
                if e.is_symlink(): continue
                if e.is_dir(follow_symlinks=False):
                    if e.stat(follow_symlinks=False).st_dev == dev: st.append(e.path)
                    continue
                s = e.stat(follow_symlinks=False)
            except OSError: continue
            if s.st_nlink == 1: n += s.st_blocks
            else:
                k, b = seen.get(s.st_ino, (0, 0)); seen[s.st_ino] = (k + 1, s.st_blocks); n += s.st_blocks if k + 1 == s.st_nlink else 0
    return n * 512 // 1048576
def who(S, much=MUCH):
    S = Path(S); lanes = {}
    try: lanes = {v['folder']: k for k, v in json.loads((S / 'ag/LANES.json').read_text()).items()}
    except (OSError, ValueError, KeyError, AttributeError): pass
    D = [p for r in (S / 'ag', S, Path('/home/user'), R, Path('/tmp'), Path('/root')) if r.is_dir() for p in r.iterdir() if p.is_dir() and not p.is_symlink()]
    D = [p for p in dict.fromkeys(D) if p not in (S / 'ag', S, R) and not any(p in q.parents for q in (S / 'ag', S, R))]; L = sorted(((own(p), p) for p in D), key=lambda x: x[0], reverse=True)
    name = lambda p: lanes.get(p.name, p.name) + ' (ag)' if p.parent == S / 'ag' else p.name if p.parent == S else str(p).replace('/home/user/Encounters', 'the project')
    return [(m, name(p)) for m, p in L if m > much]
def say(S, much=MUCH): t = time.time(); W = who(S, much); return f'{free()} MB free on this machine; more than {much} MB of their own: ' + ', '.join(f'{n} {m}' for m, n in W) + f' ({time.time() - t:.0f} s to look)'
if __name__ == '__main__': print(say(sys.argv[1]))
