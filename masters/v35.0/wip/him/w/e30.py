import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[
 ("    const k = K.glint(), R = cam.matrixWorld.elements;", "    if (!K.glint) return; const k = K.glint(), R = cam.matrixWorld.elements;"),
 ("if (eye) glintHook(sh, G); D.before", "if (eye) glintHook(sh, G, K.glintWide); D.before"),
 ("+ (eye ? 'g' : '') + ':' + pkey;", "+ (eye ? K.glintWide ? 'gw' : 'g' : '') + ':' + pkey;"),
 ("       glint: () => 0..1,                            how much light there is to stand in an eye, where the places lay none of their own on faces: join and light then\n",
  "       glint: () => 0..1,                            how much light there is to stand in an eye, where the places lay none of their own on faces: join and light then\n       glintWide: true                               that point never narrower than a pixel of the picture: seen in a face across a table, not only in one that fills the page\n"),
])
ed('src/faces/lids.mjs',[
 ("export const glintHook = function (sh, U) {", "export const glintHook = function (sh, U, wide) {"),
 ("/ GLINT.0; if (eGl < 3.2) totalEmissiveRadiance += vec3(1.0, 0.95, 0.88) * uGlK * exp(-eGl * eGl) * (1.0 - fcLidK); }'.replace('GLINT.0', GLINT.toFixed(5)));",
  "/ GLINT.0; if (eGl < 3.2) totalEmissiveRadiance += vec3(1.0, 0.95, 0.88) * uGlK * GLINT.1 * exp(-eGl * eGl) * (1.0 - fcLidK); }'.replace('GLINT.0', wide ? 'glR' : GLINT.toFixed(5)).replace(' * GLINT.1', wide ? ' * (' + GLINT.toFixed(5) + ' / glR)' : '').replace('if (uGlK > 0.01) {', wide ? 'if (uGlK > 0.01) { float glR = max(' + GLINT.toFixed(5) + ', 0.62 * length(fwidth(vGlW)));' : 'if (uGlK > 0.01) {'));      // (`wide`: across a table the point is half a pixel and is lost: it is then as wide as a pixel, and as much fainter)"),
])
ed('masters/v32.0/parts/c_zzface.js',[("glint: () => 1, awake:", "glint: () => 1, glintWide: true, awake:")])
ed('src/people/himself.mjs',[
 ("FC = FACES.cast(THREE, { still: 1e-4,", "FC = FACES.cast(THREE, { glint: OWN.glint || (() => 1), glintWide: true, still: 1e-4,"),
 ("P.group.updateMatrixWorld(true); } drawn(); }", "P.group.updateMatrixWorld(true); } drawn(); if (F && F.light) F.light(K.camera); /* (the light in an eye stands where THIS picture's lens sees it: laid with the film's own frame he was not there yet, and had none) */ }"),
])
ed('tools/filmcheck/page.js',[
 ("X.frame(t); if (LAY) LAY({ film: true, id: LNAME, t }); const Z = SHOTS ? SHOTS(LNAME, t, END) : null, out", "X.frame(t); const Z = SHOTS ? SHOTS(LNAME, t, END) : null; if (LAY) LAY({ film: true, id: LNAME, t }); /* (the list's own lens first, then the people: as the game draws a picture. The other way round their feet were let go of at the film's own cuts, inside a picture that holds, and kept across the list's) */ const out"),
 ("if (SHOTS) SHOTS(LNAME, t, END, true); if (LAY) window.__enc.peopleOff();", "if (LAY) window.__enc.peopleOff(); if (SHOTS) SHOTS(LNAME, t, END, true);"),
])
