import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("const port = 9500 + (process.pid % 400) * 16 + i, q = spawn(", "const port = i < 16 ? 9500 + (process.pid % 400) * 16 + i : 17000 + (process.pid * 97 + i * 613) % 30000, q = spawn("),
 ("try { return await chromium.connectOverCDP('ws://127.0.0.1:' + port); }", "try { const b = await chromium.connectOverCDP('ws://127.0.0.1:' + port); b.off = async () => { await b.close().catch(() => {}); q.kill(); }; return b; }"),
 ("if (GAME && order.length) { const c = p.context(), k = P.indexOf(p); await c.close().catch(() => {}); p = await open1(_, i); P[k] = p; } } }));",
  "if (GAME && order.length) { const c = p.context(), k = P.indexOf(p); if (BARE1) { await BS[i].off(); BS[i] = await bare(_, NEXTB++); } else await c.close().catch(() => {}); p = await open1(_, i); P[k] = p; } } }));"),
 ("let BARE1 = null; if (LEAN)", "let BARE1 = null, NEXTB = 16; if (LEAN)"),
])
