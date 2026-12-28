# lay_engine.py <a tree's root> : the light on people laid in the engine by the words that stand there; stops if one is not there exactly once
import sys
R = sys.argv[1].rstrip('/') + '/'; p = R + 'src/main.js'; s = open(p, encoding='utf-8').read(); n0 = len(s)
def put(a, b, n=1):
    global s
    k = s.count(a)
    if k != n: sys.exit('lay_engine: %d times instead of %d: %s' % (k, n, a[:110]))
    s = s.replace(a, b)
put("import { filmLife } from './films/over.mjs';", "import { lightLib } from './light/index.mjs';    // v35.0: THE LIGHT ON PEOPLE, FOR ANY CHAPTER (the hundred-and-eighteenth seam)\nimport { filmLife } from './films/over.mjs';")
put("const peopleAt = () =>", """/* v35.0 · THE HUNDRED-AND-EIGHTEENTH SEAM, `ctx.lib.light` (Chad's R238 to R242, 24 Dec 2026: "improve every single chapter with this chapter 's same level of quality"; R198: "bring everything up to until dawn's standard"): THE FINALE'S LIGHT ON ANYBODY. A chapter names who, and the lamps one can see (src/light/index.mjs:
   every word of it is written there), and each of them has a lit side and a shaded one from those lamps, the edge from the lamp behind, the shade of nose and jaw, black hair that is black, and a soft shade under their shoes. JUST BEFORE THE PICTURE IS DRAWN each has the same paint in another light, RIGHT AFTER IT their own back:
   no material, film, look or save of the chapter ever sees it. No light is added to any scene. `STUDIO`: what the grey studio every scene mirrors gives a body from the sides, from above and from below, at a strength of one (measured, 25 Dec 2026: a white ball in it alone; 3.2, 2.6, 6.0 and 2.2 from its four sides: their mean, since nothing in any place stands where its brightest wall is). A chapter that names nobody: one test of an empty list a frame */
const STUDIO = [3.51, 5.08, 1.95], studioNow = [0, 0, 0], LIGHT = lightLib(THREE, { scene, camera, studio: () => { const k = scene.environment ? scene.environmentIntensity : 0; for (let i = 0; i < 3; i++) studioNow[i] = STUDIO[i] * k; return studioNow; } });
const peopleAt = () =>""")
put("  lib: { people: (T, K) => PEOPLE.people(T, K) },      // v35.0 (seam 112)", "  lib: { people: (T, K) => PEOPLE.people(T, K), light: (T, K) => LIGHT.light(T, K) },      // v35.0 (seams 112 and 118)")
put("(PEOPLE.clear(), CH.build(CHCTX))", "(PEOPLE.clear(), LIGHT.clear(), CH.build(CHCTX))"); put("(PEOPLE.clear(), ch.build(CHCTX))", "(PEOPLE.clear(), LIGHT.clear(), ch.build(CHCTX))")
put("  if (PEOPLE.laid) PEOPLE.off();           // (seam 112: only after a picture that broke while it was drawn)\n", "  if (PEOPLE.laid) PEOPLE.off();           // (seam 112: only after a picture that broke while it was drawn)\n  if (LIGHT.laid) LIGHT.off();             // (seam 118: the same)\n")
put("    if (PEOPLE.any) PEOPLE.covered();\n", "    if (PEOPLE.any) PEOPLE.covered();\n    if (LIGHT.any) LIGHT.covered();\n")
put("as the finale's stand and walk, for this one picture\n", "as the finale's stand and walk, for this one picture\n  if (LIGHT.any) LIGHT.lay(peopleAt(), visionActive());    // v35.0 (seam 118): and lit by the lamps where they stand (never while Spirit Vision is open: what it shows is not touched)\n")
put("  if (PEOPLE.laid) PEOPLE.off();\n}\n", "  if (PEOPLE.laid) PEOPLE.off();\n  if (LIGHT.laid) LIGHT.off();\n}\n")
# the programs: asked for with the bodies' own, ahead of the curtain; made and drawn once under it, in every state of the lights
put("  add(scene, false); if (handsReady) add(vmScene, true);\n}\nfunction aheadStep", """  add(scene, false); if (handsReady) add(vmScene, true);
  if (ahead.bodies && LIGHT.any) for (const [o, t] of LIGHT.pairs()) { const k = aheadSig(o, t); let S = ahead.made.get(t); if (!S) ahead.made.set(t, S = new Map()); if (S.has(k)) continue; const st = Object.create(t), po = Object.create(o); Object.defineProperty(st, '_listeners', { value: {}, writable: true, configurable: true }); Object.defineProperty(po, 'material', { value: st, writable: true, configurable: true }); S.set(k, st); ahead.list.push([po, false]); }      // (seam 118)
}
function aheadStep""")
put("      focusWarm();                            // v33.0 (R40): the soft focus's programs in this light state too\n", "      focusWarm();                            // v33.0 (R40): the soft focus's programs in this light state too\n      if (LIGHT.any) LIGHT.warm(() => { renderer.compile(scene, camera); warmGeometry(renderer, scene, camera, true, true); });      // v35.0 (seam 118): and everybody in their other light\n")
put("  warmGeometry(renderer, scene, camera, OPT.warmTiny, true);\n  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);\n", "  warmGeometry(renderer, scene, camera, OPT.warmTiny, true);\n  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);\n  if (LIGHT.any) { try { LIGHT.warm(() => { renderer.compile(scene, camera); if (vis.decl) { const t = new THREE.WebGLRenderTarget(1, 1), was = renderer.getRenderTarget(); renderer.setRenderTarget(t); try { renderer.compile(scene, camera); } finally { renderer.setRenderTarget(was); t.dispose(); } } warmGeometry(renderer, scene, camera, OPT.warmTiny, true); }); } catch (err) { console.warn('light: warm', err); } }      // v35.0 (seam 118): everybody in their other light, in one breath: nothing of the chapter's runs while they wear it\n")
put("  life: () => LIFE.report(),       // v35.0 (seam 111)", "  light: () => LIGHT.report(), lightLay: (F) => { if (LIGHT.any) LIGHT.lay(F || peopleAt(), false); }, lightOff: () => LIGHT.off(), lightOf: (n) => LIGHT.of(n),   // v35.0 (seam 118): who is lit, by how many lamps, how bright\n  life: () => LIFE.report(),       // v35.0 (seam 111)")
open(p, 'w', encoding='utf-8').write(s); print('laid in the engine: %+d characters' % (len(s) - n0))
