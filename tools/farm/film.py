"""film.py · AN OLDER CHAPTER'S FILMS WITHOUT A CARD (MAIN's ask, 24 Dec 2026: "Prove that GitHub's free machines can FILM"; a rented card costs about 100 credits an hour and there are days of films). Called by farm.py:
     farm.py film <chapter> [<film>[=<from>-<to>] ...] [--patch <diff> | --build N] [--pages phone,desk] [--out <folder>] [--by H-X]
   Every film of the chapter (tools/farm/films.json has their lengths), or the ones named, cut into pieces; every piece played on a machine of its own from the film's own beginning, nothing drawn until its first second (filmpart.mjs: H-BASE's recorder, tools/gpu/recany.mjs, with FROM, TO, EVERY, BLIND), then
   drawn in software at half the card's size, fifteen pictures a second. Home, in <folder>/<chapter>/: <film>-<screen>.mp4, its .json, page/ (the whole page every three seconds), and the sheets as H-BASE makes them. WHAT IT IS FOR: judging pictures (light, framing, faces, things in the wrong place), before and after. How a thing moves is judged from the card's films."""
import json, re, subprocess, pathlib, glob, os
# WHAT A PIECE COSTS THERE, in seconds: opening the chapter and playing to the film; a second of film played undrawn; a second of film drawn (fifteen pictures). PAGES side by side on one machine; SECS of film in a piece. Measured 24 Dec 2026 (docs/FARM.md)
OPEN, BLIND, DRAWN, PAGES, SECS = 70.0, 0.3, 6.0, 2, 8.0
def pieces(L, want, screens, secs):
    P = []
    for s in screens:
        for f, (a, b) in want.items():
            end = b >= L.get(f, 0) - .05; n = max(1, round((b - a) / secs)); C = [round((a + (b - a) * i / n) * 15) / 15 for i in range(n + 1)]      # (cut on the pictures' own grid, a fifteenth of a second: the pieces meet without a gap)
            P += [(s, f, C[i], 1e9 if end and i == n - 1 else C[i + 1], i + 1, C[i + 1] - C[i]) for i in range(n)]
    return P
