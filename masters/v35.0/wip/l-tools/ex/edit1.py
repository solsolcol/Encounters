# edit1.py : play.js made exact: the clock ours from the first line, one file after another, everybody named by where they stand
import sys
F=sys.argv[1]
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:140]); s=s.replace(a,b)
# 1. the clock from the first line
rep("ct0 = window.clearTimeout.bind(window), C = { on: false, vt: 0, base: 0 };","ct0 = window.clearTimeout.bind(window), C = { on: true, vt: 6e5, base: 1798156800000 - 6e5 };")
rep("  let gate = false, held = [], hid = 0; window.requestAnimationFrame = (f) => { if (!gate) return raf0((t) => { if (gate) held.push([++hid, f]); else f(t); }); held.push([++hid, f]); return hid; };","  let held = [], hid = 0; window.requestAnimationFrame = (f) => { held.push([++hid, f]); return hid; };")
# 2. the files, one after the other
rep("  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }), wait0 = (ms) => new Promise(r => st0(r, ms)), pending = () => { try { return E().loads().pending || 0; } catch { return 0; } };",
"""  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); }), wait0 = (ms) => new Promise(r => st0(r, ms));
  /* EVERY FILE LANDS IN THE ORDER IT WAS ASKED FOR, ONE AFTER ANOTHER, and is unpacked and set down before the next (25 Dec 2026: the men of one body in chapter 2 of episode 3 stood in the scene in the order their files happened to be read in, each drew his chances in that order, and the same man was `cg_man2 3` in one run and `cg_man2 4`
     in the next). The clock stands while any is on its way, so no picture is drawn between two of them */
  let onWay = 0, unpacking = 0, files = Promise.resolve(), bodies_ = Promise.resolve(); const fetch0 = window.fetch && window.fetch.bind(window); if (fetch0) window.fetch = (...a) => { onWay++; const p = fetch0(...a).then(async r => [r, await r.arrayBuffer()]); p.catch(() => {}); const q = files.then(() => p).then(([r, b]) => new Response(r.status === 204 || r.status === 304 ? null : b, { status: r.status, statusText: r.statusText, headers: r.headers })); const end = () => tick().then(() => { onWay--; }); files = q.then(end, end); return q; };
  const pending = () => { try { return onWay + unpacking + (E().loads().pending || 0); } catch { return onWay + unpacking; } };""")
rep("      const G = ctx.GLTFLoader.prototype, parse = G.parse; G.parse = function (b, path, ok, no) { return parse.call(this, b, path, (g) => { const k = KEY.get(b); if (k && g && g.scene) g.scene.userData.encKey = k; return ok(g); }, no); };",
"      const G = ctx.GLTFLoader.prototype, parse = G.parse; G.parse = function (b, path, ok, no) { unpacking++; const one = () => new Promise(r => { const end = () => tick().then(() => { unpacking--; r(); }); try { parse.call(this, b, path, (g) => { const k = KEY.get(b); if (k && g && g.scene) g.scene.userData.encKey = k; try { ok(g); } finally { end(); } }, (x) => { try { if (no) no(x); } finally { end(); } }); } catch (x) { end(); if (no) no(x); } }); bodies_ = bodies_.then(one); };")
# 3. the page opened by our own clock
i=s.index("  const real = (ms, until) => new Promise("); j=s.index("\n",i); s=s[:i]+s[j+1:]
i=s.index("    async open() { gate = true;"); j=s.index("      /* (whatever a page took to open:",i); k=s.index("\n",j)
s=s[:i]+"""    async open() { if (E().setMuted) E().setMuted(true); await landed(); for (let i = 0; i < 12 + (window.__EARLY || 0); i++) { go(1000 / 30); await tick(); if (pending()) await landed(); } document.getElementById('startBtn').click(); const ok = await fast(240, () => E().cine.active() || E().getState() === 'play'); await landed(); chance = 7; for (const m of MIX.values()) m.setTime(0); homes();
      /* (however long a page took to open, the clock stood at the same second, the same pictures had gone by and the same chances had fallen as its first film began: no part of it is the machine's) */"""+s[k:]
# 4. who is who
rep("  let K = null, L = null, READ = null, BAD = null;","  let K = null, L = null, READ = null, BAD = null; const HOME = new Map();")
rep("  const say = (x) => { throw new Error(x); };","""  const say = (x) => { throw new Error(x); };
  /* where everybody stood as the chapter began (its opening's first picture, everybody landed): by this, and by nothing else, men of one body are told apart */
  const homes = () => { for (const b of Y.bodies()) { const p = b.group.position; HOME.set(b.root, [+p.x.toFixed(3), +p.z.toFixed(3)]); } };""")
rep("for (const b of Y.bodies(Object.values(o))) { const k = b.key in o || n[b.key] ? b.key + ' ' + (n[b.key] = (n[b.key] || 1) + 1) : b.key; n[b.key] = n[b.key] || 1; o[k] = b; }",
"for (const [k, b] of Y.named(Y.bodies(Object.values(o)), o)) o[k] = b;")
rep("    /* WHAT IS DRAWN IN A WALL.","""    /* THE SAME MAN HAS THE SAME NAME IN EVERY RUN, AND IN THE CHAPTER AS IT IS AND AS IT WILL BE: men of one body are numbered by where they stood as the chapter began, west to east, never by who landed first; and where the chapter's known list says where each of its names stood (`who`, laid with it), each is the one who stands nearest that place */
    named(list, had) { const by = new Map(), out = [], W = window.__WHO || {}; for (const b of list) { if (!by.has(b.key)) by.set(b.key, []); by.get(b.key).push(b); } Y.stood = {};
      for (const [key, L0] of by) { const at = (b) => { let h = HOME.get(b.root); if (!h) { const p = b.group.position; h = [+p.x.toFixed(3), +p.z.toFixed(3)]; } return h; }, M = L0.map((b, i) => ({ b, i, h: at(b) })).sort((p, q) => p.h[0] - q.h[0] || p.h[1] - q.h[1] || p.i - q.i), first = key in had ? 2 : 1, name = (n) => n === 1 ? key : key + ' ' + n, kept = Object.keys(W).filter(w => w === key || (w.startsWith(key + ' ') && /^\\d+$/.test(w.slice(key.length + 1)))).filter(w => !(w in had)), P = [];
        for (const m of M) for (const w of kept) P.push([Math.hypot(m.h[0] - W[w][0], m.h[1] - W[w][1]), M.indexOf(m), w]); P.sort((p, q) => p[0] - q[0] || p[1] - q[1] || (p[2] < q[2] ? -1 : 1)); const gone = new Set(); for (const [, i, w] of P) { if (M[i].n || gone.has(w)) continue; M[i].n = w; gone.add(w); }
        let n = first; for (const m of M) { if (!m.n) { while (gone.has(name(n))) n++; m.n = name(n); gone.add(m.n); } Y.stood[m.n] = m.h; out.push([m.n, m.b]); } } return out; },
    /* WHAT IS DRAWN IN A WALL.""")
open(F,'w',encoding='utf-8').write(s); print('play.js: exact')
