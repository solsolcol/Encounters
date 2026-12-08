# democmp — two runs of tools/hud/democheck.mjs laid against each other: every element of every minigame's looping
# picture at every frozen moment, by number, and the windows' pictures by pixel (docs/HUD-LAYOUT-PLAN.md; v30.0, R93).
#   python3 -I tools/hud/democmp.py <dir of run A> <dir of run B> [--ctx phone|desk] [--only-demo]
# Prints, a line a case: what differs (a box by more than 0.6 px, an opacity by more than 0.02, a transform, a colour, a
# thing shown or not), the window's own box and words, and how many pixels of the two pictures differ. A case in one run
# and not the other is said. Exit 1 if anything of the PICTURE (the #evDemo element and what is inside it) differs.
import sys, json, os
args = [a for a in sys.argv[1:] if not a.startswith('--')]
A, B = args[0], args[1]
ctx = 'phone'
if '--ctx' in sys.argv: ctx = sys.argv[sys.argv.index('--ctx') + 1]
def load(d):
    out = {}
    p = os.path.join(d, ctx + '.jsonl')
    for l in open(p, encoding='utf-8'):
        if l.strip():
            r = json.loads(l); out[(r['demo'], r['w'], r['h'])] = r
    return out
RA, RB = load(A), load(B)
try:
    from PIL import Image, ImageChops
except Exception:
    Image = None
def pix(a, b, boxa=None, boxb=None):
    # (boxa, boxb: the PICTURE's own box inside each window's photograph, in the photograph's pixels: the two crops are
    #  compared, so a thing of the page drawn over another part of the window is not taken for the picture's)
    if Image is None or not (os.path.exists(a) and os.path.exists(b)): return None
    x, y = Image.open(a).convert('RGB'), Image.open(b).convert('RGB')
    if boxa and boxb: x, y = x.crop(boxa), y.crop(boxb)
    if x.size != y.size: return ('size', x.size, y.size)
    d = ImageChops.difference(x, y).convert('L')
    h = d.histogram(); n = max(1, x.size[0] * x.size[1])
    return (sum(h[17:]) / n, max(i for i, v in enumerate(h) if v))
def crop_of(fr, shot_dir):
    # the picture's box in its window's photograph (the photograph may be drawn at several device pixels a point)
    p = os.path.join(shot_dir, fr['shot'])
    if Image is None or not os.path.exists(p): return None
    W = Image.open(p).size[0]; k = W / max(1.0, min(fr['panel'][2], W))
    b = fr['els'][0]['box']
    return (int(round(b[0] * k)), int(round(b[1] * k)), int(round((b[0] + b[2]) * k)), int(round((b[1] + b[3]) * k)))
