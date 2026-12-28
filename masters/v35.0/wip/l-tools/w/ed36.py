import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.js',[
 ("if (box.min.y < y + 0.5 && box.max.y > y + 1.15 && nigh(", "if (C.from && box.clone().expandByScalar(0.25).containsPoint(K.V(p.group.position.x, Math.min(box.max.y, Math.max(box.min.y, y + 0.9)), p.group.position.z))) continue; if (box.min.y < y + 0.5 && box.max.y > y + 1.15 && nigh("),
 ("t0 = t; base = [g().position.x, g().position.z, g().rotation.y]; }", "t0 = t; base = [g().position.x, g().position.z, g().rotation.y, C.from && window.__play.seg]; }"),
 ("n = Math.round(u / dt); if (!on(P)) return;", "n = Math.round(u / dt); if (C.from && u < 1.6 && /^(glide|pace)$/.test(kind) && (!on(P) || window.__play.seg !== base[3])) { P = null; C.planted = false; return; } if (!on(P)) return;      /* (the shot was cut before a second had gone by: put on again in the next) */\n       "),
])
