# mend22.py <folder>/ : WHO IS NOT IN THE PICTURE IS NOT POSED (the engine's word, and episode 4 chapter 3's crowd)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("function cullBySphere(root, cx, cy, cz, radius) {\n",
"""/* v34.0 (24 Dec 2026, H-SPEED) `seen`: called for this root on every drawing it stands in the picture of, after everything that moves has moved and before anything is drawn (cullSpheres: the lens is the one the drawing will be made from). Who poses a body there instead of in his own tick poses it only while
   somebody can see it, and never a drawing late: `kit`'s own first user is episode 4 chapter 3's crowd, two dozen mixers for people behind the lens (`?opt=poseSeen:0` asks for every root, seen or not) */
function cullBySphere(root, cx, cy, cz, radius, seen) {
"""),
("masks: meshes.map(m => m.layers.mask), out: false,\n","masks: meshes.map(m => m.layers.mask), out: false, seen: typeof seen === 'function' ? seen : null,\n"),
("    if (inside) { if (u.out) sphereCullShow(root); }\n","    if (u.seen !== null && (inside || !OPT.poseSeen)) u.seen();\n    if (inside) { if (u.out) sphereCullShow(root); }\n"),
("const OPT = { onePicture: true, ","const OPT = { onePicture: true, poseSeen: true, "),
])
edit('masters/v26.0/parts/c_cast.js',[
("        if (P.rise) personSettle(P);\n        armsBack(P);\n        P.mixer.update(wdt * P.rate);\n",
"""        if (P.rise) personSettle(P);
        /* (v34.0, 24 Dec 2026, H-SPEED) A CROWD'S DRIVER IS POSED ONLY FOR SOMEBODY IN THE PICTURE. Its clock, its takes' weights and its place in a bow go on as ever; the bones themselves, the dearest thing in this chapter's frame (two dozen bodies, a tenth of a millisecond each on a fast machine), wait until the
           engine finds one of its members in the picture of the drawing about to be made (memberSkin: cullBySphere's `seen`), and are then laid for that very moment, with all the time that has gone by since the last. Nobody else reads a driver's bones: it stands at the world's origin and is never drawn */
        if (P.lazy) { P.owed += wdt; continue; }
        poseNow(P, wdt);
      }
    }
    function poseOwed(P) { if (!(P.owed > 0) || !P.ready || P.filmT != null) return; const w = P.owed; P.owed = 0; poseNow(P, w); }
    /* a body laid for this moment, `wdt` seconds after it was last */
    function poseNow(P, wdt) {
        armsBack(P);
        P.mixer.update(wdt * P.rate);
"""),
("        if (!P.htLate) handsTrue(P);\n      }\n    }\n","        if (!P.htLate) handsTrue(P);\n    }\n"),
("      if (ctx.cullBySphere) ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6);         // a sitter or a stander, and room for a bow\n",
 "      if (ctx.cullBySphere) { ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6, () => poseOwed(M0.D)); M0.D.lazy = !!M0.D.o.lazy; M0.D.owed = M0.D.owed || 0; }         // a sitter or a stander, and room for a bow\n"),
])
edit('masters/v26.0/parts/c_crowd.js',[
("shoulders: KNEEL_SH, phase: (0.07 +","shoulders: KNEEL_SH, lazy: true, phase: (0.07 +"),
("shoulders: KNEEL_SH, phase: (0.55 +","shoulders: KNEEL_SH, lazy: true, phase: (0.55 +"),
("{ take: 'Idle_3', centre: true, phase: 0.13 *","{ take: 'Idle_3', centre: true, lazy: true, phase: 0.13 *"),
])
