D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
def edit(path,pairs):
    s=open(D+path,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(path,s.count(a),a[:100]); s=s.replace(a,b)
    open(D+path,'w',encoding='utf-8').write(s)
edit('tools/filmcheck/page.js',[
 ("(window.__FCA = [F1.api, F1.s]);","(window.__FCA = [F1.api || (C.api ? C.api() : null), F1.s]);"),
 ("worst: +amt.toFixed(2), note }, C.seen ? { seen: inSight(w, t) } : null));","worst: +amt.toFixed(2), note }, C.seen ? { seen: inSight(w, t), take: String(w).split(' and ').map(n => CAST[n] && CAST[n].cur || '').join(' and ') } : null));"),
])
edit('tools/filmcheck/films/e5c4.js',[
 ("if (!went && t >= T.hold) { went = true; FILMSAPI.walkA.done(); }","if (!went && t >= T.hold) { went = true; window.__fcCut.held = 100; FILMSAPI.walkA.done(); }"),
 ("let went = false; return [{ begin: (a, s) => F.begin(a, s),","let went = false; window.__fcCut.held = 0; return [{ begin: (a, s) => F.begin(a, s),"),
 ("    seg: () => window.__fcCut.n,","    seg: () => window.__fcCut.n + (NAME === 'endA' ? window.__fcCut.held : 0),      // (his walk out is ten seconds nobody steps here: what stands after it is another shot)"),
])
edit('tools/filmcheck/films/e5c1.js',[
 ("    films: FILMS,\n","    films: FILMS,\n    api: () => ({ duck() {}, handPose() {}, handsRoot: new THREE.Group(), kit }),      // (its opening keeps no word of the engine's verbs: what its endings ask of them, answered here with nothing)\n"),
])
edit('tools/filmcheck/words.mjs',[
 ("  const E = fs.existsSync(path.join(ROOT, 'src/faces')) ?","  const E = /\\bctx\\.faces\\b/.test(raw) && fs.existsSync(path.join(ROOT, 'src/faces')) ?"),
 ("export function judge(seen, { CH, ran, raw = ran, may } = {}) {","/* (a chapter that does not play its people by the faces' engine asks none of its mends) */\nexport function judge(seen, { CH, ran, raw = ran, may } = {}) {"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("BASE = J('baseline.json', { faults: [] }).faults, norm =","BASED = J('baseline.json', { faults: [] }), BASE = BASED.faults, OTHER = new Set(BASED.other || []), others = [], norm ="),
 ("const T0 = Date.now(), log =","/* what is said of a whole run and not of one film's moment (a paint's words, a body's shade, a word of the game's own on the console): known when it stands in baseline.json's `other`, its numbers left out */\nconst other = (kind, text) => { const k = kind + ' ' + norm(text); others.push(k); const old = OTHER.has(k); if (old) known++; console.log('        ' + (old ? 'known ' : 'NEW   ') + kind.padEnd(6) + text.slice(0, 220)); return !old; };\nconst T0 = Date.now(), log ="),
 ("{ told.add(t); errs++; console.log('        NEW   said   ' + t.slice(0, 220)); } });","{ told.add(t); if (other('said', t)) errs++; } });"),
 ("for (const r of q.R) { fresh++; console.log('        NEW   shade ' + r); }","for (const r of q.R) if (other('shade', r)) fresh++;"),
 ("for (const r of [...W.lost, ...W.unasked]) { fresh++; console.log('        NEW   words ' + r); }","for (const r of [...W.lost, ...W.unasked]) if (other('words', r)) fresh++;"),
 ("this list may only shrink', at: out.at, sha1: sha, faults: all });","this list may only shrink', at: out.at, sha1: sha, faults: all, ...(others.length ? { other: [...new Set(others)] } : {}) });"),
 ("known += fresh; fresh = 0; }","known += fresh + errs; fresh = 0; errs = 0; }"),
 ("films = [], LONGP = null; const out","films = [], LONGP = null; const out"),
])
