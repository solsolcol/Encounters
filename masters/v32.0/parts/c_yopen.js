    /* ================================================================ THE OPENING, SHOT AGAIN (masters/v32.0/parts/c_yopen.js; 28 Dec 2026, Chad's R291, R295, R297: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5"; "I barely see any improvements"). It goes live first, by itself, so everything that is the opening's alone stands here:
       where the ten are and where they go, whom each looks at, what they do with their arms, how they step and turn, the two lamps that go out. The other six films stand as they were in c_yfilm.js; a name that ends in Open is the opening's own way of something they have too, and goes back to one of its name the day they are shot again.
       Made from the director's whole copy of the chapter by what the film reaches (its pictures: z_shots.js; what it is heard as: z_sound.js; Master Zavier in it: c_zzahim.js) */
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standFOpen(P, x, z, ry, t, tk) {
      if (!P) return;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = tk || (P.rest && P.rest.take) || 'Idle_3';
      if (!tk && onTwo(P)) restF(P, restSec(P, t), legAt(P.name54, t)); else if (P.acts && P.acts[T]) pose(P, T, tk ? t : restSec(P, t), true);      // (restSec, c_ygait.js: each somewhere else in the take they share)
    }
    /* ================================================================ F0 · AFTER DINNER (the plan's 8; its clock OP54 is
       z_tail.js's): black, the hawker centre's noise; the picture comes up on his eyes: nine people in a loose ring on the
       pavement under the tube lights, the stalls behind them. ONE LONG TAKE: his eyes go from speaker to speaker as a
       person's would. Ryan half a step outside the ring, looking past the car park at the dark line of trees. At its end
       his eyes turn from the light to the road */
    /* THEY STAND AS FRIENDS DO AFTER SUPPER (28 Dec 2026, Chad's R291 and R295; docs/V35.0-E5C4.md 7). Until today: an even horseshoe, one to a place, a metre and a half apart, each square to its middle: set for his own eyes, and from anywhere else a line-up. Now twos and threes, an arm's length inside a pair, two metres from one to the
       next, half turned to each other: Auntie Rose and Uncle Benny; the old couple by the tables' corner; Mei Ling and Jason nearest the light; Desmond by himself; and at the kerb, a step from everybody, half behind his aunt, the boy: the only one of the ten who stands turned to the dark. One set of marks, for his eyes and for every
       other lens. RINGAT: metres from the ring's middle toward the tables, metres to the road's side, and where each is turned to in degrees (0 the tables, 90 the road, 180 the dark) */
    const rad54 = (d) => d * Math.PI / 180;
    const RINGAT = { benny: [-0.15, -2.02, 128], rose: [-0.06, -1.24, 146], lily: [-0.28, 1.58, 300], ryan: [-0.4, 2.43, 168], jason: [3.9, 0.73, 205], meiling: [3.75, -0.07, 140], desmond: [1.9, 1.18, 262], ravi: [2.95, -1.87, 150], mala: [2.25, -2.32, 132] };
    /* whom each one is with while nobody has said anything to them (and how much of the way the head goes) */
    const RINGWITH = { benny: ['rose', 0.6], rose: ['benny', 0.7], jason: ['meiling', 0.6], meiling: ['jason', 0.7], ravi: ['mala', 0.5], mala: ['benny', 0.7], desmond: ['jason', 0.6] };
    const RINGOpen = (() => {
      const c = roadPos(RS.ring, 0), me = roadPos(RS.ring + 2.9, 0.3);
      const order = ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'], at = {};
      order.forEach((n) => { const [a, d, deg] = RINGAT[n], [x, z] = roadPos(RS.ring - a, d); at[n] = { x, z, ry: rad54(deg) }; });
      return { c, me, at, order };
    })();
    /* AND UNTIL HE CROSSES OVER TO THE PATH (28 Dec 2026, two strangers who saw it without a word: "an eating place where nobody eats, sits, cooks or holds anything", "a line-up"; MAIN's decisions, DIR's places): Uncle Benny and Auntie Rose still sit at their table, across it from each other, and he is one of them: he sits between the two at the table's head, his own plate before him, until Auntie Lily calls him and he gets up and comes to her and stands by the boy; the old couple stand a little off, under the
       awning's edge. RINGAT is where they all stand from the first picture of him alone (`ringCross`, a cut): nobody sees those four get up and come. World metres, degrees as above; `sit`: a stool of the table (b_zvillage.js: 0.445 m) */
    const RINGFIRST = { benny: { x: -0.9, z: 98.56, ry: 270, sit: true }, rose: { x: -2.3, z: 98.56, ry: 90, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 184 }, mala: { x: -0.62, z: 101.55, ry: 166 } };
    for (const n in RINGFIRST) RINGFIRST[n].ry = rad54(RINGFIRST[n].ry);
    const ringCross = (T) => T && T.zv54o3 != null ? T.zv54o3 - 0.15 : -9, ringMark = (n, t, T) => (T && t < ringCross(T) && RINGFIRST[n]) || RINGOpen.at[n];
    /* where HE is at the film's moment: between the two at the table's head, sitting; called, up and round it to Auntie Lily and the boy; then out to the path, past where the film's own eye always stood, and round to them. (c_zzahim.js may say it of his body as it stands: `himAt54`; these are the numbers it goes by: [seconds after "Brother, this one my nephew" begins, x, z], and after his own thought) */
    const HECOMES = [[0, -1.6, 99.05], [0.74, -1.6, 99.05], [0.75, -1.05, 99.42], [1.35, -0.42, 99.2], [2.2, 0.08, 98.3], [3.0, 0.42, 97.35], [3.65, 0.74, 96.8], [3.95, 0.74, 96.8], [4.78, 1.3, 95.95]], HEGOES = [[0.6, 1.3, 95.95], [3.45, 0.33, 92.6]];
    let himAt54 = null;
    const heOn = (L, u) => { if (u <= L[0][0]) return [L[0][1], L[0][2]]; let i = 0; while (i < L.length - 2 && u > L[i + 1][0]) i++; const a = L[i], b = L[i + 1], k = c01((u - a[0]) / (b[0] - a[0])); return [lp(a[1], b[1], k), lp(a[2], b[2], k)]; };
    function heAt(t, T) { const H = himAt54 && himAt54(t, T); if (H) return H; if (!T || T.zv54o3 == null || T.ly54o2 == null) return RINGOpen.me; return t < T.zv54o3 + HEGOES[0][0] ? heOn(HECOMES, t - T.ly54o2) : heOn(HEGOES, t - T.zv54o3); }
    /* A SPEAKER'S OWN TAKE ON HIS LINE (v11.4: a character who speaks plays his talking take on the line's own start, finishes
       the line, then goes back to rest). (Build 79's opening, played in real time: nine people stood through the whole after-
       dinner talk in the same still idle, each line said by a body that did not move; the speakers' arms held out like
       mannequins.) Eased in over a third of a second as his line begins, out as it ends, on his role's own talking take;
       everyone else at rest. `said`: the film's lines (SAID.<film>) */
    const TALKNOT = { ry54o1: 1, ry54o2: 1, ds54o2: 1 };      // ("Enough, Auntie. Very full.": he says it with his hand at his elbow, as he has stood all evening: his talking take threw an open hand at her; "Nothing, Auntie.": only his head goes to her, his talking take began by swinging it fifty degrees the other way; "...I walk in the middle.": he says it as he goes)
      // ("Enough, Auntie. Very full.": he says it with his hand at his elbow, as he has stood all evening: his talking take threw an open hand at her; "Nothing, Auntie.": only his head goes to her, his talking take began by swinging it fifty degrees the other way; "...I walk in the middle.": he says it as he goes)
    /* A SMALL THING SOMEBODY DOES WHILE THE OTHERS TALK (28 Dec 2026; "shop dummies": eight strangers of twelve): Mei Ling leans to Jason's ear and says something as the picture opens, he laughs; Ravi leans to his wife's. The lean is Meshy's own standing chat (Stand_and_Chat: the weight goes over the one foot, the head a hand's length out, from 1.45 s of it to 4.35 s), on their rigs.
       who: [the second, the take, from which second of it, how long] */
    const RINGDOES = (T) => ({ meiling: [[1.0, 'Stand_and_Chat', 1.45, 2.9]], ravi: T.js54o1 != null ? [[T.bn54o1 + 1.9, 'Stand_and_Chat', 1.45, 2.9], [T.js54o1 + 1.5, 'Stand_and_Chat', 1.45, 2.9]] : [] });
    function doesOf(n, T, t) { const L = RINGDOES(T)[n], P = cast[n]; if (!L || !P) return null; for (const [a, take, from, secs] of L) { if (t < a - 0.35 || t > a + secs + 0.4 || !P.acts || !P.acts[take]) continue; const k = smo(c01((t - a + 0.35) / 0.45)) * smo(c01((a + secs + 0.4 - t) / 0.5)); if (k > 0.01) return { take, k, t2: Math.max(0, from + t - a) }; } return null; }
    function talkOf(n, T, said, t) {
      if (said === SAID.open) { const D = doesOf(n, T, t); if (D) return D; }
      const R = cast[n] && cast[n].takes54; if (!R || !R.talk) return null;
      let best = null;
      for (const key of said) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n || TALKNOT[key]) continue; const a = T[key], b = a + (SECS[key] || 2.5);
        if (t >= a - 0.4 && t <= b + 0.5) { const k = smo(c01((t - a + 0.35) / 0.35)) * smo(c01((b + 0.45 - t) / 0.45)); if (!best || k > best.k) best = { k, t2: Math.max(0, t - a + 0.35) }; } }
      return best && best.k > 0.01 ? { take: R.talk, k: best.k, t2: best.t2 } : null;
    }
    function standTalkF(P, x, z, ry, t, T, said, tr) {
      if (!P) return; const n = P.name54, tk = n ? talkOf(n, T, said, tr != null ? tr : t) : null;
      if (!tk || !P.acts || !P.acts[tk.take]) { standFOpen(P, x, z, ry, t); return; }
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const rest = (P.rest && P.rest.take) || 'Idle_3', d2 = P.acts[tk.take].getClip().duration; if (onTwo(P)) { restF(P, restSec(P, t), legAt(P.name54, t), tk.take, tk.k, tk.t2 % d2); return; } if (!P.acts[rest]) return;
      pose(P, rest, restSec(P, t), true, tk.take, tk.k, tk.t2 % d2);
    }
    /* where a turn looks: his eyes, or a face in the ring */
    const rtPt = (to, t, T) => { if (to === 'me') { const h = heAt(t, T); return [h[0], EYE, h[1]]; } if (to === 'road') return P3(RS.ring + 36, 0.8, 1.5); if (to === 'us') return P3(RS.ring + 5.5, 1.85, 1.5); if (to === 'plate') return [-1.02, 0.79, 98.4]; if (to === 'phone') { const q = ringPlace('desmond', t, T), a = ringBase('desmond', t, T); return [q.x + Math.sin(a) * 0.42, 1.2, q.z + Math.cos(a) * 0.42]; } const q = ringPlace(to, t, T); return [q.x, 1.55, q.z]; };
    /* a look's direction against where n stands turned to at that moment (rel; ringBase, c_yhome.js), the body's share of it, and where the face ends up (body and head) */
    const rtRel = (ry0, yaw) => rtD(yaw - ry0);
    /* (somebody who sits turns from the waist, and less: the hands lie on the thighs; the neck a little further for it) */
    const RSIT = { cap: 0.2, reach: 0.74 };
    const rtBody = (rel, sit) => { const c = sit ? RSIT.cap : RTURN.cap; return Math.max(-c, Math.min(c, rel * RTURN.body)); };
    const rtFace = (rel, sit) => { const b = rtBody(rel, sit), r = sit ? RSIT.reach : RTURN.reach; return b + Math.max(-r, Math.min(r, rel - b)); };
    function ringAims(T) {
      if (RT_AIMS.has(T)) return RT_AIMS.get(T);
      const I = {}; for (const n of RINGOpen.order) I[n] = [];
      /* (28 Dec 2026: each is with somebody when nobody speaks to them. His aunt: with the old couple's joke; then with "Brother"; then with Jason, whom she does not trust an inch) */
      for (const n in RINGWITH) I[n].push({ a: -3, b: 1e6, to: RINGWITH[n][0], soft: RINGWITH[n][1] });
      I.lily.push({ a: -3, b: T.ly54o1 - 2.0, to: 'benny', soft: 0.8 }, { a: T.ly54o1 - 2.0, b: T.ly54o1 - 0.05, to: 'ryan', slow: 1.7 }, { a: T.ry54o1 + 0.4, b: T.ry54o1 + 0.95, to: 'ryan', soft: 0.9 }, { a: T.ry54o1 + 0.95, b: T.ly54o2 - 0.45, to: 'benny', soft: 0.95, slow: 1.5 }, { a: T.zv54o2 + 0.5, b: T.js54o1 + 0.3, to: 'ryan' }, { a: T.js54o1 + 0.3, b: 1e6, to: 'jason', soft: 0.8, slow: 1.5 });      // ("Enough, Auntie.": she has been told, and turns to the table, where she knows somebody to ask)      // ("Welcome, Ryan.": and she looks to the boy, whether he answers)
      for (const key of SAID.open) { const to = RING_TO[key]; if (T[key] == null || !to || !LINES[key]) continue; const w = WHO_KEY[LINES[key][0]];
        if (w && I[w]) I[w].push({ a: T[key] - (key === 'ly54o1' ? 0.05 : RTURN.lead), b: key === 'ly54o2' ? T.zv54o2 + 0.5 : T[key] + (SECS[key] || 2.5) + RTURN.tail, to }); }      // ("Brother," to the table; and with him all the way round it till he stands by them: DIR's page)
      /* ("Auntie, Brother is here what.": they come round to HIM, where he stands among them, one after another: who is nearest to him first, the two at the table last; the boy not at all) */
      if (T.js54o4 != null && T.ds54o2 != null) { const a = T.js54o4 + 0.15, b = T.ds54o2 + (SECS.ds54o2 || 2.5) + RTURN.tail; ['desmond', 'lily', 'meiling', 'jason', 'rose', 'ravi', 'mala', 'benny'].forEach((n, i) => { I[n].push({ a: a + 0.24 * i + (n === 'jason' ? 0.5 : 0), b: b + RTURN.stag[i] * 1.4, to: 'me', slow: n === 'desmond' ? 1.7 : 1 }); }); }
      /* WHO ONLY STANDS LISTENS (the same stranger: "nobody touches him or plainly looks at him"): the four who have few lines look to whoever speaks, each in their own time, and then at one another again: [who, from, to, whom] */
      const S9 = (k, a) => (T[k] == null ? 1e9 : T[k] + a);
      for (const [n, a, b, to] of [
        ['mala', S9('bn54o1', 2.3), S9('rs54o1', 0.4), 'benny'], ['mala', S9('rs54o1', 1.0), S9('rs54o1', 3.7), 'rose'], ['mala', S9('ry54o1', 0.8), S9('ly54o2', 1.9), 'ryan'], ['mala', S9('ds54o1', 0.9), S9('js54o3', 0.4), 'desmond'], ['mala', S9('ly54o3', 1.3), S9('ly54o3', 5.2), 'lily'],
        ['ravi', S9('bn54o1', 1.5), S9('bn54o1', 4.6), 'benny'], ['ravi', S9('ly54o1', 1.6), S9('ly54o1', 4.4), 'lily'], ['ravi', S9('ds54o1', 1.5), S9('ds54o1', 4.2), 'desmond'], ['ravi', S9('js54o3', 1.0), S9('js54o3', 3.5), 'jason'], ['ravi', S9('ly54o3', 2.0), S9('ly54o3', 6.2), 'lily'],
        ['meiling', S9('bn54o1', 3.2), S9('rs54o1', 2.0), 'rose'], ['meiling', S9('ly54o1', 0.8), S9('ly54o1', 4.0), 'lily'], ['meiling', S9('ds54o1', 0.8), S9('js54o3', 0.3), 'desmond'], ['meiling', S9('ly54o3', 1.0), S9('ly54o3', 4.8), 'lily'],
        ['desmond', S9('bn54o1', 1.9), S9('bn54o1', 4.5), 'benny'], ['desmond', S9('ly54o1', 1.2), S9('ly54o1', 4.4), 'lily'], ['desmond', S9('ly54o2', 2.6), S9('zv54o2', 1.4), 'me'], ['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'], ['jason', S9('ly54o3', 0.35), S9('ly54o3', 7.2), 'lily'] ]) if (a < 1e8) I[n].push({ a, b, to });
      /* (three friends at one supper: the joke is told to HIM as well, who sits between them; she counts the plates before she says how many; and they see him go when he is called) */
      if (T.bn54o1 != null && T.rs54o1 != null) { I.benny.push({ a: T.bn54o1 + 1.3, b: T.bn54o1 + 4.7, to: 'me' }, { a: T.rs54o1 + 2.4, b: T.ly54o1 + 1.8, to: 'me' }); I.rose.push({ a: T.rs54o1 - 0.75, b: T.rs54o1 + 0.75, to: 'plate', down: 1 }, { a: T.rs54o1 + 1.6, b: T.ly54o1 + 1.4, to: 'me' }); }
      if (T.ly54o2 != null) { I.benny.push({ a: T.ly54o2 + 0.4, b: T.ly54o2 + 3.4, to: 'me' }); I.rose.push({ a: T.ly54o2 + 0.6, b: T.ly54o2 + 4.6, to: 'me' }); }
      if (T.ly54o3 != null) I.ryan.push({ a: T.ly54o3 + 3.8, b: T.js54o4 - 0.1, to: 'us' });      // (he looks up from the road, once)
      /* (28 Dec 2026, R295: "Old Changi Hospital. Down the road only.": every look in this film goes to what is spoken of, and the picture is taken from behind their backs: they look down the road, a little one after another. Not the boy: he has been looking out there all evening) */
      if (T.js54o2 != null) RINGOpen.order.forEach((n, i) => { if (n !== 'ryan' && n !== 'jason') I[n].push({ a: T.js54o2 + 0.65 + RTURN.stag[i] * 1.6, b: T.js54o2 + 2.9 + RTURN.stag[i] * 1.4, to: 'road', slow: n === 'lily' || n === 'desmond' ? 1.5 : 1 }); });
      /* (DIR, 28 Dec: at the hospital's name, said and said again, his head comes round a little: he has heard it; and when Master Zavier goes past him to where he has been looking, it lifts and goes after him. The other three in the light look at the boy's back while Jason laughs: then that picture is about him) */
      if (T.ds54o1 != null) I.ryan.push({ a: T.ds54o1 + 0.5, b: T.ds54o1 + (SECS.ds54o1 || 4) - 0.1, to: 'lily', soft: 0.55 });
      /* ("Welcome, Ryan.": HE DOES NOT TURN, his profile stays to the lens: two faces that look the same way. MAIN's fourth decision over two fresh readers, 28 Dec 2026: "the boy's ear; should be his face". Until then he had looked at him for a second) */
      /* (Desmond has his telephone out: his eyes go down to it whenever nobody has said anything) */
      if (T.ds54o1 != null) I.desmond.push({ a: -2.9, b: T.ds54o1 - 1.7, to: 'phone', down: 1 });
      /* ("...I walk in the middle.": the two he puts himself between look at who has come) */
      if (T.ds54o2 != null) { I.meiling.push({ a: T.ds54o2 + 0.75, b: 1e6, to: 'desmond' }); I.jason.push({ a: T.ds54o2 + 1.1, b: 1e6, to: 'desmond' }); }
      if (T.zv54o3 != null) I.ryan.push({ a: T.zv54o3 + 0.9, b: (T.zv54o4 != null ? T.zv54o4 : T.zv54o3 + 4.3) + 2.6, to: 'me', level: 1 });
      if (T.ly54o2 != null) { I.meiling.push({ a: T.ly54o2 + 1.9, b: T.ml54o1 - 0.5, to: 'ryan', soft: 0.9 }); I.ravi.push({ a: T.ly54o2 + 1.5, b: T.js54o2 + 0.6, to: 'ryan', soft: 0.9 }); I.mala.push({ a: T.ly54o2 + 2.2, b: T.js54o2 + 0.5, to: 'ryan', soft: 0.9 }); }
      const A = {};
      for (const n of RINGOpen.order) { const L = I[n], ts = [...new Set(L.flatMap(e => [e.a, e.b]))].sort((x, y) => x - y), K = [];
        let cur = null;
        for (const t of ts) { let best = null; for (const e of L) if (e.a <= t && t < e.b && (!best || e.a > best.a)) best = e;
          const to = best ? best.to : null; if (to !== cur) { K.push({ t, to, soft: best && best.soft, slow: (best && best.slow) || 1, level: best && best.level, down: best && best.down }); cur = to; } }
        A[n] = K.filter((e, i) => !(e.to == null && K[i + 1] && K[i + 1].to != null && K[i + 1].t - e.t < RTURN.glide)); }
      RT_AIMS.set(T, A); return A;
    }
    /* n's turn at the film's moment t: { body: the turn laid on the body, k: how far the head looks, tp: where }. What moves is
       THE FACE'S OWN DIRECTION round where n stands (`face`, against where n stood: body and head together, never past the
       neck's reach of the body), never the point looked at: a point moved on a straight line from him to Ryan passes in front
       of Auntie Lily, and her head swung 58 degrees in a tenth of a second (build 120's first cut); its direction swept 139
       degrees for a face that turns 92, and ran at 161 degrees a second (its second cut). Each turn's seconds come from how
       far the face and the body go (faceRate, bodyRate), so a long turn is slower, never snappier */
    function ringTurn(n, t, T) {
      const K = ringAims(T)[n]; if (!K || !K.length || t < K[0].t) return null;
      const q = ringMark(n, t, T), sit = !!q.sit, ry0 = ringBase(n, t, T); let body = 0, k = 0, face = 0, dist = 2, y = 1.55, lev = 0, dn = 0;
      for (let i = 0; i < K.length; i++) { const e = K[i]; if (t < e.t) break;
        const x = Math.min(t, i + 1 < K.length ? K[i + 1].t : t) - e.t, look = k > 0.002;
        /* (28 Dec 2026: two of the motion check's snaps: what somebody looks at went by behind them (he, round the table behind Auntie Rose), or they came round past it themselves, and the head went from one shoulder to the other in one picture. A look has one side for as long as it lasts, the one it will be on when it has got there, and is let go where it was when the next one begins) */
        if (e.to != null) { const te = i + 1 < K.length ? Math.min(t, K[i + 1].t) : t, xc = ringCross(T), t1 = Math.min(e.t + 2.2, i + 1 < K.length ? K[i + 1].t : 1e9), tb = te >= xc ? Math.max(t1, xc) : t1 >= xc ? xc - 0.02 : t1, dir = (u, g) => { const m = ringMark(n, u, T); return Math.atan2(g[0] - m.x, g[2] - m.z); }, g = rtPt(e.to, te, T), gb = rtPt(e.to, tb, T), y0 = dir(tb, gb), b0 = ringBase(n, tb, T);
          const rel = (rtRel(b0, y0) + rtD(dir(te, g) - y0) - (ringBase(n, te, T) - b0)) * (e.soft || 1), gd = Math.hypot(g[0] - q.x, g[2] - q.z);
          const fT = rtFace(rel, sit), bT = rtBody(rel, sit), f0 = look ? face : 0;
          const dH = (e.slow || 1) * Math.max(RTURN.minH, 1.875 * Math.abs(fT - f0) * rtDeg / RTURN.faceRate), dB = (e.slow || 1) * Math.max(RTURN.minB, 1.875 * Math.abs(bT - body) * rtDeg / RTURN.bodyRate);
          const uH = c01(x / dH), uP = rtEase(uH);
          if (look) { face = lp(face, fT, uP); dist = lp(dist, gd, uP); y = lp(y, g[1], uP); } else { face = fT; dist = gd; y = g[1]; }
          body = lp(body, bT, rtEase(c01(x / dB))); k = lp(k, 1, uH); lev = lp(lev, e.level || 0, uP); dn = lp(dn, e.down || 0, uP); }
        else { const dH = Math.max(RTURN.minOut, 1.875 * Math.abs(face) * k * rtDeg / RTURN.faceRate), dB = Math.max(RTURN.minOut, 1.875 * Math.abs(body) * rtDeg / RTURN.bodyRate);
          body = lp(body, 0, rtEase(c01(x / dB))); k = lp(k, 0, c01(x / dH)); } }
      const a = ry0 + face;
      return { body, k, lev, dn, tp: [q.x + Math.sin(a) * dist, y, q.z + Math.cos(a) * dist] };
    }
    /* THE HEAD TURNS, IT DOES NOT NOD: the look's point is set at the height the face already looks along (its take's own
       nod kept), so the head only turns. Aimed at a face's height, it lifted Auntie Lily's chin to the sky as she turned to
       Ryan (build 120's first cut): her talking take looks down as she speaks, and the look brought it level and past */
    function lookLevel(P, tp, k, reach = RTURN.reach, lev = 0, dn = 0) {      // (lev: the head lifted to the level, where somebody looks up from the ground at one who goes; dn: let down to a thing that lies lower, two thirds of the way: the eyes do the rest)
      if (!P.head || !P.headRest) return;
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_rtA); P.head.getWorldQuaternion(_rtQ);
      _rtB.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_rtQ);
      const dh = Math.hypot(tp[0] - _rtA.x, tp[2] - _rtA.z), fh = Math.max(1e-3, Math.hypot(_rtB.x, _rtB.z));
      lookNow(P, [tp[0], _rtA.y + ((_rtB.y / fh * (1 - lev) + 0.03 * lev) * (1 - dn) + dn * 0.66 * (tp[1] - _rtA.y) / Math.max(0.2, dh)) * dh, tp[2]], k, reach, 0);
    }
    /* TWO WHO STILL SIT (28 Dec 2026). Pong's own upright sitting (episode 4), laid on each of them and set on a stool of 44.5 cm (tools/seatlay.mjs: Sit_Stool): the hands flat on the thighs as the take has them; and while they speak one arm of the library's seated talk over it (Sit_Say, tools/onearm.mjs: the hand comes up beside the body and goes over the table from above; both arms of that talk went through the board): how long after the line's first word the arm sets off. The trunk turns from the waist,
       the feet stay */
    const SITSAY = { bn54o1: -0.15, rs54o1: -0.05 }, _swQ = new THREE.Quaternion(), _swP = new THREE.Quaternion(), _swY = new THREE.Vector3(0, 1, 0);
    /* (undone before anything poses them again: a bone a take does not move is not written anew, and a turn laid on it stays: v11.5) */
    const WAIST = new Map();
    function waistBack() { for (const [b, q] of WAIST) b.quaternion.copy(q); WAIST.clear(); }
    function fromWaist(P, a) { if (!(Math.abs(a) > 1e-4)) return; const B = P.waist54 || (P.waist54 = (() => { const L = []; let b = P.hips; while (b) { b = b.children.find(c => c.isBone && /Spine/.test(c.name)); if (b) L.push(b); } return L; })()); for (const b of B) { WAIST.set(b, b.quaternion.clone()); P.group.updateWorldMatrix(true, true); b.parent.getWorldQuaternion(_swP); _swQ.setFromAxisAngle(_swY, a / B.length); b.quaternion.premultiply(_swP).premultiply(_swQ).premultiply(_swP.invert()); b.updateWorldMatrix(false, true); } }
    function sitF(P, n, q, t, T) {
      P.hidden = false; put(P, q.x, q.z, q.ry, 0); if (P.ready) P.group.visible = true; if (!P.acts || !P.acts.Sit_Stool) { if (P.acts && P.acts.Idle_3) pose(P, 'Idle_3', restSec(P, t), true); return; }
      if (P.model && !(P.rise && P.rise.Sit_Stool)) { fallCurve(P, 'Sit_Stool'); fallCurve(P, 'Sit_Say'); }      // (both soles on the ground, whichever take has him)
      let k = 0, s = 0; const A = P.acts.Sit_Say, d = A ? A.getClip().duration : 0; if (A) for (const key in SITSAY) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key] + SITSAY[key], w = smo(c01((t - a + 0.3) / 0.3)) * smo(c01((a + d + 0.3 - t) / 0.3)); if (w > k) { k = w; s = Math.max(0, Math.min(d - 1e-3, t - a)); } }
      pose(P, 'Sit_Stool', restSec(P, t), true, k > 0.001 ? 'Sit_Say' : null, k, s);
    }
    /* "...I WALK IN THE MIDDLE.": and he goes and stands there: as Master Zavier has said his last word Desmond comes round, goes the metre between Jason and Mei Ling and before them, on his own walk, and turns to the dark again, a friend at either shoulder (DIR's picture from behind them: the gap is shut). `ringPlace`: where each of them is at this moment */
    const RMIDDLE = { go: [0.29, 99.44], before: 0.5 }, RMID = new WeakMap();
    function ringMid(n, t, T) { if (n !== 'desmond' || !T || T.ds54o2 == null || t < T.ds54o2 - RMIDDLE.before) return null;
      if (!RMID.has(T)) { const q = RINGOpen.at.desmond, t0 = T.ds54o2 - RMIDDLE.before; RMID.set(T, journeyOpen('desmond', { at: [q.x, q.z], ry: ringBase('desmond', t0, T), from: t0, to: T.end + 0.1, off: RINGOpen.order.indexOf('desmond') * 0.41, beat: 0, stood: true, acts: [{ t: t0, go: [RMIDDLE.go], v: 1.0, up: 0.45, down: 0.6, then: rad54(180) }] })); }
      return RMID.get(T); }
    function ringPlace(n, t, T) { const J = ringMid(n, t, T); if (!J) return ringMark(n, t, T); const [x, z, ry] = journeyAt(J, t); return { x, z, ry }; }
    function ringF(t, T) { waistBack(); for (const n of RINGOpen.order) { const P = cast[n];
        if (!T) { const q = RINGOpen.at[n]; standFOpen(P, q.x, q.z, q.ry, t + RINGOpen.order.indexOf(n) * 0.41); continue; }
        const q = ringMark(n, t, T), tw = ringTurn(n, t, T), dB = tw ? tw.body : 0, ry0 = ringBase(n, t, T); if (!P) continue;
        if (q.sit) { sitF(P, n, q, t, T); if (P.ready && tw) { fromWaist(P, dB); if (tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k, RSIT.reach, 0, tw.dn); } continue; }
        const J = ringMid(n, t, T); if (J) { journeyFOpen(P, J, t); if (tw && P.ready && tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k, undefined, tw.lev); continue; }
        /* (Mei Ling is a step nearer to Jason while she has something to say to him) */
        const near = n === 'meiling' ? 1 - smo(c01((t - 4.1) / 1.1)) : 0;
        standTalkF(P, q.x + 0.20 * near, q.z + 0.04 * near, ry0 + dB + 0.32 * near, t + RINGOpen.order.indexOf(n) * 0.41, T, SAID.open, t);
        if (tw && P.ready) { if (Math.abs(dB) > 1e-4) pivotHips(P, ry0, dB); if (tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k, undefined, tw.lev); } } }
    function picOpen(T) {
      const eye = [RINGOpen.me[0], EYE, RINGOpen.me[1]], mid = [RINGOpen.c[0], 1.45, RINGOpen.c[1]];
      const keys = [keyAt(0, 'ring', eye, mid, { cut: true, fp: 66, fd: 56 })];
      /* his eyes to whoever speaks, a third of a second into their line; back to the ring's middle for his own */
      for (const n of SAID.open) { if (T[n] == null) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'ring'), eye, w ? headOf(ringMark(w, T[n], T)) : mid, { fp: 64, fd: 54 })); }
      /* (at T.turn his eyes went to Ryan for a third of a second and back to Auntie Lily, whose line it is: a twitch. They go to her, and with Ryan's own line to him; then round to the road) */
      if (!keys.some(K => K.t > T.turn && K.t < T.turn + 0.6)) keys.push(keyAt(T.turn, 'ring', eye, headOf(RINGOpen.at.ryan), { fp: 64, fd: 54 }));
      /* (R295: his eyes stay with the boy until he has answered and looked away again, and only then come round to the road: they had left him while he still spoke) */
      keys.push(keyAt(T.road - 1.75, 'to ryan', eye, headOf(RINGOpen.at.ryan), { fp: 64, fd: 54 }));
      keys.push(keyAt(T.road + 0.25, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58, turn: true }));      // (28 Dec 2026: on the road before the lens becomes his eyes, z_shots.js: a second earlier than it was)
      keys.push(keyAt(T.end, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 70, fd: 60 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { armsGiven(); ringF(t, T); waysLay('open', t, T); stalls54v(t, T); lampsOpen(t, T); }, null, () => { stalls54v(null); waistBack(); waysOff(); lampsOpen(null); });
    }
    /* THE LAMPS GO OUT (28 Dec 2026, MAIN's ninth decision: "three moments of one picture dimming: put the far lamp out instead, like the sign"): the last picture is the first one again, the empty road; the far lamp goes (gone, back for a blink, gone), and three quarters of a second later the one before him: real dark, half a second of it, and the black. The film gives both back as it ends: play
       has them burning */
    const LOPEN = {};
    function lampsOpen(t, T) { [[1, -0.45], [0, 0.3]].forEach(([i, a]) => { const L = LAMPS[i]; if (!L) return; if (LOPEN[i] == null) LOPEN[i] = L.k == null ? 1 : L.k; const t0 = T ? T.black + a : 0, on = t == null || t < t0 || (t > t0 + 0.07 && t < t0 + 0.12) ? 1 : 0; if (L.k !== LOPEN[i] * on) lampK(i, LOPEN[i] * on); }); }
    function journeyOpen(n, o) { const key = n + JSON.stringify(o); let J = WAYS54.get(key); if (!J) WAYS54.set(key, J = walkedOutOpen(n, o)); return Object.assign({}, J); }
    /* (28 Dec 2026, for a lens that stands anywhere: seen from outside whoever came round went round on two feet that stayed together, the knees bent under them, and glided 60 to 124 cm before the legs took hold; and stopped with a stride let go in the air. What changed: WHO COMES ROUND ON THE SPOT STANDS WHILE HE DOES IT, on his own rest, and the engine's
       feet (src/people/feet.mjs) take real steps under him, the outer foot first; a hundred and forty degrees a second, no more. THE WALK BEGINS AND ENDS WITH THE FEET SIDE BY SIDE: its first step is the foot he turned toward, its strides a little longer or shorter all the way (never by more than a fifth) so that the last of them ends as one foot comes up
       beside the other: so every way is walked through twice here, once to count its steps) */
    function walkedOutOpen(n, o) {
      const G = GOES54[n], N = Math.max(2, Math.ceil((o.to - o.from) * JH) + 1), own = G.w.pace, near = (a, b, most) => a + Math.max(-most, Math.min(most, b - a)), CUT = []; let J = null;
      for (let round2 = 0; round2 < 2; round2++) {
      const A = new Float32Array(N * JC), acts = o.acts.slice().sort((p, q) => p.t - q.t); let seg = -1, was = 0; const SEG = [], begin = (p) => { end(p); seg++; SEG[seg] = [p, p]; was = p; }, end = (p) => { if (seg >= 0 && SEG[seg][2] == null) { SEG[seg][1] = p; SEG[seg][2] = 1; } };
      let x = o.at[0], z = o.at[1], ry = o.ry, step = null, w = 0, ph = Math.round((o.beat || 0) * 2) / 2, mv = 0, mw = 0, v = 0, s = 0, way = null, stop = null, face = null, k = 0, arrive = null, still = null;
      for (let i = 0; i < N; i++) { const t = o.from + i / JH;
        while (k < acts.length && t >= acts[k].t - 1e-6) { const a = acts[k++];
          if (a.go) { const path = bRoundOpen([[x, z]].concat(a.go)); way = { path, L: path.L[path.L.length - 1], v: a.v, up: a.up || 0.8, down: a.down || 0.9, then: a.then, t0: null, flee: a.flee ? 0.35 : 0, t1: t }; way.v = Math.min(way.v, 1.98 * way.L / (way.up + way.down));   // (a short way is gone slowly: it has no room to get up to its pace)
            stop = null; face = null; s = 0; arrive = null; still = null; }
          if (a.stop != null) { stop = { t: t - 1 / JH, v, s, D: a.stop }; begin(ph); }                 // (from the moment before: they are already slowing at this one)
          if (a.step) step = { t, secs: a.secs || 0.9, d: a.step, k: 0 };                       // (a step back, or aside, facing as they face: [metres, metres] of the ground; the engine's feet step under it)
          if (a.face != null) face = a.face; }
        let to = null; const s0 = s;
        if (way) { const h0 = bHead(way, 0.1);
          if (way.t0 == null) { to = h0; const e0 = angTo(ry, h0); if (way.side == null && Math.abs(e0) > 0.35) way.side = e0 > 0 ? 0 : 0.5;      // (the foot on the side they come round to goes first)
            if (Math.abs(e0) < (way.flee ? 125 : 50) * JD) { way.t0 = t; if (v < 0.05 && !way.flee) { if (way.side != null) ph = Math.floor(ph) + way.side; begin(ph); } } }
          if (way.t0 != null) { const u = stop ? Math.min(stop.D, t - stop.t) : 0;
            s = stop ? Math.min(way.L, stop.s + stop.v * u - stop.v * u * u / (2 * stop.D)) : goneBy(t - way.t0, way.v, way.up, way.L, way.down);
            [x, z] = bPt(way, s); if (!(stop && t > stop.t + stop.D * 0.6)) to = bHead(way, s);
            if (!stop && s > way.L - 0.12) { if (way.then != null) { face = way.then; to = null; } if (arrive == null && s > way.L - 0.004) { arrive = t; end(ph); } } } }
        v = i ? (s - s0) * JH : 0; if (v < 0) v = 0;                 // (a new way begins at nought)
        if (step) { const k1 = smo(c01((t - step.t) / step.secs)); x += step.d[0] * (k1 - step.k); z += step.d[1] * (k1 - step.k); step.k = k1; }
        if (stop && t >= stop.t + stop.D && SEG[seg] && SEG[seg][2] == null) end(ph);
        if (to == null && face != null) to = Array.isArray(face) ? Math.atan2(face[0] - x, face[1] - z) : face;
        const fl = way && way.flee ? 1 - smo(c01((t - way.t1 - 0.85) / 0.35)) : 0, most = lp(o.quick || (v > 2 ? 200 : v > 0.3 ? 165 : 140), 440, fl) * JD; let e = to == null ? 0 : angTo(ry, to); if (o.side && Math.abs(e) > 2.4 && e * o.side < 0) e += o.side * 2 * Math.PI;
        w = near(w, Math.max(-most, Math.min(most, e / lp(v > 0.3 ? 0.2 : 0.26, 0.14, fl))), lp(v > 2 ? 16 : v > 0.3 ? 12 : 9, 50, fl && fl * smo(c01((t - way.t1 + 0.02) / 0.12))) / JH); ry += w / JH;
        const short = Math.max(0.55, Math.min(1, v / (0.88 * own))), [b0, g0] = legsAtOpen(G, v), more = way ? Math.max(fl, way.flee * c01((v - 1) / 1.5)) : 0, b = lp(b0, Math.max(b0, Math.min(1, b0 + 0.5)), more), ground = lp(G.w.stride, G.h.stride, b), fit = CUT[seg] || 1;
        { const m = lp(v > 0.25 ? short : v / 0.25 * 0.55, 0.85, fl) - mv; mw = near(mw, Math.max(-3.4, Math.min(lp(3.4, 3, fl), m / 0.1)), lp(40, 26, fl) / JH); mv = Math.max(0, Math.min(1, mv + mw / JH)); }        // (the share itself gathers and spends its pace: a corner in it is a jolt of the head)
        ph += Math.max(v / (ground * short) * fit, 1.15 * fl / G.h.cyc * 0.7) / JH;
        if (arrive != null && still == null && mv < 0.004) still = t;
        A.set([x, z, ry, ph, mv, b, v, s], i * JC); }
      end(ph); J = { n, leaves: acts.reduce((m, a) => a.go ? Math.max(m, a.t) : m, -1), from: o.from, off: o.off || 0, N, A, arrive, still, legs: round2 ? (o.stood && TWOLEGS[n] ? legTimes(n, 0, 200).map(c => c - (o.off || 0)).filter(c => c <= o.from) : []).concat(legTimes(n, o.from, o.to, (a, c) => { for (let i = Math.max(0, Math.floor((a - o.from) * JH)); i < Math.min(N, (c - o.from) * JH); i++) if (A[i * JC + 4] > 0.001) return true; return false; })).map(c => c - o.from) : [] };       // (arrive: at the way's end; still: come round there and standing)
      if (!round2) SEG.forEach((q, i) => { const d = q[1] - q[0]; if (d < 0.2) { CUT[i] = 1; return; } const goal = Math.max(0.5, Math.round((q[0] + d) * 2) / 2 - q[0]); CUT[i] = Math.max(0.8, Math.min(1.25, goal / d)); });
      }
      return J;
    }
    function journeyFOpen(P, J, t) {
      if (!P || !J) return; const [x, z, ry, ph, mv, b] = journeyAt(J, t), G = goesOf(J.n, P), rk = onTwo(P) ? 'Stand_L' : (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts && P.acts[rk];
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true; if (!R) return;
      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }
      legsF(P, G, ph, mv, b, restSec(P, t + J.off), J.legs.length ? legK(J.legs, t - J.from) : 0);
    }
    /* a way's corners rounded (each a curve of up to 0.9 m either side of it), with its length so far at each point */
    function bRoundOpen(pts) {
      const P = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1]; if (Math.abs(angTo(Math.atan2(b[0] - a[0], b[1] - a[1]), Math.atan2(c[0] - b[0], c[1] - b[1]))) < 0.02) { P.push(b); continue; }
        const la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
        const r = Math.min(0.9, la * 0.45, lc * 0.45), p = [b[0] + (a[0] - b[0]) * r / la, b[1] + (a[1] - b[1]) * r / la], q = [b[0] + (c[0] - b[0]) * r / lc, b[1] + (c[1] - b[1]) * r / lc];
        for (let k = 0; k <= 8; k++) { const u = k / 8, w = 1 - u; P.push([w * w * p[0] + 2 * w * u * b[0] + u * u * q[0], w * w * p[1] + 2 * w * u * b[1] + u * u * q[1]]); } }
      P.push(pts[pts.length - 1]);
      const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, L };
    }
    /* ================================================================ HOW EACH OF THE NINE GOES, IN THE FILMS (masters/v32.0/parts/c_ygait.js; 28 Dec 2026, Chad's R291: "You can vary between wide shots ... zoomed out shots": seen from outside they went home like a school class, all eight on one walk of Meshy's at one beat, Auntie Rose and Mala in one step for six seconds of
       fifteen, Jason and Uncle Benny for ten and a half of ten and eight tenths). R270 to R273: how a person walks is somebody's own, recorded, never a take bent by code. So each has a walk of their own (`Walk_Own`) and, for the fright, a hurry of their own (`Hurry_Own`): nine recorded people's of the CMU library, laid on these nine bodies by tools/manwalk.mjs
       (masters/v32.0/people/moves.sh says whose is whose), four strides and three that are not quite alike. Ryan alone sprints, on the run that came with his rig. Play keeps the walk and the run it always had (c_play.js GAIT54).
       READ ON EACH BODY (28 Dec 2026): `stride`, the ground one stride covers, by the foot that bears as the other passes it; `secs` and `n`, how long the take is and how many strides it holds; `at`, the second of it at which the left foot passes the right, going forward: where a stride is counted from, here, in every take alike, so two of them crossed go on the same foot */
    const GOES54 = (() => {
      const G = (take, stride, secs, n, at = 0) => ({ take, stride, secs, n, at, cyc: secs / n, pace: stride * n / secs }), W = (stride, secs) => G('Walk_Own', stride, secs, 4), H = (stride, secs) => G('Hurry_Own', stride, secs, 3);
      return { ryan: { w: W(1.265, 4.3243), h: G('Running', 3.175, 0.6333, 1, 0.605) }, jason: { w: W(1.309, 4.2553), h: H(2.011, 2.2222) }, lily: { w: W(1.135, 3.6697), h: H(1.076, 2.0690) }, desmond: { w: W(1.294, 3.9024), h: H(1.892, 2.2642) }, benny: { w: W(1.161, 3.9604), h: H(1.060, 2.2222) },
               rose: { w: W(1.125, 3.6036), h: H(1.309, 2.3529) }, meiling: { w: W(1.321, 3.9409), h: H(1.65, 2.1818) }, ravi: { w: W(1.291, 4.1667), h: H(1.884, 2.1818) }, mala: { w: W(1.207, 3.9024), h: H(1.087, 2.1429) } }; })();
    /* (a body whose own walk has not come with its file: the walk and the run that came with its rig, as before 28 Dec 2026) */
    const goesOf = (n, P) => { const G = GOES54[n]; if (!G || !P || !P.acts) return null; if (P.acts.Walk_Own && P.acts[G.h.take]) return G; const O = GAIT54[n]; if (!O || !P.acts.Walking || !P.acts.Running) return null;
      return G.old || (G.old = { w: { take: 'Walking', stride: O.w.pace * O.w.cyc, secs: O.w.cyc, n: 1, at: 0.012, cyc: O.w.cyc, pace: O.w.pace }, h: { take: 'Running', stride: O.r.pace * O.r.cyc, secs: O.r.cyc, n: 1, at: 0.605, cyc: O.r.cyc, pace: O.r.pace } }); };
    /* [how much of the hurry is in the legs at v metres a second, the ground a stride of them covers]: the walk alone up to a sixth over its own beat (people late for a bus step quicker before they step longer), then as much of the hurry as a faster pace needs */
    function legsAtOpen(G, v) {
      const sw = G.w.stride, sr = G.h.stride, cw = 1.16 / G.w.cyc, cr = 1.06 / G.h.cyc, f = (b) => ((1 - b) * sw + b * sr) * ((1 - b) * cw + b * cr);
      if (v <= f(0)) return [0, sw]; if (v >= f(1)) return [1, sr];
      let a = 0, c = 1; for (let i = 0; i < 16; i++) { const m = (a + c) / 2; if (f(m) < v) a = m; else c = m; }
      return [a, (1 - a) * sw + a * sr];
    }
    /* THE LEGS LAID: `ph` strides gone, `mv` how much of the walk is on them, `b` how much of that is the hurry; what is left is their rest, at `restT` of it */
    const strideAt = (q, ph) => (q.at + (((ph % q.n) + q.n) % q.n) * q.cyc) % q.secs;
    function legsF(P, G, ph, mv, b, restT, leg = 0) {
      const two = onTwo(P); if (mv < 0.002 && two) { restF(P, restT, leg); return; }
      const rk = two ? (leg > 0.5 ? 'Stand_R' : 'Stand_L') : (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], still = mv < 0.998 && !!R; if (mv < 0.002 && R) { pose(P, rk, restT, true); return; }
      const run = b * mv > 0.001; pose(P, G.w.take, strideAt(G.w, ph), true, run ? G.h.take : null, b * mv, strideAt(G.h, ph), still ? rk : null, 1 - mv, still ? restT % R.getClip().duration : 0);
    }
    /* WHOSE MOMENT OF THE SAME REST: four of them rest on one take and three on another, and stood in it four tenths of a second apart: two aunties breathing as one. Each is somewhere else in it, by more than a breath */
    const RESTAT54 = { ryan: 0, jason: 3.4, lily: 0, rose: 3.9, ravi: 6.6, mala: 1.9, desmond: 0, benny: 2.9, meiling: 5.3 };
    const restSec = (P, t) => t + ((P && RESTAT54[P.name54]) || 0);
    /* HANDS THAT ARE SEEN, AND THE WEIGHT FROM ONE LEG TO THE OTHER (28 Dec 2026, a stranger who saw the opening's pictures: "two men with hands on hips have stumps, no hands. The worst fault"; "people stand like shop dummies"). Measured: Meshy's Hands_Pockets, the rest of Desmond, Uncle Benny and Mei Ling, has 77 to 99 parts in a hundred of each hand 10 to 15 cm inside
       the body: set for his eyes, from in front; from any other side the arm runs into the shirt and ends. Mala's hands were a third and a half in her dress. These five stand on their own two stands now (tools/manwalk.mjs, a stand on the body's own posture with the small life of its old rest: Stand_L on the left leg, Stand_R on the right), both arms hanging, both hands in sight; and about
       every eleven seconds one of them, never two in one moment, puts their weight on the other leg: [the first time, how long between]. Nobody shifts who is about to go or has just come (`busy`) */
    const TWOLEGS = { desmond: [4.1, 11.3], meiling: [7.6, 12.1], ravi: [9.7, 10.7], mala: [1.9, 13.3], benny: [5.9, 12.7] }, SHIFT = 1.2, STANDS = new Map();
    const onTwo = (P) => !!(P && TWOLEGS[P.name54] && P.acts && P.acts.Stand_L && P.acts.Stand_R);
    function legTimes(n, t0, t1, busy) { const W = TWOLEGS[n], L = []; if (!W) return L; for (let t = W[0]; t < t1; t += W[1]) if (t > t0 + 0.4 && !(busy && busy(t - 0.4, t + SHIFT + 0.4))) L.push(t); return L; }
    function legK(L, t) { let k = 0, on = 0; for (const c of L) { if (t <= c) break; const e = smo(c01((t - c) / SHIFT)); k = on ? 1 - e : e; on = 1 - on; } return k; }
    const legAt = (n, t) => { if (!TWOLEGS[n]) return 0; if (!STANDS.has(n)) STANDS.set(n, legTimes(n, 0, 200)); return legK(STANDS.get(n), t); };
    /* at rest at `restT` of it, `leg` how far over the weight is (0 the left, 1 the right); and as much of a third take as is asked (a talk) */
    function restF(P, restT, leg, tk = null, k = 0, t2 = 0) { const D = P.acts.Stand_R.getClip().duration; pose(P, 'Stand_L', restT, true, leg > 0.001 ? 'Stand_R' : null, leg * (1 - k), restT % D, tk, k, t2); }
    /* ================================================================ WHO STANDS WITH WHOM, AND WHO LOOKS AT WHOM, NOW THAT THE LENS STANDS ANYWHERE (masters/v32.0/parts/c_yhome.js; 28 Dec 2026, Chad's R291 and R295; the pictures: z_shots.js, their reasons: docs/V35.0-E5C4.md 7). Until today every
       picture of these films was his own eyes', and the nine stood for them as for a photograph: a row at one distance from one another, each square to him; whoever was not before him was hidden. A lens that goes round them sees a line-up. THEY ARE FRIENDS WHO HAVE JUST EATEN: twos and threes, an arm's length inside a pair,
       two metres from one to the next, half turned to each other, and they come round to him one after another when it falls on him. One set of marks a scene, for his eyes and every other lens: nobody jumps between two pictures. No line, second or sound moves; all of it is a pure function of the film's clock (v6.4) */
    /* A BODY THAT COMES ROUND (from, how long, to): farther than a neck and a chest go (RTURN), and so with a foot (the engine's feet step under a body that turns). His aunt, who has to turn from the old couple's joke to him, to "Brother", to Jason and back to him; the boy a little, out of manners; and (28 Dec 2026, MOVE: from behind them all nine backs stayed in one plane while
       nine heads went round) those who stand with their backs or sides to it at "Down the road only.": Desmond first, who does not like it, Uncle Benny, Mala; Desmond on to Jason to say so; and at "Brother is here what" the same three to him, chests and all */
    const RT_BASE = new WeakMap();
    function ringTurns(T) { if (!RT_BASE.has(T)) RT_BASE.set(T, {
      lily: [[T.ly54o1 - 2.1, 2.9, 135], [T.ry54o1 + 0.3, 1.9, 205], [T.ry54o1 + 1.3, 2.4, 292], [T.ly54o2 + 2.2, 2.4, 165], [T.js54o1 + 0.2, 2.9, 330], [T.js54o2 + 0.2, 2.8, 232], [T.js54o2 + 3.3, 2.4, 292], [T.js54o4 + 0.55, 1.9, 215], [T.zv54o3 + 1.6, 1.9, 200], [T.ds54o2 + 0.2, 2.0, 135]],
      ryan: [[T.ry54o1 - 0.75, 1.5, 222], [T.ry54o1 + 2.15, 2.0, 168]],
      desmond: [[T.js54o2 + 0.6, 1.9, 212], [T.ds54o1 - 0.6, 2.2, 302], [T.js54o4 + 0.2, 3.0, 184]] }); return RT_BASE.get(T); }
    function ringBase(n, t, T) { let ry = ringMark(n, t, T).ry; const L = T && ringTurns(T)[n]; if (L) for (const [a, d, to] of L) { if (t <= a) break; ry = lp(ry, rad54(to), rtEase(c01((t - a) / d))); } return ry; }
    /* ================================================================ A PHONE HELD UP (masters/v32.0/parts/c_yphone.js; 28 Dec 2026. Chad's R291, "all kinds of movie like angles and framing"; his R86, of the ten torches: "there are no torches in their hands"; four strangers who saw the fence in pictures: "shop dummies ... arms hanging, evenly spaced; nobody points, huddles or lifts a phone").
       ONE ARM OF A TAKE OVER WHATEVER THE REST OF A BODY DOES: Arm_Phone (tools/armtake.mjs, masters/v32.0/people/moves.sh), the right arm of Pong's telephone (episode 4: the game's already, R16) laid on eight of them, held about the second at which the hand stands at the shoulder; each bone of it between where it is and where the take has it, by `k`, and given back before anything poses that body
       again (v11.5: a bone a take does not write anew keeps what was laid on it). IN THE HAND A PHONE, upright at the palm: its light goes where they point it, a thin beam and a patch on what it meets; seen from before, a small hard light; its screen lies on the face of who holds it. No finger closes on it (R17, R20): it stands at the hand, as a thing he picks up may */
    const ARMWAS = new Map(), _ovQ = new THREE.Quaternion();
    function armsGiven() { for (const [b, q] of ARMWAS) b.quaternion.copy(q); ARMWAS.clear(); }
    function armOver(P, take, k, t) {
      const A = P && P.ready && P.acts && P.acts[take]; if (!A || !(k > 0.001)) return false; const C = A.getClip(), T = P.over54 || (P.over54 = {}), L = T[take] || (T[take] = C.tracks.map(r => ({ b: P.bone[r.name.replace(/\.quaternion$/, '')], f: r.createInterpolant() })).filter(q => q.b)), u = ((t % C.duration) + C.duration) % C.duration;
      for (const { b, f } of L) { const v = f.evaluate(u); if (!ARMWAS.has(b)) ARMWAS.set(b, b.quaternion.clone()); b.quaternion.slerp(_ovQ.set(v[0], v[1], v[2], v[3]), k); } P.group.updateWorldMatrix(true, true); return true;
    }
    /* each right hand's middle, the way its palm looks, both in the hand bone's own frame and measure (read off each body's skin), and how far before the palm the phone's middle is, metres */
    const PALM54 = { jason: [[-1.252, 12.039, 1.478], [-0.667, 0.049, -0.743], 0.033], meiling: [[1.139, 10.198, -1.020], [-0.675, 0.001, -0.738], 0.031], desmond: [[-0.445, 12.428, 0.140], [-0.694, -0.032, -0.719], 0.033], benny: [[-0.408, 11.228, 1.216], [-0.672, 0, -0.741], 0.036],
      rose: [[-2.102, 9.743, 2.744], [-0.768, 0.092, -0.634], 0.032], lily: [[-0.121, 9.726, 0.468], [-0.807, 0.055, -0.588], 0.031], ravi: [[-0.008, 0.122, -0.015], [-0.419, -0.283, -0.863], 0.034], mala: [[0.010, 0.112, 0], [-0.648, 0.020, 0.762], 0.026] };
    const PH54 = { made: false, of: {}, fell: null, lit: [], who: {} }, PHWHO54 = () => LINE.back.filter(n => n !== 'ryan'), _pB = new THREE.Vector3(), _pC = new THREE.Vector3(), _pM = new THREE.Matrix4(), _pQ = new THREE.Quaternion(), _pS = new THREE.Vector3(1, 1, 1), _pCol = new THREE.Color();
    const PHW = 0.0735, PHH = 0.152, PHD = 0.0085;
    function phonesUpMake() {
      if (PH54.made) return; PH54.made = true; const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
      /* (its back is +z: where its light looks; its screen -z. A rounded slab with a bevelled edge, the square of its lenses standing proud at the back) */
      const b = new THREE.ExtrudeGeometry(rr(PHW - 0.003, PHH - 0.003, 0.010), { depth: PHD - 0.003, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 5 }); b.translate(0, 0, -PHD / 2 + 0.0015);
      const cam = new THREE.ExtrudeGeometry(rr(0.027, 0.027, 0.006), { depth: 0.0015, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0006, bevelSegments: 1, curveSegments: 4 }); cam.translate(-PHW / 2 + 0.0205, PHH / 2 - 0.0205, PHD / 2 - 0.0002);
      const f = new THREE.ShapeGeometry(rr(PHW - 0.006, PHH - 0.006, 0.008), 5); f.rotateY(Math.PI); f.translate(0, 0, -PHD / 2 - 0.0003); { const p = f.attributes.position, u = f.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 - p.getX(i) / (PHW - 0.006), 0.5 + p.getY(i) / (PHH - 0.006)); }
      /* (what is on it: the camera, open on the dark, with nothing in it but a paler smear where the house is) */
      const [c, x] = wCanvas(72, 152); x.fillStyle = '#05070a'; x.fillRect(0, 0, 72, 152); { const g = x.createLinearGradient(0, 18, 0, 116); g.addColorStop(0, '#2a2f3a'); g.addColorStop(0.42, '#3a4350'); g.addColorStop(0.5, '#222a2a'); g.addColorStop(1, '#141a18'); x.fillStyle = g; x.fillRect(0, 18, 72, 98); } x.fillStyle = '#5b6674'; x.fillRect(23, 44, 26, 16); x.fillStyle = '#e8ecf2'; x.beginPath(); x.arc(36, 132, 8.5, 0, 7); x.fill(); x.strokeStyle = '#05070a'; x.lineWidth = 1.4; x.beginPath(); x.arc(36, 132, 6.8, 0, 7); x.stroke(); x.fillStyle = '#c9a04a'; x.fillRect(31, 8, 10, 3); x.fillStyle = '#9aa3b0'; x.fillRect(9, 8, 6, 3); x.fillRect(57, 8, 6, 3);
      const mb = new THREE.MeshBasicMaterial({ color: 0x20242b }), ms = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), color: 0xb9c4d6 }); mats.push(mb, ms); owned.push(b, cam, f);
      /* (each phone, its small hard light, its beam and its lens hang on whoever holds it, in the world's own measure: a picture that leaves somebody out of it leaves out what they hold) */
      const one = (nm) => { const g = new THREE.Group(); for (const [q, m] of [[b, mb], [cam, mb], [f, ms]]) { const o = new THREE.Mesh(q, m); o.frustumCulled = false; g.add(o); } g.matrixAutoUpdate = false; g.visible = false; g.name = nm; return g; };
      PHWHO54().forEach((n, i) => { const G = new THREE.Group(); G.matrixAutoUpdate = false; G.name = 'what ' + n + ' holds up'; if (cast[n] && cast[n].group) cast[n].group.add(G); else world.add(G); const ph = one('a phone held up'); G.add(ph);
        const m = new THREE.SpriteMaterial({ map: glowTex, color: 0xf6f8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); m.toneMapped = false; mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 7; sp.name = "a held phone's light, seen from before"; G.add(sp);
        /* (a torch is a small hard light to whoever it is turned toward, and nothing from behind: asked of the lens that takes this picture, as it takes it) */
        const F = { on: 0, z: new THREE.Vector3(0, 0, 1), a: new THREE.Vector3(0, 0, 1) }; sp.onBeforeRender = (r, sc, cam2) => { _pB.setFromMatrixPosition(cam2.matrixWorld).sub(sp.position); const d = _pB.length(), f2 = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(F.z), q = smo(c01((f2 - 0.10) / 0.75)) * F.on, h = Math.pow(Math.max(0, _pB.dot(F.a)), 90) * F.on; sp.scale.setScalar(0.001 + q * (0.045 + 0.0125 * d) + 0.10 * d * h); m.opacity = Math.min(1, 1.15 * Math.max(q, h)); sp.updateMatrixWorld(true); };
        PH54.of[n] = { i, G, ph, sp, F }; }); { const g = one('a phone that fell'); world.add(g); PH54.fell = g; }
      /* (what it lies on made brighter, as the phones' light on the path is: c_castlight.js) */
      const pic = blackPic54(64, 64, (u, v) => { const y = v * 2 - 1, a = Math.hypot(u, y); return Math.pow(Math.max(0, 1 - a), 1.15) * (0.82 + 0.18 * Math.cos(9 * a)); }), g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
      for (const add of [false, false, true]) { const q = new THREE.InstancedMesh(g, litMat54(pic, 0xffffff, add), 8); q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.setColorAt(0, _pCol.setRGB(0, 0, 0)); q.instanceColor.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.renderOrder = 3; q.count = 0; q.visible = false; q.name = "the held phones' light on the slope"; world.add(q); PH54.lit.push(q); }
    }
    /* laid, once everybody holds what they hold; `off` when a film ends */
    function phonesUpLay() {
      if (!PH54.made) return; let m = 0; const up = new THREE.Vector3(0, 1, 0);
      for (const n in PH54.of) { const O = PH54.of[n], w = PH54.who[n], P = cast[n]; O.ph.visible = !!(w && w.seen > 0.01); O.sp.visible = !!(w && w.on > 0.01); if (!w || !P) continue; O.G.matrix.copy(P.group.matrixWorld).invert(); O.G.matrixWorldNeedsUpdate = true; O.ph.matrix.copy(w.M); O.ph.matrixWorldNeedsUpdate = true;
        if (w.on > 0.01) { O.sp.position.copy(w.led).addScaledVector(w.z, 0.012); O.F.on = w.on; O.F.z.copy(w.z); }
        if (w.ground && w.on > 0.02) { const g = w.ground, near = Math.hypot(g[0] - w.led.x, g[1] - w.led.y, g[2] - w.led.z), wide = g[4] || 0.55 + 0.30 * near, e = w.on * (g[5] != null ? g[5] : 1) * (g[4] ? 1 : Math.min(1, 44 / (near * near))); _pQ.setFromUnitVectors(up, _pB.set(...g[3]).normalize()); _pM.compose(_pC.set(g[0], g[1], g[2]).addScaledVector(_pB, 0.10 + 0.004 * m), _pQ, _pS.set(wide, 1, wide * (g[4] ? 1 : 1.35))); for (const q of PH54.lit) q.setMatrixAt(m, _pM); for (const q of PH54.lit.slice(0, 2)) q.setColorAt(m, _pCol.setRGB(0.62 * e, 0.66 * e, 0.74 * e)); PH54.lit[2].setColorAt(m, _pCol.setRGB(0.020 * e, 0.023 * e, 0.029 * e)); m++; } }
      { const w = PH54.who.fallen; PH54.fell.visible = !!w; if (w) { PH54.fell.matrix.copy(w.M); PH54.fell.matrixWorldNeedsUpdate = true; } }
      for (const q of PH54.lit) { q.count = m; q.visible = m > 0; if (m) { q.instanceMatrix.needsUpdate = true; q.instanceColor.needsUpdate = true; } }
    }
    function phonesUpClear() { for (const n in PH54.who) { delete PH54.who[n]; if (cast[n]) { cast[n].phoneUp54 = null; cast[n].noPhone54 = false; } } }
    function phonesUpOff() { armsGiven(); phonesUpClear(); if (PH54.made) { for (const q of PH54.lit) { q.count = 0; q.visible = false; } for (const n in PH54.of) { const O = PH54.of[n]; O.ph.visible = O.sp.visible = false; } PH54.fell.visible = false; } }
    /* ================================================================ WHAT THEY DO WITH THEIR ARMS WHILE THEY STAND (masters/v32.0/parts/c_yways.js; 28 Dec 2026. Ten strangers of ten, of every wide picture of the supper: "shop-dummy bodies, arms out, fingers flat". Nobody who waits for a friend to finish a joke stands with both arms hanging).
       TWO WAYS EACH, laid on their own bodies (tools/armset.mjs, masters/v32.0/people/moves.sh): Fold, the arms folded; Elbow, one hand at the other elbow; Front, the hands together before the belly; Hip, one hand on the hip; Phone, a telephone looked at. The two arms alone, over whatever stand the rest of the body has: the feet, the weight, the breath stay as they are; no hand, wrist or finger is
       bent (R20, R35), each arm was laid by measure against the clothes it lies on. The hands come up in a second and a bit and are let go in a second, before their own line begins: then their own talking take has them. `WAY54`: each one's own way, where a film says nothing else */
    const WAYUP = 1.15, WAYDN = 0.95;
    /* n's rows from `from` to `to` ([from which second, to which it is held, the way, how]), let go while they speak themselves (`said`: the film's lines; their hands talk), not taken up again for less than two and a half seconds. how: 1 it is there with the cut, 2 it goes with the cut */
    function wayRows(n, said, T, from, to, way, how = 0) {
      const L = said.filter(k => T[k] != null && LINES[k] && WHO_KEY[LINES[k][0]] === n && !TALKNOT[k]).map(k => [T[k] - WAYDN - 0.05, T[k] + (SECS[k] || 2.5) + 0.3]).filter(q => q[1] > from && q[0] < to).sort((p, q) => p[0] - q[0]), R = []; let a = from;
      for (const [s, e] of L) { if (s - a > 2.5) R.push([a, s, way, a === from ? how & 1 : 0]); a = Math.max(a, e); } if (to - a > 2.5) R.push([a, to, way, (a === from ? how & 1 : 0) | (how & 2)]); return R;
    }
    const ARMS54W = {
      /* THE SUPPER. Jason laughs with his arms folded; while Auntie Lily tells him what one does not do at night he stands like a schoolboy, his hands together before him, till he has found his way out ("Auntie, Brother is here what."), and folds them again. Mei Ling holds her elbow, and after "Then you want to do what?" she folds them and waits for the answer. Desmond reads his telephone till somebody says
         "hospital", and after his three No's his arms are shut; he goes and stands in the middle with them shut. Ravi with a hand on his belt, his wife with a hand at her elbow; Auntie Lily's hands together wherever she does not talk with them, till the lens is near her. And the boy, whom the lens is near to all evening (a hand that floats at the edge of a face is read as a fault): from the one picture that has him whole his hands are together before him, and he lets go when he has said "Nothing, Auntie." */
      open: (T) => { const S = SAID.open, X = ringCross(T), at = (k, d) => (T[k] == null ? 1e9 : T[k] + d);
        return { jason: wayRows('jason', S, T, -9, at('ly54o3', 0.9), 'Fold').concat(wayRows('jason', S, T, at('ly54o3', 1.5), at('js54o4', 0), 'Front'), wayRows('jason', S, T, at('js54o4', 0), 1e6, 'Fold')),
          meiling: wayRows('meiling', S, T, 5.0, at('ml54o1', 0), 'Elbow').concat(wayRows('meiling', S, T, at('ml54o1', 0), 1e6, 'Fold')),
          desmond: wayRows('desmond', S, T, -9, at('ds54o1', -0.55), 'Phone').concat(wayRows('desmond', S, T, at('ds54o1', 0), at('ds54o2', -RMIDDLE.before - WAYDN), 'Fold'), [[at('ds54o2', 2.2), 1e6, 'Fold', 0]]),
          ravi: [[-9, 1e6, 'Hip', 0]], mala: [[-9, X, 'Elbow', 2], [X, 1e6, 'Front', 1]], lily: wayRows('lily', S, T, -9, at('ds54o2', -0.45), 'Front', 2), benny: [[X, 1e6, 'Hip', 1]], rose: [[X, 1e6, 'Front', 1]],
          ryan: [[at('zv54o3', -0.15), at('ry54o2', 0.9), 'Front', 1]] }; }
    };
    const WAYOF = new WeakMap(), PHR = { on: false, mat: null, was: new Map() };
    /* laid once the bodies stand as they will in the picture (their looks move only the neck): `film` a name of ARMS54W, T its clock, k an ending's letter */
    function waysLay(film, t, T, k = '') {
      let M = WAYOF.get(T); if (!M) WAYOF.set(T, M = {}); const W = M[film + k] || (M[film + k] = ARMS54W[film](T, k)); let held = false;
      for (const n in W) { const P = cast[n]; if (!P || !P.ready || !P.group || !P.group.visible) continue;
        for (const [a, b, way, how] of W[n]) { const u = (how & 1 ? (t >= a ? 1 : 0) : rtEase(c01((t - a) / WAYUP))) * (how & 2 ? (t < b ? 1 : 0) : 1 - rtEase(c01((t - b) / WAYDN))); if (u < 0.002 || !armOver(P, 'Wait_' + way, u, 0)) continue; if (way === 'Phone' && phoneRead(n, u)) held = true; } }
      if (held || PHR.on) { if (!held) phoneReadOff(); phonesUpLay(); } PHR.on = held;
    }
    /* A TELEPHONE LOOKED AT: it lies on the palm, its foot at the heel of the hand, its screen to the face; when the arm goes down it is put away (at the thigh, where a pocket is). [the palm's middle, the way it looks, how far before it the telephone lies]: a right hand's in PALM54, Ravi's left here */
    const PALML = { ravi: [[0.016, 0.132, -0.017], [0.345, -0.245, -0.906], 0.034] };
    function phoneRead(n, k) {
      const P = cast[n], H = PALML[n] || PALM54[n]; if (!P || !H || k < 0.2) return false; phonesUpMake(); const side = PALML[n] ? 'handL' : 'handR', re = PALML[n] ? /^(mixamorig:?)?LeftHand$/ : /^(mixamorig:?)?RightHand$/, b = P[side] || (() => { for (const q in P.bone) if (re.test(q)) return (P[side] = P.bone[q]); return null; })(), O = PH54.of[n]; if (!b || !O) return false;
      if (!PHR.mat) { const [c, x] = wCanvas(72, 152); x.fillStyle = '#e4e8ee'; x.fillRect(0, 0, 72, 152); x.fillStyle = '#35506a'; x.fillRect(0, 0, 72, 21); x.fillStyle = '#dfe8f2'; x.fillRect(8, 11, 34, 4); x.fillStyle = '#9fb1a4'; x.fillRect(6, 27, 60, 38); x.fillStyle = '#c9a77c'; x.fillRect(6, 49, 60, 16); x.fillStyle = '#6c7682'; for (const [y, w] of [[73, 52], [81, 58], [89, 41], [101, 56], [109, 49], [117, 58], [125, 27]]) x.fillRect(7, y, w, 3); x.fillStyle = '#3d7bbd'; x.fillRect(7, 136, 58, 11); PHR.mat = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), color: 0xa9b4c2 }); mats.push(PHR.mat); }
      const f = O.ph.children[2]; if (!PHR.was.has(f)) { PHR.was.set(f, f.material); f.material = PHR.mat; }
      const w0 = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld), h = new THREE.Vector3(...H[0]).applyMatrix4(b.matrixWorld), pn = new THREE.Vector3(...H[1]).transformDirection(b.matrixWorld), u = h.clone().sub(w0); u.addScaledVector(pn, -u.dot(pn)).normalize();
      const c = h.addScaledVector(u, 0.028).addScaledVector(pn, H[2] - 0.004), z = pn.clone().negate(), r = new THREE.Vector3().crossVectors(u, z).normalize();
      PH54.who[n] = { M: new THREE.Matrix4().makeBasis(r, u, z).setPosition(c), led: c.clone(), z, k, on: 0, c, ground: null, seen: 1 }; return true;
    }
    function phoneReadOff() { for (const [f, m] of PHR.was) f.material = m; PHR.was.clear(); for (const n in PH54.who) if (PH54.who[n].on === 0 && n !== 'fallen') delete PH54.who[n]; }
    function waysOff() { armsGiven(); if (PHR.on) { phoneReadOff(); PHR.on = false; phonesUpOff(); } }
