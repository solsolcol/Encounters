"""film.py · A CHAPTER'S FILMS WITHOUT A CARD, AND BEFORE AND AFTER BESIDE EACH OTHER (MAIN's ask of 24 Dec 2026: "Prove that GitHub's free machines can FILM"). Called by farm.py:
     farm.py film <chapter> [<film>[=<from>-<to>] ...] [--patch <diff>] [--build N] [--vs <build>] [--pages phone,desk] [--every 3] [--pairs 24] [--out <folder>] [--moving] [--by H-X]
     the same words with --asked <as-it-is ask>,<new ask> (or --asked <new ask> where "as it is" was kept): goes on waiting for a film asked before
   STILLS: the whole page as the player sees it (picture, bars, captions, buttons), every three seconds of the film, at the screen's own full size (780 x 1688, 1280 x 720), by H-BASE's recorder (tools/gpu/recany.mjs) with everything between two stills played UNDRAWN: 0.8 ms a step, where a picture drawn in software takes 1.4 s on a phone's
   shape and 4.4 s on a desktop's, whatever its size. The same picture as the card's: 43.9 dB, 0.990 alike at the same second, not to be told apart by eye. Every film of a chapter, or the ones named, or only some seconds of them.
   WITH A PATCH (or --vs) both are filmed, as it is and as it would be, on the same commit. "As it is" is kept at home and not filmed again while nothing the chapter is made of has changed. In <folder>: new/ and old/ (page/: every still; sheets), pairs/ (old on the left or above, new on the right or below, only where something changed: for whoever
   made it), judge/ (the pairs again, numbered, X and Y by lot, and nothing that says which is which: THE FOLDER A BLIND JUDGE IS GIVEN), judge-key.json beside it (not for the judge), and changed.txt. The judge's answer is opened by: farm.py judged <folder> 1X 2Y 3= ...
   WHAT IT IS NOT FOR: how a thing MOVES. That is judged from the card's films, the seconds that changed (--moving films a stretch at 15 pictures a second here, dear: a second of film is 21 s of a machine on a phone's shape, 66 on a desktop's)."""
import hashlib, json, os, pathlib, random, re, shutil, subprocess, sys, time
import numpy as np
from PIL import Image, ImageDraw, ImageFont
SCREENS = ('phone', 'desk'); OPEN, AGAIN, ONE, SIZE = dict(phone=40, desk=57), dict(phone=4, desk=11), dict(phone=2.6, desk=4.4), dict(phone=(390, 844), desk=(640, 360))
say = print
try: FONT = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n); FONT(12)
except OSError: FONT = lambda n: ImageFont.load_default(n)

