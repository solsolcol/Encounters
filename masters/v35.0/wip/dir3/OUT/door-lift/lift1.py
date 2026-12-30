# lift1.py <copy>: THE LIFT told again to the new talk: its clock, its sounds, its place, his marks and looks. After the door's
import sys
C=sys.argv[1]+'/masters/v31.0/parts/'
def edit(f,ps):
    s=open(C+f,encoding='utf-8').read()
    for a,b in ps:
        n=s.count(a); assert n==1,(f,n,a[:100]); s=s.replace(a,b)
    open(C+f,'w',encoding='utf-8').write(s); print(f,len(ps))
edit('z_tail.js',[
("    const T = tl(0.8, [['zv53l1', 0.8], ['ds53l1', 0.5], ['zv53l2', 0.6], ['@down'], [3.2], ['@lobby'], [2.2], ['@stop']]);",
"""    /* (28 Dec 2026, R300, R301: told again whole. TWO MEN IN A LIT BOX, NOBODY ELSE: what was that; what did you do in there; is that bad. On its way down the lift stops by itself at the third floor (T.three): its doors open on a long lit corridor and nobody; the two of them look at it; the doors close. And only then does his friend see his hand) */
    const T = tl(0.8, [['zv53l1', 0.9], ['ds53l1', 0.6], ['zv53l2', 0.9], ['ds53l2', 0.5], ['zv53l3', 0.35], ['ds53l3', 0.5], ['zv53l4', 0.7], ['@three'], [5.6], ['ds53l4', 0.7], ['zv53l5', 0.6], ['ds53l5', 0.9], ['zv53l6', 0.5], ['@lobby'], [2.4], ['@stop']]);
    T.opens = T.three + 0.9; T.shuts = T.three + 4.0; T.down = T.zv53l5;      // (T.down: the ride goes on; the number falls from here)"""),
("""    sfx(T.zv53l2, 'zv53l2', 1);                                              // "I don't know. But whatever it is, it doesn't want us there."
    sfx(T.down + 0.2, 'u53click', 1);                                        // the numbers counting down
    sfx(T.down + 1.0, 'u53click', 1);
    sfx(T.down + 1.8, 'u53click', 1);
    sfx(T.down + 2.6, 'u53click', 1);
""",
"""    sfx(T.zv53l2, 'zv53l2', 1);                                              // "I don't know. But whatever it is, it doesn't want us there."
    sfx(T.ds53l2, 'ds53l2', 1);                                              // "I was sitting on that bed. I even took my shoes off."
    sfx(T.zv53l3, 'zv53l3', 1);                                              // "Did you say anything in there? Touch anything?"
    sfx(T.ds53l3, 'ds53l3', 1);                                              // "No! I only said, wah, so cold. That's all. Is that bad?"
    sfx(T.zv53l4, 'zv53l4', 1);                                              // "No, no. That's fine."
    sfx(T.three - 1.6, 'u53click', 1);                                       // the number: four
    sfx(T.three - 0.1, 'u53click', 1);                                       // and three, and there it stops, by itself
    sfx(T.three + 0.35, 'u53ding', 0.5);
    sfx(T.opens, 'u53lopen', 0.5);
    sfx(T.shuts, 'u53lshut', 0.55);
    sfx(T.ds53l4, 'ds53l4', 1);                                              // "Then why is your hand shaking?"
    sfx(T.zv53l5, 'zv53l5', 1);                                              // "It hit me quite hard. Give me a minute."
    sfx(T.ds53l5, 'ds53l5', 1);                                              // "Take your time. ...My bag is still inside."
    sfx(T.zv53l6, 'zv53l6', 1);                                              // "Leave it. We'll ask the hotel."
    sfx(T.down + 2.4, 'u53click', 1);                                        // the numbers counting down
    sfx(T.down + 6.4, 'u53click', 1);
    sfx(T.lobby - 0.9, 'u53click', 1);
"""),
])
edit('z_tail.js',[
("    sfx(0.3, 'u53mlift', 1);","    for (const q of [0.3, 19.6, 38.9]) sfx(q, 'u53mlift', 1);"),
])
s=open(C+'c_yfilm.js',encoding='utf-8').read()
i=s.index("      return stubFilm('lift', keys, [[0, 'HALL'], [T.lobby, 'LOBBY']], (t) => {"); j=s.index("      }, null, () => steelAt(0));",i)
s=s[:i]+"""      /* (28 Dec 2026: told again. They stand side by side with their backs to the car's wall; his friend turns to him where he asks him something, and back to the doors where he only says it; from T.three the car is the third floor's own: its doors open on the corridor of the opening, lit, long, nobody in it) */
      const TURNS = [[0, 0], [T.ds53l1 - 0.35, 1], [T.ds53l2 - 0.4, 0.25], [T.zv53l3 + 0.5, 1], [T.zv53l4 + 1.2, 0], [T.ds53l4 - 0.5, 1], [T.ds53l5 + 1.1, 0], [T.zv53l6 + 0.3, 0.6]];
      const turned = (t) => { let k = 0, was = 0; for (const [a, b] of TURNS) { if (t < a) break; k = was + (b - was) * smo(c01((t - a) / 0.75)); was = b; } return k; };
      return stubFilm('lift', keys, [[0, 'HALL'], [T.lobby, 'LOBBY']], (t) => {
        const three = t >= T.three - 0.9 && t < T.lobby, FF = three ? FL3 : FL5;
        if (t < T.lobby) { const z = FF.z + CAR.z0 + (t < 2.9 ? 0.87 : 0.86), x = FF.x + 0.35, to = faceTo(x, z, FF.x - 0.32, FF.z + CAR.z0 + 0.60); let d = to - Math.PI; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
          talkF(cast.desmond, x, z, Math.PI + d * 0.72 * turned(t), t, T, ['ds53l1', 'ds53l2', 'ds53l3', 'ds53l4', 'ds53l5'], { talk: null }); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); if (WORLD.FLOORS[3]) WORLD.liftDoors(3, smo(c01((t - T.opens) / 1.2)) - smo(c01((t - T.shuts) / 1.2))); }
        else { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t);
               standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t);
               WORLD.liftDoors('L', smo(c01((t - T.lobby - 0.6) / 1.2))); }
        hideF(cast.lily); steelAt(0);
        WORLD.liftNum(t < T.three - 1.6 ? '5' : t < T.three - 0.1 ? '4' : t < T.down + 2.4 ? '3' : t < T.down + 6.4 ? '2' : t < T.lobby - 0.9 ? '1' : 'G', t < T.lobby ? (t > T.three - 0.1 && t < T.shuts + 1.2 ? 0 : -1) : 0);
        WORLD.tubesAll(5, 1); if (WORLD.FLOORS[3]) WORLD.tubesAll(3, 1); WORLD.fanAt(t); WORLD.clock('11:58');
"""+s[j:]
open(C+'c_yfilm.js','w',encoding='utf-8').write(s); print('picLift')
s=open(C+'c_zzahim.js',encoding='utf-8').read()
i=s.index("        lift: (T) => [[2.90, {"); j=s.index("\n",i)
s=s[:i]+"""        lift: (T) => [[2.90, { x: -0.32, z: -55.82, ry: Math.PI, at: CARNO(FL5), dust: 1 }], [T.three - 0.9, { x: -0.32, z: 4.18, ry: Math.PI, at: CARNO(FL3) }], [T.ds53l4 - 0.4, { cut: false, x: -0.32, z: 4.18, ry: Math.PI, at: CARNO(FL3), shake: 1 }], [T.lobby, { x: 0.14, z: 50.5, ry: 0, at: [-2.2, 1.5, 56.0], dust: 1 }], [T.lobby + 1.75, { cut: false, go: [[T.lobby + 1.75, 0.14, 50.5], [T.lobby + 3.1, 0.10, 52.1]] }]],"""+s[j:]
i=s.index("        lift: (T) => [[0, T.zv53l2 + 0.2, CARNO(FL5)]"); j=s.index("\n",i)
s=s[:i]+"""        lift: (T) => [[0, T.zv53l2 + 0.2, CARNO(FL5)], [T.zv53l2 + 0.2, T.zv53l2 + 1.36, 'desmond'], [T.zv53l2 + 1.46, T.zv53l2 + 2.46, 'down:desmond'], [T.zv53l2 + 2.46, T.ds53l2 + 0.6, 'desmond'], [T.ds53l2 + 0.6, T.ds53l2 + 2.2, CARNO(FL5)], [T.ds53l2 + 2.2, T.zv53l4 + 1.4, 'desmond'], [T.zv53l4 + 1.4, T.opens - 0.1, CARNO(FL3)], [T.opens - 0.1, T.shuts + 1.2, [0.0, 1.45, -12]], [T.shuts + 1.2, T.ds53l4 + 0.9, CARNO(FL3)], [T.ds53l4 + 0.9, T.zv53l5 + 0.3, 'desmond'], [T.zv53l5 + 0.3, T.ds53l5 + 0.4, [-0.3, 2.35, 3.3]], [T.ds53l5 + 0.4, T.zv53l6 + 0.4, 'desmond'], [T.zv53l6 + 0.4, T.lobby, CARNO(FL3)]],"""+s[j:]
a="films: [FILMSAPI.films, ['open', 'door'], FILMSAPI]"; assert s.count(a)==1; s=s.replace(a,"films: [FILMSAPI.films, ['open', 'door', 'lift'], FILMSAPI]")
a="...F.hurt(T.blow + 1.4, T.gather, 0.6)], open: () => ["; assert s.count(a)==1; s=s.replace(a,"...F.hurt(T.blow + 1.4, T.gather, 0.6)], lift: (T, F) => [...F.hurt(2.9, T.zv53l5 - 0.2, 0.35), ...F.hurt(T.zv53l5 - 0.2, T.ds53l5 + 1.0, 0.8), ...F.hurt(T.ds53l5 + 1.0, T.end, 0.35)], open: () => [")
s=s.replace("zv53l2: 'desmond' }, thinks:","zv53l2: 'desmond', zv53l3: 'desmond', zv53l4: 'desmond', zv53l5: 'desmond', zv53l6: 'desmond', zv53d3: 'desmond', zv53d4: 'desmond' }, thinks:")
open(C+'c_zzahim.js','w',encoding='utf-8').write(s); print('his marks')
s=open(C+'z_shots.js',encoding='utf-8').read(); i=s.index("      lift: (T) => [\n"); j=s.index("\n      ],\n",i)+len("\n      ],\n")
s=s[:i]+open(sys.argv[2],encoding='utf-8').read()+s[j:]; a="const ON53 = ['open', 'door'];"; assert s.count(a)==1; s=s.replace(a,"const ON53 = ['open', 'door', 'lift'];"); open(C+'z_shots.js','w',encoding='utf-8').write(s)
edit('z_tail.js',[("      lift: { hand: 1, float: 1, focus: true, place: 6, look: 'film' },","      lift: { shots: SHOTS53.of('lift'), hand: 0.8, float: 1, focus: true, place: 6, look: 'film' },")])
