import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.mjs',[
 ("const run = ([c, k, again]) => new Promise(ok => {", "const run = ([c, k, again, twice]) => new Promise(ok => {"),
 ("    got[c + k] = bad ? 'DID NOT RUN: '", "    if (bad && !twice && /closed|destroyed|disconnect|ECONN|crash/i.test((A[bad] || {}).error || '')) { run([c, k, again, true]).then(ok); return; }      /* (the browser died under it, not the check: once more) */\n    got[c + k] = bad ? 'DID NOT RUN: '"),
])
