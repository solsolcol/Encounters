# THE EDGES OF A SHEET'S CELLS LAID FOR ALL OF THEM AT ONCE (25 Dec 2026, the older chapters' wait): e4c1 and e4c2 draw their shops' stock on one canvas and stretch every cell's own edge outward by drawing the canvas onto itself, four times a cell. Each time the browser first copies the whole sheet:
# 0.9 s of a quick chip's time in e4c1, 3.6 of a phone's, before its first picture. Here the tops and bottoms are taken from one copy, then the sides from a second: the same points to the last (tools/probes/canvasprint.mjs). python3 -I older4.py <tree/>
import sys
R = sys.argv[1]; rd = lambda p: open(R + p, encoding='utf-8').read()
def wr(p, s): open(R + p, 'w', encoding='utf-8').write(s); print(p)
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:110]); return s.replace(a, b)
OLD = "      x.drawImage(c, X, Y, w, 1, X, Y - G, w, G); x.drawImage(c, X, Y + h - 1, w, 1, X, Y + h, w, G);\n      x.drawImage(c, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(c, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G);\n"
NEW = "      E.push([X, Y, w, h]);\n"
END = "    return { tex: done(THREE, c, false), cells };\n"
LAY = """    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
"""
HS, HM = "S = 2048, G = 10, [c, x] = sized(cnv, S, S), r = rng(5351), cells = {};", "S = 1024, G = 8, [c, x] = sized(cnv, S, S), r = rng(6151), cells = {};"
p = 'masters/up/e4c1/parts/world_paint_films.js'; s = rd(p)
s = rep(s, OLD, NEW, 2); s = rep(s, HS, HS[:-1] + ', E = [];'); s = rep(s, HM, HM[:-1] + ', E = [];'); s = rep(s, END, LAY + END, 2); wr(p, s)
# (chapter 2 takes the mall's sheet from chapter 1's kept copy: the same three words among its edits)
t = rd('src/chapters/e4/e4c2.js'); TAIL = "X += 18; } } }\n    });\n"
for a in (OLD, HM, TAIL + END): assert t.count(a) == 1, a[:80]
p = 'masters/v25.0/assemble.py'; s = rd(p); assert s.count('\nEDITS = [\n') == 1; Q = chr(34) * 3
rows = ''.join("    (r%s%s%s, r%s%s%s),\n" % (Q, a, Q, Q, b, Q) for a, b in ((HM, HM[:-1] + ', E = [];'), (OLD, NEW), (TAIL + END, TAIL + LAY + END)))
wr(p, s.replace('\nEDITS = [\n', "\nEDITS = [\n    # (25 Dec 2026, the older chapters' wait) THE MALL'S SHEET: its cells' edges laid for all of them at once, not the whole sheet copied four times a cell: the same points to the last\n" + rows))
