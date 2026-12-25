import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
p=R+'tools/filmcheck/plainpage.mjs'; s=open(p,encoding='utf-8').read(); i=s.index(" if (/drawing buffer cannot be copied/"); j=s.index("say({ on: 'console'"); s=s[:i]+' '+s[j:]; open(p,'w',encoding='utf-8').write(s)
edit('tools/filmcheck/plainpage.mjs',[
 ("begun = true; G.history.replaceState(null, '', '/' + m.search);","begun = true; G.history.replaceState(null, '', '/' + m.search); const get = G.fetch, cv = G.HTMLCanvasElement.prototype, ctx = cv.getContext;\n          G.fetch = (u, ...r) => /\\/(opuspack|audiopack)[^\\/]*\\.bin/.test(String((u && u.url) || u)) ? Promise.resolve(new Response(new Uint8Array([0x4D, 0x5A, 0x50, 0x31, 2, 0, 0, 0, 0x7B, 0x7D]))) : get(u, ...r); cv.getContext = function (...a) { const c = ctx.apply(this, a); if (c && /webgl/.test(a[0])) c.getError = () => c.NO_ERROR; return c; };      /* (no sound is unpacked, as in feed.mjs; and no error of a chip that is not there: PLAN-B) */\n         "),
 ("if (f.startsWith(m.ch + '.')) c = m.hooked; return /^(e\\dc\\d|ch\\d)\\./.test(f) ? c.replace(/(\\n\\s*function mendTwins\\(key, root\\) \\{)/, '$1 return;') : c; };","if (f.startsWith(m.ch + '.')) c = m.hooked; if (/^(e\\dc\\d|ch\\d)\\./.test(f)) c = c.replace(/(\\n\\s*function mendTwins\\(key, root\\) \\{)/, '$1 return;'); return c + '\\n//# sourceURL=/assets/' + f; };"),
])
edit('tools/filmcheck/filmcheck.mjs',[("...(PLAIN ? [] : W.unasked)","...W.unasked")])
edit('tools/filmcheck/play.js',[
 ("C.on = true; for (const e of T.values()) ct0(e.real);","C.on = true; for (const e of T.values()) ct0(e.real); await landed(); chance = 7; for (const m of MIX.values()) m.setTime(0);      /* (whatever a page took to open: chances fall, and every body's take begins, from the same place each time, or the same film read twice would say two things) */\n     "),
 ("go(by * 1000); await tick(); if (i % 10 === 9 && pending()) await landed(); }","go(by * 1000); await tick(); if (pending()) await landed(); }"),
])
