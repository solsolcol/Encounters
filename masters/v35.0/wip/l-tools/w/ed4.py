import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("      // (a film the game plays has a page of its own: what one left behind is not the next one's)", ""),
 ("await Promise.all(Array.from({ length: PAGES }, async (_, i) => { let p = await open1(_, i);", "/* (a film the game plays has a page of its own: what one left behind is not the next one's) */\nif (GAME) process.setMaxListeners(0);\nawait Promise.all(Array.from({ length: PAGES }, async (_, i) => { let p = await open1(_, i);"),
])
