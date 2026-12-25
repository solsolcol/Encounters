T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
def go(p,pairs):
    s=open(T+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:110]); s=s.replace(a,b)
    open(T+p,'w',encoding='utf-8').write(s); print(p,'edited')
go('tools/build.mjs',[
 ("run('inventory', process.execPath, ['tools/inventory.mjs', 'all', '--brief'])].map(done);","run('inventory', process.execPath, ['tools/inventory.mjs', 'all', '--brief']),\n  run('parts', 'python3', ['-I', 'tools/assemble.py', '--same', '--brief'])].map(done);      // (v35.0: every chapter is the very file its parts make, or the build is refused with the command that mends it)"),
 ("     the two that read the whole game against itself (namescan, clashscan): always\n","     those that read the whole game against itself (namescan, clashscan, inventory), and every chapter against its parts (assemble.py --same): always\n"),
])
go('textsync.mjs',[
 ("import { readFileSync, writeFileSync, readdirSync } from 'fs';","import { readFileSync, writeFileSync, readdirSync } from 'fs';\nimport { spawnSync } from 'child_process';"),
 ("function writeChapter(map) {\n  let n = 0;\n","function writeChapter(map) {\n  let n = 0; const touched = [];\n"),
 ("    let s = readFileSync(path, 'utf8');\n    const has = f => `${key}.${f}` in map;\n","    let s = readFileSync(path, 'utf8'); const was = s;\n    const has = f => `${key}.${f}` in map;\n"),
 ("    writeFileSync(path, s);\n  }\n  return n;\n}\n","    writeFileSync(path, s); if (s !== was) touched.push(path);\n  }\n  /* (v35.0) every chapter's file is made of its parts: what the sheet changed in it goes into them at once, or the next putting together would write over his words */\n  if (touched.length) { const root = new URL('.', import.meta.url).pathname, r = spawnSync('python3', ['-I', root + 'tools/assemble.py', '--touched'], { cwd: root, encoding: 'utf8', input: touched.map(p => p.startsWith(root) ? p.slice(root.length) : p).join('\\n') }); console.log((r.stdout + r.stderr).trimEnd()); if (r.status) { console.error('  ! a changed word is in its chapter\\'s file and not in its parts: see above'); process.exitCode = 1; } }\n  return n;\n}\n"),
])
