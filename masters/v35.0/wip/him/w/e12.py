import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[
 ("for (const [at, dt, n, till] of ((K.says || {})[name] || [])) if (W.re.test(n) && Number.isFinite(T[at])) {","const when = (q) => (typeof q === 'function' ? q(T) : T[q]);      // (a mark by its name, or read off the times: `T => T.chant`, where its name in quotes is some shared sound's and would be taken for one)\n    for (const [mk, dt, n, till] of ((K.says || {})[name] || [])) { const at = when(mk); if (!W.re.test(n) || !Number.isFinite(at)) continue;"),
 ("say.push({ t: T[at] + dt, key: n, score: B.line(n), track: till && k ? { ...k, secs: Math.min(k.secs, T[till] - T[at] - dt) } : k,","say.push({ t: at + dt, key: n, score: B.line(n), track: till && k ? { ...k, secs: Math.min(k.secs, when(till) - at - dt) } : k,"),
])
ed('masters/v31.0/parts/c_zzahim.js',[("says: { door: [['chant', 0, 'u53chant', 'blow']], B: [['whisper', 0, 'u53chant', 'blow']] },","says: { door: [[(T) => T.chant, 0, 'u53chant', (T) => T.blow]], B: [[(T) => T.whisper, 0, 'u53chant', (T) => T.blow]] },")])
ed('chaptertest.mjs',[("    if (!reg.has(k)) { errs.push(`ERR ${f}: '${k}' is no line of the registry`); continue; }","    if (!reg.has(k) && /^u\\d\\d/.test(k) && src.includes(\"'\" + k + \"'\")) { if (q.t) lips++; continue; }      // (a sound of the chapter's own that is no line and comes out of a mouth all the same: a murmur with no words, u53chant)\n    if (!reg.has(k)) { errs.push(`ERR ${f}: '${k}' is no line of the registry`); continue; }")])
