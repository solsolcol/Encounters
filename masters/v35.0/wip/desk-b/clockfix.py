# PLAN-B, 25 Dec 2026: the recorder's clock begins at one hour, always, and at a whole picture of the film: whoever breathes, sways or flickers by the page's clock stood at another point of it in every recording, and a pair differed in things nobody had touched
import sys
R=sys.argv[1]
for p in ('tools/gpu/recany.mjs','tools/farm/filmpart.mjs'):
    s=open(R+p,encoding='utf-8').read()
    for a,b in (("window.__virtual = () => { if (C.on) return; const n = now0(); C.base = date0() - n; C.vt = n; C.on = true; for (const e of T.values()) ct0(e.real); };",
                 "/* (25 Dec 2026, PLAN-B: it begins at one and the same hour in every run, an hour and the film's own second, not wherever the machine's stood: whoever breathes, sways or flickers by the page's clock stood at another point of it each time, and two recordings of one build were not the same picture) */\n  window.__virtual = (at) => { if (C.on) return; const n = now0(), B = 3600000 + (at || 0) * 1000; C.base = 1.79e12 - 3600000; C.vt = B; C.on = true; for (const e of T.values()) { ct0(e.real); e.due += B - n; } };"),
                ("E.getState() === 'play'); window.__virtual(); return ok && E.getState(); });",
                 "E.getState() === 'play'); const f = E.cine.active() ? E.cine.t() : 0, k = Math.ceil(f * 30 + 0.5) / 30; window.__virtual(f); if (E.cine.active()) { E.cine.resume(); await window.__fast(k - f, null, k - f); } return ok && E.getState(); });")):
        assert s.count(a)==1,(p,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+p+'.new','w',encoding='utf-8').write(s); import os; os.replace(R+p+'.new',R+p); print(p)
