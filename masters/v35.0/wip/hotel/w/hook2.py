import sys
p='masters/v31.0/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:140]))
    s=s.replace(a,b)
r("for (const k of Object.keys(PIC)) mFacades[k] = facadeMat(k, { cut: true, k: 0.66 });","for (const k of Object.keys(PIC)) { mFacades[k] = facadeMat(k, { cut: true, k: 0.66 }); faceHook(mFacades[k], 0.66, k); }      // (v35.0: at the hour, and from where the lens stands: b_worlds_street.js)")
r("      photoZ(facadeMat('w53fhotel', { k: 0.7 }), Z + 2.612, X - 5.1, X + 5.1, 3.4, FH, 1);\n","      hotelFace(X, Z + 2.612, 3.4, FH);                                // (v35.0: the same picture in relief, its windows set back, its machines standing out, the fifth floor's one lit window its own: b_worlds_street.js)\n")
r("      place('dog', 'e4dog', X + 2.1, 0, Z + 4.4, 2.2, { parent: gL, h: 0.32 });\n","      dog53(X, Z);                                                     // (v35.0: he had been drawn six floors tall behind the hotel: b_worlds_street.js)\n")
r("      place('spirit', WK.spirit, X + 3.4, 0, Z + 3.9, 0, { parent: gL });\n","      place('spirit', WK.spirit, X + 3.4, 0, Z + 3.9, 0, { parent: gL }); petals53(things.spirit);      // (v35.0: its marigolds petal by petal, for a lens that stands near it)\n")
r("""        flush(gL); }
    }

    /* ================================================================ THE LOOKS of the world""","""        flush(gL); }
      roadBits(X, GY_ROAD); lampsBack(LB, X, Z); almsSet(); flush(gL);      // (v35.0: the road's patches and covers; the hall's lamps in its glass; the monks and the one open shutter of the first light)
    }

    /* ================================================================ THE LOOKS of the world""")
r("if (things.deskFan) things.deskFan.rotation.z = t * 23; }","if (things.deskFan) things.deskFan.rotation.z = t * 23; ALMS53.t = t; }")
open(p,'w',encoding='utf-8').write(s); print('hooked 2')