def sheets(out, key, f, s, page):
    from PIL import Image, ImageDraw, ImageFont
    w, h, per, rows = (390, 844, 6, 2) if s == 'phone' else (640, 360, 4, 4); P = sorted(glob.glob(f'{page}/{f}-{s}-*.jpg')); n = 0
    try: T = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
    except OSError: T = ImageFont.load_default()
    for a in range(0, len(P), per * rows):
        part = P[a:a + per * rows]; r = (len(part) + per - 1) // per; im = Image.new('RGB', (per * (w + 4), r * (h + 4) + 40), (24, 24, 24)); d = ImageDraw.Draw(im); d.text((10, 8), f'{key} {f} {s}   {a // (per * rows) + 1} of {(len(P) + per * rows - 1) // (per * rows)}   (drawn in software, half size)', font=T, fill=(255, 230, 90))
        for i, q in enumerate(part):
            p = Image.open(q).convert('RGB').resize((w, h), Image.LANCZOS); x, y = (i % per) * (w + 4), 40 + (i // per) * (h + 4); im.paste(p, (x, y)); t = re.search(r'-([0-9.]+|z-after)\.jpg$', q)[1].replace('z-after', 'after').lstrip('0') or '0'
            d.text((x + 8, y + h - 34), t, font=T, fill=(255, 230, 90), stroke_width=3, stroke_fill=(0, 0, 0))
        n += 1; im.save(f'{out}/{f}-{s}-{n}.jpg', quality=84)
    return n
def join(src, out, key, P, say):
    """the pieces of every film laid end to end; what is missing is said, never passed over"""
    O = pathlib.Path(out) / key; (O / 'page').mkdir(parents=True, exist_ok=True); bad = 0; F = {pathlib.Path(p).name: p for p in glob.glob(f'{src}/**/film/{key}/*-p*.*', recursive=True)}
    for p in glob.glob(f'{src}/**/film/{key}/page/*.jpg', recursive=True): (O / 'page' / os.path.basename(p)).write_bytes(open(p, 'rb').read())
    for s, f in dict.fromkeys((p[0], p[1]) for p in P):
        N = [f'{f}-{s}-p{p[4]}' for p in P if p[:2] == (s, f)]; miss = [n for n in N if n + '.json' not in F]
        if miss: say(f'{key} {f} {s}: NOT WHOLE, missing {", ".join(miss)}'); bad += 1; continue
        J = [json.load(open(F[n + '.json'])) for n in N]; at = [t for j in J for t in j['at']]; gap = max([b - a for a, b in zip(at, at[1:])] or [0]); l = O / f'{f}-{s}.list'; l.write_text(''.join(f"file '{F[n + '.mp4']}'\n" for n in N))
        r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(l), '-c', 'copy', '-movflags', '+faststart', str(O / f'{f}-{s}.mp4')], capture_output=True, text=True); l.unlink()
        errs = [e for j in J for e in j['errs']]; k = sheets(O, key, f, s, O / 'page'); (O / f'{f}-{s}.json').write_text(json.dumps(dict(J[0], part='', n=len(at), at=at, errs=errs, whole=J[-1]['whole'], undrawn=sum(j['undrawn'] for j in J))))
        say(f'{key} {f} {s}: {len(at)} pictures, {at[0]:.1f} to {at[-1]:.1f} s, {len(N)} pieces, {k} sheets' + (f', A GAP OF {gap:.2f} s' if gap > .14 else '') + (f', ERRORS {len(errs)}: {errs[0][:160]}' if errs else '') + (f', ffmpeg: {r.stderr[:160]}' if r.returncode else '')); bad += r.returncode != 0
    return bad

def main(rest, o, K):
    say, R = K['say'], K['R']; ALL = json.loads((R / 'tools/farm/films.json').read_text())
    if not rest or rest[0] not in ALL: raise SystemExit('which chapter? ' + ' '.join(ALL))
    key = rest[0]; L = ALL[key]; want = {}
    for x in rest[1:]: f, _, r = x.partition('='); a, b = [float(v) for v in r.split('-')] if r else (0, L.get(f, 400)); want[f] = (a, b)
    P = pieces(L, want or {f: (0, s) for f, s in L.items()}, o.get('pages', 'phone,desk').split(','), float(o.get('secs') or SECS)); cost = lambda p: OPEN + p[2] * BLIND + p[5] * DRAWN
    n = -(-len(P) // PAGES); B = [[] for _ in range(n)]      # (the dearest piece first, each to the machine that has least so far)
    for p in sorted(P, key=cost, reverse=True): min((b for b in B if len(b) < PAGES), key=lambda b: sum(map(cost, b))).append(p)
    J = [(f'film {key} {i + 1}', f'bash farm-with/filmjob.sh {key} ' + ' '.join(f'{s}:{f}:{a:.4f}:{b:.4f}:{k}' for s, f, a, b, k, _ in b), 25) for i, b in enumerate(B)]
    say(f'{key}: {sum(p[5] for p in P):.0f} s of film in {len(P)} pieces on {n} machines, {max(sum(map(cost, b)) for b in B) / 60:.1f} minutes each at the most')
    o.update({'with': ','.join(str(R / 'tools/farm' / f) for f in ('filmpart.mjs', 'filmjob.sh')), 'on': 'github', 'most': o.get('most') or 16}); id_ = K['ask'](J, o); K['wait'](id_); K['files'](id_)
    out = pathlib.Path(o.get('out') or K['HOME'] / id_ / 'films'); bad = join(str(K['HOME'] / id_ / 'files'), str(out), key, P, say); say(f'in {out / key}'); return 1 if bad else 0
