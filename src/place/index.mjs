/* index.mjs · THE PLACE'S OWN SHADE, IN EVERY CHAPTER (v35.0, 28 Dec 2026; the hundred-and-twenty-seventh seam. Chad's R307: his cameras, shots and staging untouched, "improve lighting and graphics all around"; R308: "all the older chapters suddenly feels like old 2000s game compared to ep 5 chp 5").
   Measured on the older chapters that evening: one even light, one key light that went through every wall and roof, no shade anywhere where two things meet, no surface with a grain of its own (a camp yard of sixty-one paints and not one bump map). That is what a game of 2000 looked like, and it is the same in all twenty-four, so it is mended once, here.
   WHAT IT KNOWS is worked out before, from the chapter's own walls and things (tools/place: take.mjs, place.cpp), for every point of a grid over each place its films look at: how far the nearest surface is, how much of the key light gets there past walls, roofs and trees, how much open sky stands over it, how open the air is. One small file a chapter (`assets/place_<key>.bin`).
   WHAT IT DOES, in the paint of whatever stands there, with no light added and nothing drawn twice: the soft dark where a wall meets a floor, under a table, behind a cupboard; the shade a roof or a tree throws, soft at its edge, on a phone too; less sky under a roof than outside it. A place is as bright where the lens stands as it was: what is laid is measured against that.
   NOTHING OF A CHAPTER IS CHANGED: no film, lens, light, model, picture or save; a chapter without a file is drawn to the last bit as before; `?opt=place:0` takes it off. Paint that gives its own light (a lamp, a screen, Grandmaster Pho) is left alone. */
import SKINS from './skins.json';
const HEAD = `
uniform highp sampler3D plT; uniform vec3 plLo; uniform vec3 plIn; uniform vec4 plK; uniform vec4 plM; uniform vec3 plD;
float plAO = 1.0, plKy = 1.0, plSk = 1.0;
void plRead( vec3 p, vec3 n ) {
  vec3 u = ( p - plLo ) * plIn, e = min( u, 1.0 - u ); float w = smoothstep( 0.0, 0.05, min( e.x, e.z ) ) * step( 0.0, e.y ); if ( w <= 0.0 ) return;
  vec4 a = texture( plT, u + n * plD.x * plIn ), b = texture( plT, u + n * plD.y * plIn ); float c = texture( plT, u + n * plD.z * plIn ).r;
  float o = 1.0 - 0.42 * ( 1.0 - min( 1.0, a.r * plM.w / plD.x + 0.03 ) ) - 0.34 * ( 1.0 - min( 1.0, b.r * plM.w / plD.y + 0.02 ) ) - 0.24 * ( 1.0 - min( 1.0, c * plM.w / plD.z + 0.02 ) );
  float q = clamp( b.a * plM.z, 0.0, 1.15 ); plAO = mix( 1.0, clamp( o, 0.0, 1.0 ) * mix( 1.0, q, 0.6 ), plK.x * w );
  plKy = mix( 1.0, smoothstep( 0.02, 0.98, b.g ), plK.y * w ); plSk = mix( 1.0, clamp( ( b.b + 0.1 ) * plM.y, 0.42, 1.35 ), plK.z * w * ( 0.65 + 0.35 * n.y ) );
}
`;
/* (read where the paint's own grain is worked out, before the light: what a corner has gathered is in the paint too) */
const READ = '\nvec3 plP = ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz + cameraPosition, plN = inverseTransformDirection( nonPerturbedNormal, viewMatrix ); plRead( plP, plN );\n';
/* A REAL SURFACE UNDER HIS COLOUR (R307, R308): what was built as one plain colour is given the grain of the real thing (skins.json: scans of real walls, roads, boards and tiles, Poly Haven's, CC0), laid on in the world's own metres so that every wall has the same, its colour left as he had it: how light and dark the real one varies about its own mean, which way its surface leans, where it is
   smoother; a second look at it seven times as wide, so that no pattern is seen to repeat; and the dirt that gathers where two things meet. skA: tiles a metre, how much it varies, how much it leans, how much smoother or rougher than his; skB: how much of the wide look, how much dirt */
