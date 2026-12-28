import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[("F.far = smo(c01((420 - F.hp) / 160));","F.far = smo(c01((560 - F.hp) / 200));"),("under 420 points of head, all of it under 260:","under 560 points of head, all of it under 360:"),("From 420 up his shut lid","From 560 up his shut lid")])
ed('masters/v31.0/parts/c_zzahim.js',[("      faces: ctx.faces && DATA.assets.includes('p53faces') ?","""      /* what his face does on its own (R291's readers, 28 Dec 2026). THE SPIRIT HOUSE: his eyes go down before his head does, and stay shut while it is down ("he bows staring into the lens, white lamps in his pupils: possessed, not praying") */
      deeds: { open: () => [{ t: 6.36, to: 11.15, a: 0.62, b: 0.75, v: { eyeBlinkLeft: 0.95, eyeBlinkRight: 0.95 } }] },
      faces: ctx.faces && DATA.assets.includes('p53faces') ?""")])
