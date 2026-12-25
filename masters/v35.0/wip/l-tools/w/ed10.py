import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.js',[
 ("    const solidFor = (p) => {", "    const nigh = (x, z) => !C.near || Math.hypot(x - window.__play.lens[0], z - window.__play.lens[2]) < C.near - 2;      // (where the check reads at all)\n    const solidFor = (p) => {"),
 ("if (box.min.y < y + 0.5 && box.max.y > y + 1.15) return box.clone(); }", "if (box.min.y < y + 0.5 && box.max.y > y + 1.15 && nigh((box.min.x + box.max.x) / 2, (box.min.z + box.max.z) / 2)) return box.clone(); }"),
 ("find(q => q && q.piv && Math.abs(q.piv.getWorldPosition(K.V()).y - p.group.position.y) < 0.7);", "find(q => { const w = q && q.piv && q.piv.getWorldPosition(K.V()); return w && Math.abs(w.y - p.group.position.y) < 0.7 && nigh(w.x, w.z); });"),
])
