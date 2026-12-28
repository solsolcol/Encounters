import os,sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); s=s.replace(a,b)
ed("bow = new T.AnimationClip('Bow_1', 1,","rock = new T.AnimationClip('Idle_2', 1, [new T.VectorKeyframeTrack('Hips.position', [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => i / 8), [0, 0.03, 0, -0.03, 0, 0.03, 0, -0.03, 0].flatMap(x => [x, 0.12 + 0.84 * Math.cos(0.14), 0])), ...['Left', 'Right'].flatMap(s => [['UpLeg', -0.14], ['Leg', 0.28], ['Foot', -0.14]].map(([b, v]) => new T.QuaternionKeyframeTrack(s + b + '.quaternion', [0, 1], [...Q.setFromAxisAngle(X, v).toArray(), ...Q.toArray()])))]), bow = new T.AnimationClip('Bow_1', 1,")
ed("Bow_1: mixer.clipAction(bow) },","Bow_1: mixer.clipAction(bow), Idle_2: mixer.clipAction(rock) },")
ed("let drawn = null, made = null, bent = 0, pics = 0;","let drawn = null, made = null, bent = 0, pics = 0, aside = 0, rocks = false;")
ed("B.Spine02.getWorldQuaternion(Q); bent =","aside = B.Hips.getWorldPosition(at).x; B.Spine02.getWorldQuaternion(Q); bent =")
ed("acts.Idle_1.setEffectiveWeight(w ? 0 : 1); ","acts.Idle_1.setEffectiveWeight(w || rocks ? 0 : 1); acts.Idle_2.setEffectiveWeight(!w && rocks ? 1 : 0); ")
ed("t >= 3.5 && t < 4.5 ? 'Bow_1' : 'Idle_1';","t >= 3.5 && t < 4.5 ? 'Bow_1' : rocks ? 'Idle_2' : 'Idle_1';")
ed("S.push({ t: i * 0.0667, drawn, bent, exact:","S.push({ t: i * 0.0667, drawn, bent, aside, exact:")
ed("      const said = [], err0 = console.error;","      rocks = true; const st = await run({ rock: false }, 0.5), qu = await run({ rock: true }, 0.5), way = (x) => { const v = x.S.map(q => q.aside); return Math.max(...v) - Math.min(...v); }, foot = (x) => Math.max(...x.S.map(q => Math.hypot(q.drawn[0][0] - x.S[0].drawn[0][0], q.drawn[0][2] - x.S[0].drawn[0][2]))); rocks = false;\n      R.laid._rocks = [way(st), way(qu), foot(st), foot(qu)].map(v => +v.toFixed(4)); R.laid.standsStill = way(st) > 0.05 && way(qu) < 0.02 && foot(qu) < 0.004 && qu.S.every(x => x.exact);      // (`rock`: a stand that sways six centimetres sways about one, its feet where they are; unasked, it sways as it did)\n      const said = [], err0 = console.error;")
ed("behind a card nothing is laid; when it is let go nothing is left;","behind a card nothing is laid; one who rocks from foot to foot stands still where the chapter asks for it and nowhere else; when it is let go nothing is left;")
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('fixture')
