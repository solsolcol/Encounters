# lay_floor.py <the finale's parts folder> [lab] : the lobby's floor by day has its stone back (25 Dec 2026, MAIN of the judge's letters), by the words that stand there
import sys
D = sys.argv[1].rstrip('/') + '/'; LAB = len(sys.argv) > 2; F = {}
def put(f, a, b, n=1):
    s = F.get(f) or open(D + f, encoding='utf-8').read(); k = s.count(a)
    if k != n: sys.exit('lay_floor: %s: %d times instead of %d: %s' % (f, k, n, a[:110]))
    F[f] = s.replace(a, b)
W = 'b_world.js'
put(W, "softer the further it goes; a palm by the glass stands in it, and has its own soft shade under its pot. One square,", "softer the further it goes, and three times as soft up and down as across, as a polish seen aslant is; whatever stands at the glass stands in it: its uprights, the palms and their pots either side of it, the doorman's stand, the trolley's red bed, the porch's columns, the viaduct's piers. IT IS A FLOOR OF SLABS (25 Dec 2026, a judge of the morning's first pictures: \"The day is in it but the stone is not\"): each slab lies a hair off its neighbour, so the picture breaks at the joints; a joint is a dark line that gives nothing back, a vein gives back less; and the day thins out over the metres from the doors, unevenly, instead of ending on one line. One square,")
s = open(D + W, encoding='utf-8').read() if W not in F else F[W]
i = s.index("uLn: { value: new THREE.Vector2(5.1, 2.2) } };\n      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: G,"); j = s.index("#include <colorspace_fragment>\\n}' });", i) + len("#include <colorspace_fragment>\\n}' });")
OLD = s[i:j]
NEW = """uLn: { value: new THREE.Vector2(5.1, 2.2) }, uSt: { value: mStone.map }, uK: { value: new THREE.Vector4() }, uK2: { value: new THREE.Vector4() } };
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: G,
        vertexShader: 'varying vec3 vW;\\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['#include <common>', 'varying vec3 vW; uniform vec4 uG; uniform vec4 uP; uniform vec4 uS; uniform vec3 uSun; uniform vec3 uShd; uniform vec3 uSof; uniform vec2 uLn; uniform sampler2D uSt; uniform vec4 uK; uniform vec4 uK2;',
          'float br(float x, float w, float b) { return (1.0 - smoothstep(w, w + b, abs(x))) * w * 2.0 / (w * 2.0 + b); }',
          /* something upright, `q` metres along the way: how much of it this point of the floor gives back (a: across from its middle, w: half as wide); and the part of it below y */
          'float at(float a, float w, float q) { return q < 0.0 ? 0.0 : br(a, w, 0.02 + uS.y * q); }', 'float lo(float y, float q, float c) { float v = (0.02 + uS.y * q) * uK.x; return 1.0 - smoothstep(y - v, y + v, c * q); }',
          '#define Q(Z) (((Z) - vW.z) / d.z)', '#define X(q) (vW.x + d.x * (q) - uP.x)',
          'void main() { vec3 d = normalize(vW - cameraPosition); float c = max(-d.y, 0.0); if (d.z < 0.03) discard; vec2 sl = floor(vW.xz / 1.2), h = fract(sin(vec2(dot(sl, vec2(127.1, 311.7)), dot(sl, vec2(269.5, 183.3)))) * 43758.5453) - 0.5; d.x += h.x * uS.w; c = max(c + h.y * uS.w, 0.0);',
          '  float F = 0.05 + 0.95 * pow(1.0 - c, 5.0), t = (uG.z - vW.z) / d.z, wv = sin(vW.x * 1.9 + 1.3 * sin(vW.z * 1.1)) * sin(vW.z * 1.6 + 1.7 * sin(vW.x * 0.7)), b = 0.02 + uS.y * t; vec2 g = vec2(vW.x + d.x * t, c * t);',
          '  float k = smoothstep(uG.x - b, uG.x + b, g.x) * (1.0 - smoothstep(uG.y - b, uG.y + b, g.x)) * (1.0 - smoothstep(uG.w - b * uK.x, uG.w + b * uK.x, g.y)), x = g.x - uP.x;',
          /* the row across the road, a pier of the viaduct before it every twenty-five metres, the porch's ceiling over both */
          '  float tp = (uP.y - vW.z) / d.z, bp = 0.12 + uS.y * uK.x * tp, tf = (uP.w - vW.z) / d.z, y = c * tf - uS.z, bf = 0.4 + uS.y * uK.x * 0.5 * tf; vec3 o = mix(uShd, uSun, smoothstep(uLn.x - bf, uLn.x + uLn.y + bf, y));',
          '  float q = Q(uG.z + 19.6); o = mix(o, uShd * 0.42, at(mod(X(q) + 12.5, 25.0) - 12.5, 0.9, q)); o = mix(o, uSof, smoothstep(uP.z - bp, uP.z + bp, c * tp + wv * uK2.x));',
          /* under the porch, from the road in: its columns on their dark feet, the trolley's bed, the doorman's stand, the palms before the doors */
          '  for (int i = 0; i < 2; i++) { q = Q(uG.z + (i == 0 ? 8.5 : 1.0)); o = mix(o, mix(vec3(0.018), vec3(0.135, 0.115, 0.088), smoothstep(0.1, 0.4, c * q)), at(abs(X(q)) - 6.0, 0.25, q)); }',
          '  q = Q(uG.z + 1.3); o = mix(o, vec3(0.13, 0.008, 0.01), at(X(q) + 2.9, 0.5, q) * lo(0.13, q, c) * (1.0 - lo(0.05, q, c))); q = Q(uG.z + 1.2); o = mix(o, vec3(0.022, 0.009, 0.006), 0.95 * at(X(q) - 2.7, 0.29, q) * lo(0.99, q, c));',
          '  q = Q(uG.z + 0.75); float a = abs(X(q)) - 1.75; o = mix(o, vec3(0.03, 0.042, 0.014), 0.7 * at(a, 0.24, q) * lo(1.25, q, c) * (1.0 - lo(0.45, q, c))); o = mix(o, vec3(0.014, 0.006, 0.007), 0.9 * at(a, 0.22, q) * lo(0.30, q, c));',
          '  float u = (1.0 - 0.9 * br(x - 1.0, 0.05, b)) * (1.0 - 0.9 * br(x + 1.0, 0.05, b)) * (1.0 - 0.8 * br(x, 0.05, b));',
          '  q = Q(uG.z - 0.7); if (q > 0.0) { a = abs(X(q)) - 1.75; float px = a / mix(0.20, 0.42, smoothstep(0.2, 1.0, q * d.z)); u *= 1.0 - 0.8 * exp(-px * px) * smoothstep(0.35, 0.6, c * q) * (1.0 - smoothstep(1.0, 1.7, c * q)); u *= 1.0 - 0.88 * at(a, 0.23, q) * lo(0.44, q, c); }',
          /* the stone itself: its veins and joints as its own picture has them (a pixel's share of a joint, so it thins out with the metres and does not crawl), its polish worn unevenly */
          '  vec2 px2 = max(sqrt(dFdx(vW.xz) * dFdx(vW.xz) + dFdy(vW.xz) * dFdy(vW.xz)), 0.0005), jq = abs(fract(vW.xz / 1.2 + 0.5) - 0.5) * 1.2, jc = clamp((min(jq + px2 * 0.5, 0.0045) - max(jq - px2 * 0.5, -0.0045)) / px2, 0.0, 1.0); float jn = max(jc.x, jc.y), st = dot(texture2D(uSt, vec2(vW.x, -vW.z) / 2.4, -0.5).rgb, vec3(0.3333)) / 0.58;',
          '  float own = (1.0 - uK.w * clamp((1.0 - st) * 5.0, 0.0, 1.0)) * (1.0 + uK2.y * wv) * mix(1.0, exp(-max(0.0, uG.z - vW.z - 0.6) / 4.5), uK.y);',
          '  float al = min(0.85, F * k * uS.x * own), s = max(uK.z * jn, uK2.z * (1.0 - smoothstep(0.20, 0.42, length(vec2(abs(vW.x - uP.x) - 1.75, vW.z - uG.z + 0.7))))), A = 1.0 - (1.0 - al) * (1.0 - s); gl_FragColor = vec4(o * u * al * (1.0 - s) / max(A, 0.001), A);',
          '  #include <tonemapping_fragment>', '  #include <colorspace_fragment>', '}'].join('\\n') });"""
