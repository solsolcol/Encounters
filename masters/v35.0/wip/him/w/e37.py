import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
# ---- the whites of an eye from across a room (lids.mjs), asked by a person's own number `whites` (mix.mjs person), laid by the picture's own size (cast.mjs light)
ed('src/faces/lids.mjs',[
 ("export const lidHook = function (sh, U) {\n", """/* THE WHITES OF AN EYE FROM ACROSS A ROOM (28 Dec 2026, R291: three strangers of a storyboard, of a man whose lids stood nine millimetres open, measured on his skin: "his eyes are dark slits", "shut, like a sleepwalker's"). A generated head's whites are painted as dark as the skin beside them (0.22 of the light against 0.21); near, one sees an eye all the same;
   small, there is a dark line in a brown face and nothing else. A white of an eye gives back twice what skin does: so in a small picture they do, by `U.w` = (how much, how high the lid's edge stands over where it was painted), nothing at all in a near one. Only what is white in the opening: the iris, the lashes and the lid stay as they are. Asked for by nobody: not a word of it in the shader */
const WHITEGLSL = '\\n{ vec2 qW = vLdO * uLdR.xy + uLdR.zw; vec4 dW = texture2D(uLdD, clamp(qW, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vW = dW.r * 4.0 - 1.0, tW = mix(uLdW.y, uLdB, smoothstep(0.04, 0.15, uLdB)), yW = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), kW = uLdW.x * step(0.0, qW.x) * step(qW.x, 1.0) * step(0.0, qW.y) * step(qW.y, 1.0) * smoothstep(tW, tW + 0.12, vW) * smoothstep(1.03, 0.90, vW) * smoothstep(0.02, 0.10, dW.b) * smoothstep(0.02, 0.10, 1.0 - dW.b) * smoothstep(0.040, 0.120, yW); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.52, 0.478, 0.442) * (0.70 + 0.30 * smoothstep(0.10, 0.25, yW)), kW); }';
export const lidHook = function (sh, U) {
  if (U.w) sh.uniforms.uLdW = U.w;
"""),
 ("    .replace('#include <map_fragment>', '#include <map_fragment>\\n' + LIDGLSL);\n};\n/* THE LASHES (the cards", "    .replace('#include <map_fragment>', '#include <map_fragment>\\n' + LIDGLSL + (U.w ? WHITEGLSL : ''));\n  if (U.w) sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nuniform vec2 uLdW;');\n};\n/* THE LASHES (the cards"),
])
ed('src/faces/mix.mjs',[
 ("knit = 1, lift = 1 } = {}) {", "knit = 1, lift = 1, whites = 0 } = {}) {"),
 ("low, side, knit, lift, made: made &&", "low, side, knit, lift, whites, made: made &&"),
])
ed('src/faces/cast.mjs',[
 ("    const lids = skin && lidLine(o.geometry, fu.lr.value),", "    if (skin && !fu.w) { const w0 = Object.keys(WHO).find(w => WHO[w].P() === P), s0 = w0 && WHO[w0].self; if (s0 && s0.whites > 0) fu.w = { value: new THREE.Vector2(0, 0) }; }\n    const lids = skin && lidLine(o.geometry, fu.lr.value),"),
 ("    return { fu, mouth, lid, lids, fx, key: (fx ? fx.area ? 'fxa' : 'fx' : '') +", "    return { fu, mouth, lid, lids, fx, key: (lids && fu.w ? 'wh' : '') + (fx ? fx.area ? 'fxa' : 'fx' : '') +"),
 ("      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]); } }", """      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]);
      /* (the whites of a small eye: lids.mjs WHITEGLSL; `F.hp`: how many points of the picture this head is high) */
      { const U = P.faceU; if (U && U.w) { F.hp = tall() * 0.12 / (Math.max(0.05, _lgA.distanceTo(_lgB.set(R[12], R[13], R[14]))) * Math.tan((cam.fov || 72) * D2R / 2)); const J = F.q.morphTargetInfluences, D = F.q.morphTargetDictionary, up = D && D.eyeWideLeft !== undefined ? J[D.eyeWideLeft] : 0; U.w.value.set(P.self.whites * smo(c01((360 - F.hp) / 240)), -0.178 * Math.max(0, up)); } } } }
  /* the picture's height in the points it is drawn in */
  const tall = () => { if (K.px) { K.px(PXU.value); return 2 * PXU.value.y; } return Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1) * (typeof innerHeight === 'number' && innerHeight > 0 ? innerHeight : 844); };"""),
 ("react: (K.film().starts || []).map(t => ({ t, name: 'startle', k: (K.startle || {})[who] == null ? 0.9 : K.startle[who] })), keep: K.keeps ? K.keeps(name, who, T) : [],", "react: (K.film().starts || []).map(t => ({ t, name: 'startle', k: (K.startle || {})[who] == null ? 0.9 : K.startle[who] })).concat(KP.filter(k => k.name).map(({ t, name, k = 1 }) => ({ t, name, k }))), keep: KP.filter(k => k.v),"),
 ("    const Q = ((K.moods || {})[name] || {})[who] || ['calm', 0.4], q = ready({", "    const KP = K.keeps ? K.keeps(name, who, T) : [];      // (one that says a `name` is an act of theirs, a swallow, a start: mix.mjs)\n    const Q = ((K.moods || {})[name] || {})[who] || ['calm', 0.4], q = ready({"),
 ("&& !blinkNear(P.self, q, t, live, 0.9, 0.4, shot)) P.ride = { t: t + 0.05, id };", "&& !blinkNear(P.self, q, t, live, 0.9, 0.4, shot) && !(q.awake || []).some(w => t > w[0] - 0.35 && t < w[1])) P.ride = { t: t + 0.05, id };"),
])
# ---- he
ed('src/people/himself.mjs',[
 ("put(a, 'down:' + w); put(a + 1.5 + 0.5 * dice(k + 'up'), w); }", "put(a, 'by:' + w); put(a + 1.3 + 0.5 * dice(k + 'up'), w); }"),
 ("if (n.startsWith('down:')) {", """\n    /* (`by:`: past them, a hand's breadth aside of their face and no lower than his own eyes: how a man looks who thinks about what he hears. It was the ground: MAIN, 28 Dec 2026, three readers: "his eyes are shut", "I never see into him") */
    if (n.startsWith('by:')) { const h = spot(n.slice(3)); if (!h) return null; const a = (dice(film.name + n + Math.floor(film.t / 9)) < 0.5 ? -1 : 1) * 0.27, x = h[0] - ex, z = h[2] - ez, c = Math.cos(a), s = Math.sin(a), y0 = S ? S.y + 1.6 : eye.y; return [ex + (x * c + z * s) * 1.6, Math.max(h[1], y0 - 0.02), ez + (z * c - x * s) * 1.6]; }
    if (n.startsWith('down:')) {"""),
 ("low: 0.30, without:", "low: 0.30, whites: 1, without:"),
 ("k = Math.min(0.25, 0.05 + 0.13 * smo((el - 0.02) / 0.22) + 0.11 * smo((low - 0.05) / 0.25)); raised(k); }", """hp = tall() * 0.24 / (2 * d * Math.tan(36 * Math.PI / 180)), k = Math.max(Math.min(0.25, 0.05 + 0.13 * smo((el - 0.02) / 0.22) + 0.11 * smo((low - 0.05) / 0.25)), Math.max(0, Math.min(1, (1056 / Math.max(1, hp) - 9.0) / 1.6))); raised(k); }
    /* (THE GAP BETWEEN HIS LIDS IS NEVER UNDER FOUR POINTS OF THE PICTURE where his face can be read: MAIN's law, 28 Dec 2026. At rest it is nine millimetres; in a picture where his head is a hundred points high that is 3.8 of them, and the lids stand up to a millimetre and a half higher there, which nobody can see as a feeling: half a point) */"""),
])
s=open(R+'src/people/himself.mjs',encoding='utf-8').read(); a="  const LV = { hole: undefined, far: false, light: false, seg: null }"; assert s.count(a)==1
s=s.replace(a,"  const tall = () => Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1) * (typeof innerHeight === 'number' && innerHeight > 0 ? innerHeight : 844);\n"+a)
# the lens becomes his eyes
a="    LV.light = d > (LV.light ? 6.6 : 7.3);"; assert s.count(a)==1
s=s.replace(a,"""    /* THE LENS BECOMES HIS EYES (MAIN and LENS, 28 Dec 2026): a picture that begins over his shoulder and goes on past his cheek to where his own eyes are. He is let go of the moment nothing of him stands in it any more, or the lens would be in his hair, and is not there again while that picture lasts: no lid, no lock before the lens. `become` is the way it goes */
    if (seg !== LV.of) { LV.of = seg; LV.gone = false; } if (!LV.gone && d2 < 1) LV.gone = Math.sqrt(d2) < 0.2 || (d2 < 0.36 && !inFrame(c)); if (LV.gone) { for (const L of P.lv) for (const o of L || []) o.visible = false; if (H) H.visible = false; P.lvShown = -3; return; }
"""+a)
a="  /* chosen as the picture is about to be drawn, by ITS lens;"; assert s.count(a)==1
s=s.replace(a,"""  /* does anything of him from the chest up stand in this lens's picture? (balls round his head, his two shoulders and his chest, against the four sides of it) */
  const _iv = new THREE.Vector3(), _im = new THREE.Matrix4(); function inFrame(c) { const ty = Math.tan((c.fov || 72) * Math.PI / 360), tx = ty * (c.aspect || 1); _im.copy(c.matrixWorld).invert(); const ball = (b, up, r) => { if (!b) return false; b.getWorldPosition(_iv); _iv.y += up; _iv.applyMatrix4(_im); const z = -_iv.z; if (z < -r) return false; return (Math.abs(_iv.x) - z * tx) / Math.sqrt(1 + tx * tx) < r && (Math.abs(_iv.y) - z * ty) / Math.sqrt(1 + ty * ty) < r; };
    const B = P.bone || {}, f = (n) => B[Object.keys(B).find(k => k.replace(/^mixamorig:?/, '') === n)]; return ball(P.head, 0.09, 0.15) || ball(f('LeftArm'), 0, 0.11) || ball(f('RightArm'), 0, 0.11) || ball(f('Spine2') || f('Spine02') || f('Spine'), 0.1, 0.17); }
  /* the way there: from `back` metres behind his eyes (0.62) and `aside` of them (0.30; side 1 his right, -1 his left), k from 0 to 1: straight on past his cheek, and in to his eyes when his face is behind it. [x, y, z] in the world; it ends exactly at the film's own eyes, and looks where they look all the way (whoever lays the lens turns it as the film's own yaw and pitch stand) */
  function become(k, side = 1, back = 0.62, aside = 0.30) { k = Math.max(0, Math.min(1, k)); const s = k * k * k * (k * (6 * k - 15) + 10), a = -back * (1 - s), q = 1 - smo((k - 0.72) / 0.28), y = K.yaw.rotation.y; return [eye.x - Math.sin(y) * a + Math.cos(y) * aside * side * q, eye.y + 0.05 * (1 - s), eye.z - Math.cos(y) * a - Math.sin(y) * aside * side * q]; }
"""+a)
a="  return { P, HIM, filmHim, drawn, put, wrap,"; assert s.count(a)==1; s=s.replace(a,"  return { P, HIM, filmHim, drawn, become, put, wrap,")
open(R+'src/people/himself.mjs','w',encoding='utf-8').write(s); print('ok himself')
