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
