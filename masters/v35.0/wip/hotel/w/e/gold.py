import sys,os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/gold/masters/v31.0/parts/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
ed('b_worldx_smoke.js',[
 ("      /* (its light on what it is blown over: broad and even, no threads) */\n      + '  if (uTh.z > 0.5) { float q = length(p.yz) / (0.09 + 0.19 * min(1.0, x / 0.9)); return exp(-q * q) * smoothstep(0.12, 0.50, x) * (1.0 - smoothstep(fr - 0.10, fr + 0.28, p.x)) * smoothstep(0.0, 0.12, T) * exp(-3.6 * max(0.0, T - 0.42)); }\\n'",
  "      /* (its light on the one it is blown over: broad and even; or, uTh.w, from ONE SIDE: a cheek, the jaw and the neck take it, the other side keeps its shade) */\n      + '  if (uTh.z > 0.5) { float k = smoothstep(0.0, 0.12, T) * exp(-3.6 * max(0.0, T - 0.42)); if (uTh.w > 0.5) return k * smoothstep(-0.035, 0.075, p.z) * exp(-sq((p.z - 0.095) / 0.095) - sq((p.y + 0.090) / 0.150)) * smoothstep(0.80, 1.0, p.x) * (1.0 - smoothstep(1.30, 1.46, p.x));\\n'\n      + '    float q = length(p.yz) / (0.09 + 0.19 * min(1.0, x / 0.9)); return k * exp(-q * q) * smoothstep(0.12, 0.50, x) * (1.0 - smoothstep(fr - 0.10, fr + 0.28, p.x)); }\\n'"),
 ("{ float y = o.y + d.y * t; k *= mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)), uK.w); }",
  "{ float y = o.y + d.y * t; k *= uTh.w > 0.5 ? 0.45 * smoothstep(-0.34, -0.20, y) * (1.0 - smoothstep(-0.12, -0.03, y)) * smoothstep(-0.10, 0.05, o.z + d.z * t) : mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)), uK.w); }"),
 ("vec3(1.0, 0.68, 0.22), 0.9 * uK.w)","mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.82, 0.46), uTh.w), 0.9 * uK.w)"),
 ("oC = vec4(vec3(1.0, 0.57, 0.20) * min(1.0, c.a * uK.x), 1.0); return; }","oC = vec4(mix(vec3(1.0, 0.57, 0.20), vec3(1.0, 0.80, 0.52), uTh.w) * min(1.0, c.a * uK.x), 1.0); return; }"),
 ("    function plumeMake(name, vis, light = false) {","    /* (`light` 1: drawn on a card set just behind that one, and only where something stands nearer than the card: on them, never on the wall behind, where gold on its green cream came out lime; 2: on all that is there, faint) */\n    function plumeMake(name, vis, light = 0) {\n      if (light === 1 && !SMK.card) { SMK.card = new THREE.PlaneGeometry(1, 1); SMK.card.deleteAttribute('uv'); SMK.card.deleteAttribute('normal'); owned.push(SMK.card); }"),
 ("side: vis ? THREE.BackSide : THREE.FrontSide, transparent: true, depthTest: !vis, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: light ?","side: vis ? THREE.BackSide : light === 1 ? THREE.DoubleSide : THREE.FrontSide, transparent: true, depthTest: !vis, depthFunc: light === 1 ? THREE.GreaterDepth : THREE.LessEqualDepth, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: light ?"),
 ("    function plumeLay(V, T, from, dir, reach, k, gentle, wall, thick) {","    function plumeLay(V, T, from, dir, reach, k, gentle, wall, thick, aside = 0) {"),
 ("if (V.light) { lo.set(0.10, -rm, -rm); hi.set(fr + 0.28, rm, rm); }","if (V.light) { lo.set(0.10, -rm, -rm); hi.set(aside ? 1.48 : fr + 0.28, rm, rm); }"),
 ("U.uTh.value.y = sp;","U.uTh.value.y = sp; U.uTh.value.w = aside;"),
 ("      /* (the lens inside its box, close to his face:","      if (V.light === 1) { const o = 1.39; V.q.position.set(from[0] + dr.x * o, from[1] + dr.y * o, from[2] + dr.z * o); V.q.quaternion.setFromRotationMatrix(V.m4.makeBasis(sd, up, dr.negate())); V.q.scale.set(2.8, 2.8, 1); return; }      /* (the card: behind a head a metre and a sixth from his lips) */\n      /* (the lens inside its box, close to his face:")])
s=open(P+'c_play.js',encoding='utf-8').read()
ed('c_play.js',[
 ("SV.goldL = plumeMake('its light on the one he blesses', false, true); for (const S of [SV.goldL, SV.goldV, SV.goldS])","SV.goldL = plumeMake('its light on the one he blesses', false, 1); SV.goldA = plumeMake('its light round the one he blesses', false, 2); for (const S of [SV.goldA, SV.goldL, SV.goldV, SV.goldS])"),
 ("if (SV.goldL) SV.goldL.q.visible = false; breathLight(-1);","for (const S of [SV.goldL, SV.goldA]) if (S) S.q.visible = false; breathLight(-1);"),
 ("Math.min(1.2, k), soft, five, his ? 5.0 : 8.5); if (w) plumeLay(SV.goldL, T, from, dir, 1.35, soft ? 0.70 * k : 0, 1, null, 3.4);","Math.min(1.2, k), soft, five, his ? 5.0 : 8.5, lily);\n      /* (on Lily from one side, half as strong and paler, nothing round her: \"natural skin\"; on Desmond broad, and a little of it on the counter behind him) */\n      if (w) { plumeLay(SV.goldL, T, from, dir, 1.35, soft ? (lily ? 0.50 : 0.43) * k : 0, 1, null, 3.4, lily); plumeLay(SV.goldA, T, from, dir, 1.35, soft && !lily ? 0.21 * k : 0, 1, null, 3.4); }"),
 ("soft = w && a0 < 0.33 ? 1 : 0,","soft = w && a0 < 0.33 ? 1 : 0, lily = soft && SV.bo.z < LOB.z - 4.0 ? 1 : 0,")])
