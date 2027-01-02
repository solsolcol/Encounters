/* shade.mjs · THE SUN'S SHADE ON FLAT GROUND AND FLAT WALLS (Chad's R319, 29 Dec 2026: "they are all too bare and flat"). A parade square at eight in the morning with no shadow on it is a drawing of one: every man, post, tree and ledge stood on the ground like a card on a table. The light layer (src/place) knows the shade of a roof, in pieces a hand's breadth wide; this is the shade of a man, a rail and a window's ledge, sharp as the sun draws it.
     const S = ctx.props.sun(host, { way: [x, y, z],                       towards the sun, in the host's metres
        on: [{ at: [x, y, z], u: [x, y, z], v: [x, y, z], px }, ..],        each flat thing it falls on: a corner of it and its two sides (the ground: u along x, v along z; a wall: u along it, v up); its shade is drawn just off it, on the side the sun stands; `soft`: how soft its edge, in metres (the higher what throws it, the softer)
        dark: 0..1, tint, lift,                                             how much of the light it takes (the sky's light stays), its colour, how far off the surface it lies
        men: () => [..],                                                    whoever moves: a shade of his own, drawn again each picture (the rest is drawn once, when the set is first seen). A thing larger than a man says how large (`userData.shade`: { x, z, h }: half its length and width, its height), and one of many parts may throw the shade of a plain box ({ box: [w, h, d] }: a bus)
        trees: [[x, z, h, r], ..],                                          trees that are never seen, only their shade (one behind the lens): a crown of leaves `r` wide at `h`
        when: () => 0..1,                                                   how much the sun is out now (a place seen at noon in a film and at dusk in play)
        tall: 2.1,                                                          the tallest of them, in metres
        folk: true,                                                         people who stand still are in it too (else the light layer's own shade of whoever is near stays: who.mjs)
        thin: (mesh, paint) => 0..1,                                        how much of the sun a thing takes (a tent's cloth lets some through)
        skip: (mesh, paint) => true })                                      what throws none
   How: all that stands in the host is drawn once, laid flat along the sun's way on each surface, into a small picture; the picture is laid there. Nothing is worked out again as it plays, no light is added, no paint is touched: one card a surface. */
const VERT = `
#include <common>
#include <skinning_pars_vertex>
uniform vec3 shO, shU, shV, shN, shS; uniform mat4 shInv; varying vec2 vShUv; varying float vShT;
#ifdef SHMAP
uniform mat3 shMapT;
#endif
void main() {
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 w = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
  w = instanceMatrix * w;
  #endif
  w = shInv * modelMatrix * w; vec3 q = w.xyz - shO; float h = dot( q, shN ); q -= shS * ( h / dot( shS, shN ) ); vShT = h;
  #ifdef SHMAP
  vShUv = ( shMapT * vec3( uv, 1.0 ) ).xy;
  #else
  vShUv = vec2( 0.0 );
  #endif
  gl_Position = vec4( dot( q, shU ) * 2.0 - 1.0, dot( q, shV ) * 2.0 - 1.0, 0.0, 1.0 );
}`, FRAG = `
varying vec2 vShUv; varying float vShT;
#ifdef SHMAP
uniform sampler2D shMap; uniform float shCut;
#endif
uniform float shA;
void main() { if ( vShT < 0.03 ) discard;
  #ifdef SHMAP
  if ( texture2D( shMap, vShUv ).a < shCut ) discard;
  #endif
  gl_FragColor = vec4( shA ); }`;