F[W] = s[:i] + NEW + s[j:]
put(W, "u.uS.value.set(g.k, g.soft, GY_DRIVE, 0);", "u.uS.value.set(g.k, g.soft, GY_DRIVE, g.tilt); u.uK.value.set(g.up, g.fade, g.joint, g.vein); u.uK2.value.set(g.line, g.worn, g.foot, 0);")
put(W, "if (mornNew) q.m.color.multiplyScalar(M[q.k]); }", "if (mornNew) { const w = M[q.k]; if (Array.isArray(w)) { q.m.color.r *= w[0]; q.m.color.g *= w[1]; q.m.color.b *= w[2]; } else q.m.color.multiplyScalar(w); } }")
put(W, "clad: 1.4, stone: 0.16, sill: 0.70,", "clad: 1.4, stone: [0.18, 0.16, 0.135], sill: 0.70,")
put(W, "edge: 20.0, hair: 0.45, face: 1.3,\n      glass: { k: 1.5, soft: 0.035, sun: [0.33, 0.27, 0.185], shade: [0.15, 0.16, 0.17], soff: [0.06, 0.052, 0.04] } };",
       "edge: 20.0, hair: 0.45, face: 1.3, glow: 0.25,\n      glass: { k: 2.2, soft: 0.03, up: 2.6, tilt: 0.014, line: 0.35, fade: 0.5, joint: 0.6, vein: 0.3, worn: 0.10, foot: 0.55, sun: [0.33, 0.27, 0.185], shade: [0.15, 0.16, 0.17], soff: [0.06, 0.052, 0.04] } };")
