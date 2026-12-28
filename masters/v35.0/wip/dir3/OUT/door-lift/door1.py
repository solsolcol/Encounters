# door1.py <copy>: THE DOOR shot again to the new talk: its clock, its sounds, its place's own state, his marks, its pictures. Run on a clean copy (git checkout of the files it names first)
import sys,re
C=sys.argv[1]+'/masters/v31.0/parts/'
def edit(f,ps):
    s=open(C+f,encoding='utf-8').read()
    for a,b in ps:
        n=s.count(a); assert n==1,(f,n,a[:90]); s=s.replace(a,b)
    open(C+f,'w',encoding='utf-8').write(s); print(f,len(ps))
# ---------------------------------------------------------------- THE CLOCK AND THE SOUNDS
edit('z_tail.js',[
("""    const T = tl(2.55, [['@open'], [1.8], ['@force'], [1.95], ['zv53e1', 0.5], ['zv53d1', 0.6], ['@chant'], [2.6], ['@blow'], [0.6], ['zv53d2', 0.4], ['ds53d1', 0.4],
                       ['@gather'], [1.8], ['@stop']]);
    T.end = T.stop + 0.2;
    T.visOn = T.force - 0.18; T.hit = T.force + 0.42; T.visOff = T.force + 0.95;
    return T;""",
"""    /* (28 Dec 2026, Chad's R300 and R301, "fuller dialogue to feel more like a movie": the film told again round every word of it. WHAT IS NEW: the door stands open on nothing for five seconds before it comes (his R301's "fear held back": he looks in, and there is a bed with his friend's bag on it, and a curtain that lifts behind a shut window);
       it is seen standing (T.visOn) before it comes (T.force); it reaches his eyes (T.strike), and the same half second is seen once more from where it came, his face in it (to T.hit): the blow; he goes down; his chant and his breath go out from the floor; and his friend comes back for him, "Can you stand? Come, hold my arm.", with his own back to the open door.
       T.pull his friend's hands on his arm, T.go his friend sent to the lift) */
    const T = tl(2.55, [['@open'], [5.2], ['@force'], [0.42], ['@strike'], [0.55], ['@hit'], [2.2], ['zv53e1', 0.4], ['zv53d1', 0.6], ['@chant'], [2.6], ['@blow'], [1.9], ['zv53d2', 0.5], ['ds53d1', 0.45], ['ds53d2', 0.75], ['zv53d3', 0.4], ['ds53d3', 0.5], ['zv53d4', 0.6],
                       ['@gather'], [1.8], ['@stop']]);
    T.end = T.stop + 0.2;
    T.visOn = T.force - 0.75; T.visOff = T.strike + 0.12; T.pull = T.ds53d2 + 0.9; T.go = T.zv53d4 + 0.75;
    return T;"""),
("""    sfx(T.visOn + 0.05, 'u53wail', 0.9);                                    // (R24) its own voice: a woman's wail, rushing at him""",
"""    sfx(T.force - 0.13, 'u53wail', 0.9);                                    // (R24) its own voice: a woman's wail, rushing at him"""),
("""    sfx(T.force + 11.4, 'u53roar', 0.7);                                     // (a second pass: the roar holds to the end)
""",
"""    sfx(T.force + 11.4, 'u53roar', 0.7);                                     // (a second pass: the roar holds until his breath has thrown it back)
    sfxFade(T.blow + 0.35, T.blow + 1.7, 'u53roar');                         // (and then it is quiet: two men, their breath and the tubes; until it gathers again)
    sfx(T.gather - 0.15, 'u53roar', 0.7);
    sfx(T.hit + 0.40, 'u53thud', 0.95);                                      // the shut door across the corridor stops him
    sfx(T.hit + 0.62, 'u53slide', 0.6);                                      // and down it
    for (const q of [2.9, 3.95, 5.0, 6.05]) sfx(T.hit + q, 'u53heart', 0.45);      // (his heart, where he sits)
"""),
("""    sfxFade(T.gather, T.end, 'u53chant');
""",
"""    sfxFade(T.blow - 0.12, T.blow + 0.1, 'u53chant');                        // (it stops as he blows: it is over)
"""),
])
s=open(C+'z_tail.js',encoding='utf-8').read()
i=s.index("sfx(T.zv53d2, 'zv53d2', 1);"); j=s.index("\n  }\n",i); print(s[i:j][:900]); 
edit('z_tail.js',[
("    sfx(T.hit + 0.62, 'u53slide', 0.6);","    sfx(T.hit - 0.26, 'u53slide', 0.6);"),
("""    sfx(T.ds53d1, 'ds53d1', 1);                                              // "Brother...!"
    step(T.end""",
"""    sfx(T.ds53d1, 'ds53d1', 1);                                              // "Brother...!"
    sfx(T.ds53d2, 'ds53d2', 1);                                              // "You okay? Can you stand? Come, hold my arm."
    sfx(T.zv53d3, 'zv53d3', 1);                                              // "Don't look inside."
    sfx(T.ds53d3, 'ds53d3', 1);                                              // "I'm not looking. I'm not looking!"
    sfx(T.zv53d4, 'zv53d4', 1);                                              // "The lift. Go."
    step(T.end"""),
("      door: { blur: [[DR53.hit, DR53.hit + 0.6, thrown]] },",
 "      door: { shots: SHOTS53.of('door'), hand: 0.7, float: 1, look: { name: 'corridor', k: 0.35 }, blur: [[DR53.strike + 0.1, DR53.hit + 0.02, { k: 1.0, far: 2.4 }], [DR53.hit + 0.05, DR53.hit + 0.42, { who: ['zavier'], k: 1.2 }]] },"),
])
# ---------------------------------------------------------------- THE PLACE'S OWN STATE UNDER IT
edit('c_yfilm.js',[
("""      doorPuffs(D, false, t, v, 1);
      const P0 = { x: D.x + 1.1, z: D.z - 0.15 }, P1 = { x: D.x - 0.1, z: D.z + 0.05 }, P2 = { x: eye[0] + 0.05, z: eye[2] + 0.1 }, P3 = { x: eye[0], z: eye[2] + 1.4 };
      const t0 = T.visOn + 0.05, t1 = T.force + 0.12, t2 = T.hit, t3 = T.hit + 0.28;""",
"""      /* (28 Dec 2026: he stands on the sill and looks in, so it is seen whole, in the room: it stands behind the beds before the shut window, as somebody stands; it is a step nearer; and it comes) */
      const P0 = { x: D.x + 4.1, z: D.z + 0.62 }, P1 = { x: D.x + 3.3, z: D.z + 0.45 }, P2 = { x: eye[0] + 0.18, z: eye[2] }, P3 = { x: eye[0] - 1.2, z: eye[2] };
      const t0 = T.visOn + 0.05, t1 = T.force, t2 = T.strike, t3 = T.strike + 0.12;"""),
("""k = 0.6 + 0.4 * u; }
      else if (t >= t1 && t < t2)""","""k = 0.85 + 0.15 * u; }
      else if (t >= t1 && t < t2)"""),
("""        svDoorFilm(t, T, D, [eye0[0], eye0[1], eye0[2] + 0.2]);
        EDGE.film = true; edgeK(edgeOf(t - (T.hit + 0.04), 0.95));""",
"""        if (ownF('door', t)) svDoorFilm(t, T, D, [SILL53[0], SILL53[1], SILL53[2]]); else { if (SV.g) SV.g.visible = false; if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } }
        EDGE.film = true; edgeK(ownF('door', t) ? edgeOf(t - (T.strike - 0.10), 0.95) : 0);"""),
("""          let k = 1; if (t >= T.force && tz < reach + 0.5) k = 0.06;
          if (t >= T.blow) { const u = (t - T.blow) * 3 - Math.abs(tz - D.z) * 0.12; k = u < 0 ? 0.06 : u < 1 ? (Math.sin(u * 40) > 0 ? 1 : 0.2) : 1; }""",
"""          let k = 1; if (t >= T.hit + 0.30 && tz < reach + 0.5) k = 0.06;
          if (i === F.tubes.length - 1) k = Math.max(k, 0.5);                                  // (the one by the lift stays: how far it is)
          /* (after his breath they come back from the lift's end, one after the other, to where he sits) */
          if (t >= T.blow + 1.1) { const u = (t - T.blow - 1.1) * 3 - Math.max(0, FL5.z + COR.zl - tz) * 0.20; if (u >= 0) k = u < 1 ? (Math.sin(u * 40) > 0 ? 1 : 0.2) : 1; }"""),
("const tz = F.tubes[i].z, reach = D.z + (t - T.force) * 7;","const tz = F.tubes[i].z, reach = D.z + (t - T.hit - 0.30) * 7;"),
("""        if (kit && kit.press) kit.press(c01((t - (T.hit - 0.05)) / 0.25) * (1 - 0.7 * c01((t - T.blow) / 0.6)) * (t < T.end - 0.4 ? 0.7 : 0.3), { cine: true });""",
"""        if (kit && kit.press) kit.press(ownF('door', t) ? c01((t - (T.strike - 0.15)) / 0.15) * (1 - 0.7 * c01((t - T.blow) / 0.6)) * (t < T.end - 0.4 ? 0.7 : 0.3) : 0, { cine: true });"""),
])
s=open(C+'c_yfilm.js',encoding='utf-8').read(); i=s.index('function picDoor(T)'); print(s[i:i+260]); j=s.index("const blowEye = [eyeBack[0]",i); print(s[j-60:j+700]); print([l for l in s.split('\n') if 'ownF(' in l][:4])
