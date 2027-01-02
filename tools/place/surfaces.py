"""surfaces.py <folder of surf-<chapter>/surf.txt files> [chapter ...]: EVERY CHAPTER'S PICTURES HELD AGAINST THE STANDARD (docs/V35.0-STANDARD.md, lines 4 to 7), from what surfaces.js counted in the running game. How much of what his shots see is: BARE (one flat colour, nothing on it), THIN (a small picture of its own, no relief), LAID (a real scan laid on it: relief, roughness, fine), MODEL (a model
with its own sheets), STAGE (a place modelled whole, with its own light), PEOPLE, LIGHT (what gives light, skies). Then, largest first, what is bare or thin: the list of work."""
import sys, json, glob, os, collections
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); SK = json.load(open(R + '/src/place/skins.json'))['chapters']; D = sys.argv[1]; WANT = sys.argv[2:]; ALL = {}; WORK = []
def kind(c, r):
    k = r['k']; s = SK.get(c, {}).get(k)
    if r['sk']: return 'people'
    if r['ty'] == 'Shader' and r['tr']: return 'light'      # (a glow, a beam, a bloom: light seen through, no surface. 2 Jan 2027: the gold rings' bloom had stood here as the largest bare surface of episode 5 chapter 1, 13 in a hundred of its pictures)
    if r['ty'] == 'Shader': return 'model' if r['tri'] > 200 else 'light'      # (a far body or a model with a paint of its own; a phone's or a screen's picture)
    if k.startswith(('place:', 'stood')) or 'props:' in k and not r['c']: return 'stage'
    if k.startswith('props:') : return 'stage'
    if r['ty'] == 'Basic' and not r['file']: return 'light' if r['em'] or r['tr'] or not r['map'] or r['s'] > .0 and r['ty'] == 'Basic' else 'thin'
    if r['em']: return 'light'
    if r['file']: return 'model'
    if s and s != '-': return 'laid'
    if r['nor'] and r['map']: return 'laid'
    return 'thin' if r['map'] else 'bare'
for f in sorted(glob.glob(D + '/surf-*/surf.txt')):
    c = os.path.basename(os.path.dirname(f))[5:]
    if WANT and c not in WANT: continue
    P = [json.loads(l[l.index('JS {') + 3:]) for l in open(f, errors='ignore') if 'JS {' in l]
    if not P: continue
    T = collections.Counter(); W = collections.defaultdict(lambda: [0, None])
    for p in P:
        for r in p['rows']: k = kind(c, r); T[k] += r['s'] / len(P); q = W[(k, r['k'])]; q[0] += r['s'] / len(P); q[1] = r
    ALL[c] = T; print(f"{c:5s} {len(P)} pictures: " + '  '.join(f'{k} {T[k] * 100:.0f}' for k in ('bare', 'thin', 'laid', 'model', 'stage', 'people', 'light')) + f"  (nothing there {max(0, 1 - sum(T.values())) * 100:.0f})"); WORK += [(v[0], c, k[0], k[1], v[1]) for k, v in W.items() if k[0] in ('bare', 'thin')]
WORK.sort(key=lambda w: -w[0]); print('\nthe work, largest first (hundredths of a chapter\'s pictures):')
for s, c, k, n, r in WORK[:70]: print(f"{s * 100:5.1f} {c:5s} {k:4s} {n[:60]:60s} {r['on'][:40]:40s} map {r['map']} px/m {r['px']} rough {r['rough']} tris {r['tri']}")
