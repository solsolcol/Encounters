# mends.py <folder that holds parts/> : THE LAST LOOK'S SEVEN (DESK A, 25 Dec 2026, MAIN's yes): 2, 4, 5, 6, 7, 8, 9 of the first ten
import sys
P = sys.argv[1] + '/parts/'
def ed(f, pairs):
    s = open(P + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(P + f, 'w', encoding='utf-8').write(s)
ed('c_yfilm.js', [
 # 2 · A and B: no bed between their two voices
 ("/* the wall between the two new rooms, over the bed: nothing in it */", "/* the wall between the two new rooms, and the glass that hangs on it, whole in its frame: still, and only he in it, listening to her. (25 Dec 2026, the last look at the whole of it: it was the wall over the bed, and an empty double bed filled the picture while her voice asked about breakfast; and from the other side the glass showed only the city, and read as a window) */"),
 ("shot(T.ch55a7 - 0.15, T.zv55a6 - 0.15, 'wall12', E12(3.7, 1.40, 3.55), WALL12, [46, 35], E12(3.7, 1.38, 3.2), WALL12, [43, 32.5], { focus: false });",
  "shot(T.ch55a7 - 0.15, T.zv55a6 - 0.15, 'wall12', E12(6.52, 1.46, 2.56), WALL12D, [52, 37], E12(6.49, 1.46, 2.42), WALL12D, [51, 36], { focus: false, p: [null, WALL12, null, WALL12] });"),
 ("shot(T.ch55b6 - 0.15, T.ch55b6 + 5.4, 'wall12', E12(3.7, 1.40, 3.62), WALL12, [48, 36], E12(3.7, 1.36, 3.05), WALL12, [42, 31.5], { focus: false });",
  "shot(T.ch55b6 - 0.15, T.ch55b6 + 5.4, 'wall12', E12(6.52, 1.46, 2.56), WALL12D, [52, 37], E12(6.48, 1.46, 2.38), WALL12D, [51, 36], { focus: false, p: [null, WALL12, null, WALL12] });"),
 ("WALL12 = E12(3.6, 1.28, 0.0);", "WALL12 = E12(5.85, 1.49, 0.0), WALL12D = E12(6.42, 1.55, 0.0);      // (a phone's aim: the glass; a desktop's: the glass and the night beside it, the bed's lamp out of it)"),
 # 4 · the mirror's second bang: the two of them parted by a hand's breadth of wall
 ("heldF(T.b2 - 0.04, T.b3 - 0.04, 'start', E6(6.45, 1.36, 0.92), E6(5.32, 1.36, 1.46), [65, 45], { focus: false, eyes: ['cheryl', 'zavier'], lift: 0.8 }),",
  "heldF(T.b2 - 0.04, T.b3 - 0.04, 'start', E6(6.55, 1.38, 0.45), E6(5.41, 1.36, 1.41), [60, 41], { focus: false, eyes: ['cheryl', 'zavier'], lift: 0.8 }),      // (from beside the glass: from the window they stood on one line, her front over his arm, and read as pressed together a metre apart)"),
 ("[T.zv55d1 + 2.4, 'glass'], [T.zv55d1 + 3.8, 'ch']", "[T.zv55d1 + 0.8, 'glass'], [T.zv55d1 + 2.2, 'ch']"),
 # D, a phone: he against the plain wall, not the bed's head
 ("{ pe: [s[0] > 0.27 ? E6(5.39, 1.58, 2.34) : E6(5.22, 1.55, 2.92)], side: [s[0] > 0.27 ? 0.05 : 0.11, null] }),",
  "k === 'D' ? { pe: [s[0] > 0.27 ? E6(5.92, 1.56, 1.66) : E6(6.35, 1.56, 1.68)], side: [s[0] > 0.27 ? -0.06 : -0.12, null] } : { pe: [s[0] > 0.27 ? E6(5.39, 1.58, 2.34) : E6(5.22, 1.55, 2.92)], side: [s[0] > 0.27 ? 0.05 : 0.11, null] }),"),
 ("{ pe: [E6(4.16, 1.58, 1.98)], side: [-0.06, null] });", "k === 'D' ? { pe: [E6(5.16, 1.56, 1.24)], side: [-0.10, null], high: [0.345, null] } : { pe: [E6(4.16, 1.58, 1.98)], side: [-0.06, null] });"),
 ("two6(0, T.zv55d0 + 2.0); his6(T.zv55d0 + 2.0, T.ch55d1 - 0.15, [0.24, 0.35]);", "two6(0, T.zv55d0 + 2.0); his6(T.zv55d0 + 2.0, T.ch55d1 - 0.15, [0.27, 0.35]);"),
 # the knock: "Were you knocking on my door?": she looks along to it, he after her
 ("const LKH = [[-9, 'zv'], [T.ch55k7 + 2.3, 'hall'],", "const LKH = [[-9, 'zv'], [T.ch55k1 + 2.05, 'door6'], [T.ch55k1 + 3.35, 'zv'], [T.ch55k7 + 2.3, 'hall'],"),
 ("const LKZ = [[-9, 'ch'], [T.ch55k7 + 5.0, 'lift'],", "const LKZ = [[-9, 'ch'], [T.ch55k1 + 2.5, 'door6'], [T.ch55k1 + 3.35, 'ch'], [T.ch55k7 + 5.0, 'lift'],"),
 # 6 · A, 1203: one slow push as he answers, not two pictures of him from one place
 ("""          sees(m0, T.zv55a5 - 0.15, 'him12', 'zavier', E12(6.43, 1.56, 1.43), [0.26, 0.36], null, { side: [-0.08, null] });
          sees(T.zv55a5 - 0.15, T.ch55a7 - 0.15, 'him12', 'zavier', E12(6.38, 1.56, 1.46), [0.31, 0.42], null, { side: [-0.08, null] });""",
  """          sees(m0, T.ch55a7 - 0.15, 'him12', 'zavier', E12(6.43, 1.56, 1.43), [0.26, 0.36], { on: [T.zv55a5 - 0.4, T.zv55a5 + 2.4], s: [0.31, 0.42], e: E12(6.38, 1.56, 1.46) }, { side: [-0.08, null] });"""),
 # 8 · the opening, a phone: her face for the question itself
 ("SH(T.doors, T.zv55o4 - 0.18, 'toHer', [FL9.x - 0.56, 1.52, dz + 1.75],", "SH(T.doors, isNarrow() ? T.ch55o6 + 2.32 : T.zv55o4 - 0.18, 'toHer', [FL9.x - 0.56, 1.52, dz + 1.75],"),
 ("        SH(T.zv55o4 - 0.18, T.ch55o10 - 0.18, 'toHim', [FL9.x + 0.74, 1.52, dz6 - 1.28],", "        ...(isNarrow() ? [faceF(T.ch55o6 + 2.32, T.zv55o4 - 0.18, 'her', 'cheryl', [FL9.x - 0.62, 1.50, dz6 + 2.5], [0.26, 0.28], { on: [T.ch55o6 + 2.9, T.ch55o6 + 5.2], s: [0.30, 0.32] })] : []),      // (a phone: she asked for six seconds a fingernail high, his rucksack a third of the picture: the question is her face's)\n        SH(T.zv55o4 - 0.18, T.ch55o10 - 0.18, 'toHim', [FL9.x + 0.74, 1.52, dz6 - 1.28],"),
 # 9 · D: "Here, take my key card.": the card, a second, on the table by the lamp
 ("his6(T.zv55d1 - 0.15, a2 - 0.15, [0.30, 0.41]);", "his6(T.zv55d1 - 0.15, T.zv55d1 + 2.35, [0.30, 0.41]); shot(T.zv55d1 + 2.35, T.zv55d1 + 4.15, 'card', E6(4.722, 1.03, 0.884), E6(4.991, 0.563, 0.387), [28.5, 15.5], E6(4.733, 1.01, 0.858), E6(4.991, 0.563, 0.387), [27.5, 15.1], { focus: false, p: [null, E6(4.945, 0.563, 0.367), null, E6(4.945, 0.563, 0.367)] }); his6(T.zv55d1 + 4.15, a2 - 0.15, [0.30, 0.41]);      // (his card is spoken of: it is seen, where he laid it, and nobody's hand is; from where he stands, on the table's side away from the bed, the lamp's foot out of it)"),
 ("        if (DM2.length && t >= T.dm2 && t < T.a6 - 0.9) {", "        if (k === 'D' && WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(t >= T.zv55d1 + 2.30 && t < T.zv55d1 + 4.20);\n        if (DM2.length && t >= T.dm2 && t < T.a6 - 0.9) {"),
])
ed('c_yfilm.js', [
 ("if (P) { P.faceGaze = null; P.force = null; } });\n    }\n\n    /* ================================================================ (R33, the AAA pass's F4) THE SEASON'S CLOSE", "if (P) { P.faceGaze = null; P.force = null; } if (WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); });\n    }\n\n    /* ================================================================ (R33, the AAA pass's F4) THE SEASON'S CLOSE"),
])
ed('c_cast.js', [
 ("function worldReset() { worldAt = null; worldRest();", "function worldReset() { worldAt = null; if (WORLD.keyCardsOn) { WORLD.keyCardsOn(false); if (WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); } worldRest();"),
])
ed('b_world.js', [
 # 9 · the lamp's foot, seen from a forearm off: round
 ("lathe(mBrass, [[0.06, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.32], [0.0, 0.32]], X(ne), 0.56, Z(0.22), 14);", "lathe(mBrass, [[0.06, 0], [0.06, 0.016], [0.056, 0.02], [0.012, 0.03], [0.012, 0.32], [0.0, 0.32]], X(ne), 0.56, Z(0.22), 40);"),
 # 7 · the desk's black box is the key cards' encoder: a card stands in its slot, its small light is on
 ("rbox(mSteelDark, DESK.x0 + 0.3, DESK.top + 0.07, LOB.z - 3.6, 0.16, 0.06, 0.1, 0.01); }",
  "rbox(mSteelDark, DESK.x0 + 0.3, DESK.top + 0.07, LOB.z - 3.6, 0.16, 0.06, 0.1, 0.01);\n      rbox(mWhite, DESK.x0 + 0.285, DESK.top + 0.122, LOB.z - 3.6, 0.054, 0.048, 0.0014, 0.0005); rbox(mLedIdle, DESK.x0 + 0.36, DESK.top + 0.1004, LOB.z - 3.572, 0.012, 0.0016, 0.012, 0.0005); }      // (a card standing in its slot, its light on: with neither it was a black block at the foot of every picture of the clerk)"),
 ("    const keyCardsOn = (his, hers = his) => { keyCards.visible = !!(his || hers); keyCards.children[0].visible = !!his; keyCards.children[1].visible = !!hers; };",
  "    const keyCardsOn = (his, hers = his) => { keyCards.visible = !!(his || hers); keyCards.children[0].visible = !!his; keyCards.children[1].visible = !!hers; };\n    /* (25 Dec 2026, ending D: \"Here, take my key card.\") HIS CARD ON HER BEDSIDE TABLE for the second it is spoken of, in the lamp's own light: the desk's own, laid down there */\n    { let g = null; keyCardsOn.room = (on) => { const R = ROOMS.r916; if (!g) { if (!on || !R || !R.bedG || !R.bedG.parent) return; g = keyCards.children[0].clone(); g.name = 'his key card on her bedside table'; g.visible = true; for (const c of g.children) c.visible = true;\n      g.matrixAutoUpdate = true; g.position.set(R.X(4.945), 0.5635, R.Z(0.367)); g.rotation.set(0, -Math.sign(R.Z(1) - R.Z(0)) * Math.PI / 2 + 0.31, 0); R.bedG.parent.add(g); g.updateMatrix(); g.updateMatrixWorld(true); } g.visible = !!on; }; }"),
])
print('laid: the last look, the six the judge kept and his three small things')
