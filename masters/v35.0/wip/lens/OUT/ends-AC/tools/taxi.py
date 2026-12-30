# taxi.py <tree>: the taxi goes from its stand into the car park's near row (the road is empty in the opening's first and last pictures)
import sys,os
P=sys.argv[1].rstrip('/')+'/masters/v32.0/parts/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:100]); s=s.replace(a,b)
    open(P+f+'.n','w',encoding='utf-8').write(s); os.replace(P+f+'.n',P+f); print(f,len(L))
ed('b_worldv_village.js',[
 ("function taxi54v(g, m) {","function taxi54v(g, m, parked = false) {      // (`parked`: nobody waits in it: its tail lamps are out, and no red lies on the ground behind it)"),
 ("uTxL: { value: 0.30 } };","uTxL: { value: parked ? 0 : 0.30 } };"),
 ("for (const s of [-1, 1]) { const p = P(0.68 * s, 0.80, 2.16);","if (!parked) for (const s of [-1, 1]) { const p = P(0.68 * s, 0.80, 2.16);"),
 ("g.add(pl); } { const p = P(0, 0, 3.0); pool(","g.add(pl); } if (!parked) { const p = P(0, 0, 3.0); pool("),
])
ed('b_zvillage.js',[
 ("ACROSS THE ROAD: the car park behind a clipped hedge, its bays, its two lamps, cars in its far row; a taxi\n           stand on the kerb with one taxi waiting;","ACROSS THE ROAD: the car park behind a clipped hedge, its bays, its two lamps, cars in its far row; a taxi\n           stand on the kerb, empty at this hour, its one taxi in the car park, its driver at his supper;"),
 ("         shelter with a bench, the bay's yellow box on the road, and one taxi waiting in it, nose to the village (the\n         game's sedan in a taxi's blue, its roof sign lit: no operator's name or mark, v9.3) */","         shelter with a bench, the bay's yellow box on the road; and one taxi (the game's sedan in a taxi's blue, its roof\n         sign lit: no operator's name or mark, v9.3). It waited in the bay, its back to the village, until 28 Dec 2026: the\n         opening begins and ends on a road with nobody on it, and there it was the one coloured thing (five readers, one after\n         another: \"whose taxi, and why?\"). The bay is empty now, as it is at that hour; the taxi stands in the car park's near\n         row, by the way in, nose to the hedge, its lamps out: its driver is at his supper like everybody */"),
 ("if (have('e4sedanfar')) { const [x, z] = roadPos(s + 1.5, RD1 - 1.25), ry = Math.atan2(-t[0], -t[1]);\n          const g = stand('e4sedanfar', x, RY54 + 0.01, z, ry, { parent: gV, done: (m, g1) => taxi54v(g1, m) });","if (have('e4sedanfar')) { const [x, z] = VP(3.75, 16.4), Rt = roadAt(3.75), ry = Math.atan2(-Rt.tz, Rt.tx);\n          const g = stand('e4sedanfar', x, 0.01, z, ry, { parent: gV, done: (m, g1) => taxi54v(g1, m, true) });"),
])
