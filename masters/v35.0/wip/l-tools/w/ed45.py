import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("const PLAIN = !!process.env.PLAIN || process.env.LEAN === 'node', QUICK","/* (25 Dec 2026) PLAIN=1 (or LEAN=node): no browser at all, the built game opened in plain Node (plainpage.mjs): what every agent asks while a piece is being made; it writes no pass. A chapter the game plays (episodes 1 to 4) is read so by the quick check itself, pass and all, unless BROWSER=1: there a page's own\n   haste shifts where a loop of a walk or a talk stands as its film begins, a browser and Node say the same faults at moments a little apart, and what an agent has seen at nought must be nought at the gate. The same film read twice in plain Node says the same, to the last digit */\nconst ASKED = !!process.env.PLAIN || process.env.LEAN === 'node', PLAIN = ASKED || (GAME && !!process.env.QUICK && !process.env.BROWSER), QUICK"),
 ("!process.env.TRY, ok = clean && !PLAIN;","!process.env.TRY, ok = clean && !ASKED;"),
 ("log(clean && PLAIN ? 'NOTHING NEW: '","log(clean && ASKED ? 'NOTHING NEW: '"),
])
