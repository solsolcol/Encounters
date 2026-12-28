import sys
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'
s=open(H+'see/unseen.mjs').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
for a,b in (("'../../testlib.mjs'","'../testlib.mjs'"),("'./still.mjs'","'../tools/gpu/still.mjs'"),("'../net/ways.mjs'","'../tools/net/ways.mjs'")): one(a,b)
one("mine = (cam) => cam === C && R.getRenderTarget() === null","mine = (cam) => (window.__anyT ? true : cam === C && R.getRenderTarget() === null)")
one("let was = -1, same = 0, past = 0; for (let i = 0; i < 400 * PROVE; i++) {",
 "if (process.env.AT) { for (const t of process.env.AT.split(',').map(Number)) { await p.evaluate(u => { window.__enc.cine.seek(u); window.__enc.cine.resume(); }, Math.max(0, t - 0.4)); await roll(24); const r = await p.evaluate(() => window.__prove()); console.log('AT', t, await p.evaluate(() => window.__enc.cine.t()), JSON.stringify(r).slice(0, 700)); await told(w + ' ' + t.toFixed(2), r); for (const f of (process.env.EVF || '').split(',').filter(Boolean)) console.log('EV', f, JSON.stringify(await p.evaluate(fs.readFileSync(f, 'utf8')).catch(e => 'ERR ' + e.message.slice(0, 600))).slice(0, 9000)); } continue; } let was = -1, same = 0, past = 0; for (let i = 0; i < 400 * PROVE; i++) {")
one("    const c = C.matrixWorld.elements; return 'the lens at '",
 "    if (!L.length) { draw((q) => had.has(q), false); const less = take(); for (const o of all) { if (had.has(o)) continue; draw((q) => q === o || had.has(q), false); const d = differ(take(), less); if (d.n) { const m = Array.isArray(o.material) ? o.material[0] : o.material; L.push([d.m, 'ALONE ' + path(o).slice(1).join(' > ').slice(-100) + ' (' + m.type.replace('Mesh', '').replace('Material', '') + ', by ' + d.m + ')']); } } }\n    const c = C.matrixWorld.elements; return 'the lens at '")
open('edgeq.mjs','w').write(s); print('ok')
