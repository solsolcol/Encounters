import sys
R=sys.argv[1]
p=R+'tools/filmcheck/play.js'; s=open(p,encoding='utf-8').read()
i=s.index("    /* a person of a chapter's own making (mkPerson's), read the same way: the same one each time */"); j=s.index("    /* one body, whatever holds it:")
s=s[:i]+"""    /* a person of a chapter's own making (mkPerson's, of whichever year: the late ones say their bones, takes and weights themselves, the early ones a group and a mixer), read the same way: the same one each time */
    whole(P) { if (!P || !P.group || P.group.real) return P; let Q = WHO.get(P); if (Q) return Q; Q = Object.create(P); WHO.set(P, Q); let b = null; const look = () => { if (b || !P.ready) return b; const f = Y.body(P.group, P.key); if (f) b = f; return b; }, placed = Y.placed(P.group, null), own = (k) => P[k] !== undefined && P[k] !== null, has = (k, f) => Object.defineProperty(Q, k, { configurable: true, get: f });
      has('group', () => (look() ? b.group : placed)); if (!own('bone')) has('bone', () => (look() ? b.bone : {})); if (!own('head') || !P.head.isBone) has('head', () => (look() ? b.head : null)); has('hips', () => (P.hips || (look() ? b.hips : null))); if (typeof P.cur !== 'string') has('cur', () => (look() ? b.cur : '')); if (!P.w || typeof P.w !== 'object') has('w', () => (look() ? b.w : {})); return Q; },
"""+s[j:]
a="    body(root, key) { if (!root) return null; let mixer"; assert s.count(a)==1
open(p,'w',encoding='utf-8').write(s); print('play.js ok')
