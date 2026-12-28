import sys
R=sys.argv[1]
def edit(f,pairs):
    p=R+'/'+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(f,'ok')
edit('net.mjs',[
 ("    const r = told(key, whole(a, b), RULES, WORDS); segs += count(b);",
  "    if (!K && !a.loose && !being(key) && fs.existsSync(kept)) a.loose = rd(kept).loose || [];      // (two builds held against one another: what the chapter is known to do a little otherwise after another beginning is known here too)\n    const r = told(key, whole(a, b), RULES, WORDS); segs += count(b);"),
 ("return { no, yes, L }; }","return { no, yes, L }; }\nconst ERR = (s) => /Error\\b/.test(s) ? 0 : 1;"),
 ("const L = [...BROKE]; let shown = 0;","const L = BROKE.sort((x, y) => ERR(x) - ERR(y)); let shown = 0;")])
