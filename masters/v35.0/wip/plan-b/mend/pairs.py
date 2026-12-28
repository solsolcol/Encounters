"""pairs.py <folder> <seed> <list.txt> : full-size pairs for a judge who knows nothing. A line of the list: <name> <before.jpg> <after.jpg>. A phone's two pages side by side, a desktop's one over the other, X and Y by lot; the key beside the folder (<folder>.key.json), never in it"""
import sys, os, json, random
from PIL import Image, ImageDraw, ImageFont
out, seed, L = sys.argv[1], int(sys.argv[2]), [l.split() for l in open(sys.argv[3]) if l.strip()]; os.makedirs(out, exist_ok=True); R = random.Random(seed); T = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30); K = {}
R.shuffle(L)
for n, (name, a, b) in enumerate(L, 1):
    A, B = Image.open(a).convert('RGB'), Image.open(b).convert('RGB'); w, h = A.size; ph = h > w
    if ph: # the film's own picture, without the page's two bars and buttons
        A, B = A.crop((0, int(h * .10), w, int(h * .90))), B.crop((0, int(h * .10), w, int(h * .90)))
    else: A, B = A.crop((0, int(h * .10), w, int(h * .90))), B.crop((0, int(h * .10), w, int(h * .90)))
    w, h = A.size; f = R.random() < .5; X, Y = (B, A) if f else (A, B); W = Image.new('RGB', (2 * w + 12, h + 44) if ph else (w, 2 * h + 96), (28, 28, 28)); d = ImageDraw.Draw(W)
    if ph: W.paste(X, (0, 44)); W.paste(Y, (w + 12, 44)); d.text((10, 5), f'pair {n:02d}   X', font=T, fill=(255, 255, 255)); d.text((w + 22, 5), 'Y', font=T, fill=(255, 255, 255))
    else: W.paste(X, (0, 44)); W.paste(Y, (0, h + 92)); d.text((10, 5), f'pair {n:02d}   X', font=T, fill=(255, 255, 255)); d.text((10, h + 53), 'Y', font=T, fill=(255, 255, 255))
    W.save(f'{out}/pair{n:02d}.jpg', quality=93); K[f'pair{n:02d}'] = {'what': name, 'X': 'after' if f else 'before', 'Y': 'before' if f else 'after'}
json.dump(K, open(out.rstrip('/') + '.key.json', 'w'), indent=1); print(len(L), 'pairs in', out)
