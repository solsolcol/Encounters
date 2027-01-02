#!/home/user/mpenv/bin/python
"""layhome.py /tmp/card<number> [which ..] · WHAT card.py --keep BROUGHT HOME, LAID INTO assets/: a shared surface's picture (ph_tx..) never over a finer one that is there (Chad's R397)"""
import sys, os, glob, shutil, subprocess; from PIL import Image
D = sys.argv[1]; n = kept = 0
def empty(p):
    """a sheet of light with no light on it: every point as dark as the next (2 Jan 2027: two places lit at once on one card, the second came back black with a warning nobody read, was laid, and the whole house of chapter 1 of episode 4 stood at half its brightness until it was held against his)"""
    b = os.path.basename(p)[:-5]
    if not p.endswith('.webp') or b.startswith('ph_tx') or b.startswith('ph_sf') or b.endswith(('env', 'envx', 's')): return False
    h = Image.open(p).convert('L').resize((256, 256), Image.BOX); lo, hi = h.getextrema(); return hi < 24 or hi - lo < 8
bad = [os.path.basename(p) for w in sys.argv[2:] or sorted(d for d in os.listdir(D) if d.isdigit()) for p in glob.glob(f'{D}/{w}/assets/*') if empty(p)]
if bad: print('NOT LAID: no light on', ', '.join(bad), '· light it again, alone on the card'); sys.exit(1)
for w in sys.argv[2:] or sorted(d for d in os.listdir(D) if d.isdigit()):
    for p in glob.glob(f'{D}/{w}/assets/*'):
        q = 'assets/' + os.path.basename(p)
        if os.path.basename(p).startswith('ph_tx') and os.path.exists(q) and q.endswith('.webp') and (lambda a, b: a[0] * a[1] <= b[0] * b[1])(Image.open(p).size, Image.open(q).size): kept += 1; continue
        shutil.copy(p, q); n += 1; subprocess.run(['node', 'tools/stage/laid.mjs', 'take', os.path.basename(D) + '/' + w, q], check=True)      # (laid.mjs: which run it came home from, so that a light never lies on another run's model)
print('laid', n, 'kept as they were', kept)
