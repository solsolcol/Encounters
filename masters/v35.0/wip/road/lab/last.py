"""last.py : MAIN's eleventh word laid on the lab's files (once; kept-opt/ holds what was there)"""
import json
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'
def rd(p): return open(R+p,encoding='utf-8').read()
def wr(p,s): open(R+p,'w',encoding='utf-8').write(s)
def put(s,a,b,n=1):
    k=s.count(a); assert k==n,(k,a[:180]); return s.replace(a,b)
p='lab/lib/index.mjs'; s=rd(p)
# (1) skin under a yellow lamp: no redder than the ground it stands on
s=put(s,"  black: 1          // how much","  red: 0,           // the most red a lit skin has against its green (0: no such limit). Under a street lamp everything is one yellow, skin too; laid on a tan paint the lamp's colour made it an ember. The pavement's own there: 1.9\n  over: null,       // how much of a difference stays above the place's own light (null: `follow`): two people in one torch's beam, one near, one far, are not equally bright\n  glare: 1,         // IN PLAY, how much of a torch's light falls on somebody (`torch` is the same in a film)\n  black: 1          // how much")
s=put(s,"X.U = L.plU(); X.twins.clear();","X.U = L.plU(); X.U.rk = { value: 0 }; X.twins.clear();")
s=put(s,"L.plHook(sh, U, hair, wet, nose);","L.plHook(sh, U, hair, wet, nose); sh.uniforms.uPlRk = U.rk; sh.fragmentShader = RED[0] + sh.fragmentShader.replace('#include <opaque_fragment>', RED[1] + '#include <opaque_fragment>');")
s=put(s,"const CLEAN = '{","const RED = ['uniform float uPlRk;\\n', '{ float rg_ = outgoingLight.g * uPlRk; if (uPlRk > 0.0) outgoingLight.r = mix(outgoingLight.r, min(outgoingLight.r, rg_ + 0.10 * max(0.0, outgoingLight.r - rg_)), plSk); }\\n'];\nconst CLEAN = '{")
s=put(s,"U.jw.value.w = R.jaw;","U.rk.value = R.red; U.jw.value.w = R.jaw;")
# (2) near and far in one beam
s=put(s,"Math.min(X.pl.high, Math.max(X.pl.low, Math.pow(Math.max(1e-3, X.eAll) / EVEN, X.pl.follow)))","Math.min(X.pl.high, Math.max(X.pl.low, Math.pow(Math.max(1e-3, X.eAll) / EVEN, X.pl.over != null && X.eAll > EVEN ? X.pl.over : X.pl.follow)))")
s=put(s,"(R.torch + (1 - R.torch) * S.play)","(R.torch + (R.glare - R.torch) * S.play)")
# (3) how far a shade may run on the ground
s=put(s,"face(X, U); if (X.floor) L.plFloor(X, U, false, 1); else if (X.plF && X.plF.q) X.plF.q.visible = false; X.e = X.eAll;","face(X, U); X.far = K.run && (bx || bz) ? +K.run(_hp.x, _hp.z, -bx / Math.hypot(bx, bz), -bz / Math.hypot(bx, bz)) || 0 : 0; if (X.floor) L.plFloor(X, U, false, 1); else if (X.plF && X.plF.q) X.plF.q.visible = false; X.e = X.eAll;")
s=put(s,"    blobs   true:","    run     (x, z, dx, dz) => metres: how far the shade somebody throws may run along the ground from there that way (none said: a metre and a third all round them, a room's): a street lamp's is long, and a kerb or grass ends it\n    blobs   true:")
s=put(s,"BALL.radius = 1.95; X.floor = d2 < 324","BALL.radius = X.far > 1.3 ? X.far + 0.6 : 1.95; X.floor = d2 < 324")
wr(p,s); print('index',len(s))
p='lab/lib/lift.mjs'; s=rd(p)
a="  ['plFloor', 'owned.push(PLFLOOR.geo);', 'own(PLFLOOR.geo);'],"
s=put(s,a,"""  /* A STREET LAMP'S SHADE IS LONG (28 Dec 2026, a judge of the footway: "no shadows on bright ground"): where the chapter says how far it may run (`run`, P.far) the piece of ground it is drawn on lies away from the lamp, as wide as somebody and as long as that, and no larger than the round one was */
  ['PLFLOOR', 'uniform vec2 uG;\\\\nvarying vec2 vP;\\\\nvoid main() { vP = position.xz * 2.0 * uC.w;', 'uniform vec2 uG;\\\\nuniform vec4 uQ;\\\\nvarying vec2 vP;\\\\nvoid main() { vP = position.xz * 2.0; if (uQ.z > 0.0) vP = uQ.xy * mix(-0.8, uQ.z, vP.y * 0.5 + 0.5) + vec2(-uQ.y, uQ.x) * vP.x * 0.8; else vP *= uC.w;'],
  ['PLFLOOR', 'uniform float uS;\\\\nvarying vec2 vP;', 'uniform float uS;\\\\nuniform vec4 uQ;\\\\nvarying vec2 vP;'],
  ['PLFLOOR', 'float f = length(vP) / uC.w; if (f >= 1.0) discard;', 'float f = length(vP) / uC.w; if (uQ.z > 0.0) { float a_ = dot(vP, uQ.xy), c_ = abs(dot(vP, vec2(-uQ.y, uQ.x))); f = 0.62 + 0.38 * max(max(smoothstep(0.35, 1.0, a_ / uQ.z), smoothstep(0.5, 1.0, -a_ / 0.8)), smoothstep(0.55, 1.0, c_ / 0.8)); } if (f >= 1.0) discard;'],
"""+a)
wr(p,s); print('lift')
p='lab/lib/lift.mjs'; s=rd(p)
i=s.index("  ['plFloor', 'for (const v of V) { v.x -= x;"); j=s.index("\n",i)+1
s=s[:j]+"""  ['plFloor', 'uG: { value: new THREE.Vector2(0, 0) },', 'uG: { value: new THREE.Vector2(0, 0) }, uQ: { value: new THREE.Vector4(0, 1, 0, 0) },'],
  ['plFloor', 'u.uS.value = PL.floor; }', 'u.uS.value = PL.floor; { const h_ = Math.hypot(d.x, d.z), l_ = P.far > 1.3 && h_ > 0.05 ? Math.min(P.far, 0.5 + 1.75 * Math.sqrt(Math.max(0.02, 1 - e * e)) / e) : 0; u.uQ.value.set(h_ > 0.05 ? -d.x / h_ : 0, h_ > 0.05 ? -d.z / h_ : 1, l_, 0); } }'],
"""+s[j:]
wr(p,s)
p='lab/c_castlight.js'; s=rd(p)
# (3) the shade of a street lamp runs along the footway, and ends where it does
s=put(s,"blobs: true, hook:","blobs: true, run: shadeRun54, hook:")
s=put(s,"    const LIGHT54 = ctx.lib","    /* (how far along the footway a shade may run from somebody on it: its slabs are bright and flat, and the grass and the kerb end it) */\n    const shadeRun54 = (x, z, dx, dz) => { const q = roadNear(x, z); if (q.s < VIL54.fore || Math.abs(q.d) > XS.foot + 0.1) return 0; let L = 0.4; while (L < 3.2 && Math.abs(roadNear(x + dx * (L + 0.4), z + dz * (L + 0.4), q.s).d) < XS.foot + 0.2) L += 0.4; return L; };\n    const LIGHT54 = ctx.lib")
# (4) a telephone that is lit is a small white rectangle
i=s.index("      const P = new THREE.BufferGeometry(); P.setAttribute('position'"); j=s.index("gR.add(PHN54.dots);",i)+len("gR.add(PHN54.dots);")
s=s[:i]+"""      /* (and the telephone itself: a small white rectangle at the hand that holds it, and no glow round it: "a smudge" at the fingertips, a judge) */
      { const [c, x] = wCanvas(48, 96); x.clearRect(0, 0, 48, 96); x.fillStyle = '#fff'; x.beginPath(); x.roundRect ? x.roundRect(3, 3, 42, 90, 8) : x.rect(3, 3, 42, 90); x.fill(); const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), color: 0xe9eeff, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }); m.toneMapped = false; mats.push(m); const gp = new THREE.PlaneGeometry(0.046, 0.094); owned.push(gp);
        const q = new THREE.InstancedMesh(gp, m, N); q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.setColorAt(0, _phC.setRGB(0, 0, 0)); q.instanceColor.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.renderOrder = 7; q.name = 'the phones in their hands'; q.count = 0; gR.add(q); PHN54.dots = q; }"""+s[j:]
