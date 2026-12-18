"""v33.0 (R10 of docs/V33.0-E5C5-PLAN.md: "The street looks ridiculous with that single image looking like a flat card
throughout. You need to build it in code"): THE LIT SHOPS' INSIDES for the street's coded shophouses, cut from the street's
own reference picture (props/PROMPTS.txt 12; src/props/refs/street-a1.png, never committed) where nothing stands in front
of them: the mini mart's shelves, the noodle shop under its half-raised shutter, the pharmacy's shelves, the guest house's
small lobby. Each is drawn behind its shop's glass, a few centimetres back from the frame built round it in code.
R11 (18 Dec 2026, his words in the plan's §0: "Each shop's interior image needs to be greatly upscaled it looks too
blurry"): the crops are 220 to 358 pixels across, so each was REDRAWN AT 2K from its own crop as the reference (Seedream
5.5 through ElevenLabs, the same layout, framing, colours and light; flow DqyFEph80zyqmPZuiWAN; src/props/shopin/,
never committed): Topaz's upscaler made it four times larger but smeared the shelves into painted blobs with invented
letters, Nano Banana's only doubled it. Each is drawn here 1,024 pixels across (the films' nearest view, about 10 m,
needs about 500): writes assets/w55shopfronts.webp (2,048 wide, two columns) by a rename, and prints each cell's UV box
(v from the picture's top, as quadPart takes it)."""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src', 'props', 'refs', 'street-a1.png')
SHOPIN = os.path.join(HERE, '..', 'src', 'props', 'shopin')        # the 2K redraws (R11), each named for its shop
CELL = 1024
OUT = os.path.join(HERE, '..', '..', '..', 'assets', 'w55shopfronts.webp')
CROPS = [('mart', (362, 828, 720, 1075), 0), ('pharm', (1300, 826, 1520, 975), 0), ('noodle', (832, 952, 1166, 1084), 1), ('lobby', (2906, 830, 3160, 1080), 1)]
im = Image.open(SRC).convert('RGB')
cells = []
for name, c, col in CROPS:                                    # each CELL wide at its own aspect, down its column
    big = os.path.join(SHOPIN, name + '.png')
    t = Image.open(big).convert('RGB') if os.path.exists(big) else im.crop(c)
    src_size = t.size
    h = round(CELL * t.size[1] / t.size[0]); t = t.resize((CELL, h), Image.LANCZOS)
    cells.append((name, col, t, src_size))
H = max(sum(t.size[1] for n, cl, t, z in cells if cl == col) for col in (0, 1))
atlas = Image.new('RGB', (2 * CELL, H), (8, 8, 8))
boxes = {}; col_y = [0, 0]
for name, col, t, src_size in cells:
    h = t.size[1]; cx, cy = col * CELL, col_y[col]; col_y[col] += h
    atlas.paste(t, (cx, cy))
    boxes[name] = [cx / (2 * CELL), cy / H, (cx + CELL) / (2 * CELL), (cy + h) / H]
    print(' ', name, 'from', src_size, 'cell', CELL, 'x', h, 'aspect %.2f' % (CELL / h))
tmp = OUT + '.new.webp'
atlas.save(tmp, quality=90, method=6)
os.replace(tmp, OUT)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
print('SHOPIN', {k: [round(v, 5) for v in b] for k, b in boxes.items()})