const LAYV = `varying vec2 vU;
#ifdef SHTWO
uniform vec3 shO2, shU2, shV2; uniform mat4 shInv; varying vec2 vU2;
#endif
#include <common>
#include <fog_pars_vertex>
void main() { vU = uv;
  #include <begin_vertex>
  #ifdef SHTWO
  { vec3 q = ( shInv * modelMatrix * vec4( transformed, 1.0 ) ).xyz - shO2; vU2 = vec2( dot( q, shU2 ), dot( q, shV2 ) ); }
  #endif
  vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 ); gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`, LAYF = `uniform sampler2D shP; uniform vec2 shPx; uniform vec3 shC; uniform float shD; uniform float shE; uniform float shB; varying vec2 vU;
#ifdef SHTWO
uniform sampler2D shP2; varying vec2 vU2;
#endif
#include <common>
#include <fog_pars_fragment>
/* (2 Jan 2027, Chad's R334 and R395, no hard edge: ITS SOFT EDGE FELL IN FOUR STEPS WHEREVER THE LENS STOOD NEAR. Four points of the sheet were read, each softened by so many levels more than the distance asks; near, the distance asks for less than nothing, the two cancelled, and the grass of the wai khru ground had three lines across it where its shade should fade. What each point is softened by is never less than the edge is wide now, near or far) */
void main() { vec2 e = shPx, sz = vec2( textureSize( shP, 0 ) ), gx = dFdx( vU ), gy = dFdy( vU ); float w9 = exp2( shB ); gx *= max( 1.0, w9 / max( length( gx * sz ), 1e-5 ) ); gy *= max( 1.0, w9 / max( length( gy * sz ), 1e-5 ) );
  float a = ( textureGrad( shP, vU + e * vec2( 0.9, 0.35 ), gx, gy ).r + textureGrad( shP, vU + e * vec2( -0.35, 0.9 ), gx, gy ).r + textureGrad( shP, vU + e * vec2( -0.9, -0.35 ), gx, gy ).r + textureGrad( shP, vU + e * vec2( 0.35, -0.9 ), gx, gy ).r ) * 0.25;
  vec2 b = min( vU, 1.0 - vU ); a *= smoothstep( 0.0, max( shE, 0.0001 ), min( b.x, b.y ) );
  #ifdef SHTWO
  { vec2 q = step( vec2( 0.0 ), vU2 ) * step( vU2, vec2( 1.0 ) ); a *= 1.0 - q.x * q.y * texture2D( shP2, vU2 ).r; }
  #endif
  if ( a < 0.004 ) discard;
  gl_FragColor = vec4( shC, a * shD );
  #ifdef USE_FOG
  #ifdef FOG_EXP2
  gl_FragColor.a *= exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
  gl_FragColor.a *= 1.0 - smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export function sunOf(THREE, { gl, keep, live, told, whole, low: LOW }) {
  const SC = new THREE.Scene(), CAM = new THREE.Camera(), all = []; SC.matrixWorldAutoUpdate = false; SC.matrixAutoUpdate = false;
  const V3 = (a) => new THREE.Vector3(...a), shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  function sun(host, { way = [0.7, 0.6, -0.4], on = [], dark = 0.42, tint = 0x0b1018, lift = 0.028, men = null, when = null, tall = 2.1, trees = [], skip = null, thin = null, folk = false, fog = false, edge = 0.02 } = {}) {
    const U = { shO: { value: V3([0, 0, 0]) }, shU: { value: V3([0, 0, 0]) }, shV: { value: V3([0, 0, 0]) }, shN: { value: V3([0, 1, 0]) }, shS: { value: V3(way).normalize() }, shInv: { value: new THREE.Matrix4() } }, mats = new Map(), S = { drawn: false, on: [], men, host, lift, folk: !!(folk || men) };
    /* the paint a thing is drawn with into the shade: one for whatever is solid, one for each sheet of leaves cut out of a picture */
    const matOf = (m, o) => { const tk = thin ? thin(o, m) : 1, cut = m.map && (m.alphaTest > 0 || m.alphaToCoverage || (m.transparent && m.depthWrite)), id = (cut ? m.map.uuid : '') + (tk == null ? 1 : tk); if (!mats.has(id)) { const M = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({ shA: { value: tk == null ? 1 : tk } }, U, cut ? { shMap: { value: m.map }, shMapT: { value: m.map.matrix }, shCut: { value: Math.max(0.2, Math.min(0.5, m.alphaTest || 0.4)) } } : {}), defines: cut ? { SHMAP: 1 } : {}, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor })); M.name = 'props:shade'; if (cut) m.map.updateMatrix(); mats.set(id, M); } return mats.get(id); };
    /* (one drawn many times is thinned to what the lens sees: here every one of them throws its shade) */
    const twin = (o) => { const m = Array.isArray(o.material) ? o.material[0] : o.material, M = matOf(m, o); let p; if (o.isSkinnedMesh) { p = new THREE.SkinnedMesh(o.geometry, M); p.bindMode = o.bindMode; p.bind(o.skeleton, o.bindMatrix); p.bindMatrixInverse.copy(o.bindMatrixInverse); } else if (o.isInstancedMesh) { const u = o.userData.__ic, n = u ? u.n : o.count; p = new THREE.InstancedMesh(o.geometry, M, 1); p.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array((u ? u.full : o.instanceMatrix.array).subarray(0, n * 16)), 16); p.count = n; } else p = new THREE.Mesh(o.geometry, M); p.matrixAutoUpdate = p.matrixWorldAutoUpdate = false; p.matrixWorld.copy(o.matrixWorld); p.frustumCulled = false; p.userData.of = o; return p; };
    const casts = (o) => { if (!o.isMesh || o.userData.shadeOff || (o.isSkinnedMesh && !folk) || /^props:(shade|sea|dome|afloat|far)/.test(o.name)) return false; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || !m.visible || (m.transparent && !m.depthWrite) || (m.transparent && m.opacity < 0.6) || m.side === THREE.BackSide) return false; return !(skip && skip(o, m)); };
    const layOf = (T, W, H, dk, eg, G, sf = 1) => { const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { shP: { value: T.texture }, shPx: { value: new THREE.Vector2(sf / W, sf / H) }, shB: { value: Math.max(0, Math.log2(sf) - 0.3) }, shC: { value: new THREE.Color(tint) }, shD: { value: dk }, shE: { value: eg } }, G ? { shP2: { value: G.T.texture }, shO2: { value: G.o }, shU2: { value: G.u }, shV2: { value: G.v }, shInv: U.shInv } : {}), defines: G ? { SHTWO: 1 } : {}, vertexShader: LAYV, fragmentShader: LAYF, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog })); m.name = 'props:shade'; m.userData.fromFile = 1; return m; };
    for (const P of on) { const u = V3(P.u), v = V3(P.v), n = new THREE.Vector3().crossVectors(v, u).normalize(), s = U.shS.value; if (n.dot(s) < 0) n.negate(); if (n.dot(s) < 0.03) continue; const w = u.length(), h = v.length(), px = Math.min(P.px || 1024, LOW ? 1536 : 2048), W = w >= h ? px : Math.round(px * w / h), H = w >= h ? Math.round(px * h / w) : px;
      const T = keep(new THREE.WebGLRenderTarget(W, H, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter })); T.texture.anisotropy = 4; T.texture.name = 'props:shade';
      const g = keep(new THREE.BufferGeometry()), o = V3(P.at).addScaledVector(n, lift), c = [o, o.clone().add(u), o.clone().add(u).add(v), o.clone().add(v)]; g.setAttribute('position', new THREE.Float32BufferAttribute(c.flatMap(q => q.toArray()), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(c.flatMap(() => n.toArray()), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
      const m = layOf(T, W, H, dark * (P.dark == null ? 1 : P.dark), P.edge == null ? edge : P.edge, null, Math.max(1, (P.soft || 0) * W / w * 0.8));
      const d = new THREE.Mesh(g, m); d.name = 'props:shade'; d.renderOrder = 1; d.castShadow = d.receiveShadow = false; d.visible = false; host.add(d); d.updateMatrixWorld(true); told.drawn++; told.tris += 2; S.on.push({ T, d, m, dk: m.uniforms.shD.value, o: V3(P.at), u: u.clone().divideScalar(w * w), v: v.clone().divideScalar(h * h), n }); }
    /* a tree behind the lens: a trunk, its limbs and a crown of leaves in clumps, for its shade alone */
    const crowns = trees.map(([x, z, h, r], k) => { let s = 11 + k * 7; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, P = [], tri = (a, b, c) => P.push(...a, ...b, ...c), bar = (a, b, w) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), q = Math.abs(d[1]) > 0.9 * l ? [1, 0, 0] : [0, 1, 0], c = [d[1] * q[2] - d[2] * q[1], d[2] * q[0] - d[0] * q[2], d[0] * q[1] - d[1] * q[0]], m = Math.hypot(...c) || 1, e = c.map(v => v / m * w), f = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]].map(v => v / l); for (const g of [e, f]) { const A = a.map((v, i) => v - g[i]), B = a.map((v, i) => v + g[i]), C = b.map((v, i) => v + g[i] * 0.5), D = b.map((v, i) => v - g[i] * 0.5); tri(A, B, C); tri(A, C, D); } };
      const top = [x, h * 0.55, z]; bar([x, 0, z], top, 0.17); for (let i = 0; i < 30; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r, c = [x + Math.cos(a) * q, h + (R() - 0.35) * r * 0.42 * (1 - q / r * 0.6), z + Math.sin(a) * q], w = r * (0.13 + R() * 0.15); if (i % 3 === 0) bar(top, c, 0.05); for (let j = 0; j < 150; j++) { const u = R() * 6.283, v = Math.acos(2 * R() - 1), l = w * Math.cbrt(R()), p = [c[0] + l * Math.sin(v) * Math.cos(u), c[1] + l * 0.6 * Math.cos(v), c[2] + l * Math.sin(v) * Math.sin(u)], z1 = 0.035 + R() * 0.05, t = R() * 6.283, e = [Math.cos(t) * z1, (R() - 0.5) * z1, Math.sin(t) * z1], f = [-Math.sin(t) * z1 * 1.7, (R() - 0.5) * z1, Math.cos(t) * z1 * 1.7]; tri(p.map((v, i) => v - e[i]), p.map((v, i) => v + e[i]), p.map((v, i) => v + f[i])); } }
      const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const o = new THREE.Mesh(g, keep(new THREE.MeshBasicMaterial())); o.matrixAutoUpdate = false; return o; });
    S.draw = () => { if (!live() || !S.on.length) return; if (whole) whole(); host.updateWorldMatrix(true, true); U.shInv.value.copy(host.matrixWorld).invert(); const L = [], mov = new Set((men ? men() : []).filter(Boolean)); (function walk(o) { if (!o.visible || mov.has(o)) return; if (casts(o)) L.push(o); for (const c of o.children) walk(c); })(Object.assign(Object.create(host), { visible: true })); for (const r of crowns) { r.matrixWorld.copy(host.matrixWorld); L.push(r); }
      SC.children.length = 0; for (const o of L) { const p = twin(o); SC.children.push(p); p.parent = SC; } put(S.on.map(P => [P, P.T])); for (const p of SC.children) { if (p.isInstancedMesh) p.dispose(); } SC.children.length = 0; for (const P of S.on) P.d.visible = !when || when() > 0.004; S.n = L.length; S.drawn = true; };
    const put = (J) => { const was = gl.getRenderTarget(), ac = gl.autoClear, cc = new THREE.Color(), ca = gl.getClearAlpha(), sa = gl.shadowMap.autoUpdate, sn = gl.shadowMap.needsUpdate, see = gl.encSee; gl.getClearColor(cc); gl.autoClear = true; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = false; gl.encSee = null; gl.setClearColor(0, 1); for (const [P, T] of J) { U.shO.value.copy(P.o); U.shU.value.copy(P.u); U.shV.value.copy(P.v); U.shN.value.copy(P.n); gl.setRenderTarget(T); gl.render(SC, CAM); } gl.setRenderTarget(was); gl.setClearColor(cc, ca); gl.autoClear = ac; gl.shadowMap.autoUpdate = sa; gl.shadowMap.needsUpdate = sn; gl.encSee = see; };
    /* whoever moves: a picture of his own that goes with him, drawn again each time he is seen; where the place's own shade already lies, his is not laid over it */
    const M = new Map(); const manOf = (o, w, h, G, w9) => { if (!w9 && M.has(o)) return M.get(o); const N = LOW ? 192 : 320, NW = Math.round(N * Math.min(3, Math.max(1, w / h))), NH = Math.round(N * Math.min(3, Math.max(1, h / w))), T = keep(new THREE.WebGLRenderTarget(NW, NH, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter })), g = keep(new THREE.PlaneGeometry(1, 1)); g.rotateX(-Math.PI / 2); const m = layOf(T, NW / 0.8, NH / 0.8, dark, 0.01, G), d = new THREE.Mesh(g, m); d.name = 'props:shade'; d.renderOrder = 1; host.add(d); told.drawn++; const tw = [], bx = (o.userData.shade || {}).box; if (bx) { const g = keep(new THREE.BoxGeometry(...bx)); g.translate(0, bx[1] / 2 + 0.25, 0); const q = new THREE.Mesh(g, keep(new THREE.MeshBasicMaterial())); q.userData.rides = o; tw.push(q); } else o.traverse(q => { if (q.isMesh && q.visible) tw.push(q); }); const e = { o, T, d, m, tw: null, L: tw, P: { o: new THREE.Vector3(), u: new THREE.Vector3(), v: new THREE.Vector3(), n: new THREE.Vector3(0, 1, 0) } }; if (!w9) M.set(o, e); return e; };
    /* GOT READY BEHIND THE LOADING SCREEN (31 Dec 2026, Chad's R375): the ground's own shade drawn once, and one of a person of each kind of body, so that the programs both are drawn with are there; a person's had been made as the first of them walked into the sun. Nothing of it is kept: what stands visible on a person is asked for when he is really there */
    S.warm = () => { S.draw(); S.seen = false; if (!live() || !men || !S.on.length) return; const R0 = S.on.find(P => P.n.y > 0.9), kinds = new Set(); if (!R0) return; for (const o of men().filter(Boolean)) { let k = ''; o.traverse(q => { if (q.isMesh) k += (q.isSkinnedMesh ? 's' : 'm') + Object.keys(q.geometry.morphAttributes || {}).length; }); k = [...new Set(k.match(/../g) || [])].sort().join() + ((o.userData.shade || {}).box ? 'b' : ''); if (kinds.has(k)) continue; kinds.add(k); const e = manOf(o, 1, 1, R0, 1); e.m.uniforms.shP2.value = R0.T.texture; e.d.visible = false; SC.children.length = 0; for (const p of e.L.map(twin)) { SC.children.push(p); p.parent = SC; } e.P.u.set(1, 0, 0); e.P.v.set(0, 0, -1); put([[e.P, e.T]]); SC.children.length = 0; } };
    S.frame = () => { if (!live() || !shown(host)) { return; } if (when) { const k = Math.max(0, Math.min(1, when())); S.k = k; for (const P of S.on) { P.d.visible = S.drawn && k > 0.004; P.m.uniforms.shD.value = P.dk * k; } if (k <= 0.004) { S.seen = false; for (const e of M.values()) e.d.visible = false; return; } } if (!S.drawn || !S.seen) { S.draw(); S.seen = true; } if (!men || !S.on.length) return; const L = men().filter(Boolean); for (const e of M.values()) e.d.visible = false; if (!L.length) return; host.updateWorldMatrix(true, false); U.shInv.value.copy(host.matrixWorld).invert();
      const s = U.shS.value, k = new THREE.Vector3(), J = []; const flat = S.on.filter(P => P.n.y > 0.9); L.forEach((o) => { if (!shown(o)) return; o.updateWorldMatrix(true, true); k.setFromMatrixPosition(o.matrixWorld).applyMatrix4(U.shInv.value); const R0 = flat.find(P => { const q = k.clone().sub(P.o), a = q.dot(P.u), b = q.dot(P.v); return a > -0.1 && a < 1.1 && b > -0.1 && b < 1.1 && Math.abs(k.y - P.o.y) < 3; }); if (!R0) return;      /* (he is somewhere else) */ const Z = o.userData.shade || {}, rx = Z.x || 0.95, rz = Z.z || 0.95, H = Z.h || tall, dx = -s.x / s.y * H, dz = -s.z / s.y * H, w = Math.abs(dx) + 2 * rx, h = Math.abs(dz) + 2 * rz, x0 = k.x + Math.min(0, dx) - rx, z0 = k.z + Math.min(0, dz) - rz, y = R0.o.y, e = manOf(o, w, h, R0); e.m.uniforms.shP2.value = R0.T.texture; e.m.uniforms.shO2.value = R0.o; e.m.uniforms.shU2.value = R0.u; e.m.uniforms.shV2.value = R0.v; e.P.o.set(x0, y, z0 + h); e.P.u.set(1 / w, 0, 0); e.P.v.set(0, 0, -1 / h); e.d.position.set(x0 + w / 2, y + lift + 0.002, z0 + h / 2); e.d.scale.set(w, 1, h); e.d.visible = true; e.d.updateMatrixWorld(true); if (!e.tw) e.tw = e.L.map(twin); J.push(e); });
      for (const e of J) { SC.children.length = 0; for (const p of e.tw) { const o = p.userData.of.userData.rides || p.userData.of; if (!shown(o)) continue; p.matrixWorld.copy(o.matrixWorld); if (p.isSkinnedMesh) p.bindMatrixInverse.copy(o.bindMatrixInverse); SC.children.push(p); p.parent = SC; } put([[e.P, e.T]]); SC.children.length = 0; } };
    all.push(S); return S; }
  /* the one that is seen now: the piece of ground it has (the light layer leaves the sun's shade there to it), and whether its people are in it */
  const B = new THREE.Vector3(); const now = () => { for (const S of all) if (S.drawn && S.on.length && !(S.k < 0.5) && shown(S.host)) { const G = S.on.filter(P => P.n.y > 0.9); if (!G.length) continue; const q = [1e9, 1e9, -1e9, -1e9]; let y = 0; for (const P of G) { if (Math.abs(P.o.y - G[0].o.y) > 0.02) continue; const b = P.d.geometry; if (!b.boundingBox) b.computeBoundingBox(); for (const c of [b.boundingBox.min, b.boundingBox.max]) { B.copy(c).applyMatrix4(S.host.matrixWorld); y = B.y; q[0] = Math.min(q[0], B.x); q[1] = Math.min(q[1], B.z); q[2] = Math.max(q[2], B.x); q[3] = Math.max(q[3], B.z); } } return { box: q, y: y - S.lift, folk: S.folk }; } return null; };
  return { sun, now, frame() { for (const S of all) S.frame(); }, warm() { for (const S of all) S.warm(); }, told: () => all.map(S => ({ drawn: S.drawn, n: S.n, on: S.on.length })) };
}
