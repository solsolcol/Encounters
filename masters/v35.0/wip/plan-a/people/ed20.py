import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('feet.mjs')
s=ed(s,"const len = (h.distanceTo(k) + k.distanceTo(a)) * UP","const len = longOf()",2)
s=ed(s,"  /* a foot no further down its shin than an ankle points","  /* how far a leg goes (h, k, a: its hip, knee and ankle): a little short of straight, or as straight as its own take has it this moment */\n  const longOf = () => { const s = h.distanceTo(k) + k.distanceTo(a); return Math.min(s * 0.9995, Math.max(s * UP, h.distanceTo(a))); };\n  /* a foot no further down its shin than an ankle points")
save('feet.mjs',s)
s=load('index.mjs')
# a way that goes on at four metres a second and more is no leap of a body: a spirit's rush, somebody carried
s=ed(s,"carried: { get: () => !!(o.carried && o.carried()) }","carried: { get: () => !!X.rushes || !!(o.carried && o.carried()) }")
s=ed(s,"  function held(X, d, cut) {\n    const G = X.group,","""  /* (a spirit that rushes at twelve metres a second is no body thrown: a way quicker than people go that goes on so is let be, its place and turn the chapter's own) */
  function rushes(X, d, cut) { const G = X.group, r = G.rotation, S = X.rs || (X.rs = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, on: false }), p = G.position; if (Math.abs(r.x) > 3.1 && Math.abs(r.z) > 3.1 && r.order === 'XYZ') { r.set(0, Math.PI - r.y, 0); X.did = true; }      // (one way to face, written the other way round: half a turn about two lines is a turn about the third)
    if (cut || !S.on || !(d > 1e-4)) { if (cut || !S.on) { X.rushes = false; S.vx = S.vy = S.vz = 0; S.x = p.x; S.y = p.y; S.z = p.z; S.on = true; } return; } const vx = (p.x - S.x) / d, vy = (p.y - S.y) / d, vz = (p.z - S.z) / d, v = Math.hypot(vx, vy, vz); X.rushes = v > 4 && Math.hypot(vx - S.vx, vy - S.vy, vz - S.vz) < 0.5 * v; S.x = p.x; S.y = p.y; S.z = p.z; S.vx = vx; S.vy = vy; S.vz = vz; }
  function held(X, d, cut) {
    const G = X.group,""")
s=ed(s,"X.did = false; held(X, d, c); softly(X, d, c);","X.did = false; rushes(X, d, c); held(X, d, c); softly(X, d, c);")
save('index.mjs',s); print('twenty')
