#!/usr/bin/env python3
"""signs.py (v35.0, 28 Dec 2026) · EVERY PRINTED THING ON THIS HOTEL'S WALLS AND DESK, ON ONE SHEET: assets/w53signs.webp (as masters/v33.0/props/signs.py makes the finale's).
    <python with pillow and numpy> masters/v31.0/props/signs/signs.py [--png <file>: the sheet to be looked at]        and it writes the table of its cells beside itself (cells.json), which masters/v31.0/parts/b_worldh_hall.js carries as SIGN53
The Thai is drawn here with this machine's own Thai font (fonts-tlwg, Loma), never left to a phone's (R49). No brand, no emblem, no portrait, no year; the one name is the hotel's own, as its sign has it (w53fsign: RUNG RUEANG). Paper is never white: a night clerk's lamp is on it."""
import json, os, sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
W, H, SS = 1536, 1024, 2
TL = '/usr/share/fonts/opentype/tlwg/Loma%s.otf'; LS = '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf'; SF = '/usr/share/fonts/truetype/liberation/LiberationSerif-%s.ttf'
F = lambda kind, px: ImageFont.truetype({'t': TL % '', 'tb': TL % '-Bold', 'to': TL % '-Oblique', 'l': LS % 'Regular', 'lb': LS % 'Bold', 's': SF % 'Regular', 'sb': SF % 'Bold', 'si': SF % 'Italic'}[kind], int(px * SS))
R = np.random.default_rng(53500)
sheet = Image.new('RGBA', (W * SS, H * SS), (0, 0, 0, 0)); CELLS = {}


def noise(w, h, cells, seed):
    r = np.random.default_rng(seed); out = np.zeros((h, w), 'f4'); s = 0
    for c, a in cells:
        g = r.random((max(2, int(c * h / w) + 2), c + 2)).astype('f4'); im = Image.fromarray((g * 255).astype('u1')).resize((w, h), Image.BICUBIC); out += a * np.asarray(im, 'f4') / 255; s += a
    return out / s


def paper(w, h, col=(226, 219, 200), seed=1, fade=0.10):
    n = noise(w, h, [(3, 0.6), (9, 0.3), (40, 0.1)], seed); y, x = np.mgrid[0:h, 0:w]; e = np.minimum(np.minimum(x, w - 1 - x) / w, np.minimum(y, h - 1 - y) / h); k = 1 - fade * n - 0.10 * np.exp(-e * 26)
    a = np.clip(np.array(col, 'f4')[None, None] * k[..., None] * np.array([1, 0.992, 0.965], 'f4') ** (n[..., None] * 1.6), 0, 255).astype('u1'); return Image.fromarray(a).convert('RGBA')


def text(d, x, y, s, f, col, anchor='la'): d.text((x * SS, y * SS), s, font=f, fill=col, anchor=anchor)


def cell(name, x, y, w, h, im):
    assert im.size == (w * SS, h * SS), (name, im.size); sheet.paste(im, (x * SS, y * SS)); CELLS[name] = [round(x / W, 6), round(y / H, 6), round((x + w) / W, 6), round((y + h) / H, 6)]


def ridge(w, base, amp, seed, rough=((2, .5), (5, .3), (13, .14), (37, .06))):
    n = noise(w, 4, list(rough), seed)[1]; return base - amp * (n - n.min()) / (n.max() - n.min() + 1e-6)


