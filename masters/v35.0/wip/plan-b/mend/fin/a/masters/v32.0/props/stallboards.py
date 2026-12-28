# stallboards.py (v32.0, CP5.3) · THE HAWKER CENTRE'S STALL BOARDS, THEIR WORDS DRAWN HERE INTO THE PICTURES.
#
# The two pictures of a row of four stalls (masters/v32.0/src/place/stalls-a.png, stalls-b.png: generated, their prompt
# and ids in PROMPTS.txt, never committed: sources live on the sources branch) came back as asked, with every lit
# signboard BLANK. A generator's own lettering is never trusted with Chinese (R49 of episode 5 chapter 2: words drawn
# into the world in Chinese are drawn here into a picture, never left to a phone's fonts or a model's guess), so each
# board's words are laid here: plain food words, English over or under Chinese as the centre's boards have them, a
# stall's unit number, NO REAL STALL'S NAME and no brand (v9.3). The board keeps its own light: the design is
# multiplied by the photograph's own pixels, so the tube's fall-off, the frame's shadow and the acrylic's grain stay.
#
#   python3 -I masters/v32.0/props/stallboards.py            writes assets/w54stalla.webp, assets/w54stallb.webp and
#                                                            assets/w54hawkname.webp (the centre's own sign, as the real one stands)
#   python3 -I masters/v32.0/props/stallboards.py --png DIR  also writes each as a PNG into DIR, to be looked at
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
SRC = os.path.join(ROOT, 'masters', 'v32.0', 'src', 'place')
CJK = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
LAT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'

# each board: its lit rectangle in the picture (measured: x0, y0, x1, y1), its colours, its words.
#   zh: the big Chinese line (None: a board in English and Malay only) · en: the English line · sub: a small third line
#   bg: the board's ground · ink: the big line's colour · ink2: the small lines' colour · unit: the stall's number
BOARDS = {
    'a': [
        dict(box=(27, 202, 553, 319),    bg='#0e6b3c', ink='#fff6c8', ink2='#ffd84a', zh=None,      en='NASI LEMAK',           sub='AYAM GORENG · IKAN · OTAH · TELUR', unit='01-04'),
        dict(box=(606, 203, 1115, 320),  bg='#f7f7f2', ink='#17409a', ink2='#17409a', zh='鱼圆面', en='FISHBALL NOODLE', sub=None, unit='01-05'),
        dict(box=(1159, 204, 1676, 321), bg='#ffd31f', ink='#c8161d', ink2='#3a1a10', zh='经济饭', en='ECONOMY RICE',    sub=None, unit='01-06'),
        dict(box=(1728, 203, 2221, 321), bg='#c4161c', ink='#ffffff', ink2='#ffe27a', zh='甜品 · 冷热饮', en='DESSERTS · DRINKS', sub=None, unit='01-07'),
    ],
    'b': [
        dict(box=(34, 199, 540, 314),    bg='#fbfaf4', ink='#c8161d', ink2='#1b1b1b', zh='杂菜饭', en='MIXED VEGETABLE RICE', sub=None, unit='01-08'),
        dict(box=(594, 200, 1090, 315),  bg='#ffe04a', ink='#b01218', ink2='#b01218', zh='云吞面', en='WANTON MEE',      sub=None, unit='01-09'),
        dict(box=(1152, 200, 1651, 315), bg='#6b1414', ink='#ffd24a', ink2='#fff1c4', zh=None,      en='NASI PADANG',          sub='RENDANG · SAMBAL GORENG · SAYUR LODEH', unit='01-10'),
        dict(box=(1705, 199, 2211, 315), bg='#1c4fa0', ink='#ffffff', ink2='#ffe27a', zh='咖啡 · 茶', en='COFFEE · TEA', sub=None, unit='01-11'),
    ],
}

def save_new(im, out, **kw):
    """(17 Dec 2026: written in place, the file kept its disk entry, which a build's snapshots share by hard link (ENC_DISTLINK):
    the live build's snapshot took the new picture under the old one's name. A picture is written beside and renamed over,
    so the file is a new one and every snapshot keeps the bytes it was built with)"""
    tmp = out + '.tmp-new'
    im.save(tmp, 'WEBP', **kw)
    os.replace(tmp, out)

def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def fit(text, path, max_w, max_h, lo=8, hi=200, stroke=0):
    """the largest size of the font at which the text fits max_w x max_h"""
    best = lo
    while lo <= hi:
        mid = (lo + hi) // 2; f = ImageFont.truetype(path, mid)
        l, t, r, b = f.getbbox(text, stroke_width=stroke)
        if (r - l) <= max_w and (b - t) <= max_h: best = mid; lo = mid + 1
        else: hi = mid - 1
    return ImageFont.truetype(path, best)

