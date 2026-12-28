import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
def between(a,z,new):
    global s
    if s.count(a)!=1: sys.exit('START %d x %r'%(s.count(a),a[:120]))
    i=s.index(a); j=s.index(z,i); s=s[:i]+new+s[j:]
Q="      + '"
# ---- the head's words
put("""       HIS BREATH IS WHAT IT CARRIES: some hundreds of fine gold sparks that leave his lips, slow in the air as sparks do, cross to what he blows at, and go out in its dark; each drawn as long as it moves; and the light they give goes with them over the walls and the door's frame (uBR, in the paint's own program: no lamp the more).
       Everything here is a sum of the clock it is handed, so a film may be sought to any second. Four drawings where there were eighty-six. */""",
"""       HIS BREATH IS A BREATH: a gold mist that leaves his lips thin, widens as breath does, goes across in threads and in at the door, and is gone (walked through as the smoke is, over in a second); a few fine sparks go in it; and the light it gives goes with it over the walls and the door's frame (uBR, in the paint's own program: no lamp the more).
       Everything here is a sum of the clock it is handed, so a film may be sought to any second. Six drawings where there were eighty-six. */""")
# ---- the face: a relief lit from under and one side
put("float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\n'\n"+Q+"float body(vec3 q, out float hot) {\\n","float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\n'\n"
 "      /* something like a face, as a relief: how far each place of it stands out; its two hollows, its mouth, how near its rim (the smoke's own turning pulls it about, one side is larger than the other) */\n"
 +Q+"float face(vec2 z, float r, float g, out float ey, out float mo, out float ov) {\\n  float s = abs(z.x) / g, k = z.x > 0.0 ? 1.12 : 0.94; ov = length(vec2(z.x / (mix(0.205, 0.275, smoothstep(0.86, 1.32, z.y)) * g), (z.y - 1.30) / (0.52 + 0.07 * r)));\\n'\n"
 +Q+"  ey = exp(-pow(sq((s - 0.108) / (0.058 * k)) + sq((z.y - 1.470 + 0.10 * (s - 0.108) * g) / (0.056 * k)), 1.5)); float my = 1.120 - 0.15 * r, mh = 0.045 + 0.235 * r;\\n'\n"
 +Q+"  mo = exp(-pow(length(vec2(z.x / ((0.062 + 0.036 * r) * g * (1.0 - 0.22 * clamp((z.y - my) / mh, -1.2, 1.2))), (z.y - my) / mh)), 3.0) * 0.9);\\n'\n"
 +Q+"  return 0.60 * sqrt(max(0.0, 1.0 - min(1.0, ov * ov))) - 0.36 * ey - 0.50 * mo + 0.20 * exp(-sq(z.x / (0.030 * g)) - sq((z.y - 1.375) / 0.075)) + 0.15 * exp(-sq((s - 0.095) / 0.095) - sq((z.y - 1.575 - 0.10 * (s - 0.095)) / 0.050))\\n'\n"
 +Q+"    + 0.13 * exp(-sq((s - 0.165) / 0.060) - sq((z.y - 1.365) / 0.070)) + 0.13 * exp(-sq(z.x / (0.085 * g)) - sq((z.y - my + mh + 0.075) / 0.050)); }\\n'\n"
 +Q+"float body(vec3 q, out float hot, out float fr) {\\n")
put("if (f < -0.95) { hot = 0.0; return 0.0; }","fr = 0.0; if (f < -0.95) { hot = 0.0; return 0.0; }")
put("f + (n - 0.5) * mix(1.9, 2.4, r)), fr = 0.0;\\n'","f + (n - 0.5) * mix(1.9, 2.4, r));\\n'")
between("      /* (its front is dimly lit from within,","      /* (blood red along the cracks of it,",
 "      /* (its front has something like a face in it, dimly lit from under and from one side by its own red, half eaten by the smoke: two hollows, sunk cheeks, a mouth that opens too far as it comes; no line round anything, so that one is never sure what one saw) */\n"
 +Q+"  if (uFc > 0.0 && uK.y < 0.5 && q.x < 0.75) { float g = mix(1.0, wide, 0.85), ey, mo, ov, e2, m2, o2; vec2 z = vec2(q.z + (n - 0.5) * 0.14 * g, q.y + (a - 0.5) * 0.15 + (b - 0.5) * 0.07); float h = face(z, r, g, ey, mo, ov), h2 = face(z + vec2(-0.030 * g, -0.045), r, g, e2, m2, o2);\\n'\n"
 +Q+"    fr = clamp(0.14 + 3.6 * (h - h2), 0.0, 1.5) * (1.0 - smoothstep(0.55, 1.0, ov + (n - 0.5) * 0.4)) * (1.0 - 0.97 * smoothstep(0.10, 0.70, ey)) * (1.0 - 0.99 * smoothstep(0.10, 0.60, mo)) * (0.35 + 1.3 * n) * (0.35 + 0.65 * smoothstep(0.28, 0.60, 0.55 * b + 0.45 * c)) * (1.0 - smoothstep(0.15, 0.75, q.x)) * uFc; }\\n'\n")