def scene(w, h, kind, seed):
    """a hotel's cheap framed print, twenty years in the light: painted hills one behind another, each paler, a low sun"""
    y, x = np.mgrid[0:h, 0:w].astype('f4'); v = y / h; u = x / w
    if kind == 'sea': top, low, far, near, hz = (118, 146, 158), (226, 186, 138), (150, 160, 160), (38, 62, 66), 0.56
    elif kind == 'rice': top, low, far, near, hz = (128, 156, 162), (232, 206, 150), (142, 158, 142), (46, 66, 40), 0.50
    elif kind == 'fall': top, low, far, near, hz = (110, 150, 130), (180, 200, 160), (90, 130, 96), (28, 56, 36), 0.35
    else: top, low, far, near, hz = (126, 120, 150), (238, 176, 120), (140, 122, 138), (52, 44, 52), 0.60
    c = np.array(top, 'f4') + (np.array(low, 'f4') - np.array(top, 'f4')) * np.clip(v / hz, 0, 1)[..., None] ** 1.4
    sx, sy = (0.66, hz - 0.13) if kind != 'temple' else (0.3, hz - 0.1); g = np.exp(-(((u - sx) * w / h) ** 2 + (v - sy) ** 2) / 0.030); c += g[..., None] * np.array([60, 52, 34], 'f4')
    cl = noise(w, h, [(4, .5), (11, .3), (29, .2)], seed + 5); c += ((cl - 0.5) * 34 * np.clip(1 - v / hz, 0, 1))[..., None]
    for i in range(4):
        k = (i + 1) / 4; line = ridge(w, h * (hz - 0.02 + 0.05 * i), h * (0.20 if kind == 'sea' else 0.13) * (1.15 - 0.2 * i), seed + 11 * i, ((3, .35), (7, .35), (17, .2), (43, .1)) if kind == 'sea' else ((2, .5), (5, .3), (13, .14), (37, .06)))
        col = np.array(far, 'f4') + (np.array(near, 'f4') - np.array(far, 'f4')) * k ** 1.5; m = np.clip((y - line[None]) / 1.5, 0, 1) * (1 if kind != 'sea' or i < 3 else 0); c = c * (1 - m[..., None]) + (col + (noise(w, h, [(30, .6), (90, .4)], seed + 40 + i)[..., None] - 0.5) * 16) * m[..., None]
    if kind == 'sea':
        m = np.clip((v - hz - 0.03) * h / 2, 0, 1); wat = np.array([120, 134, 130], 'f4') + (np.array([46, 74, 80], 'f4') - np.array([120, 134, 130], 'f4')) * np.clip((v - hz) / (1 - hz), 0, 1)[..., None]; wv = np.sin(y * 0.9 / SS + noise(w, h, [(5, .5), (21, .5)], seed + 60) * 26); wat += (wv * 5)[..., None] + (np.exp(-((u - sx) / 0.05) ** 2) * (0.5 + 0.5 * wv) * 60)[..., None] * np.array([1, .86, .6], 'f4'); c = c * (1 - m[..., None]) + wat * m[..., None]
    if kind == 'rice':
        m = np.clip((v - hz - 0.12) * h / 2, 0, 1); per = 1 / np.clip(v - hz + 0.02, 0.02, 1); rows = np.sin(per * 7.0 + u * 2) * 0.5 + 0.5; fld = np.array([96, 120, 56], 'f4') + rows[..., None] * np.array([44, 44, 20], 'f4'); c = c * (1 - m[..., None]) + fld * m[..., None]
    if kind == 'fall':
        f0 = np.exp(-((u - 0.52 - 0.02 * np.sin(v * 20)) / 0.045) ** 2) * np.clip((v - 0.24) * 20, 0, 1) * np.clip((0.86 - v) * 8, 0, 1); c = c * (1 - f0[..., None]) + np.array([222, 232, 228], 'f4') * f0[..., None] * (0.85 + 0.15 * noise(w, h, [(80, 1)], seed + 9)[..., None]) + c * 0
    im = Image.fromarray(np.clip(c, 0, 255).astype('u1')).convert('RGBA'); d = ImageDraw.Draw(im)
    if kind in ('temple', 'rice'):
        X, Y, s = (w * 0.62, h * (hz + 0.02), h * 0.30) if kind == 'temple' else (w * 0.24, h * (hz + 0.03), h * 0.13); g2 = (214, 178, 96)
        d.polygon([(X - s * .34, Y), (X + s * .34, Y), (X + s * .30, Y - s * .10), (X - s * .30, Y - s * .10)], fill=(232, 224, 204)); d.pieslice([X - s * .25, Y - s * .50, X + s * .25, Y + s * .14], 180, 360, fill=(238, 230, 208)); d.polygon([(X - s * .09, Y - s * .40), (X + s * .09, Y - s * .40), (X, Y - s * 1.05)], fill=g2); d.line([(X, Y - s * 1.0), (X, Y - s * 1.16)], fill=g2, width=2)
    if kind == 'rice':
        for px, k in ((0.78, 1.0), (0.86, 0.8), (0.70, 0.62)):
            X, Y = w * px, h * 0.80; t = h * 0.44 * k; d.line([(X, Y), (X + 3 * SS, Y - t)], fill=(52, 44, 34), width=max(2, int(3 * SS * k)))
            for a in np.linspace(-2.7, -0.4, 11): d.line([(X + 3 * SS, Y - t), (X + 3 * SS + math.cos(a) * t * .23, Y - t + math.sin(a) * t * .23)], fill=(40, 58, 34), width=max(2, int(3 * SS * k)))
            d.ellipse([X + 3 * SS - t * .10, Y - t - t * .10, X + 3 * SS + t * .10, Y - t + t * .08], fill=(44, 60, 34))
    if kind == 'sea':
        X, Y = w * 0.36, h * 0.74; d.polygon([(X - w * .055, Y), (X + w * .06, Y - h * .012), (X + w * .04, Y + h * .026), (X - w * .035, Y + h * .026)], fill=(48, 34, 28)); d.line([(X, Y), (X + w * .004, Y - h * .055)], fill=(48, 34, 28), width=2 * SS); d.arc([X - w * .02, Y - h * .06, X + w * .034, Y + h * .02], 190, 350, fill=(150, 60, 44), width=2 * SS)
    a = np.asarray(im.convert('RGB'), 'f4'); gr = a.mean(2, keepdims=True); a = (a * 0.62 + gr * 0.38) * np.array([0.94, 0.95, 0.90], 'f4') + 12      # (the sun has had its blues and its reds)
    return Image.fromarray(np.clip(a, 0, 255).astype('u1')).filter(ImageFilter.GaussianBlur(0.6 * SS)).convert('RGBA')


def oldphoto(w, h):
    """the street as somebody photographed it when the hotel was new: this street's own fronts (assets/w53frow3a, w53frow3b), seen down its length, black and white gone brown, a white edge; the light has eaten one side of it"""
    def quad(key, Q, flip=False):
        im = Image.open(os.path.join(ROOT, 'assets', key + '.webp')).convert('RGBA'); im = im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im; W0, H0 = im.size; A = []; B = []      # (Q: where its four corners stand, from the upper left round)
        for (X, Y), (U, V) in zip(Q, ((0, 0), (W0, 0), (W0, H0), (0, H0))): A += [[X, Y, 1, 0, 0, 0, -U * X, -U * Y], [0, 0, 0, X, Y, 1, -V * X, -V * Y]]; B += [U, V]
        return im.transform((w, h), Image.PERSPECTIVE, np.linalg.solve(np.array(A, 'f8'), np.array(B, 'f8')), Image.BICUBIC)
    y, x = np.mgrid[0:h, 0:w].astype('f4'); u = x / w; v = y / h; hz = 0.60; sky = 214 - 26 * v / hz; road = 112 + 46 * np.clip((v - hz) / (1 - hz), 0, 1) + 26 * (noise(w, h, [(5, .5), (40, .5)], 141) - 0.5); im = Image.fromarray(np.where(v < hz, sky, road).astype('u1')).convert('RGBA'); d = ImageDraw.Draw(im); vx, vy = w * 0.60, h * hz
    d.polygon([(0, h * 0.90), (vx - w * .035, vy), (0, vy)], fill=(168, 168, 166)); d.polygon([(w, h * 0.80), (vx + w * .03, vy), (w, vy)], fill=(160, 160, 158))
    im.alpha_composite(quad('w53frow3a', [(-w * .10, -h * .30), (vx - w * .035, h * .47), (vx - w * .035, vy + h * .004), (-w * .10, h * .90)])); im.alpha_composite(quad('w53frow3b', [(vx + w * .03, h * .48), (w * 1.12, h * .02), (w * 1.12, h * .80), (vx + w * .03, vy + h * .004)], True))
    for k in range(5): t0, t1 = 0.10 + k * .18, 0.10 + k * .18 + .09; f = lambda t: (w * .30 + (vx - w * .30) * t, h + (vy - h) * t); a, b = f(t0), f(t1); d.line([a, b], fill=(206, 206, 202), width=max(1, int((1 - t0) * 7 * SS / 2)))
    g = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(0.75 * SS)), 'f4') / 255; g = np.clip((g - 0.10) / 0.80, 0, 1) ** 0.85; g = 0.20 + 0.62 * g + 0.07 * (np.random.default_rng(142).random((h, w)).astype('f4') - 0.5); fade = np.clip(0.55 * np.exp(-((u - 1.05) / 0.45) ** 2) + 0.35 * (noise(w, h, [(3, .7), (9, .3)], 143) - 0.35), 0, 0.6); g = g + (0.80 - g) * fade
    c = g[..., None] * np.array([232, 212, 178], 'f4') + 10; r = np.random.default_rng(144); foxed(c, r, x, y, 22, 0.05, 0.13); im = Image.fromarray(np.clip(c, 0, 255).astype('u1')).convert('RGBA'); d = ImageDraw.Draw(im); b = 9 * SS
    for q in range(b): d.rectangle([q, q, w - 1 - q, h - 1 - q], outline=(222, 212, 190) if q < b - 2 else (150, 136, 112))
    return im


