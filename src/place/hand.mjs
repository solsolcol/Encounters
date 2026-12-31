/* hand.mjs · REAL SKIN ON THE PLAYER'S OWN HAND, AND THE LIGHT OF THE PLACE ON IT (28 Dec 2026; Chad's R307, R308: "improve lighting and graphics all around ... all the older chapters suddenly feels like old 2000s game"). The hand is in every picture of play and was one flat colour: plastic. Its shape, bones, poses, size and place on the screen are not touched.
     the skin     hand_skin.jpg, hand_grain.jpg (tools/place/handskin.py, worked out from its own bones: joints, creases, nails, veins, the fine net of lines), laid over whatever colour the chapter gives it: over its mean
     light in it  skin is not wood: where a lamp's light grazes and just passes, a little of it comes through, red
     the place    the two lights of the hands' own scene take the colour, the side and part of the strength of the light where the lens stands (src/place, `around`), just before the hands are drawn, and are given back right after: red beside an altar, warm under a lamp, dim in a corner
   Only in a chapter with a row in looks.json; else, and until its two pictures are there, everything is as it was. */
import { ownDice, dicedAll } from './dice.mjs';
const LUM = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
export function handLib(THREE, { bytes, has, beside, off }) {
  const dot = (r, g, b, srgb) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  const U = { hsOn: { value: 0 }, hsT: { value: dot(0xC0, 0x8E, 0x6E, true) }, hsG: { value: dot(128, 128, 158) }, hsB: { value: new THREE.Color(0xC08E6E) } }, told = { on: false, lit: false, r: 1, c: null, d: null }; let want = false, got = null;
  const read = (k, srgb) => bytes(k).then(b => createImageBitmap(new Blob([b], { type: 'image/jpeg' }), { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })).then(ownDice(im => { const t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }));
  function on(v) { want = !!v && !off && has('hand_skin') && has('hand_grain'); told.on = want; U.hsOn.value = 0; S.n = 0; if (!want) return; if (!got) { got = Promise.all([read('hand_skin', true), read('hand_grain', false)]).then(([a, b]) => { U.hsT.value = a; U.hsG.value = b; }); got.catch(e => { got = null; console.warn("the hand's skin:", String(e && e.message || e)); }); if (beside) beside('hand_skin', got.catch(() => { })); } got.then(() => { U.hsOn.value = want ? 1 : 0; }, () => { }); }
  /* (the right hand's paint, and the left's, which is a copy of it: main.js `buildPrayerArm`. Whose skin is on is kept HERE, by the paint itself: it stood in the paint's own notes, a copied paint takes the notes with it and loses what was laid on it, and so his left hand was plastic beside the right wherever both are seen: Chad's R383, 31 Dec 2026) */
  const worn = new WeakSet(); function dress(m) { if (!m || !m.isMeshStandardMaterial || worn.has(m)) return; worn.add(m); const own = Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile') ? m.onBeforeCompile : null; m.defines = Object.assign(m.defines || {}, { USE_UV: '' });
    m.onBeforeCompile = function (sh, r) { if (own) own.call(this, sh, r); Object.assign(sh.uniforms, U); let f = sh.fragmentShader; const put = (at, s) => { if (!f.includes(at)) throw new Error('hand: no ' + at); f = f.replace(at, () => at + '\n' + s); };
      put('#include <common>', 'uniform float hsOn; uniform sampler2D hsT; uniform sampler2D hsG; uniform vec3 hsB;');
      /* (the map holds the hand in its upper half, drawn twice as high. Past a half is the forearm, a piece of its own, plain: the skin in the map gives way before its piece ends, tools/place/handskin.py) */
      put('#include <color_fragment>', 'float hsK = hsOn * smoothstep( 0.497, 0.482, vUv.y ); vec3 hsN = vec3( 0.5, 0.5, 0.62 ); if ( hsOn > 0.0 ) { vec2 q = vec2( vUv.x, min( vUv.y, 0.499 ) * 2.0 ); diffuseColor.rgb *= mix( vec3( 1.0 ), texture2D( hsT, q ).rgb / hsB, hsK ); hsN = texture2D( hsG, q ).rgb; }');
      put('#include <roughnessmap_fragment>', 'if ( hsOn > 0.0 ) roughnessFactor = mix( roughnessFactor, roughnessFactor * hsN.b / 0.62 * 0.86, hsK );');
      put('#include <normal_fragment_maps>', 'if ( hsOn > 0.0 ) { vec3 e0 = dFdx( - vViewPosition ), e1 = dFdy( - vViewPosition ); vec2 s0 = dFdx( vUv ), s1 = dFdy( vUv ); vec3 c1 = cross( e1, normal ), c0 = cross( normal, e0 ), a = c1 * s0.x + c0 * s1.x, b = c1 * s0.y + c0 * s1.y; float t = max( dot( a, a ), dot( b, b ) ); vec2 g = ( hsN.rg * 2.0 - 1.0 ) * hsK * 1.15; if ( t > 0.0 ) normal = normalize( normal + ( a * g.x + b * g.y ) * inversesqrt( t ) ); }');
      put('#include <lights_fragment_begin>', `if ( hsOn > 0.0 ) { vec3 hsS = vec3( 0.0 ); float hsD;
#if NUM_DIR_LIGHTS > 0
#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) { hsD = dot( normal, directionalLights[ i ].direction ); hsS += directionalLights[ i ].color * max( 0.0, saturate( ( hsD + 0.5 ) / 1.5 ) - saturate( hsD ) ); }
#pragma unroll_loop_end
#endif
reflectedLight.directDiffuse += hsS * vec3( 0.50, 0.15, 0.07 ) * diffuseColor.rgb * RECIPROCAL_PI * hsOn; }`);
      sh.fragmentShader = f; };
    m.customProgramCacheKey = () => 'hand'; m.needsUpdate = true; }
  /* ---- the place's own light on it */
  const S = { c: new THREE.Color(1, 1, 1), d: new THREE.Vector3(), r: 1, n: 0 }, kc = new THREE.Color(), kp = new THREE.Vector3(), hc = new THREE.Color(), hg = new THREE.Color(), c0 = new THREE.Color(), d0 = new THREE.Vector3(), Q = new THREE.Quaternion(); let ki = 0;
  function lay(q, key, hemi, camera) { told.lit = false; if (!(U.hsOn.value > 0) || !q) { S.n = 0; return false; } const l = LUM(q.c); if (!(l > 1e-6)) return false; const e = S.n++ ? 0.1 : 1; c0.copy(q.c).multiplyScalar(1 / l); c0.r = Math.min(2.6, c0.r); c0.g = Math.min(2.6, c0.g); c0.b = Math.min(2.6, c0.b); S.c.lerp(c0, e); S.d.lerp(q.d, e); S.r += (Math.max(0.05, Math.min(6, q.r)) - S.r) * e;
    kc.copy(key.color); kp.copy(key.position); ki = key.intensity; hc.copy(hemi.color); hg.copy(hemi.groundColor); const k = 0.72 * q.w; key.color.lerp(c0.copy(S.c).multiplyScalar(LUM(kc)), k); key.intensity = ki * (1 + k * (Math.max(0.62, Math.min(1.75, Math.pow(S.r, 0.6))) - 1)); hemi.color.lerp(c0.copy(S.c).multiplyScalar(LUM(hc)), k * 0.6); hemi.groundColor.lerp(c0.copy(S.c).multiplyScalar(LUM(hg)), k * 0.4);
    /* (from the side it comes from, as this lens sees that side; never quite from behind what one sees of the hand) */ d0.copy(S.d).applyQuaternion(camera.getWorldQuaternion(Q).invert()); const w = Math.min(1, d0.length() * 1.6); if (w > 0.05) { d0.normalize(); d0.z = Math.max(-0.25, d0.z); key.position.normalize().lerp(d0, 0.85 * w * q.w); if (key.position.lengthSq() < 0.01) key.position.copy(kp); } key.updateMatrixWorld(); told.lit = true; told.r = +S.r.toFixed(2); told.c = S.c.toArray().map(v => +v.toFixed(2)); told.d = key.position.toArray().map(v => +v.toFixed(2)); return true; }
  function back(key, hemi) { key.color.copy(kc); key.position.copy(kp); key.intensity = ki; hemi.color.copy(hc); hemi.groundColor.copy(hg); key.updateMatrixWorld(); }
  return dicedAll({ on, dress, lay, back, told });
}