put(" * (1.0 - 0.92 * uFc) + fr * 0.92;\\n  return d; }"," * (1.0 - 0.92 * uFc);\\n  return d; }")
# ---- soft where it meets the world, and no straight edge where its box ends
put("  if (uK.w > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; b = min(b, projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z)); }",
    "  float zb = 1e3; if (uK.w > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; zb = projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); b = min(b, zb); }")
put("float t = a + st * (float(i) + j), hot; vec3 q = o + d * t; float k = body(q, hot); if (k <= 0.002) continue;","float t = a + st * (float(i) + j), hot, fr; vec3 q = o + d * t; float k = body(q, hot, fr); if (k <= 0.002) continue;")
put(Q+"    k *= smoothstep(0.10, 0.42, t) * (1.0 - smoothstep(uK.z - 0.35, uK.z + 0.35, t));\\n'",
    "      /* (it thins out where it meets a floor, a bed, a curtain, and before its own box ends: cut there, it had a ruler's edge in endings C and D) */\n"
    +Q+"    k *= smoothstep(0.10, 0.42, t) * (1.0 - smoothstep(uK.z - 0.35, uK.z + 0.35, t)) * smoothstep(0.0, uK.y < 0.5 ? 0.22 : 0.05, zb - t); if (uK.y < 0.5) { vec3 e = min(q - uLo, uHi - q); k *= smoothstep(0.0, 0.20, min(min(e.x, e.z), uHi.y - q.y)); }\\n'")
