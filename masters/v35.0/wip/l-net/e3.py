import sys
D=sys.argv[1]
p=D+'step.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("ONLY = opt('only') ? opt('only').split(',') : null,","ONLY = opt('only') ? opt('only').split(',') : null, SKIP = (opt('skip') || '').split(',').filter(Boolean),")
rep("wanted = (l) => !ONLY ||","wanted = (l) => !SKIP.includes(l) && (!ONLY ||")
rep("(x.endsWith('*') && l.startsWith(x.slice(0, -1))));\n","(x.endsWith('*') && l.startsWith(x.slice(0, -1)))));\n")
rep("[--only <segment,...>] [--half 0|1] ·","[--only <segment,...>] [--skip <segment,...>] [--half 0|1] ·")
open(p,'w',encoding='utf-8').write(s)
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
# what strays far when something else came before it is stepped in a page of its own
rep("/* ====== what is meant:","""/* ...and a segment that strays far when another came before it (a film that waits on his hand, met in another state) is stepped in a page of its own, always: then it begins as it always begins */
export const strays = (a, halves) => { const W = new Map(); for (const h of halves) for (const d of compare({ ...a, loose: [] }, h, true)) if (d.kind !== 'error' && d.kind !== 'segment') W.set(d.seg, (W.get(d.seg) || 0) + (/^(lens|length|line)$/.test(d.kind) || (d.kind === 'body' && d.size > 25 && d.to - d.from > 2) ? 100 : 1)); return [...W].filter(([s, n]) => n >= 60 && !/^(opening|play begins)$/.test(s)).map(q => q[0]); };
/* a chapter whole: the file, and the parts that stand alone */
export function whole(a, b) { const D = compare(a, b); (a.parts || []).forEach((p, i) => { const q = (b.parts || [])[i], l = a.alone[i], only = (f) => ({ ...f, order: f.order.filter(s => s === l), errs: f.errs.filter(e => e.startsWith(l)) }); if (!q) D.push({ seg: l, kind: 'segment', sign: 'gone', who: l, from: 0, to: 0, size: 0, of: '', say: 'gone: it could not be played' }); else D.push(...compare(only(p), only(q))); }); return D; }

/* ====== what is meant:""")
rep("const f = await step(key, one)","const f = await step(key, one)",0) if False else None
i=s.index("  const work = async () => {"); j=s.index("  await Promise.all(Array.from({ length: lanes }, work));")
s=s[:i]+"""  /* a chapter stepped as it was kept: the whole of it but what stands alone, and each of those in a page of its own */
  const go = async (key, alone, tag) => { const f = path.join(TMP, `${key}.${tag}.gz`), P = alone.map((_, i) => path.join(TMP, `${key}.${tag}.${i}.gz`)), only = opt('only') ? opt('only').split(',') : null, is = (l) => !only || only.some(x => l === x || (x.endsWith('*') && l.startsWith(x.slice(0, -1)))), E = await Promise.all([step(key, f, alone.length ? ['--skip', alone.join(',')] : []), ...alone.map((l, i) => is(l) ? step(key, P[i], ['--only', l]) : null)]); if (E.some(Boolean)) return E.find(Boolean); const K = rd(f); fs.rmSync(f); K.alone = alone; K.parts = alone.map((l, i) => { if (!is(l)) return null; const q = rd(P[i]); fs.rmSync(P[i]); return q; }); return K; };
  const minutes = (K) => [K, ...(K.parts || []).filter(Boolean).map(q => ({ order: q.order.slice(1), segs: q.segs }))].reduce((s, f) => s + f.order.reduce((t, l) => t + f.segs[l].n, 0), 0) / 600, count = (K) => K.order.length + (K.parts || []).filter(Boolean).length;
  const work = async () => { for (let key; (key = order.shift());) { const kept = path.join(KEPT, key + '.json.gz'), t = Date.now(), secs = () => ((Date.now() - t) / 1000).toFixed(0) + ' s', told_ = (e) => { console.log(`${key}: ${e}`); bad++; };
    if (verb === 'write') { const H = [0, 1].map(i => path.join(TMP, `${key}.h${i}.gz`)), [W, ...hf] = await Promise.all([go(key, [], 'w'), ...H.map((h, i) => step(key, h, ['--half', String(i)]))]); if (typeof W === 'string' || hf.some(Boolean)) { told_(typeof W === 'string' ? W : hf.find(Boolean)); continue; } const halves = H.map(rd), far = strays(W, halves); let K = W; if (far.length) { K = await go(key, far, 'k'); if (typeof K === 'string') { told_(K); continue; } }
      K.loose = loose(W, halves).filter(q => !far.includes(q[0])); for (const h of H) fs.rmSync(h); K.build = (html.match(/build (\\d+)/) || [])[1] || ''; const to = path.join(opt('to', KEPT), key + '.json.gz'); fs.writeFileSync(to + '.new', zlib.gzipSync(Buffer.from(JSON.stringify(K)), { level: 9 })); fs.renameSync(to + '.new', to); segs += count(K); secsN += 60 * minutes(K); const errs = [...K.errs, ...K.parts.flatMap(q => q.errs)];
      console.log(`${key}: ${count(K)} segments, ${Math.round(minutes(K))} minutes of it, kept in ${(fs.statSync(to).size / 1024).toFixed(0)} KB (${secs()})${far.length ? ` · in a page of its own: ${far.join(', ')}` : ''}${K.loose.length ? ` · ${K.loose.length} held loosely: ` + cut([...new Set(K.loose.map(q => `${q[2]} (${q[1]}${q[0] === '*' ? '' : ', ' + q[0]})`))].join('; '), WORDS * 10) : ''}${errs.length ? ' · not reached: ' + errs.join(' | ').slice(0, 900) : ''}`); continue; }
    if (verb === 'check' && !fs.existsSync(kept)) { told_(`nothing is kept of it (net.mjs write ${key})`); continue; } const K = verb === 'check' ? rd(kept) : null; if (K && !has('all') && untouched(K)) { still++; continue; } const b = await go(key, K ? K.alone || [] : [], 'b'); if (typeof b === 'string') { told_(b); continue; } let a = K; if (!a) { a = await go(key, [], 'a'); if (typeof a === 'string') { told_(a); continue; } }
    if (opt('only') && K) { const want = opt('only').split(','), is = (l) => want.some(x => l === x || (x.endsWith('*') && l.startsWith(x.slice(0, -1)))); a.order = a.order.filter(l => is(l) || l === 'play begins'); a.errs = a.errs.concat(b.errs.filter(e => !want.some(x => e.startsWith(x.replace('*', ''))))); a.alone.forEach((l, i) => { if (!is(l)) { a.parts[i] = b.parts[i] = { order: [], errs: [], segs: {}, base: [], ids: [] }; } }); }
    const r = told(key, whole(a, b), RULES, WORDS); segs += count(b); secsN += 60 * minutes(b); if (r.no) bad++; console.log((r.L.length ? r.L.join('\\n') + '\\n' : '') + `${key}: ${r.no ? r.no + ' DIFFERENCES REFUSED' : 'the same'}${r.yes ? ', ' + r.yes + ' allowed' : ''} · ${count(b)} segments (${secs()})`); } };
"""+s[j:]
rep("r = told(a.key, compare(a, b), [], WORDS); console.log(r.L.join('\\n')); console.log(r.no ? `NOT THE SAME: ${r.no} differences` : `the same: ${a.order.length} segments of ${a.key}`);","r = told(a.key, whole(a, b), [], WORDS); console.log(r.L.join('\\n')); console.log(r.no ? `NOT THE SAME: ${r.no} differences` : `the same: ${a.order.length} segments of ${a.key}`);")
open(p,'w',encoding='utf-8').write(s); print('ok')
