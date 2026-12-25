import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("performance.now = () => vt; window.requestAnimationFrame","/* (HELD: the game's own clock stands still while the page's timers run on, from Start to the first picture: how long the start took moves nobody) */ let off = 0, held0 = false, soft = false; window.__hold = (on) => { held0 = on; }; performance.now = () => vt - off; window.requestAnimationFrame")
rep("const frame = (dt) => { vt += dt; if (!free)","const frame = (dt) => { vt += dt; if (held0) off += dt; soft = false; const S = window.__enc && window.__enc.stage; if (S && typeof S.updateSlow === 'function' && !S.updateSlow.__net) { const g = S.updateSlow; S.updateSlow = function (...a) { soft = true; return g.apply(this, a); }; S.updateSlow.__net = true; } if (!free)")
rep("try { f(vt); } catch (e) { rST(() => { throw e; }, 0); } } inF = false; };","try { f(vt - off); } catch (e) { rST(() => { throw e; }, 0); } } inF = false; };\n  /* (a phone moves its softest things, stars and smoke, in every other frame: each picture begins after one that moved them) */\n  window.__even = () => { for (let i = 0; i < 3 && !soft; i++) frame(0); };")
rep("window.__at = (t) => { const d = t - vt; for (const o of T.values()) o.due += d; vt = t; };","window.__at = (t) => { t += off; const d = t - vt; for (const o of T.values()) o.due += d; vt = t; };")
rep("window.__gate(1e6); window.__seed(1); document.getElementById('startBtn').click(); });","window.__gate(1e6); window.__seed(1); window.__hold(true); document.getElementById('startBtn').click(); });")
rep("await p.evaluate(() => window.__roll(6)); await p.waitForTimeout(120); await p.evaluate(() => window.__roll(2, 0)); }\n","if (i === 90) { await p.evaluate(() => window.__hold(false)); log('no film nine seconds after Start: its clock is let go'); } await p.evaluate(() => window.__roll(6)); await p.waitForTimeout(120); await p.evaluate(() => window.__roll(2, 0)); } await p.evaluate(() => { window.__hold(false); window.__seed(2); });\n")
rep("await p.evaluate(([h, s]) => { window.__at(h); window.__seed(s); }, [hour += 1e5, hash(name) | 0]);","await p.evaluate(([h, s]) => { window.__at(h); window.__even(); window.__seed(s); }, [hour += 1e5, hash(name) | 0]);")
rep("await p.evaluate(h => { window.__at(h); window.__seed(h | 0); window.__enc.restart(); }, hour += 1e5);","await p.evaluate(h => { window.__at(h); window.__even(); window.__seed(h | 0); window.__enc.restart(); }, hour += 1e5);")
open(p,'w',encoding='utf-8').write(s); print('ok')