const SHEAD = '\nuniform sampler2D skT; uniform vec4 skA; uniform vec4 skB;\n';
const SKIN = `
{ vec3 a = abs( plN ), dx = dFdx( plP ), dy = dFdy( plP ), T, B; vec2 u, ux, uy;
  if ( a.y > 0.7 ) { u = plP.xz; ux = dx.xz; uy = dy.xz; T = vec3( 1.0, 0.0, 0.0 ); B = vec3( 0.0, 0.0, 1.0 ); } else if ( a.x > a.z ) { u = plP.zy; ux = dx.zy; uy = dy.zy; T = vec3( 0.0, 0.0, 1.0 ); B = vec3( 0.0, 1.0, 0.0 ); } else { u = plP.xy; ux = dx.xy; uy = dy.xy; T = vec3( 1.0, 0.0, 0.0 ); B = vec3( 0.0, 1.0, 0.0 ); }
  vec3 t = textureGrad( skT, u * skA.x, ux * skA.x, uy * skA.x ).rgb; float w = textureGrad( skT, u.yx * skA.x * 0.143 + 0.37, ux.yx * skA.x * 0.143, uy.yx * skA.x * 0.143 ).r; float l = min( t.r * t.r * 4.0, 2.6 ), m = w * w * 4.0 - 1.0;
  float d = ( 1.0 - plAO ) * skB.y * ( 0.55 + 0.45 * clamp( 1.4 - l, 0.0, 1.0 ) );
  diffuseColor.rgb *= max( 0.25, 1.0 + skA.y * ( l - 1.0 ) + skB.x * clamp( m, -0.8, 0.8 ) ) * ( 1.0 - d ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.0, 0.93, 0.84 ), min( 1.0, d * 1.5 ) );
  vec2 q = ( t.gb * 2.0 - 1.0 ) * skA.z; vec3 n = inverseTransformDirection( normal, viewMatrix ); n = normalize( n + T * q.x + B * q.y ); normal = normalize( ( viewMatrix * vec4( n, 0.0 ) ).xyz );
#ifdef STANDARD
  roughnessFactor = clamp( roughnessFactor * skA.w * ( 1.0 - 0.22 * ( l - 1.0 ) * step( 0.001, skA.y ) ) + d * 0.3, 0.08, 1.0 );
#endif
}
`;
/* (the shade of two things that meet is never black, nor grey: what light there is has been from one to the other, and has taken their colour) */
const LAY = `
{ vec3 plA = clamp( diffuseColor.rgb, 0.0, 1.0 ) * 0.9; vec3 plB = max( vec3( plAO ), ( ( plAO * ( 2.0404 * plA - 0.3324 ) + ( - 4.7951 * plA + 0.6417 ) ) * plAO + ( 2.7552 * plA + 0.6903 ) ) * plAO );
  reflectedLight.indirectDiffuse *= plB * plSk; reflectedLight.indirectSpecular *= plAO; reflectedLight.directDiffuse *= mix( 1.0, plAO, 0.45 ); reflectedLight.directSpecular *= mix( 1.0, plAO, 0.6 ); }
#ifdef PLLEAF
/* (a leaf is lit through: from behind it glows its own green; a card turned from the sun was black) */
{ vec3 lf = diffuseColor.rgb * RECIPROCAL_PI; vec3 kl = vec3( 0.0 );
#if NUM_DIR_LIGHTS > 0
  kl = directionalLights[ 0 ].color * plKy;
#endif
  reflectedLight.indirectDiffuse += lf * ( kl * 0.42 * vec3( 1.0, 1.1, 0.6 ) + ambientLightColor * 0.5 ) * mix( 1.0, plAO, 0.5 ); }
#endif
`;
const KIND = /#include <lights_(?:physical|lambert|phong|toon)_fragment>/;
export function placeLib(THREE, { scene, camera, bytes, has, beside, off = false }) {
  const none = new THREE.Data3DTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, 1); none.needsUpdate = true;
  const mk = () => ({ plT: { value: none }, plLo: { value: new THREE.Vector3() }, plIn: { value: new THREE.Vector3(1, 1, 1) }, plK: { value: new THREE.Vector4(0, 0, 0, 0) }, plM: { value: new THREE.Vector4(1, 1, 1, 1) }, plD: { value: new THREE.Vector3(0.1, 0.3, 0.9) } });
  const U = mk(), W = mk(); for (const k of ['plT', 'plLo', 'plIn', 'plM', 'plD']) W[k] = U[k];      // (W: people, on whom it is laid more lightly)
  let key = '', V = [], cur = null, run = 0, n = 0, soft = 1; const dressed = new WeakSet(), told = { key: '', places: 0, paints: 0, at: -1, mb: 0 };
  const smo = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function put(sh, own) { Object.assign(sh.uniforms, own); let f = sh.fragmentShader; if (!f.includes('#include <lights_fragment_begin>') || !KIND.test(f) || !f.includes('#include <aomap_fragment>')) return;
    if (!f.includes('#include <normal_fragment_maps>')) return; f = f.replace('#include <common>', () => '#include <common>' + HEAD + (own.skT ? SHEAD : '')).replace('#include <normal_fragment_maps>', () => '#include <normal_fragment_maps>' + READ + (own.skT ? SKIN : ''));
    f = f.replace('#include <lights_fragment_begin>', () => THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= UNROLLED_LOOP_INDEX == 0 ? plKy : 1.0;')).replace('#include <aomap_fragment>', () => '#include <aomap_fragment>' + LAY); sh.fragmentShader = f; }
  /* which real surface a paint is: the chapter's own table by the paint as it is written (its colour, how rough, how much of a metal, whether it has a picture: `e2c5: { 'dfd8c4/0.95/0': 'plaster' }`), `-`: none. Never a model's own paint (it came with its own), nor what gives light, nor glass, nor a person */
  const SK = new Map(), sign = (m) => (m.color ? m.color.getHexString() : '') + '/' + (m.roughness != null ? +m.roughness.toFixed(2) : 1) + '/' + (m.metalness != null ? +m.metalness.toFixed(2) : 0) + (m.map ? '/m' : '');
  function skinOf(m) { const T = SKINS.chapters && SKINS.chapters[key]; if (!T || !m.color || (m.userData && m.userData.fromFile)) return null; const v = T[sign(m)]; if (!v || v === '-') return null; const [k, ...how] = v.split(' '), K = SKINS.kinds[k]; if (!K) { console.warn('place: no such surface', v); return null; } const o = {}; for (const h of how) { const [a, b] = h.split('='); o[a] = b == null ? 1 : +b; } return { k, K, o }; }
  function sheet(k) { let e = SK.get(k); if (e) return e; const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 6; t.flipY = false; const grey = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); grey.needsUpdate = true; e = { value: grey }; SK.set(k, e);
    e.p = bytes('skin_' + k).then(b => createImageBitmap(new Blob([b], { type: 'image/jpeg' }), { imageOrientation: 'flipY', colorSpaceConversion: 'none' })).then(im => { t.image = im; t.needsUpdate = true; e.value = t; told.skins = (told.skins || 0) + 1; }).catch(x => console.warn('place: surface', k, String(x && x.message || x))); if (beside) beside('skin_' + k, e.p); return e; }
  function wear(m, own) { const s = skinOf(m); if (!s) return own; const { K, o, k } = s, tile = o.tile || K.tile; if (o.bare && m.map) { m.map = null; m.roughnessMap = null; if (m.color.getHex() === 0xffffff && o.bare > 1) m.color.setHex(o.bare); } return Object.assign({}, own, { skT: sheet(k), skA: { value: new THREE.Vector4(1 / tile, (o.v != null ? o.v : K.v != null ? K.v : 0.8), (o.n != null ? o.n : K.n != null ? K.n : 1), (o.r != null ? o.r : 1)) }, skB: { value: new THREE.Vector4(o.w != null ? o.w : K.w != null ? K.w : 0.35, o.d != null ? o.d : 0.55, 0, 0) } }); }
  function paint(m, body) { if (!m || dressed.has(m)) return; dressed.add(m); if (!(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshToonMaterial) || (m.userData && m.userData.placeOff) || m.blending === THREE.AdditiveBlending) return;
    const was = m.onBeforeCompile, own = Object.prototype.hasOwnProperty.call(m, 'customProgramCacheKey') ? m.customProgramCacheKey : null, k0 = was ? was.toString() : '', set = body ? W : wear(m, U); m.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r); put(sh, set); }; m.customProgramCacheKey = function () { return (body ? 'plw|' : set.skT ? 'pls|' : 'pl|') + (own ? own.call(this) : k0); }; if (m.alphaTest > 0 && m.side === THREE.DoubleSide && !body) m.defines = Object.assign(m.defines || {}, { PLLEAF: '' }); m.needsUpdate = true; told.paints++; }
  function dress(root = scene) { if (!V.length && !(SKINS.chapters && SKINS.chapters[key])) return 0; const a = told.paints; root.traverse(o => { if (o.isMesh && o.material) for (const m of Array.isArray(o.material) ? o.material : [o.material]) paint(m, o.isSkinnedMesh); }); return told.paints - a; }
  async function read(name, my) { const b = new Uint8Array(await bytes(name)); if (typeof DecompressionStream !== 'function') return; const raw = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); if (my !== run) return;
    const hl = new DataView(raw.buffer).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + hl))); let at = 4 + hl; const list = [];
    for (const P of H.places) { const [X, Y, Z] = P.size, N = X * Y * Z, h = P.half, M = h[0] * h[1] * h[2], O = new Uint8Array(N * 4); let p = 0; for (let i = 0; i < N; i++) { if (i % X === 0) p = 0; p = (p + raw[at + i]) & 255; O[i * 4] = p; } at += N;
      const C = [0, 1, 2].map(() => { const c = new Uint8Array(M); let q = 0; for (let i = 0; i < M; i++) { if (i % h[0] === 0) q = 0; q = (q + raw[at + i]) & 255; c[i] = q; } at += M; return c; });
      /* (the three smooth ones are kept at half the grid, and drawn out here to the whole of it) */
      const ax = (n, m) => { const r = []; for (let i = 0; i < n; i++) { const f = Math.max(0, Math.min(m - 1, (i + 0.5) * m / n - 0.5)), a = Math.floor(f); r.push([a, Math.min(m - 1, a + 1), f - a]); } return r; }, AX = ax(X, h[0]), AY = ax(Y, h[1]), AZ = ax(Z, h[2]); let i = 1;
      for (let z = 0; z < Z; z++) { const [z0, z1, fz] = AZ[z]; for (let y = 0; y < Y; y++) { const [y0, y1, fy] = AY[y], r00 = (z0 * h[1] + y0) * h[0], r01 = (z0 * h[1] + y1) * h[0], r10 = (z1 * h[1] + y0) * h[0], r11 = (z1 * h[1] + y1) * h[0], w00 = (1 - fz) * (1 - fy), w01 = (1 - fz) * fy, w10 = fz * (1 - fy), w11 = fz * fy;
        for (let x = 0; x < X; x++, i += 4) { const [x0, x1, fx] = AX[x]; for (let c = 0; c < 3; c++) { const D = C[c], a = w00 * D[r00 + x0] + w01 * D[r01 + x0] + w10 * D[r10 + x0] + w11 * D[r11 + x0], b = w00 * D[r00 + x1] + w01 * D[r01 + x1] + w10 * D[r10 + x1] + w11 * D[r11 + x1]; O[i + c] = a + (b - a) * fx + 0.5; } } } }
      const t = new THREE.Data3DTexture(O, X, Y, Z); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
      const S = [X * P.cell, Y * P.cell, Z * P.cell], sun = P.lens[0]; list.push({ P, t, lo: P.lo, S, d: [Math.max(0.10, P.cell * 0.95), Math.max(0.30, P.cell * 2.1), Math.max(0.85, P.cell * 4)], k: [P.ao != null ? P.ao : 0.92, P.key != null && P.kk != null ? P.kk : 0.88 * smo(0.12, 0.5, sun), P.sky != null ? P.sky : 0.75, 0], m: [1, 1 / (P.lens[1] + 0.1), 1 / Math.max(0.3, P.lens[2]), P.reach] }); told.mb += N * 4 / 1048576; }
    V = list; told.places = V.length; cur = null; look(true); dress(); }
  function look(whole) { const c = camera.matrixWorld.elements; let best = null, bd = 1e9; for (const v of V) { let d = 0; for (let k = 0; k < 3; k++) { const x = c[12 + k], a = v.lo[k], b = a + v.S[k]; d = Math.max(d, a - x, x - b); } if (v === cur) d -= 1.5; if (d < bd) { bd = d; best = v; } }
    if (best !== cur) { cur = best; told.at = best ? best.P.n : -1; if (best) { U.plT.value = best.t; U.plLo.value.fromArray(best.lo); U.plIn.value.set(1 / best.S[0], 1 / best.S[1], 1 / best.S[2]); U.plM.value.fromArray(best.m); U.plD.value.set(...best.d); } }
    const k = best && bd < 30 ? soft : 0; if (best) { U.plK.value.set(best.k[0] * k, best.k[1] * k, best.k[2] * k, 0); W.plK.value.set(best.k[0] * 0.5 * k, best.k[1] * 0.75 * k, best.k[2] * 0.6 * k, 0); } else { U.plK.value.set(0, 0, 0, 0); W.plK.value.copy(U.plK.value); } }
  return { get any() { return V.length > 0 || !!(SKINS.chapters && SKINS.chapters[key] && !off); }, told, dress, sign,
    begin(k) { run++; key = k; for (const v of V) v.t.dispose(); V = []; cur = null; told.key = k; told.places = 0; told.at = -1; told.mb = 0; U.plT.value = none; U.plK.value.set(0, 0, 0, 0); W.plK.value.set(0, 0, 0, 0); const a = 'place_' + k; if (off || !has(a)) return null; const my = run, p = read(a, my).catch(e => { console.warn('place:', k, String(e && e.message || e)); }); if (beside) beside(a, p); return p; },
    frame() { if (V.length) { camera.updateWorldMatrix(true, false); look(false); } if (++n % 40 === 0) dress(); },
    each(fn) { for (const v of V) fn(v); }, strength(s) { soft = s; } };
}