def foxed(a, r, x, y, n, lo, hi):
    """the brown spots old paper gets"""
    h, w = a.shape[:2]
    for _ in range(n): X, Y, q, k = r.random() * w, r.random() ** 0.6 * h, (1.2 + r.random() ** 3 * 9) * SS, lo + r.random() * hi; m = np.exp(-(((x - X) ** 2 + (y - Y) ** 2) / q ** 2) ** 1.5) * k; a[...] = a * (1 - m[..., None]) + np.array([122, 88, 48], 'f4') * m[..., None]


def aged(im, seed):
    """thirty years behind glass in the light: the ink's yellow and red gone, blue left; brown spots; a bleached side; the paper's own tooth"""
    a = np.asarray(im.convert('RGB').filter(ImageFilter.GaussianBlur(0.9 * SS)), 'f4'); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype('f4'); u = x / w; gr = a.mean(2, keepdims=True); a = a * 0.45 + gr * 0.55; a = 70 + (a - 70) * 0.62 + 34; a *= np.array([0.86, 0.97, 1.0], 'f4')
    f = np.clip(0.42 * np.exp(-((u - 0.0) / 0.5) ** 2) + 0.30 * noise(w, h, [(3, .7), (8, .3)], seed), 0, 0.6)[..., None]; a = a + (np.array([206, 204, 190], 'f4') - a) * f; a += (np.random.default_rng(seed + 1).random((h, w, 1)).astype('f4') - 0.5) * 15; foxed(a, np.random.default_rng(seed + 2), x, y, 30, 0.08, 0.18)
    return Image.fromarray(np.clip(a, 0, 255).astype('u1')).convert('RGBA')


# ------------------------------------------------------------------ the calendar: a picture over a month, no year, no name of anybody
def calendar(w, h):
    im = paper(w * SS, h * SS, (232, 226, 210), 3); im.paste(scene((w - 16) * SS, 118 * SS, 'temple', 71), (8 * SS, 8 * SS)); d = ImageDraw.Draw(im); text(d, w / 2, 142, 'พฤศจิกายน', F('tb', 21), (150, 40, 32), 'mm'); text(d, w / 2, 161, 'NOVEMBER', F('lb', 10), (60, 54, 46), 'mm')
    cw = (w - 20) / 7
    for i, q in enumerate(['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส']): text(d, 10 + cw * (i + .5), 178, q, F('tb', 9.5), (166, 44, 34) if i == 0 else (70, 62, 52), 'mm')
    d.line([(10 * SS, 187 * SS), ((w - 10) * SS, 187 * SS)], fill=(120, 108, 92), width=SS)
    for n in range(1, 31):
        i = (n + 4) % 7; r = (n + 4) // 7; cx, cy = 10 + cw * (i + .5), 200 + r * 16.8; text(d, cx, cy, str(n), F('lb', 12), (172, 46, 36) if i == 0 else (54, 48, 42), 'mm')
        if n in (8, 14, 23, 29): d.ellipse([(cx + 7) * SS, (cy - 8) * SS, (cx + 10.4) * SS, (cy - 4.6) * SS], fill=(196, 150, 60))      # (the holy days, as such a calendar marks them)
        if n < 12: d.line([((cx - 6) * SS, (cy + 5) * SS), ((cx + 6) * SS, (cy - 5) * SS)], fill=(40, 60, 120, 150), width=SS)                     # (somebody crosses the days off)
    return im


def sheetlines(w, h, title, sub, rows, seed, col=(236, 230, 212), bar=(122, 34, 30), tsize=19):
    im = paper(w * SS, h * SS, col, seed); d = ImageDraw.Draw(im); d.rectangle([5 * SS, 5 * SS, (w - 5) * SS - 1, (h - 5) * SS - 1], outline=(130, 112, 88), width=SS); text(d, w / 2, 22, title, F('tb', tsize), bar, 'mm'); text(d, w / 2, 40, sub, F('lb', 10.5), (60, 52, 44), 'mm'); d.line([(14 * SS, 50 * SS), ((w - 14) * SS, 50 * SS)], fill=bar, width=SS)
    return im, d


def notice(w, h):
    im, d = sheetlines(w, h, 'ประกาศ', 'NOTICE', [], 4); y = 63
    for th, en in (('เวลาออกจากห้องพัก 12.00 น.', 'Check-out is at 12 noon.'), ('โปรดฝากกุญแจไว้ที่เคาน์เตอร์', 'Please leave your key at the'), ('ทุกครั้งที่ออกไปข้างนอก', 'desk when you go out.'), ('ห้ามสูบบุหรี่ในห้องพัก', 'No smoking in the rooms.'), ('งดใช้เสียงดังหลัง 22.00 น.', 'Please keep quiet after 10 pm.'), ('ของมีค่าโปรดฝากที่เคาน์เตอร์', 'Leave valuables at the desk.')):
        text(d, 14, y, th, F('t', 12.2), (44, 38, 34)); text(d, 14, y + 15.5, en, F('l', 10.6), (76, 68, 60)); y += 34
    text(d, w / 2, h - 18, 'ขอบคุณ  THANK YOU', F('tb', 10.5), (122, 34, 30), 'mm'); return im