def centre(d, text, font, cx, cy, fill, stroke=0, spacing=0):
    l, t, r, b = font.getbbox(text, stroke_width=stroke)
    d.text((cx - (l + r) / 2, cy - (t + b) / 2), text, font=font, fill=fill, stroke_width=stroke, stroke_fill=fill)

def board(im, B, ss=4):
    x0, y0, x1, y1 = B['box']; w, h = x1 - x0 + 1, y1 - y0 + 1
    W, H = w * ss, h * ss                                          # drawn four times the size, then brought down: clean edges
    lay = Image.new('RGB', (W, H), rgb(B['bg'])); d = ImageDraw.Draw(lay)
    bgc, ink, ink2 = rgb(B['bg']), rgb(B['ink']), rgb(B['ink2'])
    # a thin inner rule, as a printed board's border
    m = int(0.045 * H); d.rectangle([m, m, W - m, H - m], outline=ink2, width=max(2, int(0.012 * H)))
    # the unit number, in a small tab at the top left
    uf = ImageFont.truetype(LAT, int(0.17 * H)); ut = '#' + B['unit']
    l, t, r, b = uf.getbbox(ut); tw, th = r - l, b - t
    tab = [m, m, m + tw + int(0.14 * H), m + th + int(0.13 * H)]
    d.rectangle(tab, fill=ink2); centre(d, ut, uf, (tab[0] + tab[2]) / 2, (tab[1] + tab[3]) / 2, bgc)
    left = tab[2] + int(0.06 * H); room_w = W - 2 * m - int(0.12 * H)
    cx = W / 2
    if B['zh']:
        zf = fit(B['zh'], CJK, room_w * 0.86, H * 0.46, stroke=ss)
        ef = fit(B['en'], LAT, room_w * 0.92, H * 0.2)
        centre(d, B['zh'], zf, cx, H * 0.385, ink, stroke=max(1, ss // 2))   # the face has one weight: a stroke thickens it
        centre(d, B['en'], ef, cx, H * 0.775, ink2)
    else:
        ef = fit(B['en'], LAT, room_w * 0.8, H * 0.4)
        centre(d, B['en'], ef, cx, H * 0.43, ink)
        if B['sub']:
            sf = fit(B['sub'], LAT, room_w * 0.9, H * 0.15)
            centre(d, B['sub'], sf, cx, H * 0.79, ink2)
    lay = lay.resize((w, h), Image.LANCZOS)
    # the photograph's own light through it: its pixels as a share of white, the acrylic's joints (two faint seams)
    src = np.asarray(im.crop((x0, y0, x1 + 1, y1 + 1))).astype(np.float32) / 255.0
    out = np.asarray(lay).astype(np.float32) * (0.2 + 0.8 * src)   # never darker than a fifth: the board is lit from inside
    for sx in (w // 3, 2 * w // 3): out[:, sx:sx + 1, :] *= 0.9
    # a lit colour bleeds a little: a soft glow of the board's own picture laid back over it
    res = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    glow = res.filter(ImageFilter.GaussianBlur(2.2))
    res = Image.blend(res, glow, 0.25)
    im.paste(res, (x0, y0))

def nameboard():
    """THE CENTRE'S OWN NAME, AS THE REAL ONE STANDS (R106 of episode 5 chapter 4, 17 Dec 2026, Chad: "Also make sure the
    hawker center building, its surroundings, etc match how it really looks in real life"): the real centre's sign, as
    its public photographs show it (docs/research/V32.0-CHANGI.md 7): a green panel standing on the awning's edge, its
    top a wave rising from the left to a peak a little left of its middle and falling straight to its right end, blue
    raised letters in a swash italic, "Changi Village" over "Hawker Centre" (a real place keeps its real name: R49 of
    episode 5 chapter 2; no authority's crest or mark: v9.3; the real sign has no Chinese line, so none is drawn).
    8.6 m by 2.36 m at its peak; outside the panel the picture is clear (the game cuts it there: alphaTest)."""
    SS = 2
    W, H = 2400 * SS, 660 * SS
    # the panel's outline (u right, v up from its foot, both 0..1): the left edge to half its height, a wave rising to the
    # peak at 0.40, a straight fall to the right end at 0.40 of its height
    def bez(p0, p1, p2, n=60):
        return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]
    top = bez((0.0, 0.50), (0.30, 0.50), (0.40, 1.0)) + [(1.0, 0.40)]
    poly = [(0.0, 0.0)] + top + [(1.0, 0.0)]
    P = [(u * (W - 1), (1 - v) * (H - 1)) for u, v in poly]
    mask = Image.new('L', (W, H), 0); ImageDraw.Draw(mask).polygon(P, fill=255)
    # the panel: an emerald green, a little lighter toward its top, a darker edge where its folded rim catches no light
    yy = np.linspace(0, 1, H)[:, None]
    base = np.array([31, 158, 96], np.float32)
    col = np.ones((H, W, 3), np.float32) * base[None, None, :]
    col *= (1.06 - 0.12 * yy)[:, :, None]
    im = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB')
    rim = mask.filter(ImageFilter.MinFilter(13 * SS // 2 * 2 + 1))
    edge = Image.eval(Image.fromarray((np.asarray(mask, np.int16) - np.asarray(rim, np.int16)).clip(0, 255).astype(np.uint8)), lambda q: q)
    dark = Image.new('RGB', (W, H), rgb('#0f6a3c')); im = Image.composite(dark, im, edge)
    d = ImageDraw.Draw(im)
    SW = '/usr/share/fonts/truetype/freefont/FreeSerifBoldItalic.ttf'
    # the letters are raised and mounted on the panel, so they may stand out past its edge (the real "C" rises above the
    # wave's foot): their shapes are added to what the picture keeps
    lmask = Image.new('L', (W, H), 0); ld = ImageDraw.Draw(lmask)
    def letters(text, u0, u1, base_v):
        f = ImageFont.truetype(SW, 100); k = (u1 - u0) * W / max(1.0, f.getlength(text)); f = ImageFont.truetype(SW, max(8, int(100 * k)))
        l, t, r, b = f.getbbox(text); x = u0 * W - l; y = (1 - base_v) * H - f.getmetrics()[0]
        # a raised letter: its shadow down and right, its lit edge up and left, its blue face
        for (ox, oy, c) in ((7 * SS, 7 * SS, (12, 44, 30)), (-2 * SS, -2 * SS, (110, 150, 230)), (0, 0, (28, 62, 168))):
            d.text((x + ox, y + oy), text, font=f, fill=c); ld.text((x + ox, y + oy), text, font=f, fill=255)
    letters('Changi Village', 0.075, 0.78, 0.40)
    letters('Hawker Centre', 0.465, 0.885, 0.09)
    # weather: rain streaks down from its top, a little uneven fade, its foot dusted
    a = np.asarray(im).astype(np.float32); rs = np.random.RandomState(54301)
    for _ in range(40):
        sx = rs.randint(0, W); w = rs.randint(6, 30) * SS; L = rs.randint(60, H); k = 0.9 + rs.rand() * 0.08
        a[:L, sx:sx + w, :] *= np.linspace(k, 1.0, L)[:, None, None]
    a *= (0.94 + 0.06 * np.clip(np.cumsum(rs.randn(W)) / 60.0 + 0.5, 0, 1))[None, :, None]
    a[-40 * SS:, :, :] *= np.linspace(1.0, 0.82, 40 * SS)[:, None, None]
    rgbim = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGB').filter(ImageFilter.GaussianBlur(0.5 * SS))
    out_im = rgbim.convert('RGBA'); out_im.putalpha(Image.fromarray(np.maximum(np.asarray(mask), np.asarray(lmask))))
    out_im = out_im.resize((W // SS, H // SS), Image.LANCZOS)
    out = os.path.join(ROOT, 'assets', 'w54hawkname.webp')
    save_new(out_im, out, quality=90, method=6)
    print('wrote', os.path.relpath(out, ROOT), out_im.size, os.path.getsize(out), 'bytes')
    return out_im

def main():
    png = None
    if '--png' in sys.argv: png = sys.argv[sys.argv.index('--png') + 1]; os.makedirs(png, exist_ok=True)
    for k in ('a', 'b'):
        im = Image.open(os.path.join(SRC, 'stalls-%s.png' % k)).convert('RGB')
        for B in BOARDS[k]: board(im, B)
        out = os.path.join(ROOT, 'assets', 'w54stall%s.webp' % k)
        save_new(im, out, quality=90, method=6)
        print('wrote', os.path.relpath(out, ROOT), im.size, os.path.getsize(out), 'bytes')
        if png: im.save(os.path.join(png, 'w54stall%s.png' % k))
    nb = nameboard()
    if png: nb.save(os.path.join(png, 'w54hawkname.png'))

if __name__ == '__main__':
    main()
