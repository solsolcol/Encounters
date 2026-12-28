import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 # shown or not is asked of the picture, never of a chapter's own flag
 ("has('group', () => (look() ? b.group : placed));", "has('hidden', () => false); has('group', () => (look() ? b.group : placed));      /* (shown or not: what is drawn says it, never a chapter's own flag: the master in the hall was `hidden` and seen for a minute) */"),
 # a body whose bones are a named person's is that person (another level of them, a piece they wear)
 ("bodies(had = []) { const own = new Set(), out = [], skins = [];", "bodies(had = []) { const own = new Set(), out = [], skins = [], hb = new Set(); for (const h of had) { const g = h && h.group && (h.group.real || h.group); if (g && g.traverse) g.traverse(o => { if (o.isBone) hb.add(o); }); }"),
 ("const b = Y.body(r); if (b && b.hips) out.push(b); }", "const b = Y.body(r); if (b && b.hips && !hb.has(b.hips)) out.push(b); }"),
 ("own: () => true };", "own: () => true, moves: /seiza|prostrat|kneel|give|sleep|lying|crawl|squat/i, names: {} };"),
 ("for (const k in o) o[k] = Y.whole(o[k]); return o; };", "for (const k in Q.names) if (o[k]) { const b = o[k]; delete o[k]; o[Q.names[k]] = b; } for (const k in o) o[k] = Y.whole(o[k]); return o; };"),
])