def rates(w, h):
    im, d = sheetlines(w, h, 'อัตราค่าห้องพัก', 'ROOM RATES', [], 5, (30, 60, 52), (226, 200, 120), 20); d.rectangle([0, 0, w * SS, h * SS], fill=(26, 52, 45)); n = noise(w * SS, h * SS, [(6, .6), (30, .4)], 8); im = Image.composite(im, Image.fromarray(np.clip(np.array([26, 52, 45])[None, None] * (0.86 + 0.3 * n[..., None]), 0, 255).astype('u1')).convert('RGBA'), Image.new('L', im.size, 60)); d = ImageDraw.Draw(im); g = (222, 196, 122)
    d.rectangle([6 * SS, 6 * SS, (w - 6) * SS, (h - 6) * SS], outline=g, width=2 * SS); text(d, w / 2, 27, 'อัตราค่าห้องพัก', F('tb', 21), g, 'mm'); text(d, w / 2, 47, 'ROOM RATES', F('lb', 12), (232, 226, 206), 'mm'); y = 66
    for th, en, p in (('ห้องพัดลม', 'FAN ROOM', '350'), ('ห้องแอร์ เตียงคู่', 'AIR-CON, TWIN', '490'), ('ห้องแอร์ เตียงใหญ่', 'AIR-CON, DOUBLE', '490'), ('เตียงเสริม', 'EXTRA BED', '100')): text(d, 18, y, th, F('tb', 14.5), (232, 226, 206)); text(d, 18, y + 17, en, F('l', 10), (180, 186, 168)); text(d, w - 18, y + 12, p, F('lb', 22), g, 'rm'); y += 31
    text(d, w / 2, h - 15, 'บาท / คืน   BAHT A NIGHT', F('tb', 10.5), (232, 226, 206), 'mm'); return im


def directory(w, h):
    im = Image.new('RGBA', (w * SS, h * SS), (46, 38, 32)); d = ImageDraw.Draw(im); n = noise(w * SS, h * SS, [(3, .3), (160, .7)], 12); a = np.array([58, 44, 34], 'f4')[None, None] * (0.8 + 0.4 * n[..., None]); im = Image.fromarray(np.clip(a, 0, 255).astype('u1')).convert('RGBA'); d = ImageDraw.Draw(im); g = (218, 190, 120); d.rectangle([5 * SS, 5 * SS, (w - 5) * SS, (h - 5) * SS], outline=g, width=SS); y = 28
    for a_, b in (('5', '501 – 508'), ('4', '401 – 408'), ('3', '301 – 308'), ('2', '201 – 216'), ('1', '101 – 108')): text(d, 34, y, a_, F('lb', 27), g, 'mm'); text(d, 62, y, b, F('lb', 19), (226, 218, 198), 'lm'); y += 35; d.line([(16 * SS, (y - 17.5) * SS), ((w - 16) * SS, (y - 17.5) * SS)], fill=(120, 98, 66), width=SS)
    text(d, 34, y, 'G', F('lb', 27), g, 'mm'); text(d, 62, y - 7, 'แผนกต้อนรับ', F('tb', 14), (226, 218, 198), 'lm'); text(d, 62, y + 9, 'RECEPTION', F('lb', 10.5), (190, 180, 158), 'lm'); return im


def plate(w, h, bg, rows, seed, edge=None, worn=0.16):
    n = noise(w * SS, h * SS, [(4, .5), (17, .3), (60, .2)], seed); im = Image.fromarray(np.clip(np.array(bg, 'f4')[None, None] * (1 - worn / 2 + worn * n[..., None]), 0, 255).astype('u1')).convert('RGBA'); d = ImageDraw.Draw(im)
    if edge: d.rectangle([3 * SS, 3 * SS, (w - 3) * SS - 1, (h - 3) * SS - 1], outline=edge, width=SS)
    for y, s, f, col in rows: text(d, w / 2, y, s, f, col, 'mm')
    return im


def exting(w, h):
    im = plate(w, h, (176, 30, 26), [(h - 30, 'ถังดับเพลิง', F('tb', 19), (244, 236, 224)), (h - 13, 'FIRE EXTINGUISHER', F('lb', 9.6), (244, 236, 224))], 21, (238, 226, 214)); d = ImageDraw.Draw(im); s = SS; c = (246, 240, 230)
    d.rounded_rectangle([58 * s, 34 * s, 82 * s, 86 * s], 8 * s, fill=c); d.rectangle([64 * s, 24 * s, 76 * s, 36 * s], fill=c); d.polygon([(60 * s, 22 * s), (84 * s, 15 * s), (84 * s, 20 * s), (62 * s, 27 * s)], fill=c); d.arc([40 * s, 26 * s, 68 * s, 66 * s], 90, 280, fill=c, width=4 * s); d.polygon([(38 * s, 62 * s), (50 * s, 62 * s), (55 * s, 84 * s), (33 * s, 84 * s)], fill=c); return im


def floorno(w, h, n): return plate(w, h, (58, 44, 34), [(28, 'ชั้น', F('tb', 26), (218, 190, 120)), (86, n, F('lb', 82), (232, 222, 198)), (h - 17, 'FLOOR', F('lb', 12), (218, 190, 120))], 30 + ord(n), (190, 160, 100))


def escape(w, h):
    im = paper(w * SS, h * SS, (232, 230, 220), 41, 0.06); d = ImageDraw.Draw(im); s = SS; d.rectangle([0, 0, w * s, 24 * s], fill=(16, 110, 58)); text(d, w / 2, 12, 'แผนผังทางหนีไฟ   FIRE ESCAPE PLAN', F('tb', 10.4), (240, 246, 236), 'mm')
    x0, x1, y0, y1 = 16, w - 16, 42, 112; ink = (54, 54, 54); d.rectangle([x0 * s, y0 * s, x1 * s, y1 * s], outline=ink, width=2 * s); c0, c1 = 68, 86; d.line([(x0 * s, c0 * s), (x1 * s, c0 * s)], fill=ink, width=s); d.line([(x0 * s, c1 * s), (x1 * s, c1 * s)], fill=ink, width=s); ww = (x1 - x0 - 24) / 4
    for i in range(4):
        a = x0 + 12 + i * ww; d.line([(a * s, y0 * s), (a * s, c0 * s)], fill=ink, width=s); d.line([(a * s, c1 * s), (a * s, y1 * s)], fill=ink, width=s); text(d, a + ww / 2, 54, '0%d' % (i * 2 + 1), F('lb', 11), ink, 'mm'); text(d, a + ww / 2, 100, '0%d' % (i * 2 + 2), F('lb', 11), ink, 'mm')
    d.line([((x1 - 12) * s, y0 * s), ((x1 - 12) * s, y1 * s)], fill=ink, width=s); d.rectangle([(x0 - 9) * s, c0 * s, x0 * s, c1 * s], outline=ink, width=s); g = (16, 130, 66); d.line([((x0 + 20) * s, 77 * s), ((x1 - 24) * s, 77 * s)], fill=g, width=2 * s); d.polygon([((x1 - 24) * s, 71 * s), ((x1 - 24) * s, 83 * s), ((x1 - 12) * s, 77 * s)], fill=g)
    text(d, 16, 121, 'ทางหนีไฟอยู่สุดทางเดิน ห้ามใช้ลิฟต์', F('t', 9.6), ink); text(d, 16, 133, 'Fire stairs at the end of the corridor. Do not use the lift.', F('l', 7.4), ink); return im


