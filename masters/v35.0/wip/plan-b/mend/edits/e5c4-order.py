KEY = 'e5c4'
# (both are copied lines, so each is a row of masters/v32.0/assemble.py's EDITS: mend.py lays it on the assembled text)
E = [
('@edits', "    let parsePend = 0;", "    let turnPr = Promise.resolve(), turnAt = 0, landAt = 0, stallPr = null;      // (v35.0: whose turn it is to join the world: parseOnce)\n    let parsePend = 0;"),
('@edits', "      const pr = parsedGlb.get(key); parsePend++;\n      pr.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });\n      return pr;",
"""      /* (v35.0) IN THE ORDER THEY WERE ASKED FOR, WHICHEVER FILE LANDS FIRST. What a landed model joins the world with (its number, by which the renderer lays two see-through things that stand equally far, and two faces of one place) came from the order the files happened to arrive in, so the same moment of the
         same build was not the same picture twice (H-SPEED, 24 Dec 2026), and no change of this road could be laid beside what it was. The files are fetched and unpacked side by side as before; each is handed on when all asked for before it have been, all of it under the curtain, with a breath for the
         page whenever a hundredth of a second has been used. A file that never comes holds nobody up: half a minute with nothing landing, and all that wait go on */
      const pr = parsedGlb.get(key), seen = () => { landAt = performance.now(); }; pr.then(seen, seen); parsePend++;
      if (!stallPr) { landAt = performance.now(); stallPr = new Promise(r => { const w = setInterval(() => { if (!alive || performance.now() - landAt > 30000) { clearInterval(w); r(); } }, 3000); }); }
      const mine = Promise.race([turnPr, stallPr]).then(() => pr);
      turnPr = mine.then(() => { const n = performance.now(); if (n - turnAt < 10) return; return new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { turnAt = performance.now(); r(); }; c.port2.postMessage(0); }); }, () => {});
      mine.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });
      return mine;"""),
]
