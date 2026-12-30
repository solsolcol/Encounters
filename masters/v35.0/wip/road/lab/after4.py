"""after4.py <tree> : the hospital's hill and its board under the same light (b_yhill.js), by the words that stand there"""
import sys
T=sys.argv[1].rstrip('/')+'/masters/v32.0/parts/'
def put(s,a,b,n=1):
    k=s.count(a)
    if k!=n: sys.exit('after4: %d times instead of %d: %s'%(k,n,a[:140]))
    return s.replace(a,b)
s=open(T+'b_yhill.js',encoding='utf-8').read()
if 'const mSlope = lampLit(' in s: print('after4: stands already'); sys.exit(0)
s=put(s,"      const mSlope = night(M({ map: wPic(wGrass54(54201, 150), 4.0, 4.0), roughness: 1 }), 0.62);","      /* (v35.0: a reader of its first wide picture: \"a smooth green dome lit from nowhere\": it has half the sky's light it had, and the last lamp's, falling off up the slope from where that lamp stands) */\n      const mSlope = lampLit(night(M({ map: wPic(wGrass54(54201, 150), 4.0, 4.0), roughness: 1 }), 0.62), { k: 1.0, night: 0.5 });")
s=put(s,"HILL54.board = mBoard; } }","HILL54.board = mBoard;\n          /* (what it throws on the grass at its feet, a man's length down the slope) */\n          { const c = [P3h(ST + 1.0, d, 0.04), P3h(ST + 3.3, d, 0.04), P3h(ST + 3.3, d + 1.9, 0.04), P3h(ST + 1.0, d + 1.9, 0.04)], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c.flat()), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2)); g.setIndex([0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]); owned.push(g); HILL54.foot = g; } } }")
s=put(s,"      if (Math.abs(Bd.emissiveIntensity - k) > 0.002) Bd.emissiveIntensity = k;","      /* (half of what it gave: it was the brightest thing of the whole picture; and the grass before it has a breath of it) */\n      if (Math.abs(Bd.emissiveIntensity - 0.5 * k) > 0.002) Bd.emissiveIntensity = 0.5 * k;\n      if (HILL54.foot && !HILL54.spill) { const pic = blackPic54(64, 64, (u, v) => Math.pow(Math.max(0, 1 - Math.hypot(u * 0.95, (1 - v) * 0.95)), 1.3)); HILL54.spill = new THREE.Mesh(HILL54.foot, litMat54(pic, 0x000000)); HILL54.spill.name = \"the board's light on the grass\"; HILL54.spill.renderOrder = 4; HILL54.spill.frustumCulled = false; gR.add(HILL54.spill); }\n      if (HILL54.spill) { HILL54.spill.visible = k > 0; HILL54.spill.material.color.setRGB(0.45 * k, 0.62 * k, 1.0 * k); }")
open(T+'b_yhill.js','w',encoding='utf-8').write(s); print('after4 laid')
