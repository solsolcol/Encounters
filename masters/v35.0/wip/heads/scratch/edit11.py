def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:140]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/surface.mjs', [
 ("export function skMouthHook(sh, U, { lights = [], matte = false } = {}) {",
  "/* (`face`, 28 Dec 2026, the nine of episode 5 chapter 4 seen near, their faces lit by a torch, a lamp of the film's, the stalls: \"dark grey teeth\" in a bright face. A list of the place's lights knows nothing of the light somebody carries. So the mouth is lit by whatever lights the skin beside it, every lamp there is, as if it looked the way the face looks: what comes in at the lips; and by how\n   far the lips let it, as ever. The front teeth, which stand in the opening itself, are let more of it. The light that has been round the mouth is then the same light's. No list is asked for, `lights` is not read) */\nexport function skMouthHook(sh, U, { lights = [], matte = false, face = false } = {}) { if (face) lights = [];"),
 ("}\ntotalEmissiveRadiance += (diffuseColor.rgb * vec3(1.0, 0.80, 0.74)", "}\ntotalEmissiveRadiance += (diffuseColor.rgb * vec3(1.0, 0.80, 0.74)"),
 (" + 'reflectedLight.directSpecular *= skMoL; reflectedLight.indirectSpecular *= skMoL;');\n}",
  " + 'reflectedLight.directSpecular *= skMoL; reflectedLight.indirectSpecular *= skMoL;');\n  if (face) { sh.fragmentShader = put(put(put(sh.fragmentShader, 'float skMoL = vMoV;', 'vec3 skMoD = diffuseColor.rgb; float skMoL = vMoV * mix(1.0, 1.45, smoothstep(0.25, 0.45, vMoV));'), '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(vMoF, 0.0)).xyz), 0.75));'),\n    'reflectedLight.directSpecular *= skMoL;', '{ vec3 eM = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(1e-3)); reflectedLight.indirectDiffuse += (skMoD * vec3(1.0, 0.80, 0.74) + vec3(0.085, 0.017, 0.013)) * (vMoA * dot(eM, vec3(0.30, 0.55, 0.15))); }\\nreflectedLight.directSpecular *= 0.5 * skMoL;'); }\n}"),
])
ed('src/faces/cast.mjs', [
 ("(mo ? K.skin ? 'mo' : 'mc' : '')", "(mo ? K.skin ? 'mo' : K.mouth.face ? 'mf' : 'mc' : '')"),
 ("{ lights: mL, matte: !!K.mouth.matte }", "{ lights: mL, matte: !!K.mouth.matte, face: !!K.mouth.face }"),
])
ed('masters/v32.0/parts/c_zzface.js', [
 ("mouth: { mm: mouthMm54, lights: LAMPS54M, matte: true },", "mouth: { mm: mouthMm54, face: true, matte: true },"),
])
ed('tools/face/mouthnew.mjs', [
 ("const ENAM = [0.525, 0.445, 0.338],", "const ENAM = [0.96, 0.86, 0.70],"),
 ("nar = 1 - 0.13 * v ** 1.6 - 0.008,", "nar = 1.004 - 0.07 * v ** 1.6,"),
 ("nn = unit([a.n[0] + tx[0] * 0.62 * side * e,", "nn = unit([a.n[0] + tx[0] * 0.5 * side * e,"),
 ("a.n[2] + tx[2] * 0.62 * side * e]);", "a.n[2] + tx[2] * 0.5 * side * e]);"),
 ("(1 - 0.30 * Math.abs(e) ** 6)", "(1 - 0.34 * Math.abs(e) ** 9)"),
])
