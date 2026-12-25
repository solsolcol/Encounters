# mend16.py <folder>/ : the asker is in the picture exactly when its glass is; the café chair stays whole
import sys
S=sys.argv[1]
p='masters/v33.0/parts/b_world.js'; s=open(S+p,encoding='utf-8').read()
i=s.index("    const ASK55 = { g: null, m: null };"); j=s.index("    const MIR = { busy: false",i)
s=s[:i]+"""    const ASK55 = { a: null, m: null };
    function askFirst(host, fn) {
      if (!ASK55.a) { ASK55.a = new THREE.BufferAttribute(new Float32Array(9), 3); ASK55.m = B({ color: 0x000000, fog: false }); } if (!host.geometry.boundingSphere) host.geometry.computeBoundingSphere();
      const g = new THREE.BufferGeometry(); g.setAttribute('position', ASK55.a); g.boundingSphere = host.geometry.boundingSphere; owned.push(g);      // (in the picture exactly when the glass is: a glass outside it draws nothing, and sets nothing for an eye of its own)
      const q = new THREE.Mesh(g, ASK55.m); q.name = 'asks for the picture in it, before the frame'; q.frustumCulled = host.frustumCulled; q.castShadow = q.receiveShadow = false; q.encFirst = -3; q.onBeforeRender = (r, sc, cam) => { if (!MIR.busy) fn(r, sc, cam); }; host.add(q); return q;
    }
"""+s[j:]
open(S+p,'w',encoding='utf-8').write(s)
q=S+'masters/v33.0/props/cuts.json'; t=open(q,encoding='utf-8').read(); a=' {"key": "w55bistro", "file": "assets/w55bistro.glb", "shares": [0.25, 0.08], "min": 1000, "gloss": 2},\n'; assert t.count(a)==1; open(q,'w',encoding='utf-8').write(t.replace(a,'')); print('mended')
