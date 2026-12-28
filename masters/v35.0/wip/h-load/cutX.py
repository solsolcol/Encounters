# cutX.py <tree> : THE GRAPHICS TAKEN AWAY AFTER THE TITLE'S WORK (after R): a phone does it to a page left behind another app. One work begun again, whole, not two beside one another
from cutlib import *
s=get('src/main.js')
s=rep(s,"    .then(() => { PICS.hold = false; return warmWorld([]); })\n","""    /* (v34.0, 25 Dec 2026: on the title, whose own work begins again with the graphics, and under a curtain that is up and does its own, nothing more here: two warms beside each other put the film's shots away half drawn, and the opening began with 170 of its 290 programs) */
    .then(() => { PICS.hold = false; if (OPT.titleWarm && (state === 'title' || curtainsUp > 0)) return; return warmWorld([]); })
""")
s=rep(s,"  if (loadPending > 0) { warm.calm = 0; return again(200); }\n  const items = curtainItems();\n","  if (loadPending > 0 || half.line.length || PICS.hold || PICS.waits > 0) { warm.calm = 0; return again(200); }      // (and the pictures being unpacked again, after a loss)\n  const items = curtainItems();\n")
s=rep(s,"    const settled = loadPending === 0 && extras;\n","    const settled = loadPending === 0 && !half.line.length && extras && !PICS.hold;      // (v34.0: and no picture is being unpacked again: the graphics lost on a title that had done its work, and START pressed at once)\n")
if 'let curtainsUp = 0;' not in s: s=rep(s,"function whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {\n  const t0 = performance.now();\n","let curtainsUp = 0;\nfunction whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {\n  const t0 = performance.now(); curtainsUp++;\n")
if '    curtainsUp--;' not in s: s=rep(s,"  const lift = () => {\n    /* v15.3: the film path keeps the word up","  const lift = () => {\n    curtainsUp--;\n    /* v15.3: the film path keeps the word up")
put('src/main.js',s); # the finale's own memory of what its mirrors' warm has made: the chip that remembered it is gone after a loss (three begins a new list of programs then), and play's set of 120 programs was never made again
for f in ('masters/v33.0/parts/b_world.js','src/chapters/e5/e5c5.js'):
    s=get(f)
    s=rep(s,"      const mwSeen = new Set(), mwT = tex(new THREE.WebGLRenderTarget(2, 2));\n","      const mwSeen = new Set(), mwT = tex(new THREE.WebGLRenderTarget(2, 2));\n      /* (v34.0, 25 Dec 2026) WHAT HAS BEEN MADE IS THE CHIP'S, AND GOES WITH IT: the graphics taken away and given back, three begins a new list of programs, and everything here is made again (it was not: 170 programs of 290, the rest on screen) */\n      let mwOf = null; const mwNew = (r) => { if (mwOf !== r.info.programs) { mwOf = r.info.programs; mwSeen.clear(); } };\n")
    s=rep(s,"        const [sig, rdy] = mwSig(sc), L = []; sc.updateMatrixWorld();","        mwNew(r); const [sig, rdy] = mwSig(sc), L = []; sc.updateMatrixWorld();")
    s=rep(s,"        const [sig, rdy] = mwSig(sc);\n        if (!mwSeen.has(sig + rdy)) {","        mwNew(r); const [sig, rdy] = mwSig(sc);\n        if (!mwSeen.has(sig + rdy)) {")
    put(f,s)
print('X laid')
