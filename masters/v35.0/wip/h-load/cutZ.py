# cutZ.py <tree> : the new declaration proved by the fixture, and written up in docs/SEAMS.md
from cutlib import *
s=get('fixturetest.mjs')
a="if (!(K.prerollOn && K.prerollPutBack && K.prerollAbsent && K.prerollAllPutBack)) console.log('preroll',"
s=rep(s,a,"""/* v34.0 (24 Dec 2026) · A PLAY DRAWN WITH NO LIGHT AT ALL (`render.noLight`) — a device that remembers a state of no light asks for it where a chapter says nothing, as it always did; a chapter that says its play is drawn with none has it asked for ahead
   by name, and passes the memory's over. And the asking ahead itself (THE PROGRAMS ASKED FOR AHEAD): programs were asked for before the curtain wanted them, and not one stand-in is left waiting */
K.noLightSeam = await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest, KEY = 'mz.encounters.lightsets', N = '0,0,0,0,0,0,0,0', was = localStorage.getItem(KEY);
  try { const all = JSON.parse(was || '{}'); for (const k of ['chtest', 'chtest:low']) all[k] = [...(all[k] || []), N]; localStorage.setItem(KEY, JSON.stringify(all)); const off = E.lightMem().includes(N); C.render.noLight = true; const on = E.lightMem().includes(N); delete C.render.noLight; return off && !on && E.lightMem().includes(N); }
  finally { if (was === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, was); } }).catch(() => false);
K.askedAhead = await p.evaluate(() => { const a = window.__enc.ahead(); return a.asked > 0 && a.left === 0; }).catch(() => false);
/* (and the graphics lost on the title and given back: asked for again, from the first) */
{ const q = await b.newPage({ viewport: { width: 900, height: 600 } }); try { await q.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' }); const all = () => q.waitForFunction(() => { const a = window.__enc && window.__enc.ahead(); return a && a.asked > 0 && a.left === 0 && window.__enc.loads().pending === 0; }, null, { timeout: 120000, polling: 100 }); await all(); await q.waitForTimeout(600);
    const n = await q.evaluate(() => { const E = window.__enc, x = E.renderer.getContext().getExtension('WEBGL_lose_context'); window.__lost = x; const n = E.ahead().asked; x.loseContext(); return n; }); await q.waitForTimeout(300); const gone = await q.evaluate(() => window.__enc.ahead().left); await q.evaluate(() => window.__lost.restoreContext());
    K.askedAgain = gone === 0 && await q.waitForFunction((n) => { const a = window.__enc.ahead(); return a.asked > n && a.left === 0 && window.__enc.renderer.info.programs.length > 0; }, n, { timeout: 60000, polling: 100 }).then(() => true, () => false); } catch (e) { console.log('asked again threw', e && e.message); K.askedAgain = false; } finally { await q.close(); } }
"""+a)
put('fixturetest.mjs',s)
if os.path.exists(R+'docs/SEAMS.md'):
    s=get('docs/SEAMS.md'); L=s.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('| `render.far` |')]; assert len(i)==1
    L.insert(i[0]+1,"| `render.noLight` | v34.0 (24 Dec 2026; the wait before the finale's opening measured part by part): A CHAPTER WHOSE PLAY IS DRAWN WITH EVERY LIGHT HIDDEN SAYS SO. How many lights are drawn is part of every lit thing's program; the finale's rooms are drawn with none (its light is laid in their paint), its films with theirs. Declared (`render: { noLight: true }`), the programs its play needs are asked for ahead of time in that state as well as the settled one (main.js `aheadStep`), and the list of light states learnt or shipped (`lightMemRead`) passes the state of none over: it used to make the whole scene again in it, 4.3 s of a fast machine's 18.9 before the first picture | — (the settled lights alone are asked for ahead; the list is what it always was) |")
    put('docs/SEAMS.md','\n'.join(L))
print('Z laid')
