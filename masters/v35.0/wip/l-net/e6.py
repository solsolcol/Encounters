import sys
D=sys.argv[1]
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("     node tools/net/net.mjs diff <a.json.gz> <b.json.gz>               two kept files\n","     node tools/net/net.mjs diff <a.json.gz> <b.json.gz>               two kept files\n     node tools/net/net.mjs farm [keys] --by <you> [--allow <file.json>] [--patch <file.diff>] [--commit <id>]        `check` on GitHub's machines, fifteen of them at the most (tools/farm/farm.py's own options go with it)\n")
rep("VAL = new Set(['build', 'allow', 'only', 'jobs', 'words', 'kept', 'to'])","VAL = new Set(['build', 'allow', 'only', 'jobs', 'words', 'kept', 'to', 'by', 'patch', 'commit', 'on', 'mins'])")
rep("if (!['check', 'write', 'twice', 'diff'].includes(verb))","if (!['check', 'write', 'twice', 'diff', 'farm'].includes(verb))")
rep(" if (!fs.existsSync(path.join(DIST, 'index.html'))) {","""
  if (verb === 'farm') { const LOT = [['e5c5'], ['e4c3'], ['e4c5'], ['e5c4'], ['e5c1'], ['e5c2'], ['e5c3', 'ch1'], ['e4c4', 'ch2'], ['e4c2', 'ch3'], ['e4c1', 'ch4'], ['e3c3', 'ch5'], ['e3c4', 'e3c5'], ['e2c1', 'e2c2'], ['e3c1', 'e3c2'], ['e2c3', 'e2c4', 'e2c5']].map(g => g.filter(k => keys.includes(k))).filter(g => g.length), al = opt('allow') ? opt('allow').split(',') : [], J = LOT.flatMap(g => ['net ' + g.join(' '), `node tools/net/net.mjs check ${g.join(' ')}${al.length ? ' --allow ' + al.map(f => 'farm-with/' + path.basename(f)).join(',') : ''}${opt('only') ? ` --only "${opt('only')}"` : ''}`]);
    const r = spawnSync('python3', ['-I', path.join(ROOT, 'tools/farm/farm.py'), 'ask', ...J, '--want', 'build', '--mins', opt('mins', '25'), ...(al.length ? ['--with', al.join(',')] : []), ...['by', 'patch', 'commit', 'on'].flatMap(o => opt(o) ? ['--' + o, opt(o)] : [])], { stdio: 'inherit', cwd: ROOT }); process.exit(r.status ?? 1); }
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {""")
open(p,'w',encoding='utf-8').write(s); print('ok')
