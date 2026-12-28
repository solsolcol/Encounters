import sys,os
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok',f)
ed('masters/v29.0/parts/c_zzahim.js',[
 ("    const HIM51 = cast.zavier ?","""    /* HIS PLACES (metres; what each word means: him.mjs). At her table he is on one knee, the bowl before him; at home on his own sofa, on the floor by the table where the phone fell, at his bag; inside the ring of thread cross-legged on the floor; at breakfast on his chair. Lying, falling, under the shower, in the taxi: nobody may be shown him (`out`) */
    const BOWL51 = { x: 1.45, z: 1.95, ry: -2.70, kneel: true }, SOFA51 = (x) => ({ x, z: -0.82, ry: 0, sit: 0.42 }), RING51 = { x: 297.80, z: 0.95, ry: 0, floor: true }, BAG51 = { x: 297.35, z: -1.64, ry: -2.66, kneel: true };
    const NIGHT51 = (E) => [[E.bar.bag - 0.2, BAG51], [E.bar.spool + 0.35, null], [E.bar.sit0 + 0.4, RING51], [E.bar.lie - 0.05, { out: true }], [E.dawn.sit + 0.9, RING51], [E.dawn.door - 0.4, null], [E.dawn.inside + 2.0, { x: 296.55, z: 1.45, ry: 1.78, kneel: true }], [E.dawn.table - 0.05, { x: 300.75, z: 0.56, ry: Math.PI, sit: 0.45 }]];
    /* (the street lies under the house, and the stairs are the film's own set: the ground there is read off his eyes) */
    const GROUND51 = (x, z, y) => { const s = F1.film === 'open' ? F1.shot || '' : ''; return /^(out|meet)/.test(s) ? -3.80 : /^stair/.test(s) && y ? y - 1.62 : flatGround(x, z); };
    const HIM51 = cast.zavier ?"""),
 ("ground: (x, z) => flatGround(x, z), solids,","ground: GROUND51, solids,"),
 ("      marks: {}, looks: {},","""      marks: {
        open: (T) => [[0, { out: true }], [T.out + 1.2, { x: 2.98, z: -1.15, y: -3.80, ry: -2.55 }], [T.stair - 0.1, null], [T.kneel - 0.05, BOWL51]],
        keepsake: () => [[0, BOWL51]], cord: () => [[0, BOWL51]],
        home: (T) => [[T.shower - 0.05, { out: true }], [T.sit - 0.05, { x: 306.42, z: 0.25, ry: -1.20, sit: 0.48 }], [T.lie - 0.05, { out: true }]],
        A: (E) => NIGHT51(E),
        B: (E) => [[E.sit - 0.05, SOFA51(297.75)], [E.floor - 0.3, { out: true }], [E.connect - 0.6, { x: 299.69, z: 0.42, ry: -0.14, kneel: true }], [E.bar.walk0 - 1.4, null], ...NIGHT51(E)],
        C: (E) => [[E.lie - 0.4, SOFA51(297.30)], [E.lie + 0.1, { out: true }], [E.phone + 1.5, SOFA51(297.30)], [E.bar.walk0 - 1.4, null], ...NIGHT51(E)],
        D: (E) => [[E.knees - 0.05, { x: 299.75, z: 2.05, ry: -2.68, kneel: true }], [E.bar.walk0 - 1.4, null], ...NIGHT51(E)] }, looks: {},"""),
 ("HIM51.put(FILMSAPI.ends2, (a) => a[0] || 'A', (a) => (a[3] && a[3].T) || a[3] || {});","HIM51.put(FILMSAPI.ends2, (a) => a[0] || 'A', (a) => { const E = a[3] || {}; if (!E.him) Object.defineProperty(E, 'him', { value: Object.assign({}, E.bar, E.dawn, E) }); return E.him; });      // (an ending's clock is three in one: its own, the thread's, the morning's; their lines side by side, so that he knows who speaks)"),
])
ed('masters/v30.0/parts/c_zzahim.js',[
 ("    const HIM52 = cast.zavier ?","""    /* HIS PLACES (metres; what each word means: him.mjs): his chair at the one table, the floor against the counter where the forty-five minutes left him, the chair at the window. He runs once, and has no run: `out` */
    const CHAIR52 = { x: HIS_CHAIR.x, z: HIS_CHAIR.z, ry: HIS_CHAIR.ry, sit: HIS_CHAIR.seat }, FLOOR52 = { x: -0.30, z: -3.86, ry: 0.78, floor: true };
    const HIM52 = cast.zavier ?"""),
 ("      marks: {}, looks: {},","""      marks: {
        open: (T) => [[0, { go: [[0, 1.42 - 1.306 * (T.door + 0.3), 4.55], [T.door + 0.3, 1.42, 4.55]] }], [T.door + 1.4, { cut: false, x: 1.42, z: 4.62, ry: Math.PI }], [T.walk + 1.2, { cut: false, go: [[T.walk + 1.2, 1.42, 4.62], [T.walk + 3.0, 1.55, 2.3]] }]],
        turn: (T) => [[0, CHAIR52], [T.eyes - 0.05, { x: 0.60, z: -0.85, ry: 1.90 }]],
        call: () => [[0, FLOOR52]], teach: () => [[0, FLOOR52]],
        A: (T) => [[0, CHAIR52], [T.shelf - 0.05, { x: -1.35, z: -3.95, ry: -2.26 }], [T.msg - 0.05, CHAIR52], [T.sleep - 0.05, { x: 0.45, z: -0.60, ry: 2.06 }], [T.window - 0.05, { x: -1.50, z: 1.60, ry: -0.10, sit: 0.46 }]],
        B: () => [[0, CHAIR52]],
        C: (T) => [[T.drop - 0.8, { x: -0.10, z: -10.8, ry: 0.48 }], [T.press - 0.05, null]],
        D: (T) => [[0, CHAIR52], [T.hang - 0.05, null], [T.run - 0.05, { out: true }], [T.glass - 0.05, null], [T.inside - 0.05, { x: -1.45, z: -2.82, ry: -2.58, kneel: true }], [T.ph52ed2 - 0.05, { x: -1.42, z: -2.70, ry: -2.70, floor: true }]] }, looks: {},"""),
])
