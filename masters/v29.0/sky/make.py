#!/usr/bin/env python3
"""v29.0 · THE OPENING'S SKY (R58 of docs/V29.0-E5C1-PLAN.md, 1 Dec 2026: "improve the sky above the shophouse in the
opening cutscene, maybe have some clouds and a sunset look in the sky box").

SOURCE  Poly Haven, "Table Mountain 2 (Pure Sky)" by Greg Zaal (original) and Jarod Guest (sky edits), CC0:
        https://polyhaven.com/a/table_mountain_2_puresky
        https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/table_mountain_2_puresky_4k.hdr (19,096,506 bytes,
        sha1 ec37379642369ceca3a3ea30d5269b81b58f05cf), kept at masters/v29.0/src/sky/ (git ignores it; fetch it again
        from that address). Picked of ten pure skies of its sunrise-sunset kind, each graded two stops down and looked at
        whole: the one with big clouds near a low sun and a deep sky above them.
GRADE   its upper half (4096 x 1024: the zenith on the first row, the horizon on the last), 2.3 stops down; the sun's core
        held at 2.5 (a disc with its lens star would read as day); an orange laid round the sun (an angle's falloff of 0.75
        rad, strongest low), a rose-orange band along the whole horizon (14 degrees), the upper sky leant toward blue-violet,
        ACES filmic, saturation 1.22, sRGB; JPEG quality 90. (Build 11's first grade, two stops down with a yellow round the
        sun, read olive-yellow in the street's first shots, the sun's disc over the roofs: photographed)
        python3 -I masters/v29.0/sky/make.py            # writes assets/w51sky.jpg
"""
import os, sys, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from rgbe import read_hdr
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'masters/v29.0/src/sky/table_mountain_2_puresky_4k.hdr')
OUT = os.path.join(ROOT, 'assets/w51sky.jpg')
EV, WARM, SAT, CORE = -2.3, 1.0, 1.22, 2.5


def aces(x):
    p, b, c, d, e = 2.51, 0.03, 2.43, 0.59, 0.14
    return np.clip((x * (p * x + b)) / (x * (c * x + d) + e), 0, 1)


a = read_hdr(SRC); H, W = a.shape[:2]; a = a[: H // 2].astype(np.float32); h = a.shape[0]
lum = a @ np.array([0.2126, 0.7152, 0.0722], np.float32)
sy, sx = np.unravel_index(np.argmax(lum), lum.shape)
print('the sun at u %.4f, v %.4f of the upper half' % (sx / W, sy / h))
el = (1 - (np.arange(h) + 0.5) / h) * (np.pi / 2); az = (np.arange(W) + 0.5) / W * 2 * np.pi
E, A = np.meshgrid(el, az, indexing='ij')
cosd = np.sin(E) * np.sin(el[sy]) + np.cos(E) * np.cos(el[sy]) * np.cos(A - az[sx])
ang = np.arccos(np.clip(cosd, -1, 1))
a = np.minimum(a * (2.0 ** EV), CORE)
wsun = np.exp(-ang / 0.75) * (1 - E / (np.pi / 2)) ** 1.2
whor = np.exp(-E / np.radians(14))
whigh = np.clip((E - np.radians(35)) / np.radians(40), 0, 1)            # the upper sky, toward its deep blue-violet
tint = np.stack([1 + WARM * (0.85 * wsun + 0.40 * whor) - 0.06 * whigh, 1 + WARM * (0.04 * wsun - 0.08 * whor) - 0.06 * whigh, 1 - WARM * (0.50 * wsun + 0.18 * whor) + 0.10 * whigh], -1)
t = aces(a * tint)
L = (t @ np.array([0.2126, 0.7152, 0.0722], np.float32))[..., None]
t = np.clip(L + (t - L) * SAT, 0, 1) ** (1 / 2.2)
Image.fromarray((t * 255 + 0.5).astype(np.uint8)).save(OUT, quality=90, optimize=True)
print(OUT, os.path.getsize(OUT), 'bytes')
