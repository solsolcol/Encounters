def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/films/heads.mjs',[
 ("  function list() { const by = new Map(); things = []; soon = null; scene.traverse(o => { if (!o.isSkinnedMesh","  function look(o, by, things) { if (!o.isSkinnedMesh"),
 ("const L = by.get(H.bone); if (L) L.push(H); else by.set(H.bone, [H]); });\n    const out = [];","const L = by.get(H.bone); if (L) L.push(H); else by.set(H.bone, [H]); }\n  function people(by) { const out = [];"),
 ("H.pieces = L; out.push(H); } return out; }\n","""H.pieces = L; out.push(H); } return out; }
  function list() { const by = new Map(); W = null; things = []; soon = null; scene.traverse(o => look(o, by, things)); return people(by); }
  /* the same list a few hundred things at a time, for a film shot again whose cuts are known beforehand (28 Dec 2026: ten thousand things looked through in one picture were nine thousandths of a second on a processor slowed four times, at every cut): nothing until all has been seen, then what list() would have answered, in its order */
  let W = null; function ahead(n) { if (!W) W = { way: [scene], by: new Map(), things: [] }; const { way } = W; while (way.length && n-- > 0) { const o = way.pop(); look(o, W.by, W.things); for (let i = o.children.length - 1; i >= 0; i--) way.push(o.children[i]); } if (way.length) return null; const w = W; W = null; things = w.things; soon = null; return people(w.by); }
"""),
 ("  return { list, seen, eyes, heading, warm, nearest };","  return { list, ahead, seen, eyes, heading, warm, nearest };"),
])
edit('src/films/over.mjs',[
 (".filter(q => kindOf(q[2]) !== 'eyes'); }\n",".filter(q => kindOf(q[2]) !== 'eyes'); S.edges = [...new Set(S.cuts.flatMap(q => [q[0], q[1]]))].sort((a, b) => a - b); }\n    /* (whoever has a head is looked for over the eight tenths of a second before a cut, a little in each picture: the one the cut falls on does not wait for it) */\n    if (S.edges) { const e = S.edges.find(v => v > t); if (e !== undefined && e - t < 0.8 && !(S.headsAt >= e - 0.85 && S.headsAt <= t)) { const L = HD.ahead(1000); if (L) { S.heads = L; S.headsAt = t; } } }\n    const known = !!S.D.shots && t >= S.headsAt && t - S.headsAt < 0.9;\n"),
 ("{ tell(q[2], 'soon'); if (S.D.shots && t >= q[0] - 0.5 && !(S.headsAt >= q[0] - 0.55)) headsRead(t); } else if (S.told","tell(q[2], 'soon'); else if (S.told"),
 ("if (!S.D.shots || !(t >= S.headsAt && t - S.headsAt < 0.6)) headsRead(t); /* (whoever has a head was looked for half a second before: the picture a cut falls on does not wait for it) */ if (S.D.shots)","if (!known) headsRead(t); if (S.D.shots)"),
 ("if ((cut && S.headsAt !== t) || (!S.heads.length && t - S.headsAt > 1)) headsRead(t);","if ((cut && S.headsAt !== t && !known) || (!S.heads.length && t - S.headsAt > 1)) headsRead(t);"),
])
