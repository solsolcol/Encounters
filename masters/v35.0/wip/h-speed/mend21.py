# mend21.py <folder>/ : and one let go since is taken up again
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("      const bmp = await e.p; if (bmp.width > 0) { PICS.twice++; return bmp; } } } catch { /* (could not be compared: decoded as ever) */ }\n",
 "      const bmp = await e.p; PICS.twice++; if (bmp.width > 0) return bmp;\n      const was = PICS.rec.get(bmp), now = await (e.p = fresh()); PICS.rec.get(now).first = was; return now; } } catch { /* (could not be compared: decoded as ever) */ }\n"),
("Only the pictures of one size and kind are ever compared, and only while the first one's picture is still open: one let go since (above) is decoded as ever.",
 "Only pictures of one size and kind are ever compared. Where the first one's picture has been let go since (above), this one is decoded and handed to it: its Source has a picture again, and is let go again after the next warm."),
("const rec = PICS.rec.get(t.image); if (!rec.src || rec.src.data !== t.image) rec.src = t.source; else if",
 "const rec = PICS.rec.get(t.image), S1 = rec.first && rec.first.src; if (S1 && PICS.freed.has(S1) && !PICS.again.has(S1)) { PICS.redoing = true; try { S1.data = t.image; } finally { PICS.redoing = false; } PICS.freed.delete(S1); rec.src = S1; }\n      if (!rec.src || rec.src.data !== t.image) rec.src = t.source; else if"),
])