put("+ vec3(0.30, 0.050, 0.020) * min(1.4, hot * hot * hot); c.rgb","+ vec3(0.30, 0.050, 0.020) * min(1.4, hot * hot * hot) + vec3(0.405, 0.063, 0.046) * fr; c.rgb")
# ---- the sparks: fine, short, nothing but sparks
put(" bool mist = false;\\n'","\\n'")
put("mist = aR.y > 0.62; ","")
put("float r = mist ? mix(0.016, 0.052, aR.x) * (0.5 + 2.3 * min(1.0, t / 0.6)) : mix(0.0010, 0.0030, aR.x * aR.x * aR.x), px","float r = mix(0.0010, 0.0030, aR.x * aR.x * aR.x), px")
put("if (mist) { l = 0.0; k *= uE.w > 0.1 ? 0.020 : 0.062; } else k *= min(","k *= min(")
put("uE.w > 0.5 ? 9.0 : 2.4); if (mist) e = 0.0; vQ = vec3(position.x * (1.0 + e), position.y, mist ? -1.0 : e);","uE.w > 0.5 ? 9.0 : 1.1); vQ = vec3(position.x * (1.0 + e), position.y, e);")
put("bool mist = vQ.z < -0.5; vec2 q = mist ? vQ.xy : vec2(max(abs(vQ.x) - vQ.z, 0.0), vQ.y);","vec2 q = vec2(max(abs(vQ.x) - vQ.z, 0.0), vQ.y);")
put("float i = (1.0 - r) * (1.0 - r); if (mist) i *= (1.0 - r) * (1.0 - r); float a = min(1.0, vA * i);","float i = (1.0 - r) * (1.0 - r), a = min(1.0, vA * i);")
put("mist ? 0.0 : 0.55 * i * i * min(1.0, vA)","0.55 * i * i * min(1.0, vA)")
# ---- the light of it: even, never a hot spot where it touches a wall
put("k * Math.min(1, T / 0.14)","0.62 * k * Math.min(1, T / 0.14)")
# ---- THE BREATH ITSELF
put("    /* THE LIGHT OF HIS BREATH on what it passes",
"""    /* THE BREATH ITSELF, walked through from the eye as the smoke is: `uA` his lips and how long ago he began, `uB` the way and how far it can go, `uK` its strength, how far it hides what is behind it, whether the world's depth is known (his open sight), how gentle; `uW` the corridor's two walls and 508's open doorway (the middle, half its width; 0: no walls here): what goes in at the door is seen through the door alone */
    const BRF = 'precision highp float;\\nprecision highp sampler3D;\\nuniform mat4 viewMatrix, projectionMatrix;\\nuniform vec3 cameraPosition;\\nuniform sampler3D tN;\\nuniform sampler2D uDepth;\\nuniform vec2 uRes;\\nuniform vec4 uA, uB, uK, uW;\\nuniform vec3 uLo, uHi;\\nin vec3 vW;\\nout vec4 oC;\\n'
      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\nfloat ridge(float m) { return pow(1.0 - abs(2.0 * m - 1.0), 2.6); }\\n'
      + 'float plume(vec3 p, float fr, float tl) {\\n  float T = uA.w, x = max(p.x, 0.0), rad = (0.016 + mix(0.150, 0.235, uK.w) * pow(x + 1e-4, 0.85)) * (1.0 + 0.42 * exp(-sq((p.x - fr + 0.17) / 0.17)));\\n'
      + '  float r = length(vec2(p.y - 0.035 * x * sin(p.x * 4.1 - T * 6.0) - 0.05 * x * x, p.z - 0.035 * x * cos(p.x * 3.3 - T * 5.0))) / rad, f = min(1.0 - r, min((p.x - tl) * 2.6 / (0.35 + x * 0.6), (fr - p.x) * 3.2)); if (f < -0.9) return 0.0;\\n'
      + '  float a = n3(vec3((p.x - fr * 0.78) * 0.62, p.y * 0.93 - T * 0.14, p.z * 0.93 + 0.2)), b = n3(vec3((p.x - fr * 0.66) * 1.75 + a * 0.35, p.z * 2.45 + a * 0.5, p.y * 2.45 - T * 0.25)), n = a * 0.54 + b * 0.46;\\n'
      + '  float d = smoothstep(0.02, 0.85, f + (n - 0.5) * 2.4); if (d <= 0.0) return 0.0; d *= 0.12 / (0.085 + rad) * exp(-1.9 * max(0.0, T - 0.42));\\n'
      /* (threads: thin sheets of it, drawn out along the way he blows) */
      + '  return d * (0.19 + 1.57 * (0.65 * ridge(n3(vec3((p.x - fr * 0.70) * 0.50 + b * 0.22, p.y * 2.6 - T * 0.20 + a * 0.55 + p.x * 0.15, p.z * 2.6 + a * 0.35))) + 0.55 * ridge(n3(vec3((p.x - fr * 0.62) * 0.95 + a * 0.3, p.z * 4.6 + b * 0.5, p.y * 4.6 - T * 0.3))))); }\\n'
      + 'void main() {\\n  vec3 rd = normalize(vW - cameraPosition), g = cameraPosition - uA.xyz, dr = uB.xyz, sd = normalize(cross(dr, vec3(0.0, 1.0, 0.0))), up = cross(sd, dr);\\n'
      + '  vec3 o = vec3(dot(g, dr), dot(g, up), dot(g, sd)), d = vec3(dot(rd, dr), dot(rd, up), dot(rd, sd)); d += vec3(lessThan(abs(d), vec3(1e-5))) * 2e-5;\\n'
      + '  vec3 t0 = (uLo - o) / d, t1 = (uHi - o) / d, mn = min(t0, t1), mx = max(t0, t1); float a = max(max(mn.x, mn.y), max(mn.z, 0.05)), b = min(min(mx.x, mx.y), mx.z), zb = 1e3, T = uA.w;\\n'
      + '  if (uK.z > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; zb = projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); }\\n'
      + '  if (uW.w > 0.0) { float x = abs(rd.x) < 1e-5 ? 1e-5 : rd.x, l = (uW.x - cameraPosition.x) / x, m = (uW.y - cameraPosition.x) / x; if (l > 0.02) zb = min(zb, l); vec3 h = cameraPosition + rd * m; if (m > 0.02 && (abs(h.z - uW.z) > uW.w || h.y > 2.06)) zb = min(zb, m); }\\n'
      + '  b = min(b, zb); if (b <= a) discard;\\n  float fr = uB.w * (1.0 - exp(-1.7 * T)), tl = uB.w * 0.90 * (1.0 - exp(-1.7 * max(0.0, T - 0.55))) - 0.03, st = (b - a) / 22.0, j = 0.1 + 0.8 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); vec4 c = vec4(0.0);\\n'
      + '  for (int i = 0; i < 22; i++) { float t = a + st * (float(i) + j), k = plume(o + d * t, fr, tl); if (k <= 0.002) continue; k *= smoothstep(0.06, 0.30, t) * smoothstep(0.0, 0.14, zb - t); float al = 1.0 - exp(-k * st * 8.5);\\n'
      + '    c.rgb += (1.0 - c.a) * al * mix(vec3(0.88, 0.55, 0.16), vec3(1.0, 0.84, 0.44), min(1.0, k * 0.9)); c.a += (1.0 - c.a) * al; if (c.a > 0.98) break; }\\n'
      + '  if (c.a < 0.003) discard; oC = vec4(c.rgb, c.a * uK.y) * uK.x; }';
    function plumeMake(name, vis) {
      if (!SMK.box) { SMK.box = new THREE.BoxGeometry(1, 1, 1); SMK.box.deleteAttribute('uv'); SMK.box.deleteAttribute('normal'); owned.push(SMK.box); }
      const U = { tN: { value: smokeGrain() }, uDepth: vis && SMK.dep ? SMK.dep.uDepth : { value: null }, uRes: vis && SMK.dep ? SMK.dep.uRes : { value: new THREE.Vector2(1, 1) }, uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4(0, 0, -1, 1) }, uK: { value: new THREE.Vector4() }, uW: { value: new THREE.Vector4() }, uLo: { value: new THREE.Vector3() }, uHi: { value: new THREE.Vector3() } };
      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SMKV, fragmentShader: BRF, uniforms: U, side: vis ? THREE.BackSide : THREE.FrontSide, transparent: true, depthTest: !vis, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: vis ? THREE.OneFactor : THREE.ZeroFactor, blendDstAlpha: vis ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor });
      m.toneMapped = false; m.fog = false; mats.push(m); const q = new THREE.Mesh(SMK.box, m); q.name = name; q.frustumCulled = false; q.visible = false; q.renderOrder = 5; if (vis) q.layers.set(ctx.visionLayer); const V = { q, U, vis, m4: new THREE.Matrix4(), a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3() }; SMK.vols.push(V); return V;
    }
    /* laid at its time `T` since he began, from his lips along `dir`, `reach` how far it can go, `gentle` for one he blesses, close to him: wider, slower to be seen through */
    function plumeLay(V, T, from, dir, reach, k, gentle, wall) {
      if (!V) return; const on = k > 0.004 && T > 0.01 && T < 1.5; V.q.visible = on; if (!on) return; const U = V.U, lo = U.uLo.value, hi = U.uHi.value, dr = V.a.set(dir[0], dir[1], dir[2]).normalize(), sd = V.b.set(-dr.z, 0, dr.x).normalize(), up = V.c.crossVectors(sd, dr);
      const fr = reach * (1 - Math.exp(-1.7 * T)), tl = Math.max(0, reach * 0.90 * (1 - Math.exp(-1.7 * Math.max(0, T - 0.55))) - 0.03), rm = (0.016 + (0.150 + 0.085 * gentle) * Math.pow(fr, 0.85)) * 1.75; lo.set(tl - 0.02, -rm, -rm); hi.set(fr + 0.10, rm + 0.05 * fr * fr, rm);
      U.uA.value.set(from[0], from[1], from[2], T); U.uB.value.set(dr.x, dr.y, dr.z, reach); U.uK.value.set(k, V.vis ? 0.85 : 0.45, V.vis && SMK.dep ? 1 : 0, gentle); if (wall) U.uW.value.set(wall[0], wall[1], wall[2], wall[3]); else U.uW.value.w = 0;
      const cx = (lo.x + hi.x) / 2, cy = (lo.y + hi.y) / 2; V.q.position.set(from[0] + dr.x * cx + up.x * cy, from[1] + dr.y * cx + up.y * cy, from[2] + dr.z * cx + up.z * cy); V.q.quaternion.setFromRotationMatrix(V.m4.makeBasis(dr, up, sd)); V.q.scale.set(hi.x - lo.x, hi.y - lo.y, hi.z - lo.z);
      /* (the lens inside its box, close to his face: the box's far side is drawn then, whatever stands before it) */
      if (!V.vis) { const e = camera.matrixWorld.elements, x = e[12] - from[0], y = e[13] - from[1], z = e[14] - from[2], a = x * dr.x + y * dr.y + z * dr.z, b = x * up.x + y * up.y + z * up.z, c = x * sd.x + z * sd.z, inn = a > lo.x - 0.12 && a < hi.x + 0.12 && b > lo.y - 0.12 && b < hi.y + 0.12 && Math.abs(c) < rm + 0.12; V.q.material.side = inn ? THREE.BackSide : THREE.FrontSide; V.q.material.depthTest = !inn; }
    }
    /* THE LIGHT OF HIS BREATH on what it passes""") if s.count("    /* THE LIGHT OF HIS BREATH on what it passes")==1 else sys.exit('no place for the breath')

