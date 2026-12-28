import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("await new Promise(r => setTimeout(r, QUICK ? ", "/* (25 Dec 2026) EVERYBODY HAS LANDED before the first film is read: on a full machine Darren's body came after the tug of war's first films had begun, three of its eight were read without him, and nobody was told */\nawait p.waitForFunction(() => { const w = window, n = (w.__enc.loads && w.__enc.loads().pending) || 0; w.__fcLanded = n ? 0 : (w.__fcLanded || 0) + 1; return w.__fcLanded > 3; }, null, { timeout: 240000, polling: 80 });\nawait new Promise(r => setTimeout(r, QUICK ? "),
])
