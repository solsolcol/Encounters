# m12.py: part 5: her door (the arm's gesture whole), his head on the stair, his turn to the street door, the city beside the altar
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 # his turn to the street door: quiet and upright, his left hand going to it as he comes round
 ("""    /* (v35.0: he begins it 0.25 s sooner, as "Show us the way." ends: 168 degrees in a second went by at 253 degrees a second; and he steps as he goes round, one step of each foot, where he turned on the spot with both feet down) */
    const MKTURN1 = { lead: 0.7, walk: 0.55, look: 0.8 };
""", """    /* (v35.0: he begins it 0.25 s sooner, as "Show us the way." ends: 168 degrees in a second went by at 253 degrees a second; and as he comes round to the door his left hand goes out to its handle, from his own talking take, before it opens: it
       opened by itself behind a man with his arms at his sides) */
    const MKTURN1 = { lead: 0.7, round: 0.55, walk: 0.7, look: 0.8 };
"""),
 ("const g0 = T.turn - MKTURN1.lead, g1 = T.turn + MKTURN1.walk;", "const g0 = T.turn - MKTURN1.lead, g1 = T.turn + MKTURN1.round;"),
 ("""            else pose(P, MK_REST1[0], restTime1(MK_REST1, t), true, 'Walking', 0.6 * f1Env(t, g0, g1, 0.3, 0.3), P.acts.Walking.getClip().duration * 0.999 * c01((t - g0) / (g1 - g0))); }
""", """            else pose(P, MK_REST1[0], restTime1(MK_REST1, t), true, 'Stand_and_Chat', 0.55 * f1Env(t, T.turn - 0.18, T.turn + MKTURN1.walk, 0.4, 0.35), Math.max(0, t - T.turn + 0.8)); }
"""),
 # his head on the stair: round and back again in the time a neck takes
 ("const back = f1Env(t, T.tube + 0.1, T.tube + 1.5, 0.35, 0.4);", "const back = f1Env(t, T.tube + 0.02, T.tube + 1.75, 0.8, 0.85);   // (v35.0: his head went from the back of it to over his shoulder in a fifth of a second, and back)"),
 # her door: the arm goes to it as it always did, and stops at its face
 ("""          f1Speak(P, t, MK_REST1, [[T.mk2, SECS.mk51o2, 'Stand_and_Chat', 0.3]]);   // (v35.0: his hand moves half as far as he calls through her door: it went 13 cm into it)
""", """          f1Speak(P, t, MK_REST1, [[T.mk2, SECS.mk51o2, 'Stand_and_Chat', 0.55]]);
"""),
 ("""        /* (v35.0: he calls through her door standing straighter, 9 cm further from it: a phone's picture goes the two degrees with him) */
        { t: T.land, name: 'land', eye: OPEN1.land.eye, at: [-2.95, 1.38, -2.12], atP: [-2.994, 1.38, -2.097], fp: 52, fd: 44, cut: true },
""", """        /* (v35.0: his arm goes to her door as he calls, and stops at its face: it went 15 cm into it, so he stands that much further back, his teacher behind him. The lens goes with him and stays on the two of them until the door begins to open, and
           only then goes to it: it was sliding off his face all through his line, and on a phone he spoke it out of the picture) */
        { t: T.land, name: 'land', eye: OPEN1.land.eye, at: [-3.027, 1.38, -2.079], atP: [-3.19, 1.38, -2.016], fp: 56, fd: 44, cut: true },
        { t: T.lock + 0.15, name: 'land', eye: [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] + 0.02], at: [-3.027, 1.38, -2.079], atP: [-3.19, 1.38, -2.016], fp: 55, fd: 43.6 },
"""),
])
s = open(D + 'c_yfilm.js', encoding='utf-8').read()
import re
i = s.index("marcus: { x: -3.28,"); print(s[i-200:i+260])
