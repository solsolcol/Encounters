# AN ASK HAS GONE OUT, or says in the same breath that it has not (MAIN, 25 Dec 2026, 03:05)
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:120]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'; s = (R / F).read_text(encoding='utf-8')
i = s.index("""    r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', f'farm: {len(jobs)} jobs on"""); j = s.index("""    d = HOME / id_; d.mkdir(parents=True, exist_ok=True)
    with Ledger() as L: L += [dict(key=k""", i); print(s[i:j])
s = s[:i] + """    e = send(f'farm: {len(jobs)} jobs on {c[:8]}{" with a patch" if o.get("patch") or o.get("with") else ""}{" by " + o["by"] if o["by"] else ""} ({", ".join(n for n, _, _ in jobs)[:120]})', paths, (['tools/farm/dropped.txt'] if over else []) + [str(p.relative_to(R)) for p in old])
    if e: sys.exit(f'THIS ASK DID NOT GO OUT, and nothing of it is left behind: ask it again. Three times it could not be sent: {e}')
""" + s[j:]
a = """TOGETHER = PLAIN + ("""; assert s.count(a) == 1
s = s.replace(a, """def send(msg, new, more=()):
    \"\"\"COMMITTED AND PUSHED, and looked up to be so (MAIN, 25 Dec 2026: two asks of DESK A lay staged and in no commit; the save had been cut off after a hundred seconds behind a long push of somebody else's, and the program had ended with half a sentence). Three times; what could not be sent is taken out of the index and off the disk again, by the one who laid it. '' when it is out, else why not\"\"\"
    P = [str(p.relative_to(R)) for p in new]; out = lambda: all(sh('git', 'cat-file', '-e', f'@{{u}}:{p}').returncode == 0 for p in P); e = ''
    for go in range(3):
        gone_ = [p for p in sh('git', 'ls-files', '-d', '--', *(f'tools/farm/{x}' for x in ROOMS.values())).stdout.split('\\n') if p.endswith(('.json', '.patch'))]      # (old asks swept away by a program that was cut off before it could say so)
        t = time.time(); r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '280', 'sh', 'tools/gitsave.sh', msg, *P, *dict.fromkeys([*more, *gone_]))
        if out(): return ''
        if all(sh('git', 'cat-file', '-e', f'HEAD:{p}').returncode == 0 for p in P):      # (committed, and the push did not come through: the next push of anybody carries it too)
            for _ in range(4):
                sh('flock', '/tmp/enc-git.lock', 'timeout', '120', 'git', 'push', '-q', 'origin', 'HEAD')
                if out(): return ''
                time.sleep(10)
        e = ((r.stderr or r.stdout).strip().split('\\n')[-1] or f'cut off after {time.time() - t:.0f} s')[:200]; say(f'it did not go out ({e}); once more'); sh('flock', '/tmp/encounters-git.lock', 'git', 'reset', '-q', '--', *P); time.sleep(3 + 5 * go)
    [p.unlink(missing_ok=True) for p in new]; return e

TOGETHER = PLAIN + (""")
(R / F).write_text(s, encoding='utf-8'); print('laid')
