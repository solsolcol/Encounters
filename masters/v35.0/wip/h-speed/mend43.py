# mend43.py <folder>/ : the exact check says what it found, and NOT PROVED where it read nothing (tools/net/net.mjs)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/net/net.mjs',[
("  await Promise.all(Array.from({ length: lanes }, work)); fs.rmSync(TMP,",
"""  /* TRUTH=<a folder>: IS EVERY SHOWN THING WHERE ITS OWN NUMBERS SAY? (step.mjs: every place in every drawing, worked out once more, bit for bit.) NOTHING READ IS NOTHING PROVED (25 Dec 2026: a run that had read no drawing at all was printed as ok, and the finale's 151 wrong ones stood a line above it): a chapter, or a page of its own of one,
     that read no drawing ends red. So does a thing that is not where its numbers say; but where another build stands beside this one (`against`), a thing both leave standing as often is that chapter's own doing (the finale's street people between two poses), and only what differs is a fault */
  const TRUTH = process.env.TRUTH, truths = (key, dist) => { const L = fs.readdirSync(TRUTH).filter(f => f.startsWith(key + '.') && f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(TRUTH, f), 'utf8'))).filter(q => q.dist === dist), W = new Map(); for (const q of L) for (const [k, [n, far]] of q.bad) { const o = W.get(k) || [0, 0]; W.set(k, [o[0] + n, Math.max(o[1], far)]); }
    return { pages: L.length, empty: L.filter(q => !q.n).length, n: L.reduce((s, q) => s + q.n, 0), of: L.reduce((s, q) => s + q.of, 0), W }; };
  if (TRUTH) { fs.mkdirSync(TRUTH, { recursive: true }); for (const f of fs.readdirSync(TRUTH)) if (/^\\w+\\.\\d+\\.json$/.test(f)) fs.rmSync(path.join(TRUTH, f)); }
  await Promise.all(Array.from({ length: lanes }, work)); if (TRUTH) for (const key of keys) { const a = truths(key, DIST), b = verb === 'against' ? truths(key, OTHER) : null, no = [a, b].some(q => q && (!q.pages || q.empty)), L = [...new Set([...a.W.keys(), ...(b ? b.W.keys() : [])])].filter(k => !b || (a.W.get(k) || [0])[0] !== (b.W.get(k) || [0])[0]);
    if (no || L.length) bad++; const say = (q) => `${q.n} drawings, ${q.of} places read in ${q.pages} pages${q.empty ? ', ' + q.empty + ' OF THEM READ NOTHING' : ''}, ${q.W.size} things not where their numbers say`;
    console.log(`TRUTH ${key}: ${no ? 'NOT PROVED' : L.length ? L.length + ' THINGS ARE NOT WHERE THEY SHOULD BE' : b && a.W.size ? 'the same, and what stands still stands still in both' : 'every one where its numbers say'} · ${say(a)}${b ? ' · the other build: ' + say(b) : ''}` + L.slice(0, WORDS).map(k => `\\n    ${k}: ${(a.W.get(k) || [0])[0]} times, up to ${(a.W.get(k) || [0, 0])[1].toPrecision(3)}${b ? `; the other build ${(b.W.get(k) || [0])[0]} times` : ''}`).join('')); }
  fs.rmSync(TMP,"""),
])
