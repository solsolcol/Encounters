T='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/'
def load(p): return open(T+p,encoding='utf-8').read()
def save(p,s): open(T+p,'w',encoding='utf-8').write(s)
def one(s,a,b,n=1): assert s.count(a)==n,(a[:140],s.count(a)); return s.replace(a,b)
# ---- DIR3's two mends, taken into the language
s=load('src/films/shots.mjs')
s=one(s,"X.q = { p: e.clone(), v: new THREE.Vector3(), h: y, k: 1, l: e.clone() }; else { if (dt > 1e-4) { q.v.lerp(_a.copy(e).sub(q.l).divideScalar(dt), k1(0.3)); q.l.copy(e); } q.p.lerp(e, k1(0.16)); const s = Math.hypot(q.v.x, q.v.z), w = s > 0.35 ? Math.atan2(q.v.x, q.v.z) : y; q.h += turnTo(q.h, w) * k1(0.45); }",
"X.q = { p: e.clone(), v: new THREE.Vector3(), h: y, k: 1, l: e.clone(), on: 0 }; else { q.on += dt; if (dt > 1e-4) { q.v.lerp(_a.copy(e).sub(q.l).divideScalar(dt), k1(0.3)); q.l.copy(e); } { const T = 0.16 * smo(c01(q.on / 0.6)); q.p.lerp(e, T > 1e-3 ? k1(T) : 1); } const s = Math.hypot(q.v.x, q.v.z), w = y + turnTo(y, Math.atan2(q.v.x, q.v.z)) * smo(c01((s - 0.12) / 0.7)); q.h += turnTo(q.h, w) * k1(0.45); }      // (28 Dec 2026, DIR3: its lateness grows as it sets off, so that a picture begun on somebody already walking does not start with a jolt; and which way they go is taken over from which way they face as they gather way, not in one picture)")
save('src/films/shots.mjs',s)
s=load('src/films/over.mjs')
s=one(s,"    if (cut && !(S.whip && !first && dt >= -1e-3)) {","""    /* (28 Dec 2026, DIR3) A PICTURE OUT OF A FILM'S OWN LIST STANDS OVER THE FILM'S OWN EYES: where they cut, under it, nothing in the picture has: the same hand goes on holding it (it began again there: a hitch of a third of a degree in the middle of a still picture, read by the motion check at five places of episode 5 chapter 3) */
    const under = cut && will === was && !first && dt >= -1e-3 && !!S.shot && !!S.shot.shot; if (under) cut = false;
    if (cut && !(S.whip && !first && dt >= -1e-3)) {""")
