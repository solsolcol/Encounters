import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_worldy_near.js',[
 # the head lamps: their own slanted shape, not a box
 ("bd: [0.16, 0.30, 0.88, 0.97], lm: [-1.66, 0.6, 0.785, 0.33]","bd: [0.16, 0.30, 0.88, 0.97], lm: [-1.68, 0.33, 0.62, 0.728], pl: [[0, 0.44, -2.2, 0.36, 0.148, 0.05], [0, 0.79, 2.084, 0.35, 0.132, 0.2]]"),
 ("`lm`: where its head lamps are (before z, from y to y, beyond x), as grey as its paint and not its paint */","`lm`: its head lamps, as grey as its paint and not its paint (before z, beyond x, their lower and upper edge at the nose, both rising toward the door); `pl`: its two number plates [x, y, z, wide, high, leaning] */"),
 ("* (1.0 - step(vCp.z, uLm.x) * step(uLm.y, vCp.y) * step(vCp.y, uLm.z) * step(uLm.w, abs(vCp.x))));","* (1.0 - step(vCp.z, uLm.x) * step(uLm.y, abs(vCp.x)) * step(uLm.z + 0.28 * (vCp.z + 2.15), vCp.y) * step(vCp.y, uLm.w + 0.13 * (vCp.z + 2.15))));"),
 ("wr: [0.41, 0.55, 0.64], bd: [0.0, 0.004, 0.11, 0.17], k: [44, 28],","wr: [0.41, 0.55, 0.64], bd: [0.0, 0.004, 0.11, 0.17], k: [44, 28], pl: [[0, 0.6, -2.401, 0.375, 0.15, 0], [0, 1.11, 2.262, 0.44, 0.134, 0.11]],"),
 ("mix(0.17, 0.34, smoothstep(0.88, 0.92, q / max(uWr.z, 0.001)))","mix(0.17, 0.25, smoothstep(0.88, 0.92, q / max(uWr.z, 0.001)))"),
 ("by = 0.3) {","by = 0.4) {"),
 ("mPorc = M({ color: 0xd0ccc4, roughness: 0.2 })","mPorc = M({ color: 0xd2d3d3, roughness: 0.2 })"),
 ("lay([[0.010, 0.95, 0.002], [0.026, 0.65, 0.008], [0.055, 0.35, 0.016]], rect(-0.07, 0.08, 0.072, 0.157, 0.12));","lay([[0.008, 0.9, 0.001], [0.022, 0.5, 0.008], [0.05, 0.3, 0.02]], rect(-0.07, 0.08, 0.071, 0.156, 0.12));"),
 ("q.count = n; q.visible = n > 0; q.instanceMatrix.needsUpdate = true; }","q.count = n; q.visible = n > 0; q.instanceMatrix.needsUpdate = true; carPlates(); }"),
 ("    function carLamp(R, what) {","""    /* THEIR NUMBER PLATES (the models' were blank white boards, one of them 3 m before the lens as the film opens): four white and two yellow, a taxi's, all of them one mesh laid with the traffic. The two letters are
       drawn as strokes, never left to a phone's fonts (R49 of episode 5 chapter 2) */
    function carPlates() { let q = carPlates.m; const L = carPlates.at || (carPlates.at = TRAF55.filter(R => (carSpec(R.key) || {}).pl)); if (!q) { const [c, x] = wCanvas(768, 256), ko = (X, Y, s) => { x.beginPath(); x.moveTo(X, Y + 10 * s); x.lineTo(X, Y + 5.2 * s); x.lineTo(X + 1.5 * s, Y + 4.2 * s); x.lineTo(X + 0.2 * s, Y + 3 * s); x.quadraticCurveTo(X + 1.2 * s, Y, X + 4 * s, Y); x.quadraticCurveTo(X + 7.4 * s, Y, X + 7.4 * s, Y + 3.4 * s); x.lineTo(X + 7.4 * s, Y + 10 * s); x.stroke(); },
          kho = (X, Y, s) => { x.beginPath(); x.arc(X + 1.3 * s, Y + 1.5 * s, 1.1 * s, 0, 6.3); x.stroke(); x.beginPath(); x.moveTo(X + 2.3 * s, Y + 2.2 * s); x.lineTo(X + 1.4 * s, Y + 5 * s); x.lineTo(X + 1.9 * s, Y + 9.8 * s); x.lineTo(X + 6.8 * s, Y + 9.8 * s); x.lineTo(X + 6.8 * s, Y); x.stroke(); };
          ['3 5164', '2 718', '6 9032', '1 4475', ' 2286', ' 6103'].forEach((t, i) => { const X = (i % 3) * 256, Y = (i / 3 | 0) * 128, [a, b] = t.split(' '), ink = '#16181c'; x.fillStyle = i > 3 ? '#c99a1c' : '#d9d8d2'; x.fillRect(X, Y, 256, 128); x.strokeStyle = ink; x.lineWidth = 3; x.strokeRect(X + 6, Y + 6, 244, 116); x.fillStyle = ink; x.font = 'bold 62px Arial, Helvetica, sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'left'; let px = X + 20; if (a) { x.fillText(a, px, Y + 48); px += 38; }
            x.lineWidth = 7; x.lineJoin = 'round'; (i % 2 ? kho : ko)(px, Y + 27, 4.1); (i % 3 ? ko : kho)(px + 38, Y + 27, 4.1); px += 82; x.fillText(b, Math.min(px, X + 244 - x.measureText(b).width), Y + 48); for (let k = 0; k < 11; k++) { x.lineWidth = 3; x.beginPath(); x.moveTo(X + 66 + k * 11.5, Y + 96); x.lineTo(X + 66 + k * 11.5, Y + 108); x.lineTo(X + 72 + k * 11.5, Y + (k % 2 ? 108 : 97)); x.stroke(); } });
          const m = M({ map: tex(done(THREE, c, false)), roughness: 0.45 }), prev = m.onBeforeCompile, was = m.customProgramCacheKey(); m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nattribute vec2 aCell;').replace('#include <uv_vertex>', '#include <uv_vertex>\\nvMapUv = vMapUv * vec2(1.0 / 3.0, 0.5) + aCell;'); }; m.customProgramCacheKey = () => 'plate55|' + was;
          const g = new THREE.PlaneGeometry(1, 1), n = L.length * 2, cell = new Float32Array(n * 2); owned.push(g); g.setAttribute('aCell', new THREE.InstancedBufferAttribute(cell, 2)); q = carPlates.m = new THREE.InstancedMesh(g, m, n); q.name = "the traffic's number plates"; q.frustumCulled = false; q.castShadow = q.receiveShadow = false; q.count = 0; q.visible = false; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); gL.add(q); owned.push(q);
          L.forEach((R, i) => { const k = R.cab ? 4 + (i % 2) : i % 4; R.pl = { u: (k % 3) / 3, v: k < 3 ? 0.5 : 0, at: carSpec(R.key).pl.map(([px, py, pz, w, h, a]) => new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(pz < 0 ? -a : -a, pz < 0 ? Math.PI : 0, 0, 'YXZ')), new THREE.Vector3(w, h, 1))) }; }); carPlates.t = new THREE.Matrix4(); }
      let n = 0; const cell = q.geometry.attributes.aCell; for (const R of L) { if (!R.g.visible) continue; for (const A of R.pl.at) { q.setMatrixAt(n, carPlates.t.makeRotationY(R.dir > 0 ? -Math.PI / 2 : Math.PI / 2).setPosition(R.g.position.x, GY_ROAD, R.g.position.z).multiply(A)); cell.setXY(n++, R.pl.u, R.pl.v); } } q.count = n; q.visible = n > 0; q.instanceMatrix.needsUpdate = true; cell.needsUpdate = true; }
    function carLamp(R, what) {"""),
])
ed('b_world.js',[
 ("        glow(LOB.x + px, 3.93, LOB.z + pz, 0.7, 0xfff0d8, 0.45, 'street', gL); }","        haloOn(glow(LOB.x + px, 3.985, LOB.z + pz, 0.62, 0xfff0d8, 0.45, 'street', gL)); }"),
])
