import re
def ed(f,L):
    s=open(f,encoding='utf8').read()
    for a,b in L:
        if s.count(a)!=1: raise SystemExit('%s: %d times: %s'%(f,s.count(a),a[:120]))
        s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s); print(f,len(L))
# 1 · the point of light stands in the eye of the picture being drawn, whatever turned the head after the face was laid
ed('src/faces/cast.mjs',[
 ("""  const _lgA = V3(), _lgB = V3(), _lgM = new THREE.Matrix4();
  function light(cam) {
    const k = K.glint(), R = cam.matrixWorld.elements; for (const w in WHO) { const P = WHO[w].P(), F = P && P.face, G = P && P.glintU; if (!G) continue; G.k.value = 0; if (!P.ready || P.hidden || !P.group.visible || !F || !F.ir || !F.v || !P.head) continue;""",
  """  const _lgA = V3(), _lgB = V3(), _lgM = new THREE.Matrix4();
  function light(cam) { for (const w in WHO) lightOne(WHO[w].P(), cam); }
  /* (28 Dec 2026, two strangers on the opening's board: "white specks on the skin beside the eye", the boy's, Auntie Lily's: a head that something turned after its face was laid (its neck following a look, a hand-held second of its body) left its points of light standing where its eyes had been. So they are placed again as the skin itself is drawn, from the bones as they are then: join, `onBeforeRender`) */
  function lightOne(P, cam) {
    const k = K.glint(), R = cam.matrixWorld.elements; { const F = P && P.face, G = P && P.glintU; if (!G) return; G.k.value = 0; if (!P.ready || P.hidden || !P.group.visible || !F || !F.ir || !F.v || !P.head) return;"""),
 ("if (eye) glintHook(sh, G); D.before.call(this, sh); D.after(sh); };","if (eye) glintHook(sh, G); D.before.call(this, sh); D.after(sh); }; if (eye && K.glint) m.onBeforeRender = (r, s, cam) => { if (cam && !cam.isArrayCamera) lightOne(P, cam); };"),
 # 3 · what is seen of a cheek from inside a mouth
 ("after(sh) { if (part) edgeHook(THREE, sh, { face });","after(sh) { if (part) edgeHook(THREE, sh, { face, back: !!(face && K.mouth && K.mouth.back) });"),
 ("+ (part ? edgeKey(face) : ''), before(sh)","+ (part ? edgeKey(face) + (face && K.mouth && K.mouth.back ? 'b' : '') : ''), before(sh)"),
])
ed('src/faces/skin.mjs',[
 ("export function edgeHook(THREE, sh, { face = false } = {}) {","""/* `back` (28 Dec 2026: "a white point stands at the corner of his mouth", "a dark red hole behind the lips"): from aside one looks through parted lips past the teeth, and there stood the far cheek seen from behind, lit and painted as skin (3 to 23 square millimetres of it on the nine of episode 5 chapter 4: all their "specks"). What is behind a skin is the dark of a mouth.
   Told by the skin's own light, not by which way a triangle lies: a sliver a movement has turned over still has its light to the lens */
export function edgeHook(THREE, sh, { face = false, back = false } = {}) {"""),
 ("if (face) put('fragmentShader', 'normal_fragment_begin', (t) => t.replace('normal *= faceDirection;', ''));","if (face) put('fragmentShader', 'normal_fragment_begin', (t) => t.replace('normal *= faceDirection;', ''));\n  if (back) { const i = '#include <opaque_fragment>'; if (!sh.fragmentShader.includes(i)) throw new Error('edgeHook: no ' + i); sh.fragmentShader = sh.fragmentShader.replace(i, 'if (!gl_FrontFacing) outgoingLight *= mix(vec3(1.0), vec3(0.050, 0.022, 0.019), smoothstep(0.02, -0.14, dot(normalize(vNormal), normalize(vViewPosition))));\\n' + i); }"),
])
# 2 · the light in a mouth that is lit by whatever lights its face takes
ed('src/faces/surface.mjs',[
 ("a = uMoP.w * max(1.0 - x * x / 1130.0, 0.15);","a = uMoP.w * max(1.0 - x * x / SIDE, 0.15);"),
 ("""  if (face) { sh.fragmentShader = put(put(put(sh.fragmentShader, 'float skMoL = vMoV;', 'vec3 skMoD = diffuseColor.rgb; float skMoL = vMoV * mix(1.25, 1.40, smoothstep(0.25, 0.45, vMoV));'), '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(vMoF, 0.0)).xyz), 0.75));'),""",
  """  sh.vertexShader = sh.vertexShader.replace('SIDE', face ? '700.0' : '1130.0');
  /* `face`: (28 Dec 2026, a blind judge: "flat, unshaded paper-white strips", "an even denture row from corner to corner"; and lips all but closed on a white line from end to end: over a slit no light goes in) */
  if (face) { sh.fragmentShader = put(put(put(sh.fragmentShader, 'float skMoL = vMoV;', 'uniform vec4 uMoP;\\nvec3 skMoD = diffuseColor.rgb; float skMoO = smoothstep(1.15, 3.4, uMoP.w), skMoL = vMoV * mix(1.0, 1.22, smoothstep(0.25, 0.45, vMoV)) * mix(0.30, 1.0, skMoO);'.replace('uniform vec4 uMoP;\\n', '')), '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(vMoF, 0.0)).xyz), 0.60));'),"""),
 ("* (1.5 * vMoA * dot(eM, vec3(0.30, 0.55, 0.15))); }","* (1.5 * mix(0.25, 1.0, skMoO) * vMoA * dot(eM, vec3(0.30, 0.55, 0.15))); }"),
])