s=one(s,"    if (cut || gap) { S.v = 0; S.vy = 0; S.nods = 0; }","    if (cut || gap || under) { S.v = 0; S.vy = 0; S.nods = 0; }")
s=one(s,"get away() { return !!(S.laid && (S.shot || S.into)); },","get away() { return !!(S.laid && (S.shot || S.into)); }, get again() { return !!(S.D && S.D.shots); }, /* how much of this picture is what he sees and feels himself: 1 his own eyes, 0 another's, and in between while the lens goes into them */ get sense() { return S.shot ? 0 : S.into ? (S.into.shown ? 0 : smo(c01(((S.into.s || 0) - S.into.L.go) / (1 - S.into.L.go)))) : 1; },")
save('src/films/over.mjs',s)
# ---- the edges of his sight
m=load('src/main.js')
m=one(m,"function pressOff() { press.k = press.to = 0;","""/* v35.0 · THE EDGES OF HIS SIGHT, IN A FILM THAT IS SHOT AGAIN (28 Dec 2026; four readers of episode 5 chapter 3's dark endings who knew nothing: "a fuzzy oval whose rim is LIGHTER than the picture, blue, then magenta: a diving mask, a cheap filter, a video game's damage"). The cold (kit.chill), the picture pressed in
   (kit.press) and the glow at the edges (kit.edge) were three layers over each other, two of them of the page: an oval of blurred picture, blue laid over black, red over that. In a film whose pictures are laid again (`filmLife.<film>.shots`) they are one, drawn into the picture before its look, and only in his own eyes' pictures. THE LAW OF IT: at the edge light is only ever TAKEN AWAY.
   What a colour does there it does to what is there (the cold leaves the blue of a wall and takes its red; black stays black); what is soft there has lost its little lights, never spread them; its darkness closes as heavy lids do, unevenly, never as an oval, its border going slowly on by itself and with the heart; and the darker the picture is, the less of all of it. What a chapter asks
   (k, secs, tint, beat, cine) and how it comes and goes is untouched; a film with no `shots`, play, and every chapter that declares none draw them exactly as before, to the last bit.
   One copy of the picture and one quad over it, as the press; how bright the picture is, is asked of eighty of its points, once a corner of the quad, never read back */
const SIGHT_VERT = `
uniform sampler2D map; uniform vec2 res; uniform vec4 box; varying vec2 vUv; flat varying float vL;
void main() {
  vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); float s = 0.0;
  for (int j = 0; j < 10; j++) for (int i = 0; i < 8; i++) s += dot(textureLod(map, mix(box.xy, box.zw, (vec2(float(i), float(j)) + 0.5) / vec2(8.0, 10.0)) / res, 0.0).rgb, vec3(0.2126, 0.7152, 0.0722));
  vL = s / 80.0;
}`, SIGHT_FRAG = `
uniform sampler2D map; uniform vec2 res; uniform vec4 box; uniform float L; uniform float pr; uniform float t; uniform float beat;
uniform float kP; uniform float kC; uniform float kR; uniform vec3 cT; uniform vec3 rT;
varying vec2 vUv; flat varying float vL;
float h21(vec2 p) { uint h = uint(int(p.x) + 4096) * 0x9E3779B1u + uint(int(p.y) + 4096) * 0x85EBCA77u; h ^= h >> 16u; h *= 0x85EBCA6Bu; h ^= h >> 13u; h *= 0xC2B2AE35u; h ^= h >> 16u; return float(h & 0xFFFFFFu) / 16777216.0; }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec2 p = vUv * res, c = 0.5 * (box.xy + box.zw), hs = 0.5 * (box.zw - box.xy), d = p - c, sg = sign(d), lo = box.xy + 0.5, hi = box.zw - 0.5;
  if (abs(d.x) > hs.x || abs(d.y) > hs.y) { gl_FragColor = vec4(textureLod(map, vUv, 0.0).rgb, 1.0); return; }
  vec2 m = clamp(1.0 - (hs - abs(d)) / L, 0.0, 1.0), mm = m * m, n = d / L;
  float e = pow(pow(m.x, 3.0) + pow(m.y, 3.0), 1.0 / 3.0);
  /* its border: eaten in here, drawn back there, going on by itself */
  float b = e + 0.44 * (vn(n * 1.25 + vec2(3.1, t * 0.10)) - 0.5) + 0.22 * (vn(n * 2.9 + vec2(-t * 0.15, 7.7)) - 0.5) + 0.09 * (vn(n * 6.7 + vec2(t * 0.21, -t * 0.13)) - 0.5) + 0.035 * sin(t * 1.25) + 0.10 * beat;
  float g = mix(0.34, 1.0, smoothstep(0.02, 0.17, vL));      // (the darker the picture, the less of it)
  vec2 sp = clamp(p + sg * 0.20 * min(1.0, kP * (1.0 + 0.15 * beat)) * L * mm, lo, hi);
  vec3 was = textureLod(map, sp / res, 0.0).rgb, col = was;
  if (kC > 0.0) {
    float w = smoothstep(0.62 - 0.42 * kC, 1.12 - 0.34 * kC, b) * min(1.0, 0.35 + kC);
    if (w > 0.01) { float r = w * (4.0 + 13.0 * kC) * pr, a0 = h21(floor(p)) * 6.2831853; vec3 s = col; for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996323 + a0, q = r * sqrt((float(i) + 0.5) / 10.0); s += textureLod(map, clamp(sp + vec2(cos(a), sin(a)) * q, lo, hi) / res, 0.0).rgb; } col = mix(col, min(col, s / 11.0), w); }      // (what is soft has lost its lights: nothing is spread over the dark beside them)
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = min(col, mix(col, vec3(lum), min(1.0, 0.30 * kC + 0.55 * w))) * mix(vec3(1.0), cT, w * min(1.0, 0.45 + 0.4 * kC)) * (1.0 - 0.10 * kC - g * 0.38 * w * kC);
  }
  if (kR > 0.0) col *= mix(vec3(1.0), rT, smoothstep(0.30, 1.0, b) * min(1.0, 1.15 * kR)) * (1.0 - g * 0.35 * kR * smoothstep(0.55, 1.15, b));
  if (kP > 0.0) { float k = min(1.0, kP * (1.0 + 0.15 * beat)), v1 = 1.16 - 0.30 * k, a = smoothstep(v1 - 0.50 - 0.34 * k, v1, b); float lum = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = min(col, mix(col, vec3(lum), a * 0.5)); col *= 1.0 - g * min(1.0, 0.45 + 0.75 * k) * a * a * (1.5 - 0.5 * a); }
  gl_FragColor = vec4(min(col, was), 1.0);
}`;
const sight = { tex: null, mesh: null, scene: null, cam: null, w: 0, h: 0, ok: true, check: false, drawn: 0, k: null, lum: null };
const sightOn = () => state === 'cine' && !!cine && !!CH.filmLife && LIFE.again;
function sightBuild() {
  if (sight.mesh) return; const V3 = () => ({ value: new THREE.Vector3(1, 1, 1) }), U = { map: { value: null }, res: { value: new THREE.Vector2(1, 1) }, box: { value: new THREE.Vector4(0, 0, 1, 1) }, cT: V3(), rT: V3() }; for (const k of ['L', 'pr', 't', 'beat', 'kP', 'kC', 'kR']) U[k] = { value: 0 };
  sight.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: SIGHT_VERT, fragmentShader: SIGHT_FRAG, depthTest: false, depthWrite: false, toneMapped: false })); sight.mesh.frustumCulled = false; sight.scene = new THREE.Scene(); sight.scene.add(sight.mesh); sight.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  try { renderer.compile(sight.scene, sight.cam); } catch (err) { console.warn('sight: compile', err); }
}
function sightFree() { if (sight.tex) sight.tex.dispose(); sight.tex = null; sight.w = sight.h = 0; }
/* a colour as what it leaves of the light: its own strongest part whole, the others by their share, never quite nothing */
const sightTint = (r, g, b, out) => { const m = Math.max(r, g, b, 1e-6); return out.set(0.10 + 0.90 * r / m, 0.10 + 0.90 * g / m, 0.10 + 0.90 * b / m); };
function sightPass(band) {
  const s = lifeOut ? 0 : LIFE.sense, kP = press.cine ? press.k * s : 0, kC = chill.cine ? chill.k * s : 0, kR = edgeG.cine ? edgeG.k * s : 0; sight.k = [kP, kC, kR]; if (!sight.ok || Math.max(kP, kC, kR) <= 0.002) return; sightBuild(); renderer.getDrawingBufferSize(_prv); const w = _prv.x | 0, h = _prv.y | 0; if (w < 2 || h < 2) return;
  if (!sight.tex || sight.w !== w || sight.h !== h) { if (sight.tex) sight.tex.dispose(); sight.tex = new THREE.FramebufferTexture(w, h); sight.tex.minFilter = sight.tex.magFilter = THREE.LinearFilter; sight.w = w; sight.h = h; sight.check = true; }
  try {
    const gl = renderer.getContext(); if (sight.check) gl.getError(); renderer.copyFramebufferToTexture(sight.tex); if (sight.check) { sight.check = false; const e = gl.getError(); if (e !== gl.NO_ERROR) { sight.ok = false; sightFree(); console.warn('sight: this drawing buffer cannot be copied (' + e + '); off for this session'); return; } }
    const U = sight.mesh.material.uniforms; let y0 = 0, y1 = h; if (band && letterbox) { renderer.getSize(_prs); const sy = h / Math.max(1, _prs.y); y0 = letterbox.y * sy; y1 = Math.min(h, (letterbox.y + letterbox.h) * sy); }
    U.map.value = sight.tex; U.res.value.set(w, h); U.box.value.set(0, y0, w, y1); U.L.value = Math.max(1, 0.85 * Math.min(w, y1 - y0) / 2); U.pr.value = renderer.getPixelRatio(); U.t.value = cine.t; U.beat.value = Math.min(1.5, Math.max(press.k > 0.002 ? press.beat * press.beatK / 0.15 : 0, chill.beat)); U.kP.value = kP; U.kC.value = kC; U.kR.value = kR;
    { const T = chill.tint ? chill.tint[1] : [104, 158, 232]; sightTint(T[0], T[1], T[2], U.cT.value); const E = edgeG.color.split(','); sightTint(+E[0], +E[1], +E[2], U.rT.value); if (press.tint && kR <= 0) { sightTint(press.tint[0], press.tint[1], press.tint[2], U.rT.value); U.kR.value = kP; } }
    renderer.autoClear = false; renderer.render(sight.scene, sight.cam); renderer.autoClear = true; sight.drawn++;
  } catch (err) { sight.ok = false; sightFree(); renderer.autoClear = true; console.warn('sight: off for this session', err); }
}
function pressOff() { press.k = press.to = 0;""")
m=one(m,"  chillPaint(chill.k > 0.002 && (CHILL_LIVE(state) || (chill.cine && state === 'cine')));","  chillPaint(chill.k > 0.002 && (CHILL_LIVE(state) || (chill.cine && state === 'cine' && !sightOn())));      // (a film shot again draws it itself: sightPass)")
m=one(m,"  const show = edgeG.k > 0.002 && (state === 'play' || (edgeG.cine && state === 'cine'));","  const show = edgeG.k > 0.002 && (state === 'play' || (edgeG.cine && state === 'cine' && !sightOn()));")
m=one(m,"  if (press.k > 0.002) pressPass(band);   // v29.0 (seam 81): kit.press — a no-op unless a chapter asked","  if (sightOn()) sightPass(band); else if (press.k > 0.002) pressPass(band);   // v29.0 (seam 81): kit.press — a no-op unless a chapter asked; v35.0: in a film shot again the edges of his sight are one (sightPass)\n  if (sight.tex && state !== 'cine') sightFree();")
m=one(m,"      if (film.begin) film.begin(null, null); LIFE.begin(name, LIFE.declOf(CH.filmLife, name),","      sightBuild(); if (film.begin) film.begin(null, null); LIFE.begin(name, LIFE.declOf(CH.filmLife, name),")
m=one(m,"                 press: () => ({ k: +press.k.toFixed(3),","                 sight: () => ({ on: sightOn(), k: sight.k, drawn: sight.drawn, ok: sight.ok, held: !!sight.tex, built: !!sight.mesh }),   // v35.0: the edges of his sight in a film shot again\n                 press: () => ({ k: +press.k.toFixed(3),")
save('src/main.js',m); print('sight laid')
