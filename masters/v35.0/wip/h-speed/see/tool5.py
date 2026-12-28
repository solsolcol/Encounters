import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a)); s=s.replace(a,b)
rep("    else { const at = await p.evaluate(([n, s]) => {","    else if (await state() !== 'play') { const st = await state(); for (let i = 0; i < 4; i++) { await roll(15); await told(w + ' (' + st + ') ' + i, await p.evaluate(() => window.__prove())); } }      // (a question, a card: the world as it stands behind it)\n    else { const at = await p.evaluate(([n, s]) => {")
open(p,'w',encoding='utf-8').write(s)
