p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/tree/fixturetest.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""  window.__lostAt = (window.__lbl || '') + ' at ' + Math.round(performance.now() / 1000) + ' s'; }, 250); });
K.ownSeam""","""  window.__lostAt = (window.__lbl || '') + ' at ' + Math.round(performance.now() / 1000) + ' s'; }, 250);
  /* (24 Dec 2026, the first runs on a real graphics card: this test was written for a box that draws a frame a second, whose clamped clock lets the ghost take little; at sixty frames a second she drains him in real time, and a run was lost between two pins. From here on he is never let near a faint: under 25 he is put
     back to full, as the tug of war's own keeper does under 50; `__noPin` stands both aside, and nothing here waits for a faint that way) */
  setInterval(() => { const E = window.__enc, s = E.stats.sanity; if (!window.__noPin && s > 0 && s < 25 && E.getState() !== 'lost') E.stats.sanity = 100; }, 250); });
/* (and where the run stops short, WHERE and in what state, instead of a bare timeout) */
process.on('uncaughtException', async (e) => { console.log('STOPPED:', String(e && e.message).split('\\n')[0], '|', (String(e && e.stack).match(/fixturetest\\.mjs:\\d+/) || [''])[0]);
  try { console.log('AS IT STOPPED', await Promise.race([p.evaluate(() => JSON.stringify({ label: window.__lbl, state: window.__enc.getState(), lostAt: window.__lostAt || null, sanity: Math.round(window.__enc.stats.sanity), last: (window.__sanTrace || []).slice(-8) })), new Promise(r => setTimeout(() => r('the page does not answer'), 5000))])); } catch (x) { console.log('AS IT STOPPED: the page is gone', String(x.message).split('\\n')[0]); }
  console.log('FALSE SO FAR', JSON.stringify(Object.entries(K).filter(([k, v]) => v !== true).map(([k]) => k))); process.exit(1); });
K.ownSeam""")
rep("""  R.noHitsBefore = typeof hadHits !== 'function';
  R.tapSpent""","""  R.noHitsBefore = typeof hadHits !== 'function';
  await new Promise(r => setTimeout(r, 80));      // (its shots are 0.05 s apart at the least: on a real card the last one was nearer than that)
  R.tapSpent""")
rep("""  for (let i = 0; i < 3; i++) { E.kit.fire(); await new Promise(r => setTimeout(r, 80)); }
  E.kit.fire();
""","""  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 80)); E.kit.fire(); }      // (80 ms BEFORE each, the first too: refused as too soon, one round was left and the bowl never read dry)
  await new Promise(r => setTimeout(r, 80)); E.kit.fire();
""")
# the hands in the vision: the mean of six pictures, so its noise is a sixth of the power
rep("""  const corner = async () => { const vp = p.viewportSize();
    const b = await p.screenshot({ clip: { x: Math.round(vp.width * 0.5), y: Math.round(vp.height * 0.55), width: Math.round(vp.width * 0.45), height: Math.round(vp.height * 0.4) } });
    return (await sharp(b).raw().toBuffer({ resolveWithObject: true })).data; };
""","""  /* (24 Dec 2026: THE MEAN OF SIX PICTURES, NOT ONE. The scene is never still (the hands breathe, a spirit flickers, the film grain moves), and one picture against one read 1.5 to 18.6 with nothing changed (docs/OPEN-ITEMS.md C22, 10); what moves averages out, what is hidden stays hidden) */
  const one = async () => { const vp = p.viewportSize();
    const b = await p.screenshot({ clip: { x: Math.round(vp.width * 0.5), y: Math.round(vp.height * 0.55), width: Math.round(vp.width * 0.45), height: Math.round(vp.height * 0.4) } });
    return (await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true })).data; };
  const corner = async () => { let m = null; for (let k = 0; k < 6; k++) { const d = await one(); if (!m) m = new Float32Array(d.length); for (let i = 0; i < d.length; i++) m[i] += d[i] / 6; await fr(3); } return m; };
""")
open(p,'w',encoding='utf-8').write(s); print('fixture test changed')