# ---- c_play.js: the breath laid, in the world and in his open sight
put("SV.goldS = sparkMake('his breath', false); SV.gw.add(SV.goldS.q); SV.gold.push({ sp: SV.goldS.q });","SV.goldS = sparkMake('the sparks in his breath', false); SV.goldV = plumeMake('his breath', false); for (const S of [SV.goldV, SV.goldS]) if (S) { SV.gw.add(S.q); SV.gold.push({ sp: S.q }); }")
put("SV.breathS = sparkMake('his breath, in his sight', true);","SV.breathS = sparkMake('the sparks in his breath, in his sight', true); SV.breathV = plumeMake('his breath, in his sight', true);")
put("for (const q of [SV.thing, SV.dark, SV.fly, SV.breathS]) if (q) SV.g.add(q.q); SV.breath.push({ sp: SV.breathS.q }); }","for (const q of [SV.thing, SV.dark, SV.fly, SV.breathV, SV.breathS]) if (q) SV.g.add(q.q); SV.breath.push({ sp: SV.breathV.q }, { sp: SV.breathS.q }); }")
put("(v35.0) Fine gold sparks and the thin breath they are in, from his lips where he is seen, from under the lens where the lens is his eyes;","(v35.0) A gold mist in threads with a few fine sparks in it, from his lips where he is seen, from under the lens where the lens is his eyes; on the fifth floor it goes in at 508's door and is seen through that door alone; over one he blesses (its strength under a third) it goes gently, wide and near;")
put("const w = list === SV.gold, S = w ? SV.goldS : SV.breathS; if (!S) return; if (!(T >= 0)) { S.q.visible = false; if (w) breathLight(-1); return; }","const w = list === SV.gold, S = w ? SV.goldS : SV.breathS, V = w ? SV.goldV : SV.breathV; if (!S) return; if (!(T >= 0)) { S.q.visible = false; if (V) V.q.visible = false; if (w) breathLight(-1); return; }")
put("const k = (w ? a0 / 0.42 : a0 / 0.65) * (1 - c01((T - 1.0) / 0.25)); sparkLay(S, T, from, dir, 2.3, his ? 0.52 : 0.46, 0.46, 0.92, k, w ? BREATH_C : BREATH_C_VIS, his ? 0.25 : 0); if (w) breathLight(",
    "const k = (w ? a0 / 0.42 : a0 / 0.65) * (1 - c01((T - 1.0) / 0.25)), soft = w && a0 < 0.33 ? 1 : 0, five = Math.abs(from[0] - FL5.x) < 1.2 && from[2] > FL5.z + COR.ze && from[2] < FL5.z + COR.zl ? WALL508 : null;\n      plumeLay(V, T, from, dir, soft ? 1.25 : 2.3, Math.min(1.2, k), soft, five); sparkLay(S, T, from, dir, soft ? 1.1 : 2.3, his ? 0.40 : 0.32, 0.55, 0.92, 0.75 * k, w ? BREATH_C : BREATH_C_VIS); if (w) breathLight(")
put("const BREATH_C = [1.0, 0.735, 0.29], BREATH_C_VIS = [1.0, 0.80, 0.36];","const BREATH_C = [1.0, 0.735, 0.29], BREATH_C_VIS = [1.0, 0.80, 0.36], WALL508 = [FL5.x + COR.x0, FL5.x + COR.x1, FL5.z + doorZ(3), DOOR_W / 2 - 0.01];")
put("0.8 * c01((3.6 - d) / 1.8));      // (it comes at him with something like a face; where it only stands, in play, the face is there as soon as it is near)","0.30 * c01((3.0 - d) / 1.6));      // (it comes at him with something like a face; where it only stands, in play, no more than a hint of one, close to: he cannot make out what it is, and says so)")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
