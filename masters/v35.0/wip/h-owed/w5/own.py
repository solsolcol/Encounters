# 22 · the hundred-and-fourteenth seam: a chapter's lamps are its own (render.ownLamps); the finale declares it
rep('src/main.js',"let stage = (PEOPLE.clear(), CH.build(CHCTX));         // reassigned by rebuildStage(), below\n","""/* v34.0 (25 Dec 2026; R230: "What happened to the hotel room corridor lighting?"; the hundred-and-fourteenth seam) · A CHAPTER'S LAMPS ARE ITS OWN (`render: { ownLamps: true }`). Chapter 1 lays its burner's light on
   the scene itself and never took it back: an orange lamp sixteen metres wide burned in every chapter a player came to from the title, on the ceiling of the finale's ninth floor among others, and every check of ours opened
   its chapter by its address, where that lamp never stood. A chapter that declares this has no lamp at the scene's top but the engine's three and what its own world lays there: whatever another world left is taken out
   before this one is built, and laid back for the next that does not declare it, so that no chapter is changed by a chapter played before it. Absent: nothing is touched */
const LAMPS = { engine: new Set(scene.children.filter(o => o.isLight)), aside: [] };
function ownLamps(ch) {
  while (LAMPS.aside.length) scene.add(LAMPS.aside.shift());
  if (ch.render && ch.render.ownLamps) for (const o of scene.children.filter(o => o.isLight && !LAMPS.engine.has(o))) { scene.remove(o); LAMPS.aside.push(o); }
}
let stage = (PEOPLE.clear(), CH.build(CHCTX));         // reassigned by rebuildStage(), below
""")
rep('src/main.js',"  for (const im of instCull) if (!inScene(im)) instCull.delete(im);\n  stage = (PEOPLE.clear(), ch.build(CHCTX));\n","  for (const im of instCull) if (!inScene(im)) instCull.delete(im);\n  ownLamps(ch);                      // v34.0 (the 114th seam): and no lamp of another world's, where a chapter says its own are all\n  stage = (PEOPLE.clear(), ch.build(CHCTX));\n")
rep('src/main.js',"const lightMemKey = () => CH_KEY + (LOW ? ':low' : '');\n","const lightMemKey = () => CH_KEY + (LOW ? ':low' : '');\n/* (v34.0, the 114th seam: a chapter that says its lamps are its own keeps a list of its own on the device: the one from before was learnt with chapter 1's burner standing in it, and each count on it is the whole scene made again under the curtain, for a light that comes no more) */\nconst lightMemMine = () => lightMemKey() + (CH.render && CH.render.ownLamps ? ':own' : '');\n")
rep('src/main.js',"const l = all[lightMemKey()]; if (Array.isArray(l)) out.push(","const l = all[lightMemMine()]; if (Array.isArray(l)) out.push(")
rep('src/main.js',"    const list = Array.isArray(all[lightMemKey()]) ? all[lightMemKey()] : [];\n","    const list = Array.isArray(all[lightMemMine()]) ? all[lightMemMine()] : [];\n")
rep('src/main.js',"    all[lightMemKey()] = list.slice(-16);\n","    all[lightMemMine()] = list.slice(-16);\n")
rep('src/chapters/chtest.js',"    render: { phoneRatio: 1.9 },\n","    render: { phoneRatio: 1.9, ownLamps: true },      // (v34.0, the hundred-and-fourteenth seam: fixturetest K.ownLampsSeam)\n")
rep('masters/v33.0/parts/a_head.js',"far: 1700, noLight: true },   //","far: 1700, noLight: true, ownLamps: true },   //")
rep('src/chapters/e5/e5c5.js',"far: 1700, noLight: true },   //","far: 1700, noLight: true, ownLamps: true },   //")
rep('fixturetest.mjs',"""// and the world survives being swapped back to the real chapter, in place
out.swapsBack""","""/* v34.0 (25 Dec 2026, the hundred-and-fourteenth seam) · A CHAPTER'S LAMPS ARE ITS OWN (`render.ownLamps`): a lamp another chapter's world left at the scene's top is taken out before the world of a chapter that declares
   it is built, the engine's own three let be; the next chapter that does not declare it finds the lamp where it was left (absent: as it always was), the fixture without its word and chapter 1 alike */
const ownLampsProof = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.render, on = (L) => E.scene.children.includes(L), lamp = E.scene.children.find(o => o.isDirectionalLight), three = E.scene.children.filter(o => o.isLight && !o.isPointLight && !o.isSpotLight), R = {};
  const L = lamp.clone(); L.intensity = 0.001; E.scene.add(L); R.laid = on(L) && three.length === 3;
  E.rebuildStage(); R.taken = !on(L); R.engineKept = three.every(on);
  C.render = { phoneRatio: had.phoneRatio }; E.rebuildStage(); R.absentAsItWas = on(L) && three.every(on);
  C.render = had; E.rebuildStage(); R.takenAgain = !on(L);
  E.rebuildStage(window.__CHAPTERS__.ch1); R.backForAnother = on(L) && three.every(on); E.scene.remove(L);
  /* (and the light states a device learnt while that lamp still stood in the chapter are not made again for it) */
  const KEY = 'mz.encounters.lightsets', N = '2,9,0,0,1,0,0,0', was = localStorage.getItem(KEY);
  try { const all = JSON.parse(was || '{}'); for (const k of ['chtest', 'chtest:low']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); R.oldListPassed = !E.lightMem().includes(N); C.render = { phoneRatio: had.phoneRatio }; R.absentKeepsIts = E.lightMem().includes(N); } finally { C.render = had; if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); }
  return R;
}).catch(e => ({ threw: String(e && e.message || e) }));
K.ownLampsSeam = Object.values(ownLampsProof).every(v => v === true); if (!K.ownLampsSeam) console.log('own lamps proof parts:', JSON.stringify(ownLampsProof));

// and the world survives being swapped back to the real chapter, in place
out.swapsBack""")
rep('fixturetest.mjs',"for (const k of ['chtest', 'chtest:low']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); const off","for (const k of ['chtest', 'chtest:low', 'chtest:own', 'chtest:low:own']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); const off")
rep('docs/SEAMS.md',"| event kind `pick` | v33.0 (the ninety-first seam;","| `render.ownLamps` | v34.0 (25 Dec 2026; R230 of docs/V33.0-E5C5-PLAN.md: \"What happened to the hotel room corridor lighting?\"; the 114th seam): NO LAMP OF ANOTHER CHAPTER'S. Chapter 1 lays its burner's light on the scene itself and never took it back, so an orange lamp 16 m wide burned in every chapter begun from the title after it, on the ceiling of the finale's ninth floor among others; every check opened its chapter by its address (`?ch=`), where it never stood, and saw nothing. Declared (`render: { ownLamps: true }`), whatever lamp another world left at the scene's top is taken out before this chapter's is built (main.js `ownLamps`, from `rebuildStage`), the engine's three let be, and laid back for the next chapter that does not declare it, so the older chapters are to the pixel what they were. e5c5 declares it; fixturetest ownLampsSeam (declared, absent, and back for another) | — (whatever a chapter before it left burns on, as it always did) |\n| event kind `pick` | v33.0 (the ninety-first seam;")
