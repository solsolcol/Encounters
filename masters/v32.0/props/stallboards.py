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
#                                                            assets/w54hawkname.webp (the centre's own name board)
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
    """THE CENTRE'S OWN NAME, on the board over its front (a real place keeps its real name: R49 of episode 5 chapter 2;
    no authority's crest or mark: v9.3): 4.6 m by 0.5 m, dark green, cream letters, English over Chinese."""
    W, H = 2208, 240
    im = Image.new('RGB', (W, H), rgb('#0c4a2c')); d = ImageDraw.Draw(im)
    d.rectangle([10, 10, W - 11, H - 11], outline=rgb('#e9dfb8'), width=5)
    ef = fit('CHANGI VILLAGE HAWKER CENTRE', LAT, W * 0.86, H * 0.44)
    zt = '\u6a1f\u5b9c\u6751\u5c0f\u8d29\u4e2d\u5fc3'
    zf = fit(zt, CJK, W * 0.5, H * 0.3, stroke=1)
    centre(d, 'CHANGI VILLAGE HAWKER CENTRE', ef, W / 2, H * 0.36, rgb('#f3ecd0'))
    # the Chinese line spaced wide, as such boards set it
    l, t, r, b = zf.getbbox(zt, stroke_width=1); cw = (r - l) / len(zt); gap = cw * 0.55; total = len(zt) * cw + (len(zt) - 1) * gap
    x = W / 2 - total / 2
    for ch in zt:
        cl, ct, cr, cb = zf.getbbox(ch, stroke_width=1)
        d.text((x + (cw - (cr - cl)) / 2 - cl, H * 0.77 - (ct + cb) / 2), ch, font=zf, fill=rgb('#f3ecd0'), stroke_width=1, stroke_fill=rgb('#f3ecd0'))
        x += cw + gap
    # weather: rain streaks from its top edge, dust along its foot, a little uneven fade
    a = np.asarray(im).astype(np.float32); rs = np.random.RandomState(54301)
    for _ in range(70):
        sx = rs.randint(0, W); w = rs.randint(2, 9); L = rs.randint(40, H); k = 0.86 + rs.rand() * 0.1
        a[:L, sx:sx + w, :] *= np.linspace(k, 1.0, L)[:, None, None]
    a *= (0.93 + 0.07 * np.clip(np.cumsum(rs.randn(W)) / 40.0 + 0.5, 0, 1))[None, :, None]
    a[-26:, :, :] *= np.linspace(1.0, 0.8, 26)[:, None, None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    out = os.path.join(ROOT, 'assets', 'w54hawkname.webp')
    im.save(out, 'WEBP', quality=90, method=6)
    print('wrote', os.path.relpath(out, ROOT), im.size, os.path.getsize(out), 'bytes')
    return im

def main():
    png = None
    if '--png' in sys.argv: png = sys.argv[sys.argv.index('--png') + 1]; os.makedirs(png, exist_ok=True)
    for k in ('a', 'b'):
        im = Image.open(os.path.join(SRC, 'stalls-%s.png' % k)).convert('RGB')
        for B in BOARDS[k]: board(im, B)
        out = os.path.join(ROOT, 'assets', 'w54stall%s.webp' % k)
        im.save(out, 'WEBP', quality=90, method=6)
        print('wrote', os.path.relpath(out, ROOT), im.size, os.path.getsize(out), 'bytes')
        if png: im.save(os.path.join(png, 'w54stall%s.png' % k))
    nb = nameboard()
    if png: nb.save(os.path.join(png, 'w54hawkname.png'))

if __name__ == '__main__':
    main()
