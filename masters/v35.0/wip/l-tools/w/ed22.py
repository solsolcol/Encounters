import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/page.js',[
 ("  /* (`rides`, 25 Dec 2026: ONE PERSON CARRIED BY A CAR while others stand in the street, and his own eyes in it: { pong: () => pickup, eyes: (film) => pickup }: measured in the car's own frame, and never inside the box that keeps the player out of it) */\n",
  "  /* (`rides`, 25 Dec 2026: ONE PERSON CARRIED BY A CAR while others stand in the street, and his own eyes in it: (who, person, film) => the car or null, K.riders(() => car) for whoever sits in its group and for a lens inside its body: measured in the car's own frame, and never inside the box that keeps the player out of it) */\n"),
 ("rides = (w) => { const g = C.rides && C.rides[w] ? C.rides[w](NAME) : null;", "rides = (w) => { const g = C.rides ? C.rides(w, CAST[w], NAME) : null;"),
 ("const carM = GP && C.rides && C.rides.eyes ? rides('eyes') : null;", "const carM = GP && C.rides ? rides('eyes') : null;"),
 ("  const C = (/*@@TABLE*/0)({ V, at, NAME, OPT, FPS, everyone, door,",
  "  const CARB = new Map(), riders = (car) => (w, P) => { const c = car(); if (!c) return null; if (w !== 'eyes') { for (let o = P && P.group && (P.group.real || P.group); o; o = o.parent) if (o === c) return c; return null; } const l = window.__play && window.__play.lens; if (!l) return null; let b = CARB.get(c); c.updateWorldMatrix(true, true); const I = c.matrixWorld.clone().invert(); if (!b) { b = new THREE.Box3(); const m = new THREE.Matrix4(); c.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || !o.geometry || !o.geometry.attributes.position) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b.union(o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(I, o.matrixWorld))); }); CARB.set(c, b); } return b.containsPoint(V(l[0], l[1], l[2]).applyMatrix4(I)) ? c : null; };\n  const C = (/*@@TABLE*/0)({ V, at, NAME, OPT, FPS, everyone, door, riders,"),
])
edit('tools/filmcheck/play.js',[
 ("moves: /seiza|prostrat|kneel|give|sleep|lying|crawl|squat/i, names: {} };", "moves: /seiza|prostrat|kneel|give|sleep|lying|crawl|squat/i, spirit: /^her$/, names: {} };"),
])
def table(k,a,b):
    p=R+'tools/filmcheck/films/'+k+'.js'; s=open(p,encoding='utf-8').read(); assert s.count(a)==1,(k,s.count(a)); open(p,'w',encoding='utf-8').write(s.replace(a,b)); print(k,'ok')
END=" }\n  };\n}\n"
table('e4c1',"    rides: { pongCab: () => yard.pickup, eyes: () => { const l = window.__play.lens, p = cast.pongCab.group.getWorldPosition(new ctx.THREE.Vector3()); return l && Math.hypot(l[0] - p.x, l[2] - p.z) < 1.3 ? yard.pickup : null; } }\n","    rides: K.riders(() => yard.pickup)\n")
table('e2c3',END," },\n    rides: K.riders(() => truck)      // (the tonner to the exercise)\n  };\n}\n")
table('ch3',END," },\n    moves: /idle3/i      // (the tang-ki's own stance in his trance, low on both knees)\n  };\n}\n")
