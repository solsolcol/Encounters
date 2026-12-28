import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/chapter.mjs',[
 ("const f = fn.replace(MARK, () => t); return game ? `(() => { const { THREE, scene, camera, yaw, pitch } = ctx, EYE = 1.62, F1 = window.__play, faceOf = undefined; return ${f.trim()}; })()` : f; }",
  "const f = fn.replace(MARK, () => game ? 'TABLE_' : t); return game ? `(() => { const TABLE_ = ${t}, { THREE, scene, camera, yaw, pitch } = ctx, EYE = 1.62, F1 = window.__play, faceOf = undefined; return ${f.trim()}; })()` : f; }"),
 ("F1.seg is the shot play.js counts)", "F1.seg is the shot play.js counts. The table is made before the measures' own names are, so that a chapter's `door` is its door)"),
])
for k,n in (('ch1','somebody'),):
    pass
