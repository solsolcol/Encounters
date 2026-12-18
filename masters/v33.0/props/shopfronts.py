"""v33.0 (R10 of docs/V33.0-E5C5-PLAN.md: "The street looks ridiculous with that single image looking like a flat card
throughout. You need to build it in code"): THE LIT SHOPS' INSIDES for the street's coded shophouses, cut from the street's
own reference picture (props/PROMPTS.txt 12; src/props/refs/street-a1.png, never committed) where nothing stands in front
of them: the mini mart's shelves, the noodle shop under its half-raised shutter, the pharmacy's shelves, the guest house's
small lobby. Each is drawn behind its shop's glass, a few centimetres back from the frame built round it in code.
Writes assets/w55shopfronts.webp (1024 x 768: each picture 512 wide at its own aspect) by a rename, and prints each cell's
UV box (v from the picture's top, as quadPart takes it)."""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src', 'props', 'refs', 'street-a1.png')
OUT = os.path.join(HERE, '..', '..', '..', 'assets', 'w55shopfronts.webp')
CROPS = [('mart', (362, 828, 720, 1075), 0), ('pharm', (1300, 826, 1520, 975), 0), ('noodle', (832, 952, 1166, 1084), 1), ('lobby', (2906, 830, 3160, 1080), 1)]
im = Image.open(SRC).convert('RGB')
atlas = Image.new('RGB', (1024, 768), (8, 8, 8))
boxes = {}; col_y = [0, 0]
for name, c, col in CROPS:                                    # each 512 wide at its own aspect, down its column
    t = im.crop(c); h = round(512 * t.size[1] / t.size[0]); t = t.resize((512, h), Image.LANCZOS)
    cx, cy = col * 512, col_y[col]; col_y[col] += h
    atlas.paste(t, (cx, cy))
    boxes[name] = [cx / 1024, cy / 768, (cx + 512) / 1024, (cy + h) / 768]
    print(' ', name, 'cell', 512, 'x', h, 'aspect %.2f' % (512 / h))
tmp = OUT + '.new.webp'
atlas.save(tmp, quality=90, method=6)
os.replace(tmp, OUT)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
print('SHOPIN', {k: [round(v, 5) for v in b] for k, b in boxes.items()})
