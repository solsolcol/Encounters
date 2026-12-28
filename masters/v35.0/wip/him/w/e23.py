import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/mix.mjs',[
 ("if (a > l.t - 0.5 && a < l.t + 0.05) return l.t + 0.05 - a; return 0; };","if (a > l.t - 0.5 && a < l.t + 0.05) return l.t + 0.05 - a; if (q.awake) { let b = a; for (let i = 0; i < 3; i++) { const w = q.awake.find(w => w[2] && b > w[0] - 0.3 && b < w[1]); if (!w) break; b = w[1] + 0.02; } return b - a; } return 0; };      // (a third value on such a moment: a blink that would fall in it comes when it is over, and is not left out)"),
])
ed('masters/v32.0/parts/c_zzahim.js',[
 ("      awake: { open: (T) => [[T.zv54o2 - 0.5, T.zv54o2 + 1.7], [T.zv54o3 - 0.6, T.zv54o3 + 1.3], [T.zv54o4 - 0.2, T.zv54o4 + 1.4]] },\n","      awake: Object.fromEntries(['open', 'fence', 'turn', 'A', 'B', 'C', 'D'].map(n => [n, himAwake54(n)])),\n"),
 ("    /* (at his altar in all four mornings","""    /* (HIS EYES ARE OPEN AS A PICTURE BEGINS AND AS IT ENDS: a reader of the opening, of the first second of his face as he makes up his mind: "prayer or blink?". No blink of his within half a second of a cut of the film's list of pictures, z_shots.js: it comes when that is over. None at all while it falls to him and he makes up his mind, nor while he tells them how it is to be) */
    const himAwake54 = (name) => (T) => { const D = LIFE54[name === 'open' ? 'intro' : /^[A-D]$/.test(name) ? 'end' + name : name], W = ((D && D.shots) || []).filter(c => Number.isFinite(c.t)).map(c => [c.t - 0.55, c.t + 0.6, 1]); return name !== 'open' ? W : [[T.js54o4 - 0.2, T.zv54o3 + 1.5], [T.zv54o4 - 0.05, T.ds54o2 - 0.4], [T.zv54o2 - 0.5, T.zv54o2 + 1.7], ...W]; };
    /* (at his altar in all four mornings"""),
 ("[T.ly54o3 + 3.7, T.js54o4, 'ryan'], [T.js54o4, T.zv54o3 - 0.1, 'jason'],","[T.ly54o3 + 3.7, T.js54o4 - 0.1, 'ryan'], [T.js54o4 - 0.1, T.js54o4 + 1.75, 'down:ryan'], [T.js54o4 + 1.75, T.zv54o3 - 0.1, 'jason'],"),
])
