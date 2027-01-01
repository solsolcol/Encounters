/* fire.mjs · A FIRE THAT IS FIRE, `ctx.props.fire` (1 Jan 2027, Chad's R396: "The fire in the incense burner also needs to be improved ... During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well"): joss paper burning in a drum was a flat orange disc under two dozen round dots.
     const F = ctx.props.fire(host, { at: [x, y, z], h, light, full, clock, burst, gain })      its foot (the top of what burns), in the host's own metres
   What is drawn was worked out as fire is (masters/up/ch1/fire/fire.py: the paper's gas, its heat and its smoke moved by the air over a drum's rim): sixty-four pictures that run into one another (ph_fire), and how bright each of them is (fire.json). Two of them burn one behind the other, half a turn apart, always with their face to whoever looks; over them sparks that rise, curl and go out.
     light, full   the chapter's own lamp of this fire, and how strong it is when the fire is whole: the flames sink and go out with it, whoever turns it down (a scene, an ending)
     F.level(t)    how bright the fire is at t, about 1: a lamp that follows it flickers as the flames leap, and not by a sum of waves
     clock         () => seconds; unsaid, the page's own
     gain, halo    how bright its flames are, and the air lit round it (by day: less of both)
     burst         () => 0..1: sparks thrown out of it (a drum kicked over)
     follow        (k, t) => told each time it is drawn how strong it burns: a place whose light was followed once with this fire in it is turned up and down with it
   No light is added and nothing casts: three small draws, and no picture of it is asked for where the build has none. */
import DATA from './fire.json';
const CARD_V = `
attribute vec4 seat; uniform vec2 uSize; uniform float uTall, uLean; varying vec2 vU; varying vec3 vS; varying float vZ;
void main() {
  vec3 C = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, to = cameraPosition - C; vec2 h = to.xz / max(length(to.xz), 1e-4); vec3 R = vec3(h.y, 0.0, -h.x), F = vec3(h.x, 0.0, h.y);
  float a = atan(to.y - 0.4, max(length(to.xz), 0.25)) * uLean; vec3 U = vec3(0.0, cos(a), 0.0) - F * sin(a);      // (looked down on, it leans back a little: a flat card would be seen from its edge)
  vec2 z = seat.w > 1.5 ? vec2(2.1, 1.9) : uSize * abs(seat.w) * vec2(1.0, uTall); vec3 P = C + R * (position.x * z.x + seat.x) + U * ((position.y - (seat.w > 1.5 ? 0.30 : 0.0)) * z.y) + F * seat.y;
  vU = vec2(seat.w < 0.0 ? 0.5 - position.x : 0.5 + position.x, position.y); vS = vec3(seat.z, seat.w, seat.y); vec4 mv = viewMatrix * vec4(P, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv;
}`;
const CARD_F = `
uniform sampler2D map; uniform float uFrame, uK, uGain, uRise, uFog, uHalo; varying vec2 vU; varying vec3 vS; varying float vZ;
vec2 look(float f, vec2 u) { f = mod(floor(f + 0.001), ${DATA.n}.0); vec2 c = vec2(mod(f, ${DATA.cols}.0), floor(f / ${DATA.cols}.0)); u = clamp(u, vec2(0.006), vec2(0.994)); return texture2D(map, vec2((c.x + u.x) / ${DATA.cols}.0, (c.y + 1.0 - u.y) / ${DATA.n / DATA.cols}.0)).rg; }
void main() {
  float far = exp(-uFog * uFog * vZ * vZ); vec3 c; float a;
  if (vS.y > 1.5) { vec2 q = (vU - vec2(0.5, 0.42)) * vec2(1.0, 0.92); float g = max(0.0, 1.0 - dot(q, q) * 4.0); g *= g; c = vec3(1.0, 0.25, 0.045) * g * g * g * 0.34 * uHalo * min(uK, 1.15); a = 0.0; }      // (the air round it, lit by it)
  else {
    float f = uFrame + vS.x, w = fract(f), r = uRise * smoothstep(0.0, 0.5, vU.y); vec2 s = mix(look(f, vU - vec2(0.0, r * w)), look(f + 1.0, vU + vec2(0.0, r * (1.0 - w))), w);      // (between two pictures the flames go on rising)
    float x = s.r * smoothstep(0.0, 0.25, uK) * mix(0.72, 1.0, min(uK, 1.0)) * mix(0.66, 1.0, smoothstep(0.0, 0.26, vU.y)); c = vec3(3.2 * pow(x, 1.25), 1.25 * pow(x, 2.3), 0.30 * pow(x, 4.4)) * uGain; float m = s.g * (1.0 - x) * 0.30 * min(uK, 1.0); a = min(1.0, x * 0.45 + m); c += (vec3(0.030, 0.027, 0.026) + vec3(0.34, 0.10, 0.02) * (1.0 - smoothstep(0.1, 0.8, vU.y))) * m;
  }
  gl_FragColor = vec4(c * far, a * far);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SPARK_V = `
