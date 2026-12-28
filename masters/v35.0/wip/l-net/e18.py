import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("let s = 1; Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);","let s = 1, sF = 1, inF = false; Math.random = () => { let q; if (inF) q = sF = (sF + 0x6D2B79F5) | 0; else q = s = (s + 0x6D2B79F5) | 0; let t = Math.imul(q ^ (q >>> 15), 1 | q);")
rep("window.__seed = (n) => { s = n | 0; };","window.__seed = (n) => { s = sF = n | 0; };")
rep("let vt = 0, held = []","let vt = 1000, held = []")
rep("const h = held; held = []; for (const [, f] of h) { try { f(vt); } catch (e) { rST(() => { throw e; }, 0); } } };","const h = held; held = []; inF = true; for (const [, f] of h) { try { f(vt); } catch (e) { rST(() => { throw e; }, 0); } } inF = false; };")
rep("  const ch = new MessageChannel(), q = [];","""  /* THE FILES LAND ONE AT A TIME, IN THE ORDER THEY WERE ASKED FOR, each with a row of chances of its own (its name's): which of two people had landed first dealt them, and everybody after them, another place from one run to the next */
  { const F0 = window.fetch.bind(window), line = []; let at = 0; const flying = () => { const E = window.__enc; return !!(E && E.loads && E.loads().log.some(r => r.kind === 'parse' && !r.t1)); }, turn = () => { const now = Date.now(); if (line.length && line[0].go && now - at > 6 && !flying()) { const e = line.shift(); at = now; s = e.seed; e.go(); } if (line.length) rST(turn, 3); };
    window.fetch = (u, ...a) => { const n = String(u && u.url || u).split('?')[0].split('/').pop(); if (!/\\.(glb|gltf|bin|jpg|jpeg|png|webp|ktx2)$/i.test(n)) return F0(u, ...a); let h = 2166136261; for (const c of n) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const e = { seed: h | 0, go: null }; line.push(e); if (line.length === 1) rST(turn, 3); return F0(u, ...a).then(r => new Promise(ok => { e.go = () => ok(r); }), x => { e.go = () => {}; throw x; }); }; }
  const ch = new MessageChannel(), q = [];""")
rep("await p.evaluate(() => window.__roll(2, 0)); }      // (a tenth of a second of its time, then real time for whatever lands on its own: the film begins after the same number of its frames however busy the machine is) log(CH, 'open:', await p.evaluate(() => window.__enc.getState()));","await p.evaluate(() => window.__roll(2, 0)); }\nlog(CH, 'open:', await p.evaluate(() => window.__enc.getState()));")
rep("and the two bars stand where they stand at once, not eased by the page) */","and the two bars stand where they stand at once, not eased by the page. A tenth of a second of its time, then real time for whatever lands on its own: the film begins after the same number of its frames however busy the machine is) */")
open(p,'w',encoding='utf-8').write(s); print('ok')
