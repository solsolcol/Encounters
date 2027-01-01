#!/home/user/mpenv/bin/python
"""layhome.py /tmp/card<number> [which ..] · WHAT card.py --keep BROUGHT HOME, LAID INTO assets/: a shared surface's picture (ph_tx..) never over a finer one that is there (Chad's R397)"""
import sys, os, glob, shutil; from PIL import Image
D = sys.argv[1]; n = kept = 0
for w in sys.argv[2:] or sorted(d for d in os.listdir(D) if d.isdigit()):
    for p in glob.glob(f'{D}/{w}/assets/*'):
        q = 'assets/' + os.path.basename(p)
        if os.path.basename(p).startswith('ph_tx') and os.path.exists(q) and q.endswith('.webp') and (lambda a, b: a[0] * a[1] <= b[0] * b[1])(Image.open(p).size, Image.open(q).size): kept += 1; continue
        shutil.copy(p, q); n += 1
print('laid', n, 'kept as they were', kept)
