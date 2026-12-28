# makes <desk>/tools/look.tmp.mjs out of the inventory's own reader: only the films named in FILMS, each one's lens row by row into LOOKOUT
import sys
desk=sys.argv[1]; s=open(desk+'/tools/inventory-run.mjs',encoding='utf-8').read()
def rep(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("if (E.cine.active()) await film('opening'); if (!(await toPlay(4000)))","if (!(await toPlay(4000)))")
rep("out.phases['as play begins'] = look(); whole(); spaceFirst();","if (0) spaceFirst();")
rep("if (E.stage && typeof E.stage.applyPhase === 'function') for (const ph of S.phases)","if (0) for (const ph of S.phases)")
rep("x => x.startsWith('ending '))]) {","x => x.startsWith('ending '))].filter(x => process.env.FILMS.split(',').includes(x))) {")
rep("  out.films[label] = { secs, cuts,","  fs.writeFileSync(process.env.LOOKOUT + '.' + label.replace(/ /g, '-') + '.json', JSON.stringify({ L, fov, J, cuts })); out.films[label] = { secs, cuts,")
rep("await toPlay(600); await P.step(100, 1);\n","process.exit(0);\n")
open(desk+'/tools/look.tmp.mjs','w',encoding='utf-8').write(s); print('made')
