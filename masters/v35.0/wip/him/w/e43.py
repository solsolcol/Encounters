import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('masters/v32.0/parts/c_zzahim.js',[
 ("    const himFeels54 = (T) => {", """    /* (the turn and the endings, what he does in them: ag/him, MAIN's page of 28 Dec 2026, five strangers: "one blank face, slightly closer each time")
       THE TURN, "I knew that look.": he begins to follow the boy's eyes up, stops himself, and his own come down again to the boy: the chapter's teaching in one second. `up54`: as far over the boy's head as he lets them go, sixteen degrees */
    const up54 = () => { const h = HIM54.spot('ryan'), S = HIM54.state; return h && S ? [h[0], h[1] + 0.29 * Math.hypot(h[0] - S.x, h[2] - S.z), h[2]] : h; }, road54 = () => { const S = HIM54.state; return S ? [S.x + Math.sin(S.B) * 2.6, 0.25, S.z + Math.cos(S.B) * 2.6] : null; };
    const himTurn54 = (T) => [[T.zv54t1 - 0.4, T.zv54t1 + 2.35, 'ryan'], [T.zv54t1 + 2.35, T.zv54t1 + 3.3, up54], [T.zv54t1 + 3.3, T.stop, 'ryan']];
    const himTurnFeels54 = (T) => [{ t: T.zv54t1 + 2.45, to: T.zv54t1 + 3.35, a: 0.4, b: 0.7, v: { browInnerUp: 0.22, browOuterUpLeft: 0.10, browOuterUpRight: 0.10 } }, { t: T.zv54t1 + 3.35, to: T.stop, a: 0.5, b: 0.6, v: { mouthPressLeft: 0.16, mouthPressRight: 0.16, browDownLeft: 0.12, browDownRight: 0.12 } }];
    /* B, "I was seeing to one of them. The other eight ...": his head comes round to the eight, and it goes cold in him */
    const himCold54 = (T) => [{ t: T.zv54B3 + 1.7, to: T.zv54B4 - 0.4, a: 0.8, b: 0.5, v: { mouthPressLeft: 0.20, mouthPressRight: 0.20, browInnerUp: 0.16, eyeWideLeft: 0.16, eyeWideRight: 0.16 } }, { t: T.zv54B3 + 2.6, name: 'swallow', k: 1 }];
    /* D, "Now all scared.": he hears it, and has nothing to say: a breath for a word, and the lips shut on it */
    const himHears54 = (T) => [{ t: T.ly54D1 + 1.9, to: T.ly54D1 + 2.5, a: 0.4, b: 0.5, v: { jawOpen: 0.06, mouthFunnel: 0.04 } }, { t: T.ly54D1 + 2.6, to: T.zv54D4 - 0.3, a: 0.5, b: 0.4, v: { mouthPressLeft: 0.22, mouthPressRight: 0.22, browInnerUp: 0.20 } }];
    const himFeels54 = (T) => {"""),
 ("deeds: { fence: himFeels54,", "deeds: { fence: himFeels54, turn: himTurnFeels54, B: himCold54, D: himHears54,"),
 ("D: himAltar54, fence: himFence54,", "D: himAltar54, fence: himFence54, turn: himTurn54,"),
 ("zv54C3: [[0, 'ryan'], [1.75, 'jason'], [3.6, 'lily']]", "zv54C3: [[0, 'ryan'], [1.75, 'jason'], [2.95, road54], [4.6, 'lily']]"),
 ("[T.zv54A13 + 4.6, T.black, [HX - 0.9, 1.5, 12]]]", "[T.zv54A13 + 4.6, T.zv54A14 + 3.2, [HX - 0.9, 2.3, 14]], [T.zv54A14 + 3.2, T.black, [HX - 0.6, 0.75, 4.6]]]"),
 ("          B: (T) => [[T.zv54B4 - 1.0,", "          B: (T) => [[T.zv54B3 + 0.75, T.zv54B3 + 2.1, 'lily'], [T.zv54B3 + 2.1, T.zv54B3 + 3.4, 'desmond'], [T.zv54B3 + 3.4, T.zv54B4 - 1.0, 'jason'], [T.zv54B4 - 1.0,"),
])
s=open(R+'masters/v32.0/parts/c_zzahim.js',encoding='utf-8').read()
# road54 is asked for by HIMTO54, which stands above it: said as a function that finds it when it is asked
i=s.index("[2.95, road54]"); s=s[:i]+"[2.95, () => road54()]"+s[i+len("[2.95, road54]"):]; open(R+'masters/v32.0/parts/c_zzahim.js','w',encoding='utf-8').write(s)
