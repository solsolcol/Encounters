#!/usr/bin/env python3
"""snapwhole.py [--mend] [folder ..] · IS EVERY KEPT COPY OF THE GAME STILL WHAT IT WAS? (2 Jan 2027)
The kept copies (the live build, his own game of 26 December, earlier builds) share their files with the working tree by hard links, to
save the disk. A tool that wrote a model INTO its file instead of beside it changed that model in every kept copy at once: the maker's
name taken off Pong's pickup went into his own game of 26 December so, and into the copy of the live build, and the next deploy was
refused by its own check. A file's name carries the first ten letters of its md5: this reads every copy, names each file that is not what
its name says, and with --mend puts the true one back out of git (one new file, the other copies linked to it; the working tree is not touched).
No folder given: every kept copy. Ends 1 while anything is wrong. tools/build.mjs runs it on the live copy and on his own after every build."""
import glob, hashlib, json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HOME = os.path.dirname(R); MEND = '--mend' in sys.argv; A = [a.rstrip('/') for a in sys.argv[1:] if not a.startswith('--')]
NAME = re.compile(r'^(.+)\.([0-9a-f]{10})\.([a-z0-9]+)$'); md = lambda b: hashlib.md5(b).hexdigest()[:10]
def kept():
    L = [json.load(open(R + '/tools/live.json')).get('snap'), HOME + '/live257', *sorted(glob.glob(HOME + '/e55-s*'))]; return [p for i, p in enumerate(L) if p and os.path.isdir(p) and p not in L[:i]]
def true(stem, ext, want):
    """the bytes that carry this name: the file as some commit had it"""
    for rel in (f'assets/{stem}.{ext}', f'assets/audio/{stem}.{ext}', f'assets/audio-opus/{stem}.{ext}'):
        for c in subprocess.run(['git', '-C', R, 'log', '--format=%H', '--', rel], capture_output=True, text=True).stdout.split():
            b = subprocess.run(['git', '-C', R, 'show', f'{c}:{rel}'], capture_output=True).stdout
            if b and md(b) == want: return b
seen, bad, made, n = {}, 0, {}, 0; MEM = '/tmp/enc-snapwhole.json'      # (a file whose time and size have not moved is not read again: a write into it moves its time)
try: mem = json.load(open(MEM))
except Exception: mem = {}
nxt = {}
for S in A or kept():
    for r, _, fs in os.walk(S):
        for f in fs:
            m = NAME.match(f); p = os.path.join(r, f)
            if not m: continue
            st = os.stat(p); k = (st.st_dev, st.st_ino); n += 1
            if k not in seen: q = f'{st.st_ino}:{st.st_size}:{st.st_mtime_ns}'; seen[k] = mem.get(q) or md(open(p, 'rb').read()); nxt[q] = seen[k]
            if seen[k] == m[2]: continue
            stem, want, ext = m[1], m[2], m[3]; b = made.get(f)
            if b is None: t = true(stem, ext, want); made[f] = b = t if t else False
            if b is False: print('OTHER BYTES', p, '(made by the build, or no commit has them: looked at by hand)'); continue
            bad += 1; print('CHANGED', p, '· it holds', seen[k], 'and not', want, end='')
            if MEND:
                one = b if isinstance(b, str) else None; t = p + '.true'
                if one: os.link(one, t)
                else: open(t, 'wb').write(b); made[f] = p
                os.replace(t, p); bad -= 1; print(' · the true one is back', end='')
            print()
json.dump({**mem, **nxt} if A else nxt, open(MEM, 'w'))
print(f'snapwhole: {n} files in {len(A or kept())} copies read: ' + ('every one is what its name says' if not bad else f'{bad} ARE NOT WHAT THEY WERE'))
sys.exit(1 if bad else 0)
