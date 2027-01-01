#!/usr/bin/env python3
"""tools/signfonts.py [--check] · THE LETTERS OF EVERY SIGN, CARRIED BY THE GAME ITSELF (31 Dec 2026, Chad's R389, with the sign over the black ajahn's gate ringed, its Thai a row of empty boxes: "Also whats all these squares for"). A sign's words are drawn into its picture by the browser, and a device that has no Thai or no Chinese typeface drew a box for every letter.
Every Thai, Chinese and Tamil letter the game writes is found in its source, cut out of Noto Sans Thai, Noto Sans SC and Noto Serif SC (Google; SIL Open Font License 1.1: free to carry, credited on the credits page), and kept in src/signs/letters.mjs; src/signs/index.mjs hands them to every picture before a world is built.
  /home/user/mpenv/bin/python tools/signfonts.py      cut them again (after a sign has got a new word)          python3 tools/signfonts.py --check      every letter a sign needs is there: run by the build"""
import sys, os, re, glob, json, base64, io
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; OUT = R + 'src/signs/letters.mjs'; REF = '/home/user/ref/fonts/'
def used():
    s = ''.join(open(f, encoding='utf-8').read() for f in glob.glob(R + 'src/chapters/*.js') + glob.glob(R + 'src/chapters/*/*.js') + glob.glob(R + 'src/props/*') + glob.glob(R + 'src/*.js') if os.path.isfile(f)); return {c for c in s if 0x0E00 <= ord(c) <= 0x0E7F or 0x0B80 <= ord(c) <= 0x0BFF or 0x3000 <= ord(c) <= 0x9FFF or 0xF900 <= ord(c) <= 0xFAFF or 0xFF00 <= ord(c) <= 0xFFEF}
def held(): m = re.search(r"HOLDS = '([^']*)'", open(OUT, encoding='utf-8').read()); return set(m.group(1))
if '--check' in sys.argv:
    miss = sorted(used() - held()); print('signfonts: ' + ('NOT CARRIED, a box on a device without them: ' + ''.join(miss) if miss else 'every letter of every sign is carried (%d)' % len(held()))); sys.exit(1 if miss else 0)
from fontTools.ttLib import TTFont; from fontTools import subset; from fontTools.varLib.instancer import instantiateVariableFont
U = used(); thai = ''.join(map(chr, list(range(0x0E01, 0x0E3B)) + list(range(0x0E3F, 0x0E5C)))); han = ''.join(sorted(c for c in U if ord(c) >= 0x3000)); assert not any(0x0B80 <= ord(c) <= 0x0BFF for c in U), 'a Tamil letter: add its typeface'
def cut(f, axes, text):
    t = instantiateVariableFont(TTFont(f), axes); o = subset.Options(); o.layout_features = ['*']; o.flavor = 'woff2'; o.hinting = False; o.desubroutinize = True; o.name_IDs = [0, 1, 2, 13, 14]; o.notdef_outline = False; s = subset.Subsetter(o); s.populate(text=text); s.subset(t); t.flavor = 'woff2'; b = io.BytesIO(); t.save(b); return b.getvalue()
P = dict(THAI=cut(REF + 'notosansthai-NotoSansThai.ttf', dict(wght=650, wdth=100), thai), HAN=cut('/home/user/gm/fonts/NotoSansSC.ttf', dict(wght=640), han), HANSERIF=cut(REF + 'notoserifsc-NotoSerifSC.ttf', dict(wght=700), han))
open(OUT, 'w', encoding='utf-8').write("/* made by tools/signfonts.py: Noto Sans Thai, Noto Sans SC, Noto Serif SC (Google, SIL Open Font License 1.1), only the letters the game's signs use */\nexport const HOLDS = '" + ''.join(sorted(set(thai) | set(han))) + "';\n" + ''.join('export const %s = "%s";\n' % (k, base64.b64encode(v).decode()) for k, v in P.items())); print({k: len(v) for k, v in P.items()}, 'bytes', os.path.getsize(OUT))
