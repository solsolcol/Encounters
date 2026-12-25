# mine.py <parts dir>: my two places in episode 5 chapter 4's parts: the declaration (z_tail.js) and the stage's two words (d_play.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a)); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c4 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C4.md 2): the engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it). Laid on the lens only while a picture is drawn: every shot, turn, line and second of these films is as it was. A little of it at the table, more at the fence, NONE while Ryan stands on the path with his back to us (that picture is
     frightening because it is still), the most after it; then each answer its own: the walk that is right is the steadiest, the torches the least steady, and the mornings are calm. Small where he walks (his own steps are in those shots already).
     The four close pictures of the opening lie over his long shot, which goes on underneath (R112's turning heads and all): whoever says what matters has a face. They stand on the clock's own marks, so a line said again moves its picture with it */
  const LIFE54 = (() => {
    const night = { name: 'night', k: 0.5 }, N = (hand) => ({ hand, float: 1, focus: true, place: 9, look: night }), day = { hand: 0.8, look: 'film' }, O = OP54, E = END54;
    return {
      intro: { hand: 1, float: 1, focus: true, look: { name: 'night', k: 0.4 }, cut: [
        [O.ry54o1 - 0.1, O.ry54o1 + 2.95, { on: 'ryan', size: [0.28, 0.34] }],                    // "Enough, Auntie. Very full.": the first we see of the boy
        [O.ds54o1 - 0.1, O.ds54o1 + 4, { on: 'desmond', size: [0.27, 0.33], side: ['left', -28] }], // "No. No, no. After that hotel?"
        [O.ly54o3 + 1.7, O.ly54o3 + 6.3, { on: 'lily', size: [0.27, 0.33] }],                     // "don't anyhow point, don't anyhow say"
        [O.ly54o4 + 0.5, O.ly54o4 + 3.2, { on: 'ryan', size: [0.3, 0.36], side: 'left' }]         // "What are you looking at?" (over before his eyes go to the road)
      ] },
      fence: N(1.1),
      turn: { hand: 1.5, focus: true, look: night, still: [[-1, TN54.above - 0.02]] },
      endA: Object.assign(N(1.1), { at: [[3, { hand: 0.5 }], [9, {}], [E.A.morning, day]] }),
      endB: Object.assign(N(1.2), { at: [[1.4, { hand: 0.5 }], [8, {}], [E.B.morning, day]] }),
      endC: Object.assign(N(1.3), { at: [[0, { hand: 0.5 }], [5.6, {}], [E.C.morning, day]] }),
      endD: Object.assign(N(1.4), { at: [[21, { hand: 0.6 }], [30, {}], [E.D.morning, day]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c4 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { fence: filmFence, turn: filmTurn },\n", "    films: { fence: filmFence, turn: filmTurn },\n    filmLife: LIFE54,\n")
ed('d_play.js', "      films: FILMSAPI,\n", '''      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam: the close pictures laid over the opening, z_tail.js LIFE54) whom such a picture is of; and as each is drawn, everybody's body is chosen by ITS lens (v26.5: the full one near it) */
      filmHead: (n) => (cast[n] ? cast[n].group : null),
      filmCut: (() => { const v = new THREE.Vector3(), out = [], seen = new Set(); return (n, how) => { if (how === 'on') seen.clear(); if (how !== 'draw') return; lodTick();
        /* (through so long a lens everybody within six metres reads as near: only whoever stands in that picture is given a full body, and keeps it while it lasts; the others keep the one they have) */
        const th = Math.tan((camera.fov || 72) * Math.PI / 360), tw = th * camera.aspect; out.length = 0;
        for (const P of people) { if (!P.ready || P.driver || P.force != null || !P.group.visible || seen.has(P)) continue; const g = P.group.position, d = -v.set(g.x, g.y + 1.2, g.z).applyMatrix4(camera.matrixWorldInverse).z; if (d > 0.3 && Math.abs(v.x) < d * tw + 0.35) { seen.add(P); continue; } P.force = Math.max(1, P.lvNow); out.push(P); }
        peopleLevels(); for (const P of out) P.force = null; }; })(),
''')
print('mine laid')
