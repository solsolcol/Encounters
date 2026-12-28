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
        [O.ds54o1 - 0.1, O.ds54o1 + 4, { on: 'desmond', size: [0.27, 0.33], side: ['left', 12] }], // "No. No, no. After that hotel?"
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
# --- a judge's word on this chapter's pictures (25 Dec 2026): small steps of the lens
ed('c_yfilm.js', "      const ahead = P3(STATION.turn.line.s - 3, 0.2, 1.3);\n", '''      /* (v35.0: 21 degrees to the left of him, the old tree standing in the picture) */
      const treeAt = (() => { const a = 21 * Math.PI / 180, x = R.x - A.x, z = R.z - A.z; return [A.x + x * Math.cos(a) + z * Math.sin(a), 1.75, A.z - x * Math.sin(a) + z * Math.cos(a)]; })();
''')
ed('c_yfilm.js', '''        keyAt(0, 'ahead', eye, ahead, { cut: true, fp: 66, fd: 56 }),
        /* (half round, back down the path: on him a third of a second before he speaks. It was done in 0.3 s from the film's first frame) */
        keyAt(T.ry54t1 - 0.3, 'ryan', eye, rface, { fp: 56, fd: 46, turn: true }),
''', '''        /* (half round, back down the path. It was done in 0.3 s from the film's first frame; drawn out, it went past a tree trunk nobody should look at. It begins on the old tree itself now and comes the last of the way to him, who stands under it) */
        keyAt(0, 'tree', eye, treeAt, { cut: true, fp: 66, fd: 56 }),
        keyAt(1.5, 'ryan', eye, rface, { fp: 58, fd: 48, turn: true }),
''')
ed('c_ymorning.js', "      const doorClose = [HX - 3.8, EYE, -0.55];\n", '''      /* (v35.0: in B there are three of them: a hand's breadth further to the left, or Auntie Rose stands behind Auntie Lily's hair) */
      const doorClose = [k === 'B' ? HX - 4.02 : HX - 3.8, EYE, k === 'B' ? -0.5 : -0.55];
      /* (v35.0: where the lens ends as they come in. A phone's narrow frame was aimed at Ryan's place and cut Auntie Lily at its side; aimed between the two it holds both. In B Auntie Rose comes in as well, right up to where the lens stood: it backs before them into the room, and a desktop's frame has all three. In D five come in: a desktop's lens ends a foot further to the left, or the last of them, in green, is half a face at its side) */
      const inEye = k === 'B' ? [HX - 3.45, EYE, 0.35] : doorClose, inTwo = () => (camera.aspect < 1 ? (k === 'B' ? [HX - 3.27, 1.36, -1.75] : [HX - 3.34, 1.36, -1.66]) : k === 'B' ? [HX - 3.5, 1.36, -1.6] : k === 'D' ? [HX - 3.525, 1.35, -1.6] : [HX - 3.2, 1.35, -1.6]);
''')
ed('c_ymorning.js', "keys.push(keyAt(inAt + 5.4, 'door', doorClose, [HX - 3.23, 1.36, -1.6], { fp: 55, fd: 45 }));", "keys.push(keyAt(inAt + 5.4, 'door', inEye, inTwo, { fp: 59, fd: 45 }));")
ed('c_ymorning.js', "      keys.push(keyAt(T.altar - 0.01, 'door', doorClose, long ? [HX - 3.2, 1.35, -1.6] : headOfN('ryan', 0.02), { fp: 56, fd: 46 }));\n", "      const twoAt = k === 'A' ? T.ry54A3 + 1.45 : k === 'D' ? T.zv54D5 + 3.4 : null; if (camera.aspect < 1 && twoAt && twoAt < T.altar - 1) keys.push(keyAt(twoAt, 'door', inEye, inTwo, { fp: 62, fd: 45 }));      // (on a phone the lens is there as they are: in A it is on Ryan's face as he speaks, and opens from him to the two of them)\n      keys.push(keyAt(T.altar - 0.01, 'door', inEye, long ? inTwo : headOfN('ryan', 0.02), { fp: !long ? 56 : k === 'A' || k === 'D' ? 62 : 60, fd: 46 }));\n")
ed_ = ed
def ed(f, a, b):      # (PLAN-B's mend of the same straight edge, 'PAST = 14', does this work: these three then stay out)
    if 'PAST = 14' in open(D + 'c_ymorning.js', encoding='utf-8').read(): return
    ed_(f, a, b)
ed('c_ymorning.js', "        for (let i = 0; i <= N; i++) { const th = A - 2 * A * i / N, x = C[0] + R * Math.sin(th),", "        /* (v35.0: every shot on his balcony looks along it, to the left of the glass, and the picture ended there in the middle of the sky, a straight edge beside his head: the wall it is on is turned that way by 14 degrees, and its two ends go into the haze) */\n        const TO = 14 * Math.PI / 180, ends = new Float32Array((N + 1) * 8);\n        for (let i = 0; i <= N; i++) { const th = A - 2 * A * i / N - TO, x = C[0] + R * Math.sin(th),")
ed('c_ymorning.js', "pos.set([x, top, z, x, bot, z], i * 6);", "pos.set([x, top, z, x, bot, z], i * 6); { const a = smo(c01(Math.min(i, N - i) / 2)); ends.set([1, 1, 1, a, 1, 1, 1, a], i * 8); }")
ed('c_ymorning.js', "geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);\n        const m = new THREE.MeshBasicMaterial({ color: 0xf2f2f2,", "geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.BufferAttribute(ends, 4)); geo.setIndex(idx);\n        const m = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, vertexColors: true,")
ed = ed_
print('mine laid')
