import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worlds_street.js',[
 ("float gf = 1.0 - min(0.2, aS * 0.45);","float gf = 1.0 - min(0.02, aS * 0.1);"),
 ("glowField([[x, y - 0.04, z + 0.04, 0.95, 0xffc478, 0.62]], 'street', gL); }","glowField([[x, y - 0.03, z + 0.16, 0.95, 0xffc478, 0.62]], 'street', gL); }"),
 ("    /* SMOKE FROM A JOSS STICK:","""    /* WHAT A ROUND LAMP LEAVES ON THE TILES ROUND ITSELF: soft discs lying in the ceiling, one drawing for all of them (a glow turned to the lens hung under it like a ball of light, half of it cut off by the ceiling) */
    function ceilGlow(L, look, parent) { const p = [], u = [], ix = []; L.forEach(([x, y, z, r]) => { const b = p.length / 3; p.push(x - r, y, z - r, x + r, y, z - r, x + r, y, z + r, x - r, y, z + r); u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }); const g = new THREE.BufferGeometry(); owned.push(g); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix);
      const m = B({ map: glowTex, color: 0xffd09a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '{ float gr = max(0.0, 1.0 - 2.0 * length(vMapUv - 0.5)); diffuseColor.rgb *= gr * gr * (0.30 + 0.70 * gr * gr); }'); }; m.customProgramCacheKey = () => 'ceil53';
      const q = new THREE.Mesh(g, m); q.renderOrder = 2; parent.add(q); const rec = { q, m, o0: 0.62, look }; pools.push(rec); return rec; }

    /* SMOKE FROM A JOSS STICK:"""),
 ("x.filter = 'blur(1.2px)'; x.fillStyle = seam; edge(6, 4); x.filter = 'none'; x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; edge(11, 3); x.globalCompositeOperation = 'source-over'; x.fillStyle = base; edge(10, 3);","x.fillStyle = base; edge(9, 1.2); x.strokeStyle = seam; for (const [w, a] of [[5, 0.45], [2.6, 1]]) { x.globalAlpha = a; x.lineWidth = w; x.strokeRect(9, 9, 238, 238); } x.globalAlpha = 1;"),
])
ed(D+'b_worldh_hall.js',[
 ("{ const L = (n) => HALLDOWN[n].map(([dx, dz]) => [X + dx, H - 0.012, Z + dz, 0.46, 0xffd6a0, 0.55]); HALLPANE.glow = glowField([...L('door'), ...L('lift')], 'lobby', gL); glowField([...L('sofa'), ...L('desk')], 'lobby', gL); }","{ const L = (n) => HALLDOWN[n].map(([dx, dz]) => [X + dx, H - 0.003, Z + dz, 0.40]); HALLPANE.glow = ceilGlow([...L('door'), ...L('lift')], 'lobby', gL); ceilGlow([...L('sofa'), ...L('desk')], 'lobby', gL); }"),
])