s=put(s,"let n = 0; const p = D.dots.geometry.attributes.position, c = D.dots.geometry.attributes.color;","let n = 0, m = 0; const lens = _phL.setFromMatrixPosition(camera.matrixWorld);")
s=put(s,"for (const H of D.list) { let k = H.k; p.setXYZ(H.i, H.at[0], k > 0.004 ? H.at[1] : -999, H.at[2]); c.setXYZ(H.i, 0.40 * k, 0.44 * k, 0.52 * k); if (!(k > 0.004)) continue;","for (const H of D.list) { let k = H.k; if (!(k > 0.004)) continue; { const f = Math.min(1, 0.45 + 0.6 * k), a = Math.atan2(lens.x - H.at[0], lens.z - H.at[2]); _phE.set(0.12 * Math.cos(a - H.ry), a, 0.10 * Math.sin(H.ph)); _phM.compose(_ph.set(H.at[0] + 0.02 * Math.sin(H.ry), H.at[1] + 0.02, H.at[2] + 0.02 * Math.cos(H.ry)), _phQ.setFromEuler(_phE), _phS.set(1, 1, 1)); D.dots.setMatrixAt(m, _phM); D.dots.setColorAt(m, _phC.setRGB(f, f, f)); m++; }")
s=put(s,"p.needsUpdate = c.needsUpdate = true; for (const q of [...D.lit, D.hz]) {","D.dots.count = m; if (m) { D.dots.instanceMatrix.needsUpdate = true; D.dots.instanceColor.needsUpdate = true; } for (const q of [...D.lit, D.hz]) {")
s=put(s,"D.dots.visible = n > 0; D.n = n;","D.dots.visible = m > 0; D.n = n;")
s=put(s,"_phB = new THREE.Sphere();","_phB = new THREE.Sphere(), _phL = new THREE.Vector3();")
s=put(s,"warm: 0.55, black: 1.3","warm: 0.8, black: 1.3")
wr(p,s); print('chapter')
p='lab/light_num.json'; d=json.load(open(R+p))
d['road'].update(dict(red=1.9,hue=[1.02,1.0,0.88],fill=0.72,over=0.3,torch=0.1,glare=0.1,high=1.6,wrap=0.35,edge=2.2))
d['hill'].update(dict(red=1.9,hue=[1.0,1.0,0.97],fill=0.74,over=0.3,torch=0.1,glare=0.1,high=1.6,wrap=0.42,edge=2.0))
open(R+p,'w').write('{\n '+',\n '.join('%s: %s'%(json.dumps(k),json.dumps(v)) for k,v in d.items())+'\n}\n'); print('numbers')
