# marks2.py <tree> : marks.py for the warm in slices (after T): the engine unminified, and what it is at written down as it goes
import sys,os
def wr(p,s): open(p+'.mk','w',encoding='utf-8').write(s); os.replace(p+'.mk',p)
T=sys.argv[1]; p=T+'/src/main.js'; s=open(p,encoding='utf-8').read()
def ed(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: raise SystemExit('MARK %r found %d times'%(a[:90],c))
    s=s.replace(a,b)
ed("class GLTFLoaderMO extends GLTFLoader {","window.__lp = []; const LP = (n, d) => { window.__lp.push([n, +performance.now().toFixed(1), d === undefined ? '' : d]); };\nclass GLTFLoaderMO extends GLTFLoader {")
ed("let stage = (PEOPLE.clear(), CH.build(CHCTX));","LP('build0'); let stage = (PEOPLE.clear(), CH.build(CHCTX)); LP('build1');")
ed("  stage = (PEOPLE.clear(), ch.build(CHCTX));","  LP('build0'); stage = (PEOPLE.clear(), ch.build(CHCTX)); LP('build1');")
ed("  prerollHold(); if (warm.run) warm.run.hurry = true;","  LP('enter'); prerollHold(); if (warm.run) warm.run.hurry = true;")
ed("  packWait.then(painted).then(() => {","  packWait.then(painted).then(() => { LP('packs');")
ed("  let packsIn = false;\n","  let packsIn = false; LP('gate');\n")
ed("      warming = true;\n","      warming = true; LP('warm0', loadSeq);\n")
ed("  const lift = () => {\n","  const lift = () => { LP('lift');\n")
ed("const warmAt = (R, k) => { if (k > R.k) R.k = k; };","const warmAt = (R, k) => { if (k > R.k) { if (Math.floor(k * 25) !== Math.floor(R.k * 25)) LP('w' + k.toFixed(2)); R.k = k; } };")
ed("        worldWord(false);          // v15.3: the word stays until the film is actually starting\n","        LP('film'); worldWord(false);          // v15.3: the word stays until the film is actually starting\n")
wr(p,s)
p=T+'/tools/build.mjs'; s=open(p,encoding='utf-8').read(); ed("'--bundle', '--minify', ","'--bundle', '--keep-names', "); wr(p,s); print('marks in')