# ---- what is filmed, on which machine
def seconds(L, film, a, b, every): return [k * every for k in range(max(1, int(np.ceil(a / every - 1e-6))), 100000) if k * every < min(b, L.get(film, 400) + .01) - 1e-6]
def cut(L, want, s, every):
    """[(item for the recorder, its cost in seconds, its film)]: a long film in pieces of about two minutes' work, the last piece open to the film's own end"""
    out, most = [], int(110 / ONE[s])
    for f, (a, b) in want.items():
        T = seconds(L, f, a, b, every); n = max(1, -(-len(T) // most)); P = [T[len(T) * i // n:len(T) * (i + 1) // n] for i in range(n)]
        for i, p in enumerate(P):
            if not p and n > 1: continue
            fro = 0 if i == 0 and a == 0 else (p[0] - every / 2 if p else a); to = '' if i == n - 1 and b > 9e8 else f'{(P[i + 1][0] - every / 2) if i < n - 1 else b:g}'
            out.append((f'{f}={fro:g}-{to}#{i + 1}', len(p) * ONE[s] + AGAIN[s], f))
    return out
def share(I, s, most):
    """the pieces dealt out: the dearest first, each to the machine with the least to do; an opening first in its machine, since it needs a page of its own"""
    w = sum(c for _, c, _ in I); n = max(1, min(len(I), most, round((w + 40) / 130))); M = [[OPEN[s] - AGAIN[s], []] for _ in range(n)]
    for x in sorted(I, key=lambda x: -x[1]): m = min(M, key=lambda m: m[0]); m[0] += x[1]; m[1].append(x)
    return [(m[0], [x[0] for x in sorted(m[1], key=lambda x: (x[2] != 'intro', x[0]))]) for m in M if m[1]]
def jobs(key, L, want, screens, every, most, label):
    J, worst = [], 0
    for s in screens:
        for i, (c, I) in enumerate(share(cut(L, want, s, every), s, max(1, round(most * (.36 if s == 'phone' else .64) if len(screens) > 1 else most)))): worst = max(worst, c); J.append((f'{key} {label}{s} {i + 1}', f'bash farm-with/filmjob.sh {key} {s} {every:g} ' + ' '.join(I), 30))
    return J, worst

# ---- what a chapter is made of, so that "as it is" is filmed once
def made_of(R, commit, key):
    G = lambda *a: subprocess.run(['git', *a], cwd=R, capture_output=True, text=True, check=True).stdout
    T = {l.split('\t')[1]: l.split()[2] for l in G('ls-tree', '-r', commit, '--', 'src', 'shell.html', 'assets', 'package-lock.json').split('\n') if l}; ch = lambda p: (re.match(r'src/chapters/(?:[^/]+/)?([^/]+)\.js$', p) or ['', ''])[1]
    bp = G('show', f'{commit}:build.py'); K = {}; [K.setdefault(f, []).append(k) for k, f in re.findall(r"'(\w+)':\s*\('(assets/[^']+)'", bp)]
    src = [p for p in T if p.startswith('src/') and p.endswith(('.js', '.mjs'))] + ['shell.html']; W = {}
    for p in src: W.setdefault(ch(p), set()).update(re.findall(r'\w+', G('show', f'{commit}:{p}')))
    own = lambda f: [c for c in W if any(k in W[c] for k in K.get(f, []))]      # (whose an asset is, by the names that stand in each chapter's source and in the engine's)
    keep = [f'{p} {b} {",".join(K.get(p, []))}' for p, b in sorted(T.items()) if not (ch(p) and ch(p) != key) and not (p.startswith('assets/') and own(p) and not set(own(p)) & {key, ''})]
    return hashlib.sha1('\n'.join(keep).encode()).hexdigest()[:16]

# ---- the pictures at home
def name(f): return re.match(r'(\w+?)-(phone|desk)-([\d.]+|z-after)\.jpg$', os.path.basename(f))
def grid(F, s, out, title, label):
    w, h = SIZE[s]; per, rows = (6, 2) if s == 'phone' else (4, 4); n = 0
    for a in range(0, len(F), per * rows):
        part = F[a:a + per * rows]; r = -(-len(part) // per); im = Image.new('RGB', (per * (w + 4), r * (h + 4) + 40), (24, 24, 24)); d = ImageDraw.Draw(im); d.text((10, 8), f'{title}   {a // (per * rows) + 1} of {-(-len(F) // (per * rows))}', font=FONT(22), fill=(255, 230, 90))
        for i, q in enumerate(part): x, y = (i % per) * (w + 4), 40 + (i // per) * (h + 4); im.paste(Image.open(q).convert('RGB').resize((w, h), Image.LANCZOS), (x, y)); d.text((x + 8, y + h - 34), label(q), font=FONT(22), fill=(255, 230, 90), stroke_width=3, stroke_fill=(0, 0, 0))
        n += 1; im.save(f'{out}-{n}.jpg', quality=86)
    return n
sec = lambda q: name(q)[3].replace('z-after', 'after').lstrip('0') or '0'
def beside(a, b, s, words):
    """two stills at their full size: side by side on a phone's shape, one over the other on a desktop's"""
    A, B = Image.open(a).convert('RGB'), Image.open(b).convert('RGB'); w, h = A.size; T = 52
    im = Image.new('RGB', (w * 2 + 12, h + T) if s == 'phone' else (w, 2 * (h + T)), (24, 24, 24)); d = ImageDraw.Draw(im)
    for i, (p, t) in enumerate(((A, words[0]), (B, words[1]))): x, y = (i * (w + 12), 0) if s == 'phone' else (0, i * (h + T)); im.paste(p.resize((w, h)), (x, y + T)); d.text((x + 14, y + 8), t, font=FONT(30), fill=(255, 230, 90))
    return im
def changed(a, b):
    """how much of the picture is another: the share of its points, at half size, that differ by more than 16 of 255"""
    P = [np.asarray(Image.open(f).convert('RGB').reduce(2), np.int16) for f in (a, b)]
    return 100. if P[0].shape != P[1].shape else float((np.abs(P[0] - P[1]).max(2) > 16).mean() * 100)
def lay(src, dst, key):
    """what the machines sent, put together: every still in <dst>/page, what went wrong, sheets"""
    (dst / 'page').mkdir(parents=True, exist_ok=True); W = []; N = {}
    for p in pathlib.Path(src).glob(f'*/film/{key}/page/*.jpg'): shutil.copy(p, dst / 'page' / p.name)
    for p in pathlib.Path(src).glob(f'*/film/{key}/*.json'): j = json.loads(p.read_text()); N[p.name] = j; W += [f'{j["film"]} {j["screen"]}: {e[:200]}' for e in j['errs'][:3]]
    W += [f'{p.name}: {p.read_text()[:200].strip()}' for p in pathlib.Path(src).glob(f'*/film/{key}/*.bad')]; return N, sorted(set(W))
def sheets(dst, key, films, screens, what):
    n = 0
    for f in films:
        for s in screens:
            F = sorted((dst / 'page').glob(f'{f}-{s}-*.jpg')); n += grid(F, s, str(dst / f'{f}-{s}'), f'{key} {f}, {s}{what}', sec) if F else 0
    return n

def main(rest, o, K):
    global say
    say, R, HOME = K['say'], K['R'], pathlib.Path(K['HOME']); ALL = json.loads((R / 'tools/farm/films.json').read_text())
    if not rest or rest[0] not in ALL: raise SystemExit('which chapter? ' + ' '.join(ALL))
    key = rest[0]; L = ALL[key]; every = float(o.get('every') or 3); S = [s for s in SCREENS if s in o.get('pages', 'phone,desk').split(',')]; want = {}
    for x in rest[1:]:
        f, _, r = x.partition('='); a, b = [float(v or d) for v, d in zip(r.split('-'), (0, 1e9))] if r else (0, 1e9)
        if f not in L: say(f'{key} has no film "{f}" that I know the length of ({" ".join(L)}): taken as it is')
        want[f] = (a, b)
    want = want or {f: (0, 1e9) for f in L}; o.setdefault('by', ''); o.update({'with': ','.join('tools/farm/' + f for f in ('filmpart.mjs', 'filmjob.sh', 'encoder.sh')), 'on': 'github'}); os.chdir(R)
    if o.get('moving'): return moving(key, L, want, S, o, K)
    two = bool(o.get('patch') or o.get('vs')); c = K['commit_of'](o); cb = K['commit_of']({'build': o['vs']}) if o.get('vs') else c; t0 = time.time(); IDS = {}; miss = []; most = 18
    # as it is: from what is kept, or filmed beside the new one
    if o.get('asked'):      # (a film asked before whose waiting program stopped: gone on with, nothing asked again)
        q = o['asked'].split(','); IDS = dict(old=q[0], new=q[1]) if len(q) > 1 else dict(new=q[0]); two = two or len(q) > 1; keep = HOME / 'stills' / key / made_of(R, cb, key)
    elif two:
        keep = HOME / 'stills' / key / made_of(R, cb, key); T = {s: [f'{f}-{s}-{t:05.1f}.jpg' for f, (a, b) in want.items() for t in seconds(L, f, a, b, every)] for s in S}; miss = [s for s in S if not all((keep / 'page' / n).exists() for n in T[s])]
        most = 9 if miss else 18
        if miss: J, w = jobs(key, L, want, miss, every, most, 'as it is, '); say(f'as it is: {len(J)} machines, about {w / 60:.1f} minutes'); IDS['old'] = K['ask'](J, {**{k: v for k, v in o.items() if k not in ('patch', 'build')}, 'commit': cb, 'most': 18})
        else: say(f'as it is: kept from before ({keep.name}), nothing of the chapter has changed since')
    if not o.get('asked'):
        J, w = jobs(key, L, want, S, every, most, 'new, ' if two else ''); say(f'{"new" if two else "the films"}: {len(J)} machines, about {w / 60:.1f} minutes'); IDS['new'] = K['ask'](J, {**{k: v for k, v in o.items() if k != 'build'}, 'commit': c, 'most': 18})
    bad = 0
    for i in IDS.values(): bad += bool(K['wait'](i)); K['files'](i)
    out = pathlib.Path(o['out']) if o.get('out') else HOME / 'films' / f'{key}-{IDS["new"]}'; out.mkdir(parents=True, exist_ok=True); lines = []; FF = list(want)
    for side, i in IDS.items():
        d = out / side if side == 'new' else keep; N, W = lay(HOME / i / 'files', d, key); shutil.rmtree(HOME / i / 'files', ignore_errors=True); lines += [f'{side}: {x}' for x in W]; miss = [f'{f} {s}' for f in FF for s in S if not list((d / 'page').glob(f'{f}-{s}-*.jpg'))]
        if miss: bad += 1; lines.append(f'{side}: NOT ONE STILL of {", ".join(miss)}')
        if side == 'new':
            for f in FF:
                e = [j for n, j in N.items() if j['film'] == f and j.get('whole')]
                if e and f in L and abs(e[0]['secs'] - L[f]) > 1: lines.append(f'{f} is {e[0]["secs"]} s long now ({L[f]} s in tools/farm/films.json)')
    n = sheets(out / 'new', key, FF, S, '')
    if two: bad += pairs(keep, out, key, FF, S, L, want, every, int(o.get('pairs') or 24), lines)
    room(HOME, {out, keep if two else out}); (out / 'words.txt').write_text('\n'.join(lines) + '\n'); [say(l) for l in lines[:40]]; say(f'{sum(1 for _ in (out / "new/page").glob("*.jpg"))} stills, {n} sheets in {(time.time() - t0) / 60:.1f} minutes: {out}'); return 1 if bad else 0

def room(HOME, mine):
    """our own disk is small: of what this tool has made, the oldest goes when it is over 400 MB in all, or over 150 where less than half a gigabyte is free (a set is filmed again in minutes)"""
    most = 400 if shutil.disk_usage('/').free > 5e8 else 150
    D = sorted([p for p in [*HOME.glob('films/*'), *HOME.glob('stills/*/*')] if p.is_dir()], key=lambda p: p.stat().st_mtime, reverse=True); n = 0
    for p in D:
        n += sum(f.stat().st_size for f in p.rglob('*') if f.is_file() and not f.is_symlink()) / 1e6
        if n > most and p not in mine and time.time() - p.stat().st_mtime > 3600: shutil.rmtree(p, ignore_errors=True); say(f'cleared, to keep room: {p}')

def pairs(old, out, key, FF, S, L, want, every, most, lines):
    if (out / 'old').is_symlink(): (out / 'old').unlink()
    (out / 'old').symlink_to(old); D = []; same = 0
    for f in FF:
        for s in S:
            C = []
            for q in sorted((out / 'new/page').glob(f'{f}-{s}-*.jpg')):
                p = old / 'page' / q.name
                if not p.exists(): lines.append(f'{q.name}: no picture of before'); continue
                x = changed(p, q); C.append((x, q.name))
            M = [c for c in C if c[0] >= .15]; same += len(C) - len(M); D += [(x, n, f, s) for x, n in M]
            if C: lines.append(f'{f} {s}: {len(M)} of {len(C)} stills changed' + (f', from {sec(M[0][1])} to {sec(M[-1][1])} s, the most at {sec(max(M)[1])} s ({max(M)[0]:.1f} % of its points)' if M else ''))
    (out / 'changed.txt').write_text('\n'.join(f'{x:6.2f} % {n}' for x, n, _, _ in D) + '\n'); w = {}
    for d in ('pairs', 'judge'): shutil.rmtree(out / d, ignore_errors=True); (out / d).mkdir()
    # the judge is given the most changed ones, no two of them next to each other in one film, in the films' order; which side is new is drawn by lot
    P = []
    for x in sorted(D, reverse=True):
        t = 1e6 if 'z-after' in x[1] else float(name(x[1])[3])
        if len(P) < most and not any(p[2] == x[2] and p[3] == x[3] and abs(p[4] - t) < 1.9 * every for p in P): P.append((*x, t))
    rnd = random.Random(); KEY = {}
    for i, (x, n, f, s, t) in enumerate(sorted(P, key=lambda p: (FF.index(p[2]), p[4], p[3])), 1):
        a, b = old / 'page' / n, out / 'new/page' / n; beside(a, b, s, ('AS IT IS', 'NEW')).save(out / 'pairs' / f'{i:02d}-{n}', quality=90); new = rnd.choice('XY'); beside(*((b, a) if new == 'X' else (a, b)), s, ('X', 'Y')).save(out / 'judge' / f'{i:02d}-{f}-{sec(n)}s-{s}.jpg', quality=92); KEY[i] = dict(still=n, new=new, changed=round(x, 2))
    (out / 'judge-key.json').write_text(json.dumps(KEY, indent=1)); lines.append(f'{same} stills are the same, {len(D)} changed; {len(P)} pairs: {out}/judge for a blind judge (the key beside it, judge-key.json: not for the judge)' if P else 'NOTHING CHANGED in any still'); return 0

def judged(rest):
    d = pathlib.Path(rest[0]); K = json.loads((d / 'judge-key.json').read_text()); n = dict(better=[], worse=[], same=[])
    for a in ' '.join(rest[1:]).replace(',', ' ').split():
        m = re.fullmatch(r'0*(\d+)[:.]?([XYxy=sS])\w*', a)
        if not m or m[1] not in K: print('not understood:', a); continue
        k = K[m[1]]; n['same' if m[2] in '=sS' else 'better' if m[2].upper() == k['new'] else 'worse'].append(f'{m[1]} {k["still"][:-4]}')
    print(f'the new one: BETTER {len(n["better"])}, WORSE {len(n["worse"])}, no difference {len(n["same"])}, not answered {len(K) - sum(map(len, n.values()))}'); [print(f'  {k}: ' + ' · '.join(v)) for k, v in n.items() if v]

def moving(key, L, want, S, o, K):
    """a stretch as a moving film, 15 pictures a second at full size: pieces of a few seconds, laid end to end"""
    J, P = [], []
    for s in S:
        for f, (a, b) in want.items():
            b = min(b, L.get(f, b)); n = max(1, round((b - a) / (6 if s == 'phone' else 2))); C = [round((a + (b - a) * i / n) * 15) / 15 for i in range(n + 1)]
            for i in range(n): J.append((f'{key} moving {f} {s} {i + 1}', f'bash farm-with/filmjob.sh {key} {s} 0 {f}={C[i]:.4f}-{C[i + 1]:.4f}#{i + 1}', 30)); P.append((s, f, i + 1))
    say(f'{len(J)} pieces, a machine each'); i = K['ask'](J, dict(o, most=18)); bad = bool(K['wait'](i)); K['files'](i); out = pathlib.Path(o.get('out') or K['HOME'] / 'films' / f'{key}-{i}'); out.mkdir(parents=True, exist_ok=True); F = {p.name: p for p in (K['HOME'] / i / 'files').glob(f'*/film/{key}/*')}
    for s, f in dict.fromkeys((s, f) for s, f, _ in P):
        N = [f'{f}-{s}-p{n}' for a, b, n in P if (a, b) == (s, f)]; miss = [n for n in N if n + '.mp4' not in F]
        if miss: say(f'{f} {s}: NOT WHOLE, missing {", ".join(miss)}'); bad = True; continue
        l = out / 'list.txt'; l.write_text(''.join(f"file '{F[n + '.mp4']}'\n" for n in N)); r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(l), '-c', 'copy', '-movflags', '+faststart', str(out / f'{f}-{s}.mp4')], capture_output=True, text=True); l.unlink(); say(f'{out}/{f}-{s}.mp4' + (' FAILED ' + r.stderr[:200] if r.returncode else ''))
    return 1 if bad else 0
