# lights and small mends for the door's pictures (after door2.py)
import sys
C=sys.argv[1]+'/masters/v31.0/parts/'
def edit(f,ps):
    s=open(C+f,encoding='utf-8').read()
    for a,b in ps:
        n=s.count(a); assert n==1,(f,n,a[:100]); s=s.replace(a,b)
    open(C+f,'w',encoding='utf-8').write(s); print(f,len(ps))
edit('z_shots.js',[("    /* his own breath's light on his face, as it leaves it */","""    /* the town's light through 508's curtains, faint, on whoever looks in out of the corridor: his face darker than the wall behind him, a light in his eyes (LOOKIN); and when he knows what he is looking at (LOOKIN2) */
    for (const [n, k] of [['LOOKIN', 1], ['LOOKIN2', 1.7]]) L[n] = of('DARK508', { hemi: [0xa4b0cc, 0x181820, 0.15 + 0.03 * k], key: [0xc4d2f0, 0.42 * k, 1.5, 0.55, 0.85], fill: [0x4a5468, 0.05] });
    /* the corridor's tubes, come back, on his friend's face as he bends to him with his back to the door */
    L.DIM5D = Object.assign({}, mix(OUT, PRESETS.HALL, 0.42), { key: [0xe8f0ff, 0.86, -0.95, 1.25, 0.95] });
    /* his own breath's light on his face, as it leaves it */""")])
edit('c_yfilm.js',[("else { if (SV.g) SV.g.visible = false; if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } }\n        EDGE.film = true;",
 "else { if (SV.g) SV.g.visible = false; if (kit && kit.vision) { const q = kit.vision(); if (q && t >= T.strike && t < T.strike + 0.5) kit.vision({ r: 0 }); else if (q && q.held) kit.vision(null); } }      // (his sight is shut on the cut: from inside the room nobody looks through it)\n        EDGE.film = true;")])
