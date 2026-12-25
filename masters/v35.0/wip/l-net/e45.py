import sys
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
d=sys.argv[1]
ed(d+'/hsame.mjs',[
 (", p = await ctx.newPage(); p.setDefaultTimeout(240000); let errs = 0; p.on('pageerror', e => { errs++; log('PAGEERROR', e.message.slice(0, 300)); });\n","; let p, errs = 0;\n"),
 ("await hold(p, CH, log); await begin(p, CH); await start(p, log);\n","""/* (a card with too much on it takes a page's drawing away, and the game opens that page again by itself: begun again here, twice at the most) */
for (let k = 0; ; k++) { p = await ctx.newPage(); p.setDefaultTimeout(240000); p.on('pageerror', e => { errs++; log('PAGEERROR', e.message.slice(0, 300)); }); try { await hold(p, CH, log); await begin(p, CH); await start(p, log); break; } catch (e) { if (k > 1) throw e; log('the page broke off as it opened, begun again:', String(e.message).split('\\n')[0].slice(0, 160)); await p.close().catch(() => {}); } }
"""),
])
ed(d+'/sweep.mjs',[
 ("for (const key of KEYS) { const r = await Promise.race([one(key), new Promise(r => setTimeout(() => r({ key, view: VIEW, error: 'did not finish in 7 minutes' }), 420000))]);","for (const key of KEYS) { let r; for (let k = 0; k < 2 && (!r || r.error); k++) { if (r) say(key, VIEW, 'broke off, begun again:', r.error.split('\\n')[0].slice(0, 160)); r = await Promise.race([one(key), new Promise(r => setTimeout(() => r({ key, view: VIEW, error: 'did not finish in 7 minutes' }), 420000))]); }"),
])
print('ok')
