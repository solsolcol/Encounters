import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("b.off = async () => { await b.close().catch(() => {}); q.kill(); }; return b; }", "b.off = async () => { await Promise.race([b.close().catch(() => {}), new Promise(o => setTimeout(o, 1500))]); q.kill(); }; return b; }"),
 ("if (!BARE1) await c.close().catch(() => {}); p = await page1(i, true);", "if (!BARE1) await Promise.race([c.close().catch(() => {}), new Promise(o => setTimeout(o, 5000))]); p = await page1(i, true);"),
])
