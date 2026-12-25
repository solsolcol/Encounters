import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
p=R+'tools/filmcheck/play.js'; s=open(p,encoding='utf-8').read()
i=s.index("    touch(s, box, at, n, r) {"); j=s.index("    /* walls told as boxes (a chapter's blockers):",i)
s=s[:i]+"""    /* (those of a thing's triangles within r of a box of the room: each refused by its own box first, tens of thousands in a tenth of a millisecond) */
    about(s, box, lo, hi, r) { const D = Y.trisIn(s, box), B = D.B || (D.B = Float32Array.from(D.flatMap(t => [Math.min(t.a.x, t.b.x, t.c.x), Math.max(t.a.x, t.b.x, t.c.x), Math.min(t.a.y, t.b.y, t.c.y), Math.max(t.a.y, t.b.y, t.c.y), Math.min(t.a.z, t.b.z, t.c.z), Math.max(t.a.z, t.b.z, t.c.z)]))), out = []; for (let i = 0, k = 0; i < D.length; i++, k += 6) if (B[k] <= hi[0] + r && B[k + 1] >= lo[0] - r && B[k + 2] <= hi[1] + r && B[k + 3] >= lo[1] - r && B[k + 4] <= hi[2] + r && B[k + 5] >= lo[2] - r) out.push(D[i]); return out; },
    touch(s, box, at, n, r) { const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], P = []; for (let i = 0; i < n; i++) { const a = at(i); P.push(a); for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], a[j]); hi[j] = Math.max(hi[j], a[j]); } } const D = Y.about(s, box, lo, hi, r), p = new K.THREE.Vector3(), q = new K.THREE.Vector3(); let c = 0; for (const a of P) { p.fromArray(a); for (const t of D) { if (p.y < Math.min(t.a.y, t.b.y, t.c.y) - r || p.y > Math.max(t.a.y, t.b.y, t.c.y) + r || p.x < Math.min(t.a.x, t.b.x, t.c.x) - r || p.x > Math.max(t.a.x, t.b.x, t.c.x) + r) continue; t.closestPointToPoint(p, q); if (q.distanceToSquared(p) < r * r) { c++; break; } } } return c; },
    stands(s, box, x, y, z, r) { const D = Y.about(s, box, [x, y + 0.45, z], [x, y + 1.25, z], r), p = new K.THREE.Vector3(), q = new K.THREE.Vector3(); let d = r; for (const h of [0.45, 0.65, 0.85, 1.05, 1.25]) { p.set(x, y + h, z); for (const t of D) { t.closestPointToPoint(p, q); d = Math.min(d, q.distanceTo(p)); } } return r - d; },
"""+s[j:]
open(p,'w',encoding='utf-8').write(s); print('play.js ok')