put(W, "glass: the street in the floor (how strong, how soft a metre away, what of the sun's wall, what of the shade's, what of the porch's ceiling) */", "glow: how much of a lobby lamp's glow an eye used to the day still sees (whole, it hung as a pale ball under the lamp);\n       glass: the street in the floor (how strong, how soft a metre away and how much more so up and down; how far a slab lies off its neighbour; how uneven the line where the porch's ceiling takes over, in metres of its height; how much of it is lost over the metres from the doors, in a vein, where the polish is worn; how dark a joint is; the dark under a pot; what of the sun's wall, what of the shade's, what of the porch's ceiling) */")
put(W, "    function morn() { if (!dayW || mornNew || !MORN55.on) return; dayOut(false); mornNew = true; dayOut(true); }", "    function morn() { if (!dayW || mornNew || !MORN55.on) return; dayOut(false); mornNew = true; dayOut(true); poolsNow(); }")
put(W, "      for (const p of pools) { const k = p.look ? lightK(p.look) : 1; p.m.opacity = p.o0 * k * pg; p.q.visible = k > 0.001; }\n", "      poolsNow();\n")
put(W, "    function worldLook(name) {\n", "    function poolsNow() { const pg = POOLGAIN[lookNameW] || 1; for (const p of pools) { const k = p.look ? lightK(p.look) : 1; p.m.opacity = p.o0 * k * pg * (mornNew && p.look === 'lobby' && p.q.isSprite ? MORN55.glow : 1); p.q.visible = k > 0.001; } }\n    function worldLook(name) {\n")
put(W, "      const pg = POOLGAIN[name] || 1;\n", "")
if LAB: put(W, "    let NIGHTLIT = null, dayW = false;\n", "    let NIGHTLIT = null, dayW = false; window.MN = { M: MORN55, g: MGLASS, again: () => { dayOut(false); dayOut(true); morn(); } };\n")
for f, s in F.items(): open(D + f, 'w', encoding='utf-8').write(s)
print('laid in', ', '.join(F))
