import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("     node tools/net/net.mjs twice [keys]                               steps each twice","     node tools/net/net.mjs stamp [keys] [--build <dir>]               writes down, without stepping, that a build whose own suite said `the same` did (the next builds then step only what they change)\n     node tools/net/net.mjs twice [keys]                               steps each twice")
rep("if (!['check', 'write', 'twice', 'against', 'diff', 'farm', 'lots'].includes(verb))","if (!['check', 'write', 'twice', 'against', 'stamp', 'diff', 'farm', 'lots'].includes(verb))")
rep("  let bad = 0, segs = 0, secsN = 0, still = 0; const HEAVY","  if (verb === 'stamp') { const n = (/build (\\d+)/.exec(html) || [])[1] || '', L = keys.filter(k => fs.existsSync(path.join(KEPT, k + '.json.gz')) && !being(k)); for (const k of L) setStamp(STAMPS, k, rd(path.join(KEPT, k + '.json.gz')), n); console.log(`${L.length} chapters stamped as they are in build ${n || '?'}: ${L.join(' ')}`); process.exit(0); }\n  let bad = 0, segs = 0, secsN = 0, still = 0; const HEAVY")
open(p,'w',encoding='utf-8').write(s); print('ok')
