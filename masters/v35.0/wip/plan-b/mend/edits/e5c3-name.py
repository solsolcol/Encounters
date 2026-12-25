KEY = 'e5c3'
C = 'c_cast.js'
E = [
(C, "    cast.pim = castOne('pim', 'p53pim', at0('lobby', 'pim'));\n",
"""    cast.pim = castOne('pim', 'p53pim', at0('lobby', 'pim'));
    /* (v35.0, R240 to R242) HER BADGE SAYS HER NAME. The model's own is a white plate with nothing on it. The letters are laid on it, eight points measured on her body's file (where each lies as the body is bound, and how much of each bone it goes with, the badge's own share), so they go with her chest as the badge does, on her near body
       and her far one */
    whenReady(cast.pim, (P) => {
      const near = P.lv && P.lv[1] && P.lv[1][0]; if (!near || !near.skeleton) return;
      const BN = ['Spine01', 'LeftShoulder', 'Spine02', 'LeftArm'], ix = BN.map(n => near.skeleton.bones.findIndex(b => b.name === n)); if (ix.some(i => i < 0)) { console.warn('p53pim: a bone her badge goes with is not there: it stays blank'); return; }
      const AT = [[0.07384, 0.53065, 0.12174, 0.39, 0.38, 0.23, 0], [0.10014, 0.52929, 0.11609, 0.36, 0.41, 0.22, 0.01], [0.12469, 0.52951, 0.10833, 0.31, 0.39, 0.22, 0.08], [0.14876, 0.52977, 0.1001, 0.28, 0.38, 0.2, 0.14], [0.07497, 0.50807, 0.13676, 0.42, 0.32, 0.26, 0], [0.09986, 0.50719, 0.1309, 0.4, 0.35, 0.25, 0], [0.12535, 0.508, 0.12256, 0.34, 0.35, 0.24, 0.08], [0.14915, 0.5074, 0.11462, 0.32, 0.37, 0.23, 0.08]];
      const g = new THREE.BufferGeometry(), p = [], n = [], u = [], si = [], sw = []; AT.forEach((a, i) => { const s = a[3] + a[4] + a[5] + a[6]; p.push(a[0], a[1], a[2]); n.push(0.247, 0.536, 0.807); u.push((i % 4) / 3, i < 4 ? 1 : 0); si.push(...ix); sw.push(a[3] / s, a[4] / s, a[5] / s, a[6] / s); });
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex([4, 5, 1, 4, 1, 0, 5, 6, 2, 5, 2, 1, 6, 7, 3, 6, 3, 2]); owned.push(g);
      const [c, x] = wCanvas(320, 108); x.clearRect(0, 0, 320, 108); x.fillStyle = '#182c5c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 72px Arial, Helvetica, sans-serif'; x.fillText('PIM', 160, 44); x.font = '22px Arial, Helvetica, sans-serif'; x.fillText('Reception', 160, 92);
      const m = new THREE.MeshStandardMaterial({ map: tex(done(THREE, c, false)), roughness: 0.6, metalness: 0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }); mats.push(m);
      const q = new THREE.SkinnedMesh(g, m); q.name = 'the name on her badge'; q.frustumCulled = false; q.castShadow = q.receiveShadow = false; q.renderOrder = 1; near.parent.add(q); q.bind(near.skeleton, near.bindMatrix);
    });
"""),
]