bad_pic = 0; bad_win = 0; cases = 0; frames = 0; same_px = 0; diff_px = 0
for key in sorted(set(RA) | set(RB)):
    if key not in RA or key not in RB: print('%s %dx%d: only in %s' % (key[0], key[1], key[2], 'A' if key in RA else 'B')); bad_pic += 1; continue
    a, b = RA[key], RB[key]; cases += 1
    if a.get('dnf') or b.get('dnf'): print('%s %dx%d: did not finish (%s | %s)' % (key[0], key[1], key[2], a.get('dnf'), b.get('dnf'))); bad_pic += 1; continue
    notes = []; wnotes = []
    for fa, fb in zip(a['frames'], b['frames']):
        frames += 1
        T = fa['T']
        if fa['cls'] != fb['cls'] or fa['hidden'] != fb['hidden']: notes.append('t%s: the picture is %r%s in A, %r%s in B' % (T, fa['cls'], ' hidden' if fa['hidden'] else '', fb['cls'], ' hidden' if fb['hidden'] else ''))
        if fa['anims'] != fb['anims']: notes.append('t%s: %d animations running in A, %d in B' % (T, fa['anims'], fb['anims']))
        if len(fa['els']) != len(fb['els']): notes.append('t%s: %d elements in A, %d in B' % (T, len(fa['els']), len(fb['els'])))
        # the picture's own box in the window may move with the window's words; what is INSIDE the picture is read against the picture's own corner
        oa, ob = fa['els'][0]['box'], fb['els'][0]['box']
        for ea, eb in zip(fa['els'], fb['els']):
            ra = [ea['box'][0] - oa[0], ea['box'][1] - oa[1], ea['box'][2], ea['box'][3]]; rb = [eb['box'][0] - ob[0], eb['box'][1] - ob[1], eb['box'][2], eb['box'][3]]
            d = max(abs(x - y) for x, y in zip(ra, rb))
            w = []
            if d > 0.6: w.append('box %s -> %s' % ([round(v, 1) for v in ra], [round(v, 1) for v in rb]))
            if abs(ea['op'] - eb['op']) > 0.02: w.append('opacity %s -> %s' % (ea['op'], eb['op']))
            if ea['tf'] != eb['tf']: w.append('transform %s -> %s' % (ea['tf'] or 'none', eb['tf'] or 'none'))
            if ea['bg'] != eb['bg']: w.append('colour %s -> %s' % (ea['bg'], eb['bg']))
            if ea['show'] != eb['show']: w.append('shown %s -> %s' % (ea['show'], eb['show']))
            if w: notes.append('t%s %s: %s' % (T, ea['tag'], '; '.join(w)))
        if max(abs(x - y) for x, y in zip(fa['panel'], fb['panel'])) > 0.6: wnotes.append('t%s: the window %s -> %s' % (T, fa['panel'], fb['panel']))
        for ka, kb in zip(fa['kids'], fb['kids']):
            if ka['show'] != kb['show'] or (ka['show'] and (abs(ka['fs'] - kb['fs']) > 0.05 or max(abs(x - y) for x, y in zip(ka['box'][2:], kb['box'][2:])) > 0.6)):
                wnotes.append('t%s %s: %s %spx -> %s %spx' % (T, ka['id'], ka['box'][2:], ka['fs'], kb['box'][2:], kb['fs']))
        if fa.get('shot') and fb.get('shot'):
            # the picture's own pixels first (its box cropped out of each window's photograph), then the whole window's
            px = pix(os.path.join(A, fa['shot']), os.path.join(B, fb['shot']), crop_of(fa, A), crop_of(fb, B))
            if px is None: pass
            elif px[0] == 'size': diff_px += 1; notes.append('t%s: the picture is %s px in A and %s in B' % (T, px[1], px[2]))
            elif px[0] > 0.0005: diff_px += 1; notes.append('t%s: %.2f%% of the PICTURE\'s pixels differ (largest step %d of 255)' % (T, px[0] * 100, px[1]))
            else: same_px += 1
            pw = pix(os.path.join(A, fa['shot']), os.path.join(B, fb['shot']))
            if pw is not None and pw[0] != 'size' and pw[0] > 0.0005: wnotes.append('t%s: %.2f%% of the WINDOW\'s pixels differ outside or over the picture (something of the page drawn over the window, or the window\'s own words)' % (T, pw[0] * 100))
    if notes: bad_pic += 1
    if wnotes: bad_win += 1
    if notes or wnotes:
        print('%s %dx%d (scale %s -> %s):' % (key[0], key[1], key[2], a.get('k'), b.get('k')))
        seen = set()
        for x in notes[:14]: print('   PICTURE  ' + x)
        if len(notes) > 14: print('   PICTURE  ... and %d more' % (len(notes) - 14))
        for x in wnotes[:6]: print('   window   ' + x)
        if len(wnotes) > 6: print('   window   ... and %d more' % (len(wnotes) - 6))
print('\n%d cases, %d frozen moments read: the PICTURE differs in %d case(s); the window round it differs in %d; the picture\'s own pixels the same in %d moments, different in %d' % (cases, frames, bad_pic, bad_win, same_px, diff_px))
sys.exit(1 if bad_pic else 0)