attribute vec4 s; uniform float uT, uK, uBurst, uPx; uniform vec2 uR; varying vec2 vU; varying vec3 vC;
vec3 way(float p, float L) { float t = p * L, k = 1.0 + uBurst * (1.2 + 2.0 * s.w); float a = s.y * 6.2832, r = uR.x * sqrt(s.z); return vec3(cos(a) * r, 0.0, sin(a) * r) + vec3(0.11 * sin(t * (2.6 + 2.0 * s.w) + s.x * 40.0) * t + cos(a) * t * uBurst * 1.3, (0.75 + 0.95 * s.w) * k * t - 0.13 * t * t * k, 0.11 * cos(t * (2.2 + 2.4 * s.z) + s.y * 40.0) * t + sin(a) * t * uBurst * 1.3); }
void main() {
  float L = 0.9 + 1.5 * s.w, c = uT / L + s.x * 17.0, p = fract(c); vec3 w = way(p, L), q = way(max(0.0, p - 0.022), L); vec3 P = (modelMatrix * vec4(w, 1.0)).xyz, Q = (modelMatrix * vec4(q, 1.0)).xyz;
  vec3 to = normalize(cameraPosition - P), d = P - Q; float l = length(d); d = l > 1e-5 ? d / l : vec3(0.0, 1.0, 0.0); vec3 n = normalize(cross(d, to)); float z = distance(cameraPosition, P), r = max((0.0016 + 0.0022 * s.z) * (1.0 + 0.7 * uBurst), z * uPx * 0.62), on = step(s.x, min(1.0, uK * 0.55 + uBurst)) * smoothstep(0.0, 0.06, p) * (1.0 - smoothstep(0.55, 1.0, p));
  P += n * position.x * r * 2.0 + d * position.y * (r * 2.0 + l * 0.9); vU = position.xy * 2.0; vC = mix(vec3(3.0, 0.92, 0.12), vec3(1.6, 0.17, 0.01), smoothstep(0.05, 0.8, p)) * on * (0.65 + 0.35 * sin(uT * (19.0 + 23.0 * s.z) + s.y * 50.0)) * min(1.0, 0.004 / r + 0.35); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`;
const SPARK_F = `
varying vec2 vU; varying vec3 vC;
void main() { float g = max(0.0, 1.0 - dot(vU, vU)); gl_FragColor = vec4(vC * g, 0.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export function fireOf(THREE, { pic, has, keep, dice, live, told, low }) {
  const N = DATA.level.length, level = (t) => { const f = t * DATA.fps, i = Math.floor(f), w = f - i, at = (k) => DATA.level[((k % N) + N) % N]; return at(i) * (1 - w) + at(i + 1) * w; };
  /* one picture of it is dark when it leaps and bright when it sinks? No: the two that burn together, as they are drawn */
  const both = (t) => 0.62 * level(t) + 0.38 * level(t + 29 / DATA.fps);
  return function fire(host, { at = [0, 0, 0], h = DATA.top, light = null, full = 1, clock = null, burst = null, follow = null, gain = 1, halo = 1, sparks = low ? 34 : 64, r = 0.27, scale = 1, ember = true } = {}) {
    if (!has('ph_fire')) return null;
    const g = new THREE.Group(); g.name = 'props:fire'; g.position.set(...at); host.add(g); const api = { group: g, level: both, k: 1, on: true, ready: false }, Uc = { map: { value: null }, uFrame: { value: 0 }, uK: { value: 1 }, uGain: { value: gain }, uHalo: { value: halo }, uRise: { value: DATA.rise }, uFog: { value: 0 }, uTall: { value: 1 }, uLean: { value: 0.5 }, uSize: { value: new THREE.Vector2(DATA.w * (h / DATA.top) * scale, h * scale) } }, Us = { uT: { value: 0 }, uK: Uc.uK, uBurst: { value: 0 }, uPx: { value: 0.0012 }, uR: { value: new THREE.Vector2(r * scale, 0) } };
    const now = () => (clock ? clock() : performance.now() / 1000), blend = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, premultipliedAlpha: true, side: THREE.DoubleSide };
    const each = (ren, scene) => { const t = now(), lit = light ? light.intensity / full : 1; api.k = api.on ? Math.max(0, Math.min(1.5, lit)) : 0; Uc.uK.value = api.k; Uc.uFrame.value = (t * DATA.fps) % (N * 64); Uc.uTall.value = 0.42 + 0.58 * Math.min(1.15, api.k); Uc.uFog.value = scene && scene.fog && scene.fog.density || 0; Us.uT.value = t % 3600; Us.uBurst.value = burst ? burst() : 0; const s = ren && ren.domElement ? ren.domElement.height : 900; Us.uPx.value = 1.45 / s; if (follow) follow(api.k, t); };
    const quads = (L, name, size) => { const G = keep(new THREE.BufferGeometry()), P = [], S = [], I = []; L.forEach((q, i) => { for (const [x, y] of name === 'seat' ? [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]] : [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { P.push(x, y, 0); S.push(...q); } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute(name, new THREE.Float32BufferAttribute(S, 4)); G.setIndex(I); G.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, size * 0.45, 0), size); return G; };
    const cards = new THREE.Mesh(quads([[0, -0.20, 0, 2], [0.05 * scale, -0.07 * scale, 29, -0.86], [-0.015 * scale, 0.07 * scale, 0, 1]], 'seat', h * scale), keep(new THREE.ShaderMaterial({ vertexShader: CARD_V, fragmentShader: CARD_F, uniforms: Uc, ...blend }))); cards.name = 'props:fire:flames'; cards.renderOrder = 4; cards.visible = false;
    let seed = 20270101; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; const spark = new THREE.Mesh(quads(Array.from({ length: sparks }, (_, i) => [(i + rnd()) / sparks, rnd(), rnd(), rnd()]), 's', 3), keep(new THREE.ShaderMaterial({ vertexShader: SPARK_V, fragmentShader: SPARK_F, uniforms: Us, ...blend }))); spark.name = 'props:fire:sparks'; spark.renderOrder = 5; spark.visible = ember; spark.frustumCulled = false;
    for (const m of [cards, spark]) { m.material.name = m.name; m.material.userData.placeOff = true; m.castShadow = m.receiveShadow = false; m.onBeforeRender = each; g.add(m); told.drawn++; told.tris += m.geometry.index.count / 3; }
    pic('ph_fire').then(dice((t) => { if (!live() || !t) return; t = t.clone(); keep(t); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; Uc.map.value = t; cards.visible = true; api.ready = true; if (api.then) api.then(); })).catch(e => console.warn('props: ph_fire', e));
    return api; }; }
