# strip.py <out.jpg> <cols> <folder>/<film>-<screen> <from> <to> [<step in stills>]: stills laid side by side with their seconds, each a third of its own size on a phone, the full width of a picture kept
import sys, glob, os; from PIL import Image, ImageDraw, ImageFont
out, cols, base, a, b = sys.argv[1], int(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5]); st = int(sys.argv[6]) if len(sys.argv) > 6 else 1
F = [f for f in sorted(glob.glob(base + '-*.jpg')) if a - 1e-6 <= float(os.path.basename(f)[:-4].split('-')[-1]) <= b + 1e-6][::st]; w = int(os.environ.get('TW', 320)); L = []
for f in F: im = Image.open(f).convert('RGB'); h = round(im.height * w / im.width); im = im.resize((w, h), Image.LANCZOS); d = ImageDraw.Draw(im); d.text((8, 6), os.path.basename(f)[:-4].split('-')[-1], fill=(255, 230, 90), font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)); L.append(im)
rows = -(-len(L) // cols); S = Image.new('RGB', (cols * w, rows * L[0].height)); [S.paste(im, ((i % cols) * w, (i // cols) * L[0].height)) for i, im in enumerate(L)]; S.save(out, quality=90); print(out, S.size, len(L))
