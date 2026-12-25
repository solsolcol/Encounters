# taxi4.py <folder that holds parts/, or one chapter file> : THE TAXI, FOURTH FORM (DESK A, 25 Dec 2026), a small step over the third (taxi3.py), from the words of a judge who did not know: she takes notice of the answer; his head whole under the window's frame, no drop on his face as he speaks;
# the driver: first what he shows them, then the man himself, his lap and the wheel's lower half in the dark of the cabin
import sys, os
P = sys.argv[1]; ONE = P.endswith('.js')
def ed(f, pairs):
    q = P if ONE else P + '/parts/' + f; s = open(q, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(q, 'w', encoding='utf-8').write(s)
ed('b_world.js', [
 ("const CAB = { bead: { value: 1 }, z:", "const CAB = { bead: { value: 1 }, beadF: { value: 0.16 }, low: { value: 1 }, z:"),
 ("uBead: CAB.bead, uCabInv: CAB.inv,", "uBead: CAB.bead, uBeadF: CAB.beadF, uCabInv: CAB.inv,"),
 ("uFaceB: { value: new THREE.Vector3(CAB.him[0], 1.25, CAB.him[2]) } },", "uFaceB: { value: CAB.faceB = new THREE.Vector3(CAB.him[0], 1.25, CAB.him[2]) } },"),
 ("uniform float uBead;\\nuniform vec3 uW[5];", "uniform float uBead;\\nuniform float uBeadF;\\nuniform vec3 uW[5];"),
 ("* mix(0.16, 1.0, ff) * uBead;", "* mix(uBeadF, 1.0, ff) * uBead;"),
 # the cabin under its windows, in the dark (one number, 1 but for the driver's own picture)
 ("uEye: CAB.eyeV, uNav: CAB.nav, uNavK: CAB.navK },", "uEye: CAB.eyeV, uNav: CAB.nav, uNavK: CAB.navK, uLow: CAB.low },"),
 ("uniform sampler2D uNav;\\nuniform float uNavK;\\nvarying vec2 vU;", "uniform sampler2D uNav;\\nuniform float uNavK;\\nuniform float uLow;\\nvarying vec2 vU;"),
 ("  E /= 1.0 + 2.6 * max(0.0, dot(E, vec3(0.30, 0.55, 0.15)) - 0.12);\\n'", "  E /= 1.0 + 2.6 * max(0.0, dot(E, vec3(0.30, 0.55, 0.15)) - 0.12); { float lw = mix(uLow, 1.0, smoothstep(0.86, 1.10, vP.y)); E *= lw; S *= lw; }\\n'"),
])
ed('c_cast.js', [
 ("sh.uniforms.uCabInv = K.inv; sh.uniforms.uWin = K.win;", "sh.uniforms.uCabInv = K.inv; sh.uniforms.uCabLow = K.low; sh.uniforms.uWin = K.win;"),
 ("'#include <common>\\nuniform float uCabOn;\\nuniform vec3 uA0[6];", "'#include <common>\\nuniform float uCabOn;\\nuniform float uCabLow;\\nuniform vec3 uA0[6];"),
 ("+ '  reflectedLight.indirectDiffuse += diffuseColor.rgb * E * uCabOn;", "+ '  { float lw = mix(uCabLow, 1.0, smoothstep(0.90, 1.12, vCabP.y)); E *= lw; S *= lw; }\\n'      // (25 Dec 2026: whatever sits under the windows' line, when a picture asks for it: the driver's lap)\n          + '  reflectedLight.indirectDiffuse += diffuseColor.rgb * E * uCabOn;"),
])
ed('c_yfilm.js', [
 # she asked; she hears the answer: from her window to the road ahead as he says it, and a small nod
 ("[T.zv55o8 + 1.9, 'win'], [T.zv55o8 + 4.0, 'line'], [T.porch + 1.4, 'glass']];      // (\"right next to it\": she looks out ahead for it)", "[T.zv55o8 + 1.9, 'win'], [T.zv55o8 + 3.95, 'far'], [T.porch + 1.4, 'glass']];      // (she asked: from her window to the road ahead as he answers her, and a small nod)"),
 ("cabSeat(C, 'cheryl', seatT(t), headTo(C, HERL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HH), 0.95, TAKES.cheryl.seat, 0.92);",
  "{ const hl = headTo(C, HERL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HH), nd = Math.pow(Math.sin(Math.PI * c01((t - tr1 - 1.35) / 0.9)), 2); if (hl && nd > 0) { const h = HH(); hl[1] -= 0.10 * nd * Math.hypot(hl[0] - h.x, hl[1] - h.y, hl[2] - h.z); }      // (the nod: six degrees)\n            cabSeat(C, 'cheryl', seatT(t), hl, 0.95, TAKES.cheryl.seat, 0.92); }"),
 # his window on a desktop: nearer and lower, looking a little up, so that the frame passes over his head and the seat between them stays
 ("CW([1.62, 1.29, 0.155]), CW([0.02, 1.215, 1.02]), [46, 26.5], CW([1.50, 1.29, 0.235]), CW([0.04, 1.215, 1.04]), [45, 25.5],", "CW([1.453, 1.20, 0.243]), CW([0.02, 1.236, 1.02]), [46, 33], CW([1.35, 1.20, 0.311]), CW([0.04, 1.240, 1.04]), [45, 32],"),
 ("if (CAB.bead) CAB.bead.value = t >= tr1 && t < T.porch ? 0.55 : 1;", "if (CAB.bead) { const o = t >= tr1 && t < T.porch; CAB.bead.value = o ? 0.55 : 1; CAB.beadF.value = o ? 0.03 : 0.16; CAB.faceB.z = o ? 0.80 : CAB.him[2]; CAB.low.value = t >= T.dr55o1 + 1.22 && !(t >= T.zv55o10 - 0.12 && t < T.zv55o10 + 0.86) ? 0.07 : 1; }"),
 ("* (t >= tr1 && t < T.porch ? 0.5 : 1);", "* (t >= tr1 && t < T.porch ? 0.32 : 1);"),
 ("if (CAB.bead) CAB.bead.value = 1; });", "if (CAB.bead) { CAB.bead.value = 1; CAB.beadF.value = 0.16; CAB.faceB.z = CAB.him[2]; CAB.low.value = 1; } });"),
 # the driver
 ("drvF(T.dr55o1 + 1.22, T.zv55o10 - 0.12), heldF(", "shwF(T.dr55o1 + 1.22, T.zv55o10 - 0.12), heldF("),
 ("drvF(T.zv55o10 + 0.86, T.out, true),", "drvF(T.zv55o10 + 0.86, T.out),"),
])
q = P if ONE else P + '/parts/c_yfilm.js'; s = open(q, encoding='utf-8').read(); i = s.index("      /* (`near`: a phone's second picture of him"); j = s.index("\n", s.index("const drvF = ", i)) + 1
s = s[:i] + """      /* (25 Dec 2026, from the words of a judge who did not know: "the taxi still rolls, yet no hand can be seen on the wheel ... fingers stick out of his shirt") "This is your hotel.": first what he shows them, over the wheel: his garland, the porch's lights in the rain on the windscreen, "You have arrived" on a
         phone's; then, for "Have a good night.", the man himself from the back seat, who nods: his lap and the wheel's lower half in the dark of the cabin (CAB.low) */
      const shwF = (t0, t1) => SH(t0, t1, 'shows', CW([-0.08, 1.36, 0.36]), CW([-0.06, 1.25, -0.55]), [62, 31], CW([-0.075, 1.355, 0.25]), CW([-0.055, 1.25, -0.55]), [60, 30], { focus: { blur: 3.0 }, rack: [[-9, CW([0, 1.27, -0.52])]], p: [CW([-0.02, 1.34, 0.44]), CW([-0.05, 1.20, -0.55]), CW([-0.015, 1.335, 0.32]), CW([-0.05, 1.20, -0.55])] });
      const drvF = (t0, t1) => SH(t0, t1, 'driver', CW([-0.33, 1.32, 0.40]), CW([0.26, 1.25, -0.20]), [60, 33], CW([-0.31, 1.32, 0.36]), CW([0.265, 1.25, -0.20]), [58, 32], { focus: false, p: [CW([-0.33, 1.32, 0.64]), CW([0.37, 1.28, -0.10]), CW([-0.32, 1.32, 0.61]), CW([0.38, 1.28, -0.10])] });
""" + s[j:]
open(q, 'w', encoding='utf-8').write(s)
print('laid: the taxi, its fourth form')
