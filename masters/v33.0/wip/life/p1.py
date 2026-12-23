# LIFE, patch 1: the street's people made many (takes files, tints, seats, levels, culling), the riders, the taxis' signs
P='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/life/parts/'
s=open(P+'b_world.js',encoding='utf-8').read()
def cut(a,b,new,inc=False):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); i=s.index(a); j=s.index(b,i); assert j>i
    if inc: j+=len(b)
    s=s[:i]+new+s[j:]
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# the bodies: takes from small files of their own, the lighter body near, the far one far
cut("    /* (R65, 21 Dec 2026: two of them WALK.","    const PFAR = ST.road[1] + 1.6,", """    /* (R153 and R159, 23 Dec 2026: "The streets is still too empty looking") SIX BECAME SOME FORTY: sellers behind their stalls, people eating at the tin tables, the motorbike taxi men at
       their stand, couples walking home on both pavements. Seven of the crowd (deva too, the long-haired girl), each in clothes of its own: the crowd is dressed in temple white, so a shirt
       and trousers of any colour are laid on the white cloth by the paint's own program, and shoes on bare feet (pplDress: the cloth told by its lack of colour, the shoes by their height on
       the body), so nobody is a twin and nobody is barefoot on a road. THEIR TAKES are the library's (docs/ANIMATION-LIBRARY.md), laid on each body in world space (people/street.sh) and
       kept without the body (tools/takesonly.mjs: `p55st?`, 52 to 95 kB each, where the near files the takes were read from before were 7 MB in all): Idle_3, Walking (Ton's, Pim's),
       Stand_and_Chat, Listening_Gesture, Checkout_Gesture (a seller's hands), Chair_Sit_Idle_M and Sitting_Answering_Questions. Near the lens the crowd's lighter body (8,300 triangles), past
       PPLFAR metres its far one (2,600) on the same bones. */
    const PPLBODY55 = { deva: ['p55sta', 'e4devam', 'e4devaf'], devb: ['p55stb', 'e4devbm', 'e4devbf'], devc: ['p55stc', 'e4devcm', 'e4devcf'], devd: ['p55std', 'e4devdm', 'e4devdf'],
                        deve: ['p55ste', 'e4devem', 'e4devef'], devf: ['p55stf', 'e4devfm', 'e4devff'], devg: ['p55stg', 'e4devgm', 'e4devgf'] };
    const PPLFAR = 13.5;
""")
cut("    const PPLROLES55 = [","    /* a body's takes, from its near file","    const PPLROLES55 = lifeRoles();   // (who stands, sits, sells and walks where: b_worldx_life.js)\n")
# the takes file has no body to let go
cut("    /* a body's takes, from its near file","    const pplLen55 = ","""    /* a body's takes, from its small file */
    function pplClips55(who) { if (!PPL55.clipOf[who]) PPL55.clipOf[who] = parseOnce(PPLBODY55[who][0]).then(({ animations }) => animations || []); return PPL55.clipOf[who]; }
""")
cut("    function mkPpl55(R) {","    /* THE STREET'S PEOPLE AT TIME t","")
rep("    for (const R of PPLROLES55) mkPpl55(R);\n","") if s.count("    for (const R of PPLROLES55) mkPpl55(R);\n") else None
cut("    /* THE STREET'S PEOPLE AT TIME t","    /* (a probe's read: who is on the street","""    for (const R of PPLROLES55) mkPpl55(R);
    lifeThings();
    /* THE STREET'S PEOPLE AT TIME t (null: nobody): each placed from t alone, so a seek, a skip and a slow phone land on one picture (v6.4); who is posed, and by which body, is
       settled from the lens that draws (pplShow, worldTick): a person out of its sight costs nothing, bones and matrices included */
    function streetPeople(t) {
      PPL55.t = Number.isFinite(t) ? t : null; PPL55.n = (PPL55.n || 0) + 1;
      for (const X of PPL55.list) {
        if (!X.ready || PPL55.t == null) { X.on = false; X.g.visible = false; continue; }
        const T = PPL55.t + (X.phase || 0);
        if (X.path) { const P = X.L / X.speed + (X.gap || 0), u = ((T % P) + P) % P, d = u * X.speed;
          if (d > X.L) { X.on = false; X.g.visible = false; continue; }
          const [x, z] = pplAlong55(X.path, d), [, , ra] = pplAlong55(X.path, Math.max(0, d - 0.6)), [, , rb] = pplAlong55(X.path, Math.min(X.L, d + 0.6));
          X.g.position.set(x, X.y + X.dy, z); X.g.rotation.y = ra + angTo(ra, rb) * 0.5; X.T = u; }
        else X.T = T;
        X.on = true; X.g.visible = true; X.fresh = PPL55.n;
      }
      if (PPL55.shade) PPL55.shade.visible = PPL55.t != null;
    }
""")
rep("    function worldTick(cam) {\n      cityTick();\n      cam.getWorldPosition(_camW);\n","    function worldTick(cam) {\n      cityTick();\n      cam.getWorldPosition(_camW); pplShow(cam);\n")
# the traffic: riders, a bike that threads past the cab, taxis for hire; each vehicle's lamps in the wet road where that vehicle has them
rep("      { key: 'w55tuk', tint: [1, 1, 1], lane: 'B', dir: 1, jam: [16.6, 29.0], half: 1.43, lamp: 0.66, lw: 0.001, tw: 0.42, turn: -Math.PI / 2 }\n    ];",
"""      { key: 'w55tuk', tint: [1, 1, 1], lane: 'B', dir: 1, jam: [16.6, 29.0], half: 1.43, lamp: 0.66, lw: 0.001, tw: 0.42, turn: -Math.PI / 2 },
      /* (R153, R159) MOTORBIKES WITH THEIR RIDERS (lifeRider: one of the crowd, posed once astride the game's own motorbike, a helmet on his head): one threads between the two lanes of
         the jam and goes past the cab's right windows (`by`: the second it is beside the cab, and its speed over the cab's), as every Bangkok jam has; a delivery rider with his box and
         another come the other way */
      { key: 'e4moto', tint: [1, 1, 1], lane: 'A', dz: 1.86, dir: 1, by: [16.5, 3.6], half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, rider: { who: 'devg', s: [0.03, 0.035, 0.045], t: [0.09, 0.13, 0.26], helmet: 0xc8201a } },
      { key: 'e4moto', tint: [1, 1, 1], lane: 'D', dz: 1.1, dir: -1, v: 13.5, x0: 238.0, half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, name: 'delivery', rider: { who: 'devc', s: [0.03, 0.30, 0.13], t: [0.05, 0.05, 0.055], helmet: 0x1b8a48, box: 0x128a44 } },
      { key: 'e4moto', tint: [1, 1, 1], lane: 'C', dz: -1.0, dir: -1, v: 12.0, x0: 352.0, half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, name: 'rider2', rider: { who: 'devf', s: [0.55, 0.12, 0.2], t: [0.08, 0.1, 0.18], helmet: 0xe8e4da } }
    ];""")
