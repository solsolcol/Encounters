import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("return { key: k0 || 'somebody', group,", "if (!k0) root.traverse(o => { if (o.isMesh && [].concat(o.material).some(q => q && /voldemort/i.test(q.name))) k0 = 'her'; });      /* (the game's own ghost: the engine's, no chapter's file) */\n      return { key: k0 || 'somebody', group,"),
 ("for (const r of roots) { const b = Y.body(r); if (b && b.hips && !hb.has(b.hips)) out.push(b); } return out; },",
  "const at = new Map(); for (const r of roots) { const b = Y.body(r); if (!b || !b.hips || hb.has(b.hips)) continue; const w = at.get(b.hips); if (w == null) { at.set(b.hips, out.length); out.push(b); } else if (out[w].key === 'somebody') out[w] = b; } return out; },      // (two sets of skins on one skeleton are one person: chapter 3's scolding woman)"),
])
edit('tools/filmcheck/page.js',[
 ("for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible) continue; S[w] = 0;", "for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible || (GP && !GP.shows(P))) continue; S[w] = 0;"),
])
edit('tools/filmcheck/page.js',[
 ("LK.push(GP ? (GP.put || GP.lens).slice() : [", "const carM = GP && C.rides && C.rides.eyes ? rides('eyes') : null; LK.push(GP ? carM ? inCar(GP.put || GP.lens, carM) : (GP.put || GP.lens).slice() : ["),
])
def table(k,a,b):
    p=R+'tools/filmcheck/films/'+k+'.js'; s=open(p,encoding='utf-8').read(); assert s.count(a)==1,(k,a); open(p,'w',encoding='utf-8').write(s.replace(a,b)); print(k,'ok')
