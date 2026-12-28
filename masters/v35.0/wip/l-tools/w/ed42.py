import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/see.mjs',[
 ("import { playFn, pageFn, byGame } from './chapter.mjs';","import { playFn, pageFn, byGame } from './chapter.mjs'; import { plainBrowser } from './plainpage.mjs';"),
 ("LEAN = process.env.LEAN; if","PLAIN = !!process.env.PLAIN, LEAN = PLAIN || process.env.LEAN; if"),
 ("ENC_DIST=<a build> [LEAN=<lightpanda>] [FRAME=phone]","ENC_DIST=<a build> [PLAIN=1 | LEAN=<lightpanda>] [FRAME=phone]"),
 ("F = await feed(DIST, a, openDoor(fs.readFileSync(process.env.CHFILE || path.join(DIST, 'assets', a), 'utf8')), CH); let b, q = null;","hooked = openDoor(fs.readFileSync(process.env.CHFILE || path.join(DIST, 'assets', a), 'utf8')), F = PLAIN ? { url: 'http://localhost/' } : await feed(DIST, a, hooked, CH); let b, q = null;"),
 ("if (LEAN) { const port","if (PLAIN) b = await plainBrowser({ dist: DIST, ch: CH, phone: PHONE, hooked }); else if (LEAN) { const port"),
 ("await T.addInitScript(fs.readFileSync(path.join(HERE, 'glstub.js'), 'utf8'));","if (!PLAIN) await T.addInitScript(fs.readFileSync(path.join(HERE, 'glstub.js'), 'utf8'));"),
])