rep("{ key: 'e4sedanfar', tint: [0.85, 0.85, 0.87], lane: 'D', dir: -1, v: 10.0, x0: 150.0, half: 2.2, lamp: 0.72, name: 'white' }","{ key: 'e4sedanfar', tint: [0.86, 0.10, 0.36], cab: true, lane: 'D', dir: -1, v: 10.0, x0: 150.0, half: 2.2, lamp: 0.72, name: 'white' }")
rep("{ key: 'e4sedanfar', tint: [0.55, 0.42, 0.16], lane: 'B', dir: 1, jam: [-4.6, -13.0], half: 2.2, lamp: 0.72 }","{ key: 'e4sedanfar', tint: [0.90, 0.30, 0.02], cab: true, lane: 'B', dir: 1, jam: [-4.6, -13.0], half: 2.2, lamp: 0.72 }")
rep("mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }) });\n      } }","mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }) });\n        if (R.rider) lifeRider(g, R.rider); if (R.cab) lifeCab(g);\n      } }")
rep("const x = !Number.isFinite(t) ? null : R.jam ?","const x = !Number.isFinite(t) ? null : R.by ? (J ? J.x + (t - R.by[0]) * R.by[1] : null) : R.jam ?")
rep("        const zl = LANE55[R.lane];\n        R.g.visible = true;","        const zl = LANE55[R.lane] + (R.dz || 0);\n        R.g.visible = true;")
rep("""        for (const sd of [-0.62, 0.62]) {
          WET.cars.push({ x: hx,""","""        for (const sd of R.lw != null && R.lw < 0.1 ? [0] : [-(R.lw || 0.62), R.lw || 0.62]) {   // (a motorbike and a tuk-tuk have one head lamp, a bus its own width)
          WET.cars.push({ x: hx,""")
# the first wave's parked motorbikes the size the kerb's are (a thing is one size wherever)
rep("zNear - 1.05, a, { parent: gL, h: 1.05 }));","zNear - 1.05, a, { parent: gL, h: 1.17 }));")
open(P+'b_world.js','w',encoding='utf-8').write(s); print('b_world patched')
# the reuse table: the near bodies the takes were read from go, deva and the far bodies come
h=open(P+'b_world.js',encoding='utf-8').read()
import re
def reuse(old,new):
    global h
    assert h.count(old)==1,(h.count(old),old[:70]); h=h.replace(old,new)
i=h.index("    e4devb: 'e4c3 (v26.0): the woman in the white polo"); j=h.index("  };",i)
h=h[:i]+"""    e4devam: 'e4c3 (v26.0): the long-haired young woman of the Wai Kru\\'s crowd, her lighter body: walking and eating on the street',
    e4devaf: 'e4c3 (v26.0): her far body',
    e4devbm: 'e4c3 (v26.0): the woman with the bun, her lighter body: at a noodle cart, selling fruit, walking',
    e4devbf: 'e4c3 (v26.0): her far body',
    e4devcm: 'e4c3 (v26.0): the young man with the sling bag, his lighter body: walking the far pavement, eating',
    e4devcf: 'e4c3 (v26.0): his far body',
    e4devdm: 'e4c3 (v26.0): the old man in lilac, his lighter body: at the far kerb looking for a taxi, selling, at the motorbike stand',
    e4devdf: 'e4c3 (v26.0): his far body',
    e4devem: 'e4c3 (v26.0): the auntie with grey curls, her lighter body: behind her stalls',
    e4devef: 'e4c3 (v26.0): her far body',
    e4devfm: 'e4c3 (v26.0): the young woman in the white blouse, her lighter body: walking the far pavement, waiting at the bus stop, eating',
    e4devff: 'e4c3 (v26.0): her far body',
    e4devgm: 'e4c3 (v26.0): the young man in the polo, his lighter body: past the porch, selling, riding',
    e4devgf: 'e4c3 (v26.0): his far body'
"""+h[j:]
open(P+'b_world.js','w',encoding='utf-8').write(h); print('reuse table')
