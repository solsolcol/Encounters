import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
# the light in an eye: nobody's in this chapter had any (`glint` was never said); placed for the lens that takes the picture
ed('masters/v32.0/parts/c_zzface.js',[
 ("seg: F1.film + ':' + (F1.seg || 0) + (HIM54 ? ':' + HIM54.pic(film54 ? film54.t : 0) : ''), shot:", "seg: F1.film + ':' + (F1.seg || 0), shot:"),
 ("awake: (film, who, T) => who === 'zavier' ?", "/* (a soft point of light in every eye, as the finale's: nobody here had one, and Master Zavier's eyes were read as black holes, shut or blank) */ glint: () => 1, awake: (film, who, T) => who === 'zavier' ?"),
])
ed('src/people/himself.mjs',[
 ("seg: film ? film.name + ':' + (K.shot ? K.shot() : 0) + ':' + pic() : null, shot: null,", "seg: film ? film.name + ':' + (K.shot ? K.shot() : 0) : null, shot: null,"),
])
ed('src/people/him.mjs',[
 ("Math.hypot(a[0] - e[0], a[2] - e[2]) > 0.05) return;", "Math.hypot(a[0] - e[0], a[2] - e[2]) > 0.2) return;"),
])
