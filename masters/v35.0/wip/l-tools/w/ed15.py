import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("const landed = async (ms = 60000) => { const t = now0(); let q = 0; while (now0() - t < ms) { if (pending()) q = 0; else if (++q > 3) return true; await wait0(20); } return false; };",
  "const landed = async (ms = 300000) => { const t = now0(); let q = 0; while (now0() - t < ms) { if (pending()) q = 0; else if (++q > 3) return true; await wait0(20); } say(pending() + ' files still landing after five minutes'); };      // (never a film read without its people: on a full machine the master of episode 4 chapter 3 took over a minute)"),
 ("const o = { ...some() }, n = {};", "const o = { ...some() }, n = {}; for (const k in o) if (!o[k] || !o[k].group) delete o[k];"),
])
edit('tools/filmcheck/page.js',[
 ("  const RIDING = () => C.ride ? C.ride(who) : null;      // (`ride`: the cabin itself, or null)\n",
  "  const RIDING = () => C.ride ? C.ride(who) : null;      // (`ride`: the cabin itself, or null)\n  /* (`rides`, 25 Dec 2026: ONE PERSON CARRIED BY A CAR while others stand in the street, and his own eyes in it: { pong: () => pickup, eyes: (film) => pickup }: measured in the car's own frame, and never inside the box that keeps the player out of it) */\n  const CARM = new THREE.Matrix4(), CARV = V(), rides = (w) => { const g = C.rides && C.rides[w] ? C.rides[w](NAME) : null; if (!g) return null; g.updateWorldMatrix(true, false); return CARM.copy(g.matrixWorld).invert(); }, inCar = (l, M) => { const e = M.elements, p = CARV.set(l[0], l[1], l[2]).applyMatrix4(M), o = [p.x, p.y, p.z]; for (const j of [0, 1, 2]) o.push(e[j] * l[3] + e[4 + j] * l[4] + e[8 + j] * l[5]); return o.concat(l.slice(6)); };\n"),
 ("filter(P => !P.hidden && P.group.visible && nigh(P) && !SPIRIT(NAMED(P))", "filter(P => !P.hidden && P.group.visible && nigh(P) && !(C.rides && rides(NAMED(P))) && !SPIRIT(NAMED(P))"),
 ("b.getWorldPosition(q); if (cab) q.applyMatrix4(inv); o[k] = [q.x, q.y, q.z]; } r.P[w] = o; }",
  "b.getWorldPosition(q); if (cab) q.applyMatrix4(inv); else if (M) q.applyMatrix4(M); o[k] = [q.x, q.y, q.z]; } r.P[w] = o; }"),
 ("const o = { g: [P.group.position.x, P.group.position.z, P.group.rotation.y] }; for (const k of PARTS)",
  "const o = { g: [P.group.position.x, P.group.position.z, P.group.rotation.y] }, M = C.rides ? rides(w) : null; if (M) { CARV.set(o.g[0], P.group.position.y, o.g[1]).applyMatrix4(M); o.g = [CARV.x, CARV.z, o.g[2] + Math.atan2(M.elements[8], M.elements[10])]; } for (const k of PARTS)"),
])
edit('tools/filmcheck/page.js',[
 ("absent: Object.keys(CAST).filter(n => !CAST[n] || !CAST[n].ready), cuts:", "absent: Object.keys(CAST).filter(n => !CAST[n] || !CAST[n].ready), read: Object.fromEntries(who.map(w => [w, [...SEENAT.values()].filter(S => S && S[w]).length]).filter(e => e[1])), cuts:"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("...(d.absent && d.absent.length ? { absent: d.absent } : {}), faults: rows,", "...(d.absent && d.absent.length ? { absent: d.absent } : {}), ...(d.read ? { read: d.read } : {}), faults: rows,"),
])
