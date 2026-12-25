import sys,os
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    if os.stat(R+f).st_nlink>1: os.unlink(R+f)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/words.mjs',[
 ("const OWNER = '(o) => { for (let q = o; q; q = q.parent) { const Q = people.find(Q => Q.group === q); if (Q) return Q.key; } return \"\"; }';",
  "/* (an older chapter may keep no list of its people: then nobody owns a thing by name) */\nconst ALL = '(typeof people === \"undefined\" ? [] : people)', OWNER = '(o) => { for (let q = o; q; q = q.parent) { const Q = ' + ALL + '.find(Q => Q.group === q); if (Q) return Q.key; } return \"\"; }';"),
 ("await go('(() => { for (const Q of people) if (Q.o", "await go('(() => { for (const Q of ' + ALL + ') if (Q.o"),
 ("await go('people.some(Q => Q.ready", "await go(ALL + '.some(Q => Q.ready"),
 ("if (typeof filmLightHook === \"function\") for (const Q of people) if", "if (typeof filmLightHook === \"function\") for (const Q of ${ALL}) if"),
])
