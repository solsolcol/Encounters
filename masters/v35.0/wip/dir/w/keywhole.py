# A PICTURE'S OWN LAMP (`key`) FALLS ON PEOPLE WHOLE: it is the lamp he carries stood somewhere else for one picture, and a place that lets a tenth of HIS torch fall on people in a film (road, hill: torch .1) took nine tenths of the director's light with it (28 Dec 2026, DIR; for LENS (over.mjs) and ROAD (index.mjs))
import os,sys
T=sys.argv[1]+'/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('src/films/over.mjs',[
 ("l.distance = 0; if (key.color != null) l.color.setHex(key.color);","l.distance = 0; l.userData.stood = true; if (key.color != null) l.color.setHex(key.color);"),
 ("l.distance = e; l.color.setHex(h); }","l.distance = e; l.color.setHex(h); l.userData.stood = false; }"),
])
edit('src/light/index.mjs',[
 ("cut: L.distance, decay: L.decay, dir: null };","cut: L.distance, decay: L.decay, dir: null, stood: !!L.userData.stood };"),
 ("one(l, s * (1 - q) * k * (R.torch + (R.glare - R.torch) * S.play), l.c, false);","one(l, s * (1 - q) * k * (l.stood ? 1 : R.torch + (R.glare - R.torch) * S.play), l.c, false);      // (`stood`: a picture's own lamp, src/films `key`: no torch in a hand, and counted whole)\n       "),
])