def card(w, h):
    im = paper(w * SS, h * SS, (224, 222, 206), 44, 0.05); d = ImageDraw.Draw(im); d.rectangle([0, 0, w * SS, 26 * SS], fill=(122, 34, 30)); text(d, w / 2, 13, 'โรงแรมรุ่งเรือง', F('tb', 13), (240, 230, 206), 'mm'); y = 42
    for a, b in (('แผนกต้อนรับ', 'กด 0'), ('Reception', 'dial 0'), ('อาหารเช้า', '06.00'), ('Breakfast', '6 am'), ('คืนห้อง', '12.00'), ('Check-out', 'noon')): text(d, 9, y, a, F('t', 9.6), (54, 48, 42), 'lm'); text(d, w - 9, y, b, F('tb', 9.6), (54, 48, 42), 'rm'); y += 17
    return im


def board(w, h):
    """the desk's whiteboard: the group's van in the morning, in felt pen, over yesterday's half rubbed out"""
    n = noise(w * SS, h * SS, [(3, .5), (9, .5)], 51); im = Image.fromarray(np.clip(np.array([208, 210, 206], 'f4')[None, None] * (0.93 + 0.08 * n[..., None]), 0, 255).astype('u1')).convert('RGBA'); gh = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(gh); text(d, 60, 150, '09.00  305  208', F('to', 30), (60, 70, 120, 60)); gh = gh.filter(ImageFilter.GaussianBlur(3 * SS)); im.alpha_composite(gh)
    def pen(x, y, s, f, col, k=0.05):
        q = ImageDraw.Draw(im); X = x * SS
        for ch in (s if all(ord(c) < 128 for c in s) else [s]):
            L = Image.new('RGBA', (int(q.textlength(ch, font=f)) + 24 * SS, int(f.size * 1.9)), (0, 0, 0, 0)); ImageDraw.Draw(L).text((12 * SS, int(f.size * .45)), ch, font=f, fill=col); L = L.rotate((R.random() - .5) * 7, resample=Image.BICUBIC, center=(L.width / 2, L.height / 2)); im.alpha_composite(L, (int(X) - 12 * SS, int(y * SS - f.size * .45 + (R.random() - .5) * f.size * k * 2))); X += q.textlength(ch, font=f)
    blue, red = (30, 44, 110, 235), (168, 34, 30, 235); pen(22, 20, 'กรุ๊ปวัด 18 คน', F('to', 36), blue); pen(22, 78, 'TEMPLE GROUP  18', F('l', 32), blue); pen(22, 132, 'VAN', F('l', 60), red); pen(166, 132, '06.30', F('l', 66), red); q = ImageDraw.Draw(im); q.line([(160 * SS, 208 * SS), (330 * SS, 203 * SS)], fill=red, width=4 * SS); pen(22, 222, 'อาหารเช้า 05.45', F('to', 28), blue); return im


