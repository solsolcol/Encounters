import os
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
p=D+'z_sound.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# the first picture is the empty road; the second the boy, near: he hears the road, and the evening behind him small
rep("""            [0.5, { stalls: [0.4, 0.8], ins: 0.9, road: 0.9, to: { stalls: [0.75, 0.4, 0.1], ins: 0.5, road: 0.6 } }],               // out of the dark: the insects round the lens, the stalls a small dull sound over there, nearer as it goes
""","""            [0.5, { stalls: [0.4, 0.8], ins: 1, road: 0.9 }],                                                                         // THE EMPTY ROAD: the insects round the lens, the stalls a small dull sound behind it
            [O.zv54o1 + 3, { stalls: [0.6, 0.5, 0.1], ins: 0.7, road: 0.75 }],                                                        // and who listens to it: the boy, his supper behind him
""")
# one picture now, past his cheek: from the joke to THE TURN OF THE FILM
rep("""            [O.ly54o3 + 4.5, { stalls: [0.55, 0.6, 0.1], ins: 0.6, road: 0.7 }],                                                      // "Don't anyhow point": from the dark again, on the one who should hear it; and he has the road, clearer than the first time
            [O.js54o4 + 1, { stalls: [0.6, 0.4, 0.1], ins: 0.5, road: 0.6, to: { stalls: [0.3, 0.75, 0.1], ins: 0.7, road: 0.8 } }],  // THE TURN OF THE FILM, on Master Zavier's face: said behind him; and as one head after another comes round, the evening goes from him too: now he hears what the boy hears
""","""            [O.js54o4 + 1, { stalls: [0.7, 0.3, 0.1], ins: 0.45, road: 0.55, to: { stalls: [0.3, 0.75, 0.1], ins: 0.75, road: 0.85 } }],  // PAST MASTER ZAVIER'S CHEEK, one picture from "Don't anyhow point" on: said behind him; and as one head after another comes round (THE TURN OF THE FILM), the evening goes from him too: now he hears what the boy hears
""")
rep("""[end(O, 'zv54o2') + 0.05, 'u54stool', 0.6, 0.45], [O.js54o1 - 0.2, 'u54plate', 0.5, 0.45, 1.12],      // the table: a spoon put down, a stool pushed back""","""[O.ly54o2 + 0.42, 'u54stool', 0.6, 0.35], [O.js54o1 - 0.2, 'u54plate', 0.5, 0.45, 1.12],      // the table: a spoon put down; his stool pushed back as he is called (he is up with the cut)""")
rep("its tube on \"Then you want to do what?\", the nasi padang's a moment after;","its tube as the laugh ends (its board is lit over his head, and goes), the nasi padang's a moment after;")
rep("shutter(O.js54o1 + 3.0, 0.62, 0.2), [O.ml54o1 + 0.47, 'u54tube', 0.8, 0.2], [O.ml54o1 + 0.75, 'u54tube', 0.5, 0.5, 1.06],","shutter(O.js54o1 + 3.0, 0.62, 0.2), [O.ml54o1 - 0.28, 'u54tube', 0.85, 0.15], [O.ml54o1 + 0.75, 'u54tube', 0.5, 0.5, 1.06],")
# the lamps: the insects stop with the far one; the near one is heard to go
rep("[O.road + 1.6, { stalls: [0.25, 0.8], ins: 0.12, road: 0.8 }, 1.6]],\n          on:","[O.road + 1.6, { stalls: [0.25, 0.8], ins: 0.3, road: 0.8 }, 1.2], [O.black - 0.45, { stalls: [0.2, 0.9], ins: 0, road: 0.7 }, 0.12]],\n          on:")
rep("shutter(O.black + 0.1, 0.4, 0.3, 1.06)\n","shutter(O.black - 0.75, 0.4, 0.3, 1.06), [O.black + 0.27, 'u54tube', 0.4, 0.1, 0.8]                                                  // the last shutter behind him; then the far lamp goes, and with it the insects; and the one before him, which one hears\n")
os.remove(p); open(p,'w',encoding='utf-8').write(s)
p=D+'z_shots.js'; s=open(p,encoding='utf-8').read()
rep("wide: [0.395, 1.52, 102.33], at: [1.85, 1.36, 96.52], fov: 25, focus: 'desmond', out: ['jason', 'zavier'],","wide: [0.395, 1.52, 102.33], at: [1.85, 1.36, 96.52], fov: 25, focus: 'desmond', out: ['jason', 'zavier', 'lily'],")
os.remove(p); open(p,'w',encoding='utf-8').write(s); print('sound15 in')
