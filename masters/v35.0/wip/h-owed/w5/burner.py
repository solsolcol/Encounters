rep('src/chapters/ch1.js',"  scene.add(fireLight);\n","  scene.add(fireLight); owned.push(fireLight);   // (25 Dec 2026: never given back until then: it went on burning, sixteen metres wide, in every chapter begun from the title after this one's world)\n")
# the net: a chapter takes its lights with it (leaktest)
rep('leaktest.mjs',"  if (!log.hasRebuild) return log;\n","""  if (!log.hasRebuild) return log;
  /* (25 Dec 2026) A CHAPTER TAKES ITS LIGHTS WITH IT. Chapter 1's burner was never given back: an orange light sixteen metres wide burned in every chapter begun from the title, on the ceiling
     of the finale's corridor among others, and each check opened its chapter by its address, where it never stood. The lamps at the scene's own top, counted on the booted chapter now and
     again when every chapter has been built and left and that one stands again: the same number */
  const lamps = () => e.scene.children.filter(o => o.isLight).length;
  log.lampsBoot = lamps();
""")
rep('leaktest.mjs',"  log.stillPlayable = e.getState() !== 'error';\n","  log.stillPlayable = e.getState() !== 'error';\n  log.lampsEnd = lamps(); log.lampsFlat = log.lampsEnd === log.lampsBoot;\n")
rep('leaktest.mjs',"'worldRebuilt', 'pileAlive', 'blockersAlive', 'stillPlayable'];","'worldRebuilt', 'pileAlive', 'blockersAlive', 'stillPlayable', 'lampsFlat'];")
