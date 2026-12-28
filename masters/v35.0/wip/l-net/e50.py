import sys
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
d=sys.argv[1]
ed(d+'/step.mjs',[
 ("const FILES = [], ASKED = new Set();","""/* A FIRST SITTING'S EARS (net.mjs first; NET_FIRST=<ms>,<ms a second of sound>): unpacking a sound takes that long of this clock, and before each part whatever had not been unpacked as play began is let go, so that every part is heard as by somebody to whom nothing of it has sounded yet */
const FIRSTS = process.env.NET_FIRST ? process.env.NET_FIRST.split(',').map(Number) : null; let READY = null; const unheard = () => { if (!READY) return; const [b, q] = globalThis.__enc.__bufs(); for (const n of Object.keys(b)) if (!READY.has(n)) { delete b[n]; delete q[n]; } };
const FILES = [], ASKED = new Set();"""),
 ("  if (first) { first = false; watchCanvas(","""  if (FIRSTS && /^game\\./.test(f)) { let n = 0; c = c.replace(/sndHas:(\\w+)=>!!([\\w$]+)\\[\\1\\]/, (m, a, b) => { const q = c.match(new RegExp('delete ' + b.replace(/\\$/g, '\\\\$') + '\\\\[(\\\\w+)\\\\],delete ([\\\\w$]+)\\\\[\\\\1\\\\]')); if (!q) return m; n++; return m + `,__bufs:()=>[${b},${q[2]}]`; }); if (!n) { console.error('where the engine keeps its unpacked sounds was not found: net.mjs first cannot hear'); process.exit(3); } }
  if (first) { first = false; if (FIRSTS) { const X = AudioContext.prototype, d = X.decodeAudioData; X.decodeAudioData = function (ab, ok) { return d.call(this, ab).then(B => new Promise(r => setTimeout(() => { if (ok) ok(B); r(B); }, FIRSTS[0] + (FIRSTS[1] || 0) * B.duration))); }; } watchCanvas("""),
 ("putBack(was); await setHour(l); for (let i = 0; i < 36; i++) await go(); }","putBack(was); await setHour(l); for (let i = 0; i < 36; i++) await go(); if (FIRSTS) unheard(); }"),
 ("await read('play begins', null, 'as play begins', 40, true);","await read('play begins', null, 'as play begins', 40, true); if (FIRSTS) READY = new Set(Object.keys(E.__bufs()[0]));"),
])
ed(d+'/net.mjs',[
 ("if (!['check', 'write', 'twice', 'against', 'stamp', 'diff', 'farm', 'lots'].includes(verb))","if (!['check', 'write', 'twice', 'against', 'stamp', 'diff', 'farm', 'lots', 'first'].includes(verb))"),
 ("'patch', 'commit', 'on', 'mins', 'from', 'open']","'patch', 'commit', 'on', 'mins', 'from', 'open', 'wait']"),
 ("  /* WHAT is in them, first: seconds (the finale is not in the inventory; --moments leaves it out) */","""  /* A FIRST SITTING (DESK B and H-OWED, 25 Dec 2026): what is asked for before it is unpacked and never heard, and a line begun twice. Every part is heard as by somebody to whom nothing of it has sounded yet; unpacking a sound takes --wait <ms>,<ms a second of it> of the game's own clock (60,12: a slow phone) */
  if (verb === 'first') { process.env.NET_FIRST = opt('wait', '60,12'); const Q = [...order], N = [0, 0]; await Promise.all(Array.from({ length: Math.min(lanes, Q.length) }, async () => { for (let key; (key = Q.shift());) { const f = path.join(TMP, key + '.first.gz'); await step(key, f); if (!fs.existsSync(f)) { console.log(`${key}: not stepped`); N[1]++; continue; } const K = rd(f), I = K.ids, says = new Set(K.order.flatMap(l => (K.segs[l].said || []).map(r => r[0]))), L = [];
    for (const l of K.order) { const by = new Map(); for (const [i, n, v] of K.segs[l].snd) by.set(I[n], [...(by.get(I[n]) || []), [i, v]]); for (const [n, H] of by) { const s = H.find(([i, v]) => v === -2 && !H.some(([j, w]) => w !== -2 && j >= i && j <= i + 6)); if (s) { L.push(`${l}: ${n} is asked for at ${s[0] / 10} s and never heard`); N[0]++; } const B = H.filter(r => r[1] >= 0); if (says.has(n)) for (let j = 1; j < B.length; j++) if (B[j][0] - B[j - 1][0] < 15) { L.push(`${l}: the line ${n} is begun twice, at ${B[j - 1][0] / 10} s and at ${B[j][0] / 10} s`); N[1]++; } } }
    console.log(`${key}: ${L.length ? '' : 'nothing silent, nothing twice'}` + L.map(x => '\\n    ' + x).join('')); } })); fs.rmSync(TMP, { recursive: true, force: true }); console.log(`A FIRST SITTING: ${N[0]} sounds never heard, ${N[1]} lines begun twice, in ${keys.length} chapters`); process.exit(N[1] ? 1 : 0); }
  /* WHAT is in them, first: seconds (the finale is not in the inventory; --moments leaves it out) */"""),
])
print('ok')
