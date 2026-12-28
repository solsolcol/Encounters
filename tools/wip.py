#!/usr/bin/env python3
"""wip.py · WHAT THE HELPERS HAVE NOT FINISHED IS SAFE OFF THIS MACHINE, BY ITSELF (R253, 25 Dec 2026, Chad: "I already told u to be well prepared for these sudden restarts and sudden crashes").
   python3 -I tools/wip.py <the session's scratchpad> [--every 600]      copies each lane's notes, patches and own small scripts (text alone) into masters/v35.0/wip/<lane>/, commits and pushes when something changed; with --every it goes on by itself.
   python3 -I tools/wip.py <scratchpad> --whole       THE LAST SAVE BEFORE A PAUSE OF DAYS (R260, 25 Dec 2026): patches that carry a model as well, and room for every patch; the round of --every is stopped first, or it would take them out again
   python3 -I tools/wip.py <a new scratchpad> --back                      lays all of it back into <a new scratchpad>/ag/ on a new machine
The repository is public: nothing with a signed address, a key or a pass in it is copied, a machine's id is written <id>, no picture and no film ever. The lanes are those of <scratchpad>/ag/LANES.json (who holds each is written there too); a lane keeps its newest megabyte."""
import json, os, re, shutil, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parent.parent; W = R / 'masters/v35.0/wip'; S = Path(sys.argv[1]); EVERY = int(sys.argv[sys.argv.index('--every') + 1]) if '--every' in sys.argv else 0; WHOLE = '--whole' in sys.argv
SKIP = {'node_modules', '.git', 'dist', 'tree', 'wt', 'site', 'base', 'files', 'assets', 'frames', 'pairs', 'pk', '__pycache__', 'enc', 'out-dist', 't'}
SECRET = re.compile(r'X-Amz-|netlify-mcp\.netlify\.app/proxy|eyJhbGciOi|Bearer [A-Za-z0-9]|api[_-]?key["\' ]*[:=]|BEGIN [A-Z ]*PRIVATE', re.I); ID = re.compile(r'\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b')
def lane(d):
    got, day = [], time.time() - 36 * 3600
    hand = (d / 'HANDOVER.md').read_text(encoding='utf-8', errors='replace') if (d / 'HANDOVER.md').is_file() else ''      # (a patch that carries a model is kept where its hand-over names it: not its twenty older cuts)
    for p, ds, fs in os.walk(d):
        ds[:] = [x for x in ds if x not in SKIP and x != 'site-packages' and not os.path.islink(os.path.join(p, x)) and not os.path.exists(os.path.join(p, x, 'pyvenv.cfg')) and not (os.path.exists(os.path.join(p, x, '.git')) or os.path.exists(os.path.join(p, x, 'build.py')) and os.path.exists(os.path.join(p, x, 'shell.html')))]      # (a helper's own Python is not its work: 70 files of one lay in the branch, 28 Dec 2026; and a WHOLE COPY OF THE PROJECT is not, whatever it is called: `tree4`, `tree2` and `t6` lay there with 70,658 files between them, and every test that laid the project out stood still over them)
        for f in fs:
            q = Path(p) / f; e = q.suffix
            try: st = q.lstat()
            except OSError: continue
            if q.is_symlink(): continue
            if e == '.md' and st.st_size < 300_000 or e in ('.diff', '.patch') and st.st_size < (25_000_000 if WHOLE else 1_500_000) or e in ('.py', '.mjs', '.js', '.sh', '.tsv', '.json') and st.st_size < 60_000 and st.st_mtime > day or WHOLE and q.name in hand and q.name != 'fixturetest.mjs' and e and st.st_size < 2_000_000: got.append((e == '.md', st.st_mtime, q, st.st_size))
    got.sort(reverse=True); keep, room = {}, 60_000_000 if WHOLE else 1_000_000
    for _, _, q, n in got:
        if n > room: continue
        try: t = q.read_text(encoding='utf-8')
        except (UnicodeDecodeError, OSError): continue
        if 'GIT binary patch' in t and not (WHOLE and q.name in hand) or SECRET.search(t): continue
        keep[str(q.relative_to(d))] = ID.sub('<id>', t); room -= n
    return keep
def save():
    n = 0
    for d in sorted({S / 'ag' / v['folder'] for v in json.loads((S / 'ag/LANES.json').read_text()).values()}):      # (the lanes of LANES.json ALONE: on 28 Dec 2026 the first round on a new machine took 9,444 files of the lanes put away on 25 Dec out of the branch, because their folders had come back without --whole; a lane nobody holds now is left exactly as it was kept)
        if not d.is_dir(): continue
        k = lane(d); w = W / d.name
        if not k: continue
        for f, t in k.items():
            o = w / f
            if not o.exists() or o.read_text(encoding='utf-8') != t: o.parent.mkdir(parents=True, exist_ok=True); o.write_text(t, encoding='utf-8'); n += 1
        for o in [x for x in w.rglob('*') if x.is_file()]:
            if str(o.relative_to(w)) not in k: o.unlink(); n += 1
    for f in ('LANES.json', 'RESTART.md'):
        if (S / 'ag' / f).exists(): W.mkdir(parents=True, exist_ok=True); shutil.copy(S / 'ag' / f, W / f)
    if not subprocess.run(['git', 'status', '--porcelain', '--', str(W)], cwd=R, capture_output=True, text=True).stdout.strip(): return 'nothing new'
    r = subprocess.run(['flock', '-w', '90', '/tmp/enc-git.lock', 'sh', 'tools/gitsave.sh', "wip: the helpers' unfinished work, saved by itself", str(W.relative_to(R))], cwd=R, capture_output=True, text=True, timeout=200, env={**os.environ, 'ENC_COAUTHOR': os.environ.get('ENC_COAUTHOR', 'Claude Opus 5.6')}); return f'{n} files, ' + (r.stdout + r.stderr).strip().split('\n')[-1][:100]
if '--back' in sys.argv:
    for o in W.rglob('*'):
        if o.is_file(): q = S / 'ag' / o.relative_to(W); q.parent.mkdir(parents=True, exist_ok=True); shutil.copy(o, q)
    print('back in', S / 'ag'); sys.exit()
ME = Path(__file__).resolve(); BORN = [p.stat().st_mtime for p in (ME, ME.with_name('disk.py'))]
while True:
    try: print(time.strftime('%H:%M:%S', time.gmtime()), save(), flush=True)
    except Exception as e: print(time.strftime('%H:%M:%S', time.gmtime()), 'NOT SAVED', repr(e)[:200], flush=True)
    if not EVERY: break
    r = subprocess.run(['nice', '-n', '15', sys.executable, '-I', str(ME.with_name('disk.py')), str(S)], capture_output=True, text=True, timeout=300); print(time.strftime('%H:%M:%S', time.gmtime()), 'DISK:', (r.stdout or r.stderr).strip()[-900:], flush=True)      # (who holds more than 300 MB of their own: tools/disk.py. It never deletes anything)
    time.sleep(EVERY)
    if [p.stat().st_mtime for p in (ME, ME.with_name('disk.py'))] != BORN: os.execv(sys.executable, [sys.executable, '-I', str(ME), *sys.argv[1:]])      # (this program was changed: the new one goes on in its place)
