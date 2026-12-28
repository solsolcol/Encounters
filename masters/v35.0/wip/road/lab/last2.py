"""last2.py : MAIN's twelfth word laid on the lab's files (once; kept-last/ holds what was there)"""
import json
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'
def rd(p): return open(R+p,encoding='utf-8').read()
def wr(p,s): open(R+p,'w',encoding='utf-8').write(s)
def put(s,a,b,n=1):
    k=s.count(a); assert k==n,(k,a[:180]); return s.replace(a,b)
p='lab/lib/index.mjs'; s=rd(p)
s=put(s,"  red: 0,           // the most red a lit skin has against its green (0: no such limit).","  cheek: 0.23,      // how far round a face its light goes before it is dark: 0.23 the finale's, one lamp in a room; 0.5 out of doors, where the edge of the shade is as wide as a cheek\n  red: 9,           // the most red a lit skin has against its green (9: no such limit).")
s=put(s,"X.U = L.plU(); X.U.rk = { value: 0 }; X.twins.clear();","X.U = L.plU(); X.twins.clear();")
s=put(s,"L.plHook(sh, U, hair, wet, nose); sh.uniforms.uPlRk = U.rk; sh.fragmentShader = RED[0] + sh.fragmentShader.replace('#include <opaque_fragment>', RED[1] + '#include <opaque_fragment>');","L.plHook(sh, U, hair, wet, nose); sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', RED + '#include <opaque_fragment>');")
i=s.index("const RED = ["); j=s.index("\n",i)
s=s[:i]+"const RED = '{ vec3 w_ = vec3(0.2126, 0.7152, 0.0722); float l0_ = dot(outgoingLight, w_), rg_ = outgoingLight.g * uPlRk.x; vec3 o_ = vec3(min(outgoingLight.r, rg_ + 0.10 * max(0.0, outgoingLight.r - rg_)), outgoingLight.gb); outgoingLight = mix(outgoingLight, o_ * min(1.5, l0_ / max(dot(o_, w_), 1e-5)), plSk); }\\n';"+s[j:]
s=put(s,"U.rk.value = R.red;","U.rk.value.set(R.red, R.cheek, R.cheek * 0.83, R.cheek * 0.74);")
s=put(s,"L.plFloor(X, U, false, 1); else if (X.plF && X.plF.q) X.plF.q.visible = false; X.e = X.eAll;","{ L.plFloor(X, U, false, 1); if (K.shadeOrder && X.plF && X.plF.q) X.plF.q.renderOrder = K.shadeOrder; } else if (X.plF && X.plF.q) X.plF.q.visible = false; X.e = X.eAll;")
s=put(s,"    blobs   true:","    shadeOrder   when that shade is drawn among the see-through things (none said: 2): after the light a chapter has painted on its ground, or it lies under it unseen\n    blobs   true:")
s=put(s,"N.behind = R.behind;","N.behind = R.behind; N.faint = R.faint;")
s=put(s,"  edge: 1,          // the edge from the lamp behind","  edge: 1,          // the edge from the lamp behind\n  faint: 0,         // how much of an edge a far lamp still gives (0: as its light falls): out of doors, somebody who walks toward the one lamp there is has it on the shoulders forty metres off")
wr(p,s); print('index',len(s))
p='lab/lib/lift.mjs'; s=rd(p)
s=put(s,"ax: { value: new THREE.Vector3(0, -999, 0) },","rk: { value: new THREE.Vector4(9, 0.23, 0.19, 0.17) }, ax: { value: new THREE.Vector3(0, -999, 0) },")
s=put(s,"uniform vec4 uPlSt;\\\\nuniform vec3 uPlAx, uPlAy;","uniform vec4 uPlSt;\\\\nuniform vec4 uPlRk;\\\\nuniform vec3 uPlAx, uPlAy;")
s=put(s,"sh.uniforms.uPlSt = U.st; sh.uniforms.uPlAx = U.ax;","sh.uniforms.uPlSt = U.st; sh.uniforms.uPlRk = U.rk; sh.uniforms.uPlAx = U.ax;")
a="  /* THE SHADE A NOSE THROWS IS SOFT"
s=put(s,a,"  /* (how far round a face its light goes is the place's to say) */\n  ['PLONE', 'vec3(0.23, 0.19, 0.17)', 'uPlRk.yzw'],\n  /* (and how much of an edge a far lamp gives) */\n  ['plSee', 'b = Math.min(E, 1.2) *', 'b = Math.min(PLN.faint > 0 ? Math.max(E, PLN.faint * Math.sqrt(E)) : E, 1.2) *'],\n"+a)
wr(p,s); print('lift')
p='lab/c_castlight.js'; s=rd(p)
s=put(s,"run: shadeRun54,","run: shadeRun54, shadeOrder: 3,")
s=put(s,"const q = roadNear(x, z); if (q.s < VIL54.fore || Math.abs(q.d) > XS.foot + 0.1) return 0; let L = 0.4;","const q = roadNear(x, z); if (q.s < VIL54.fore) { let L = 0.4; while (L < 2.4 && roadNear(x + dx * (L + 0.4), z + dz * (L + 0.4), q.s).d < XS.kerb - 0.3) L += 0.4; return L; } if (Math.abs(q.d) > XS.foot + 0.1) return 0; let L = 0.4;")
s=put(s,"    /* (how far along the footway a shade may run from somebody on it: its slabs are bright and flat, and the grass and the kerb end it) */","    /* (how far a shade may run from somebody: along the footway, whose slabs are bright and flat, to the grass or the kerb; over the forecourt's pavers to its kerb) */")
# the telephone smaller, held a little lower, and a lit screen's brightness, not a card's
s=put(s,"new THREE.PlaneGeometry(0.046, 0.094)","new THREE.PlaneGeometry(0.034, 0.070)")
s=put(s,"color: 0xe9eeff, transparent: true","color: 0xc4cde4, transparent: true")
s=put(s,"H.at[1] + 0.02, H.at[2] + 0.02 * Math.cos(H.ry))","H.at[1] - 0.015, H.at[2] + 0.02 * Math.cos(H.ry))")
s=put(s,"many54(litMat54(pic, 0xffffff), 3), many54(litMat54(pic, 0xffffff), 3)]; PHN54.hz = many54(litMat54(pic, 0xffffff, true), 3);","many54(litMat54(pic, 0xffffff), 4), many54(litMat54(pic, 0xffffff), 4)]; PHN54.hz = many54(litMat54(pic, 0xffffff, true), 4);")
# the telephones held up: each lights whoever is before it
a="      /* (the next morning in his flat:"
s=put(s,a,"""      /* (and held up, as at the tree and before the hospital: white, near and weak, on whoever stands before it, never on the one who holds it) */
      ...Array.from({ length: 10 }, (_, i) => ({ name: 'held' + i, at: () => (DBM.lens[i] && DBM.lens[i].visible ? DBM.lens[i].position : null), dir: () => { const m = DBM.list[i]; return m && m.visible ? (_phD.set(0, -1, 0).applyQuaternion(m.quaternion), [_phD.x, _phD.y * 0.4, _phD.z]) : [0, -1, 0]; }, cone: 150, soft: 24, c: 0xeef3ff, k: () => (DBM.lens[i] ? 0.55 * Math.min(1, DBM.lens[i].material.opacity) : 0), size: 0.3, reach: 4 })),
"""+a)
s=put(s,"_phL = new THREE.Vector3();","_phL = new THREE.Vector3(), _phD = new THREE.Vector3();")
wr(p,s); print('chapter')
p='lab/light_num.json'; d=json.load(open(R+p))
d['road'].update(dict(cheek=0.45,faint=0.45,fill=0.85,lit=2.15)); d['hill'].update(dict(cheek=0.5,faint=0.45,fill=0.95,round=0.42,low=0.34,lit=1.9,hue=[1.0,0.98,1.02])); d['village'].update(dict(cheek=0.42,red=2.2))
open(R+p,'w').write('{\n '+',\n '.join('%s: %s'%(json.dumps(k),json.dumps(v)) for k,v in d.items())+'\n}\n'); print('numbers')
