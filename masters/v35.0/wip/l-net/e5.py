import sys
D=sys.argv[1]
def edit(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit(D+'hsame.mjs',[
("document.getElementById('startBtn').click(); }); await p.waitForFunction(() => ['cine', 'play'].includes(window.__enc.getState()), null, { timeout: 900000, polling: 100 }); await p.waitForFunction(() => !window.__enc.loads().pending, null, { timeout: 900000, polling: 100 }); await p.waitForTimeout(600); await p.evaluate(() => window.__gate(1e6)); log(","window.__gate(1e6); document.getElementById('startBtn').click(); });\n/* (its clock is this file's from the press on Start: nothing has run on by itself, for longer in one run than in another, when the first picture is taken; and the two bars stand where they stand at once, not eased by the page) */\nawait p.addStyleTag({ content: '#barTop, #barBot, #cineFade { transition: none !important; animation: none !important }' }); for (let i = 0; i < 9000 && !['cine', 'play'].includes(await p.evaluate(() => window.__enc.getState())); i++) { await p.evaluate(() => window.__roll(4)); await p.waitForTimeout(60); } log("),
("return { pic, bones: btoa(z),","const H = innerHeight, bar = (id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return r && r.height > 0 ? [Math.max(0, r.top / H), Math.min(1, r.bottom / H)] : [0, 0]; }, bars = document.body.classList.contains('cine') ? [bar('barTop')[1], bar('barBot')[1] > 0 ? bar('barBot')[0] : 1] : [0, 1]; return { bars, pic, bones: btoa(z),")])
s=open(D+'hsame.mjs',encoding='utf-8').read(); assert s.count("cam: s.cam, calls: s.calls,")==2; s=s.replace("cam: s.cam, calls: s.calls,","cam: s.cam, bars: s.bars, calls: s.calls,"); open(D+'hsame.mjs','w',encoding='utf-8').write(s)
edit(D+'hsame.py',[
("    d=np.abs(a.astype(np.int16)-b.astype(np.int16)).max(2); q=d>LEVEL;","    d=np.abs(a.astype(np.int16)-b.astype(np.int16)).max(2); u=[m[n].get('bars') for m in (ma,mb) if n in m]\n    if len(u)==2 and all(u): h=d.shape[0]; d[:int(h*min(x[0] for x in u))]=0; d[int(np.ceil(h*max(x[1] for x in u))):]=0      # (what lies under the film's two black bars is never seen, and the game does not always draw it)\n    q=d>LEVEL;")])
print('ok')
