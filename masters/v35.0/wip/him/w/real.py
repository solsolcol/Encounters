p='/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/proof.mjs'; s=open(p,encoding='utf-8').read()
a=s.index("const D = E + '/dist'"); b=s.index("let bad = 0, errs = 0;")
s=s[:a]+"""const D = E + '/dist', a = fs.readdirSync(D + '/assets').find(f => f.startsWith(CH + '.') && f.endsWith('.js')), src = openDoor(fs.readFileSync(path.join(D, 'assets', a), 'utf8')), REAL = !!process.env.REAL; let b, p, URLs = 'http://localhost/';
if (REAL) { process.env.ENC_DIST = D; const { chromium } = await import('playwright'), T = await import(E + '/testlib.mjs'); URLs = T.PAGE; b = await chromium.launch(T.LAUNCH); const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); p = await c.newPage(); p.setDefaultTimeout(400000); await p.route('**/assets/' + CH + '.*.js', r => r.fulfill({ body: src, contentType: 'text/javascript' })); } else { b = await plainBrowser({ dist: D, ch: CH, phone: true, hooked: src }); p = await b.contexts()[0].newPage(); }
"""+s[b:]
s=s.replace("await p.goto('http://localhost/?ch=' + CH + '&opt=lightWarm:0,preroll:0', { waitUntil: 'commit' });","await p.goto(URLs + '?ch=' + CH + (REAL ? '' : '&opt=lightWarm:0,preroll:0'), { waitUntil: 'commit', timeout: 400000 });").replace("Plain Node, no card */","Plain Node; REAL=1 in a browser, where the pictures are drawn and he is really asked for */")
s=s.replace("await p.addInitScript(\"if (typeof window.createImageBitmap","if (!REAL) await p.addInitScript(\"if (typeof window.createImageBitmap")
open(p,'w',encoding='utf-8').write(s)