def book(w, h):
    """the register, open: two ruled pages, one line for each guest, the last ones tonight's"""
    im = paper(w * SS, h * SS, (222, 212, 186), 61); d = ImageDraw.Draw(im); s = SS; ln = (120, 140, 160)
    for y in range(30, h - 8, 11): d.line([(6 * s, y * s), ((w - 6) * s, y * s)], fill=ln, width=1)
    for x in (52, 96, 138, 160, 206, 250): d.line([(x * s, 14 * s), (x * s, (h - 8) * s)], fill=(176, 96, 84), width=1)
    r = np.random.default_rng(62)
    for page in (0, 1):
        for j in range(15 if page == 0 else 7):
            y = 30 + 11 * j - 2.5; x = 8 + page * 152
            for x0, x1 in ((x, x + 38), (x + 48, x + 82), (x + 92, x + 126)):
                p = [(x0 * s, y * s)]; q = x0
                while q < x1: q += 1.2 + r.random() * 1.6; p.append((q * s, (y - r.random() * 5.0) * s))
                d.line(p, fill=(34, 40, 96) if (j + page) % 4 else (40, 38, 40), width=max(1, s // 2 + 1))
    g = np.asarray(im, 'f4').copy(); xx = np.abs(np.arange(w * s) / s - w / 2); g[..., :3] *= (1 - 0.42 * np.exp(-xx / 7))[None, :, None]; return Image.fromarray(np.clip(g, 0, 255).astype('u1'), 'RGBA')


def news(w, h):
    im = paper(w * SS, h * SS, (206, 200, 184), 71, 0.12); d = ImageDraw.Draw(im); ink = (46, 44, 42); text(d, w / 2, 14, 'ข่าวเช้า', F('tb', 22), (140, 32, 28), 'mm'); text(d, 8, 32, 'น้ำลดแล้ว ถนนสายหลักเปิด', F('tb', 9.2), ink); im.paste(scene(76 * SS, 50 * SS, 'fall', 73).convert('L').convert('RGBA'), (8 * SS, 48 * SS)); d = ImageDraw.Draw(im); r = np.random.default_rng(74)
    for x0, x1, y0 in ((90, 132, 50), (8, 46, 106), (51, 89, 106), (94, 132, 106)):
        y = y0
        while y < h - 8: d.line([(x0 * SS, y * SS), ((x1 - (r.random() * 12 if r.random() < .2 else 0)) * SS, y * SS)], fill=(110, 106, 98), width=SS); y += 4
    return im


def leaflet(w, h, kind, th, en, seed, band):
    im = Image.new('RGBA', (w * SS, h * SS), band); im.paste(scene(w * SS, 92 * SS, kind, seed), (0, 22 * SS)); d = ImageDraw.Draw(im); text(d, w / 2, 11, th, F('tb', 11.5), (242, 236, 214), 'mm'); text(d, w / 2, 124, en, F('lb', 7.6), (242, 236, 214), 'mm'); text(d, w / 2, 137, 'ทุกวัน  DAILY', F('t', 7), (226, 220, 196), 'mm'); return im


def licence(w, h):
    im = paper(w * SS, h * SS, (230, 220, 190), 81); d = ImageDraw.Draw(im); s = SS
    for i, c in enumerate(((150, 116, 60), (190, 156, 96))): d.rectangle([(5 + 4 * i) * s, (5 + 4 * i) * s, (w - 5 - 4 * i) * s, (h - 5 - 4 * i) * s], outline=c, width=s)
    text(d, w / 2, 28, 'ใบอนุญาตประกอบธุรกิจโรงแรม', F('tb', 11.6), (70, 48, 30), 'mm'); text(d, w / 2, 44, 'HOTEL BUSINESS LICENCE', F('sb', 9.5), (90, 70, 48), 'mm'); text(d, w / 2, 70, 'โรงแรมรุ่งเรือง', F('tb', 17), (60, 44, 32), 'mm')
    for y in (92, 104, 116): d.line([(34 * s, y * s), ((w - 34 - (y - 92)) * s, y * s)], fill=(130, 116, 96), width=s)
    d.ellipse([(w - 56) * s, (h - 44) * s, (w - 24) * s, (h - 12) * s], fill=(170, 40, 34, 230)); d.ellipse([(w - 52) * s, (h - 40) * s, (w - 28) * s, (h - 16) * s], outline=(214, 150, 120), width=s); return im


def phones(w, h):
    im = paper(w * SS, h * SS, (236, 226, 150), 91); d = ImageDraw.Draw(im); y = 20; text(d, w / 2, y, 'เบอร์สำคัญ', F('tb', 15), (60, 44, 32), 'mm'); y += 24
    for a, b in (('ตำรวจ', '191'), ('รถพยาบาล', '1669'), ('ดับเพลิง', '199'), ('ตำรวจท่องเที่ยว', '1155'), ('ช่างลิฟต์', '081…'), ('แม่บ้าน', '12')): text(d, 10, y, a, F('t', 11.4), (50, 44, 38), 'lm'); text(d, w - 10, y, b, F('lb', 13), (140, 34, 28), 'rm'); y += 24
    return im


def nosmoke(w):
    im = Image.new('RGBA', (w * SS, w * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = SS; d.ellipse([2 * s, 2 * s, (w - 2) * s, (w - 2) * s], fill=(232, 228, 214)); d.rectangle([18 * s, 34 * s, 48 * s, 41 * s], fill=(40, 40, 40)); d.rectangle([50 * s, 34 * s, 55 * s, 41 * s], fill=(180, 60, 40)); d.arc([44 * s, 14 * s, 60 * s, 32 * s], 90, 260, fill=(90, 90, 90), width=2 * s); d.ellipse([5 * s, 5 * s, (w - 5) * s, (w - 5) * s], outline=(186, 34, 28), width=6 * s); a = w * .16; d.line([(a * s, a * s), ((w - a) * s, (w - a) * s)], fill=(186, 34, 28), width=6 * s); return im


def nodurian(w):
    """no fruit that smells: every small hotel of the south asks it of its guests"""
    im = Image.new('RGBA', (w * SS, w * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = SS; d.ellipse([2 * s, 2 * s, (w - 2) * s, (w - 2) * s], fill=(232, 228, 214)); P = []; n = 34
    for i in range(n * 2): a = i * math.pi / n; r = (1.0 if i % 2 else 0.84); P.append((w * s / 2 + math.cos(a) * r * 19 * s, w * s / 2 + 1.5 * s + math.sin(a) * r * 22 * s))
    d.polygon(P, fill=(120, 124, 52)); r = np.random.default_rng(77)
    for i in range(60): a, q = r.random() * 6.3, r.random() ** .5 * .8; x, y = w * s / 2 + math.cos(a) * q * 18 * s, w * s / 2 + 1.5 * s + math.sin(a) * q * 21 * s; d.polygon([(x - 2.2 * s, y + 1.6 * s), (x + 2.2 * s, y + 1.6 * s), (x, y - 2.4 * s)], fill=(156, 158, 78), outline=(84, 88, 34))
    d.rectangle([w * s / 2 - 2 * s, 9 * s, w * s / 2 + 2 * s, 17 * s], fill=(96, 66, 36)); d.ellipse([5 * s, 5 * s, (w - 5) * s, (w - 5) * s], outline=(186, 34, 28), width=6 * s); a = w * .16; d.line([(a * s, a * s), ((w - a) * s, (w - a) * s)], fill=(186, 34, 28), width=6 * s); return im


def keypad(w, h):
    im = Image.new('RGBA', (w * SS, h * SS), (176, 172, 160)); d = ImageDraw.Draw(im); s = SS
    for i, t in enumerate('123456789*0#'): x, y = 6 + (i % 3) * 18.4, 6 + (i // 3) * 18; d.rounded_rectangle([x * s, y * s, (x + 15) * s, (y + 14) * s], 3 * s, fill=(58, 56, 52)); text(d, x + 7.5, y + 7, t, F('lb', 10), (230, 226, 214), 'mm')
    return im


def tag(w, h, n):
    """a key's acrylic tag: its number the right way up, worn where thumbs take it"""
    im = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); text(d, w / 2, h * .52, n, F('lb', 21), (248, 244, 232), 'mm'); return im


def welcome(w, h):
    im = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); g = (226, 200, 130, 235); text(d, w / 2, h * .36, 'ยินดีต้อนรับ', F('tb', 58), g, 'mm'); text(d, w / 2, h * .80, 'WELCOME', F('sb', 30), g, 'mm'); a = np.asarray(im).copy(); n = noise(w * SS, h * SS, [(30, .5), (90, .5)], 99); a[..., 3] = (a[..., 3] * np.clip((n - 0.10) * 7, 0.25, 1)).astype('u1'); return Image.fromarray(a, 'RGBA')


def wear(w, h):
    """what thirty years leave on a painted wall: the line suitcases rub at knee height, the shine of hands, a few knocks (black, only its share says how much)"""
    y, x = np.mgrid[0:h * SS, 0:w * SS].astype('f4'); v = y / (h * SS); u = x / (w * SS); n = noise(w * SS, h * SS, [(5, .5), (23, .3), (90, .2)], 111); m = noise(w * SS, 8, [(3, .5), (11, .5)], 112)[3][None]
    a = np.exp(-((v - 0.46 - 0.02 * np.sin(u * 19)) / 0.13) ** 2) * (0.12 + 0.60 * m) * (0.25 + 1.0 * n) * 0.23; im = Image.fromarray(np.zeros((h * SS, w * SS), 'u1')); d = ImageDraw.Draw(im); r = np.random.default_rng(113)
    for i in range(70):
        X, Y = r.random() * w * SS, (0.46 + (r.random() - .5) * .34) * h * SS; L = (4 + r.random() ** 3 * 90) * SS; d.line([(X, Y), (X + L, Y + (r.random() - .5) * 5 * SS)], fill=int(60 + r.random() * 130), width=int(1 + r.random() * 1.6 * SS))
    k = np.asarray(im.filter(ImageFilter.GaussianBlur(0.7 * SS)), 'f4') / 255; a = np.clip(a + k * 0.40, 0, 0.5) * np.clip(np.minimum(u, 1 - u) * 14, 0, 1) * np.clip(np.minimum(v, 1 - v) * 9, 0, 1); out = np.zeros((h * SS, w * SS, 4), 'u1'); out[..., 0:3] = (44, 34, 26); out[..., 3] = (a * 255).astype('u1'); return Image.fromarray(out, 'RGBA')


def stain(w):
    """a leak's mark on a ceiling tile: a brown tide line, and another inside it, the middle paler"""
    y, x = np.mgrid[0:w * SS, 0:w * SS].astype('f4') / (w * SS) - 0.5; a = np.arctan2(y, x); n = noise(w * SS, w * SS, [(4, .6), (13, .4)], 121); r = np.hypot(x * 1.1, y) + 0.05 * np.sin(a * 3 + 1) + 0.10 * (n - 0.5); k = np.exp(-((r - 0.33) / np.where(r > 0.33, 0.012, 0.050)) ** 2) * 0.30 * (0.55 + 0.9 * n) + np.exp(-((r - 0.21) / np.where(r > 0.21, 0.012, 0.045)) ** 2) * 0.13 + np.clip((0.33 - r) / 0.10, 0, 1) * 0.15 * (0.5 + 1.0 * n)
    k *= np.clip((0.47 - np.maximum(np.abs(x), np.abs(y))) * 14, 0, 1); o = np.zeros((w * SS, w * SS, 4), 'u1'); o[..., :3] = (120, 88, 50); o[..., 3] = (np.clip(k, 0, 1) * 150).astype('u1'); return Image.fromarray(o, 'RGBA')


def crack(w, h):
    """a hairline that climbs from a door's corner, with its two branches, and the filler somebody put in it"""
    im = Image.new('L', (w * SS, h * SS), 0); d = ImageDraw.Draw(im); r = np.random.default_rng(122)
    def go(x, y, a, L, k):
        while L > 0: q = 3 + r.random() * 6; a2 = a + (r.random() - .5) * 1.3; X, Y = x + math.cos(a2) * q, y + math.sin(a2) * q; d.line([(x * SS, y * SS), (X * SS, Y * SS)], fill=int(210 * k), width=max(1, int(1.5 * SS * k * (0.4 + L / 260)))); x, y = X, Y; L -= q; yield x, y, L
    P = list(go(w * .10, h - 4, -1.15, 250, 1.0)); [None for q in (0.35, 0.62) for _ in go(P[int(len(P) * q)][0], P[int(len(P) * q)][1], -0.5 if q < .5 else -2.2, 70, 0.6)]
    im = im.filter(ImageFilter.GaussianBlur(0.55 * SS)); n = noise(im.size[0], im.size[1], [(5, .6), (19, .4)], 125); im = Image.fromarray((np.asarray(im, 'f4') * np.clip(0.18 + 1.1 * n, 0, 0.86)).astype('u1')); o = Image.new('RGBA', im.size, (74, 60, 46, 0)); o.putalpha(im); return o


def drip(w, h):
    """rust and dirt run down a wall from a thing that is screwed to it"""
    y, x = np.mgrid[0:h * SS, 0:w * SS].astype('f4'); u = x / (w * SS); v = y / (h * SS); n = noise(w * SS, 6, [(6, .5), (17, .5)], 123)[2][None]; a = np.clip((n - 0.36) * 2.4, 0, 1) * np.clip(1 - v * (0.8 + 1.5 * (1 - n)), 0, 1) * np.clip(np.minimum(u, 1 - u) * 6, 0, 1) * np.clip(v * 40, 0, 1) * 0.55; o = np.zeros((h * SS, w * SS, 4), 'u1'); o[..., :3] = (74, 48, 28); o[..., 3] = (a * 255).astype('u1'); return Image.fromarray(o, 'RGBA')


def grime(w):
    """what hands leave round a switch, a handle, a call button"""
    y, x = np.mgrid[0:w * SS, 0:w * SS].astype('f4') / (w * SS) - 0.5; n = noise(w * SS, w * SS, [(5, .5), (19, .5)], 124); k = np.exp(-(np.hypot(x, y * 0.9) / 0.20) ** 2) * (0.25 + 0.7 * n) * np.clip((0.49 - np.hypot(x, y)) * 9, 0, 1); o = np.zeros((w * SS, w * SS, 4), 'u1'); o[..., :3] = (58, 46, 36); o[..., 3] = (np.clip(k, 0, 1) * 120).astype('u1'); return Image.fromarray(o, 'RGBA')


def braid(w, h):
    """the gold band sewn along a shrine cloth's hem: lozenges between two cords"""
    y, x = np.mgrid[0:h * SS, 0:w * SS].astype('f4') / SS; q = np.abs(((x / 13) % 1) - 0.5) * 2 + np.abs(y / h - 0.5) * 3.0; k = 0.45 + 0.55 * np.clip(1.25 - np.abs(q - 0.95) * 3.2, 0, 1) + 0.25 * (q < 0.42); cord = (np.abs(y - 2.2) < 1.5) | (np.abs(y - h + 2.2) < 1.5); k = np.where(cord, 0.72 + 0.28 * np.sin(x * 2.4), k) * (0.86 + 0.2 * noise(w * SS, h * SS, [(40, 1)], 125)); a = np.clip(np.array([206, 158, 70], 'f4')[None, None] * k[..., None], 0, 255).astype('u1'); return Image.fromarray(a).convert('RGBA')


def clock(w):
    im = Image.new('RGBA', (w * SS, w * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = SS; c = w / 2; d.ellipse([s, s, (w - 1) * s, (w - 1) * s], fill=(226, 220, 202)); ink = (40, 36, 34)
    for i in range(60): a = i / 60 * 2 * math.pi; r0 = c - (9 if i % 5 == 0 else 6); d.line([((c + r0 * math.sin(a)) * s, (c - r0 * math.cos(a)) * s), ((c + (c - 3) * math.sin(a)) * s, (c - (c - 3) * math.cos(a)) * s)], fill=ink, width=2 * s if i % 5 == 0 else s)
    for i in range(1, 13): a = i / 12 * 2 * math.pi; text(d, c + (c - 18) * math.sin(a), c - (c - 18) * math.cos(a), str(i), F('lb', 14), ink, 'mm')
    return im


cell('dial', 710, 446, 118, 118, clock(118))
cell('stain', 1144, 704, 150, 150, stain(150)); cell('crack', 1298, 704, 110, 216, crack(110, 216)); cell('runs', 1412, 704, 50, 216, drip(50, 216)); cell('grime', 1466, 704, 64, 64, grime(64)); cell('braid', 1144, 930, 380, 26, braid(380, 26))
cell('cal', 0, 0, 200, 292, calendar(200, 292)); cell('notice', 204, 0, 200, 292, notice(200, 292)); cell('rates', 408, 0, 280, 214, rates(280, 214)); cell('dir', 692, 0, 190, 238, directory(190, 238))
cell('staff', 408, 218, 176, 66, plate(176, 66, (206, 198, 178), [(23, 'เฉพาะพนักงาน', F('tb', 22), (122, 30, 26)), (49, 'STAFF ONLY', F('lb', 15), (52, 46, 40))], 15, (122, 30, 26)))
cell('nolift', 886, 0, 168, 84, plate(168, 84, (198, 34, 28), [(24, 'ห้ามใช้ลิฟต์', F('tb', 22), (246, 240, 226)), (46, 'ขณะเกิดเพลิงไหม้', F('tb', 14), (246, 240, 226)), (68, 'DO NOT USE IN A FIRE', F('lb', 11), (246, 240, 226))], 17, (246, 236, 220)))
cell('ext', 886, 88, 140, 140, exting(140, 140)); cell('f3', 1058, 0, 126, 154, floorno(126, 154, '3')); cell('f5', 1188, 0, 126, 154, floorno(126, 154, '5')); cell('esc', 1058, 158, 208, 147, escape(208, 147)); cell('card', 1318, 0, 104, 146, card(104, 146))
cell('board', 0, 296, 400, 270, board(400, 270)); cell('book', 404, 296, 300, 206, book(300, 206)); cell('news', 708, 242, 140, 200, news(140, 200)); cell('lic', 852, 242, 202, 146, licence(202, 146)); cell('phones', 1270, 158, 140, 196, phones(140, 196))
cell('sea', 0, 570, 330, 236, aged(scene(330 * SS, 236 * SS, 'sea', 131), 161)); cell('street', 334, 570, 330, 236, oldphoto(330 * SS, 236 * SS))      # (the fields with their palms were plainly a computer's: an old photograph of the street hangs there)
for i, (k, th, en, b) in enumerate((('sea', 'หมู่เกาะ', 'ISLAND BOATS', (30, 74, 96)), ('fall', 'น้ำตก', 'WATERFALL', (30, 78, 48)), ('temple', 'วัดบนเขา', 'HILL TEMPLE', (126, 62, 30)), ('rice', 'หมู่บ้าน', 'VILLAGE TOUR', (108, 88, 34)))): cell('leaf%d' % i, 852 + i * 72, 392, 70, 148, leaflet(70, 148, k, th, en, 170 + i, b))
cell('nosmoke', 1414, 158, 72, 72, nosmoke(72)); cell('pad', 1414, 234, 62, 80, keypad(62, 80)); cell('ring', 588, 218, 96, 66, plate(96, 66, (222, 214, 192), [(24, 'กรุณากดกริ่ง', F('tb', 13.4), (60, 48, 38)), (46, 'PLEASE RING', F('lb', 11), (122, 30, 26))], 19, (150, 126, 90)))
for r in range(6):
    for c in range(8): n = ['501', '401', '301', '201', '209', '101'][r]; cell('k' + str(int(n) + c), 1144 + c * 48, 392 + r * 50, 46, 48, tag(46, 48, str(int(n) + c)))
cell('push', 680, 728, 104, 52, plate(104, 52, (126, 26, 24), [(18, 'ผลัก', F('tb', 21), (240, 232, 214)), (39, 'PUSH', F('lb', 13), (240, 232, 214))], 25, (226, 206, 180))); cell('pull', 790, 728, 104, 52, plate(104, 52, (28, 58, 96), [(18, 'ดึง', F('tb', 21), (240, 232, 214)), (39, 'PULL', F('lb', 13), (240, 232, 214))], 26, (206, 206, 200))); cell('nodurian', 900, 726, 72, 72, nodurian(72))
cell('welcome', 668, 570, 464, 150, welcome(464, 150)); cell('wear', 0, 810, 1140, 212, wear(1140, 212))

out = sheet.resize((W, H), Image.LANCZOS)
if '--png' in sys.argv: bg = Image.new('RGBA', out.size, (90, 110, 130, 255)); bg.alpha_composite(out); bg.convert('RGB').save(sys.argv[sys.argv.index('--png') + 1])
f = os.path.join(ROOT, 'assets', 'w53signs.webp'); out.save(f + '.new', 'WEBP', quality=84, method=6, exact=False); os.replace(f + '.new', f); json.dump(CELLS, open(os.path.join(HERE, 'cells.json'), 'w'), separators=(',', ':')); print(f, os.path.getsize(f), 'bytes', len(CELLS), 'cells')
