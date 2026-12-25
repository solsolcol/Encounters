R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/e2c5/p/'
p=R+'masters/up/e2c5/parts/cast.js'; s=open(p,encoding='utf-8').read()
def ed(s,a,b): assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
i=s.index("    const WALK = { x0: -3.8, x1: 6.4, spd: 1.15, turn: 0.9 };\n"); e="""        r.acts.Walking.setEffectiveTimeScale(WALK.spd / 1.39);
      }
    }
"""; assert s.count(e)==1; j=s.index(e)+len(e); assert i<j and s[i:j].count('function ')==1      # (the walkers' own numbers and their tick, and nothing that stands after them)
r0="""        w.x = 1.2; w.dir = 1; w.t = 0;
        w.rig.group.position.set(w.x, 0, w.z); w.rig.group.rotation.y = Math.PI / 2;
"""; assert s.count(r0)==1 and s.index(r0)>j
new='''    /* (v35.0, 25 Dec 2026: the motion check stopped the build on them, at another moment every run) EACH COMES TO A STOP, TURNS ON HIS OWN FEET AND SETS OFF AGAIN. He went round at full stride in nine tenths of a second, three hundred degrees a second in the middle of it, his feet dragged under him; and his take stands
       still for a fifteenth of a second at the end of every round (its first key is two pictures late and its last does not come back to it), so his head and hips were thrown on once a second. Now the whole way is ONE FUNCTION OF HIS OWN CLOCK: he gathers his pace, walks at the one he always had, spends it, steps
       round toward the man beside him, and goes back. How far his legs swing goes with how fast he goes, over the way he stands. He is where he was, and as fast, when play begins */
    const WALK = { x0: -3.8, x1: 6.4, spd: 1.15, up: 0.8, turn: 2.0, round: 1.43, steps: 0.30 };
    const WLEG = (WALK.x1 - WALK.x0) / WALK.spd + WALK.up, WAY = 2 * (WLEG + WALK.turn), BEGIN = WALK.up / 2 + (1.2 - WALK.x0) / WALK.spd;      // one way in seconds, there and back, and where he is as play begins
    const walkers = [{ z: -5.95, rig: extras[1], u: BEGIN, side: 1, foot: 0 }];
    if (!LOW) walkers.push({ z: -6.65, rig: mkRig('botak', { x: 1.2, z: -6.65, ry: Math.PI / 2, height: 1.74, idle: 'Walking' }), u: BEGIN, side: -1, foot: 0.37 });
    for (const w of walkers) { w.rig.group.position.set(1.2, 0, w.z); w.rig.group.rotation.y = Math.PI / 2; }
    /* a walk's round closed on itself: from its first key to its last, and one picture more back to the first */
    function roundOf(c) {
      const many = c.tracks.filter(t => t.times.length > 2), t0 = Math.min(...many.map(t => t.times[0])), t1 = Math.max(...many.map(t => t.times[t.times.length - 1])), T = t1 - t0 + 1 / 30;
      return new THREE.AnimationClip(c.name + ' round', T, c.tracks.map(t => {
        const n = t.getValueSize(), a = Array.from(t.values.slice(0, n)); if (t.times.length < 3) return new t.constructor(t.name, [0], a);
        return new t.constructor(t.name, [...Array.from(t.times, q => q - t0), T], [...Array.from(t.values), ...a]);
      }));
    }
    /* how he stands: the file's own standing pose (its knees straight, 4 and 5 degrees, which they are at no moment of a walk: the frame that stood for it before has one at 65), the arms as they hang in that frame of the walk (0.117 of the take: the hands lowest, e2c1's), the feet on the ground the walk's come down on */
    function standOf(rest, walk) {
      return new THREE.AnimationClip('stands', 1, rest.tracks.map(t => {
        const n = t.getValueSize(), w = /quaternion$/.test(t.name) && /Shoulder|Arm|Hand/.test(t.name) && walk.tracks.find(o => o.name === t.name), k = w ? Math.min(w.times.length - 1, 2) * n : 0;
        return new t.constructor(t.name, [0], Array.from((w || t).values.slice(k, k + n)));
      }));
    }
    function wayOf(r) {
      const c = roundOf(r.acts.Walking.getClip()), v = new THREE.Vector3(), B = []; r.model.traverse(o => { if (o.isBone) B.push(o); }); r.mixer.stopAllAction();
      const A = [r.mixer.clipAction(c).play(), r.mixer.clipAction(standOf(r.acts.restpose.getClip(), c)).play()], low = (m, at) => { A[0].time = at * c.duration; A[0].setEffectiveWeight(m); A[1].setEffectiveWeight(1 - m); r.mixer.update(0); r.group.updateMatrixWorld(true); return Math.min(...B.map(o => o.getWorldPosition(v).y)); };
      for (const a of A) a.timeScale = 0; const L = Array.from({ length: 12 }, (_, i) => low(1, i / 12)).sort((a, b) => a - b); return { A, T: c.duration, lift: (L[5] + L[6]) / 2 - low(0, 0) };
    }
    /* his pace is a smoothstep of `up` seconds at either end, his swing and his step both the root of it: how much ground such a start covers, and how many rounds his legs go in it, in shares of what full pace would */
    const coverOf = (k) => k * k * k - k * k * k * k / 2, roundsOf = (k) => { const w = 3 - 2 * k; return (4.156922 - 2 * Math.pow(w, 1.5) + 0.4 * Math.pow(w, 2.5)) / 4; };
    function wayAt(u, side) {
      const f = WALK.spd / WALK.round, q = ((u % WAY) + WAY) % WAY, back = q >= WLEG + WALK.turn, t = back ? q - WLEG - WALK.turn : q, one = f * (2 * roundsOf(1) * WALK.up + WLEG - 2 * WALK.up);
      const face = back ? -Math.PI / 2 : Math.PI / 2; let s, m, r, ry = face;
      if (t < WLEG) {
        const a = Math.min(1, t / WALK.up), z = Math.min(1, (WLEG - t) / WALK.up), cruise = Math.max(0, Math.min(t, WLEG - WALK.up) - WALK.up), last = t > WLEG - WALK.up;
        s = WALK.spd * (WALK.up * coverOf(a) + cruise + (last ? WALK.up * (0.5 - coverOf(z)) : 0)); m = Math.sqrt(Math.min(a * a * (3 - 2 * a), z * z * (3 - 2 * z)));
        r = f * (WALK.up * roundsOf(a) + cruise + (last ? WALK.up * (roundsOf(1) - roundsOf(z)) : 0));
      } else { const k = (t - WLEG) / WALK.turn; s = WALK.x1 - WALK.x0; m = WALK.steps * Math.sin(Math.PI * k); r = one + 0.8 * f * WALK.turn * k; ry = face + (back ? -side : side) * Math.PI * (k * k * (3 - 2 * k)); }
      return { x: back ? WALK.x1 - s : WALK.x0 + s, ry, m, r };
    }
    function walkTick(dt) {
      for (const w of walkers) {
        const r = w.rig; if (!r.acts) continue;
        if (!r.way) r.way = wayOf(r);
        w.u += dt; const p = wayAt(w.u, w.side);
        r.group.position.set(p.x, r.way.lift * (1 - p.m), w.z); r.group.rotation.y = p.ry;
        r.way.A[0].time = ((p.r + w.foot) % 1) * r.way.T; r.way.A[0].setEffectiveWeight(p.m); r.way.A[1].setEffectiveWeight(1 - p.m); r.mixer.update(0);
      }
    }
'''
s=s[:i]+new+s[j:]; s=ed(s,r0,"        w.u = BEGIN;\n        w.rig.group.position.set(1.2, 0, w.z); w.rig.group.rotation.y = Math.PI / 2;\n"); open(p,'w',encoding='utf-8').write(s)
p=R+'masters/up/e2c5/parts/play.js'; s=open(p,encoding='utf-8').read()
s=ed(s,"      for (const e of extras) if (e.mixer && e.group.visible) e.mixer.update(dt);\n","      for (const e of extras) if (e.mixer && e.group.visible && e !== extras[1]) e.mixer.update(dt);\n")
s=ed(s,"      for (const w of walkers) if (w.rig.mixer && w.rig !== extras[1]) w.rig.mixer.update(dt);\n","")
s=ed(s,"      walkTick(dt);                                   // the same dt the walkers' mixers were given\n","      walkTick(dt);                                   // (v35.0) the two walkers' own clock, and their mixers with it\n")
open(p,'w',encoding='utf-8').write(s); print('written')
