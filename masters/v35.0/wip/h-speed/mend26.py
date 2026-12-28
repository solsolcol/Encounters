# mend26.py <folder>/ : the lists of any chapter: the build's stop reads every file of lists, both assemblers cut again what has changed
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('build.py',[
("def _lists_fresh(p='assets/w55cuts.glb'):\n    b = pathlib.Path(p).read_bytes(); made =",
 "def _lists_fresh(p):\n    e, c = p.stem[1], p.stem[2:-4]; key = f'ch{c}' if e == '1' else f'e{e}c{c}'; b = p.read_bytes(); made ="),
("Cut them again (seconds, no browser, only what has changed): node tools/cutlists.mjs     ' + p\n","Cut them again (seconds, no browser, only what has changed): node tools/cutlists.mjs ' + key\n"),
("    ch = pathlib.Path('src/chapters/e5/e5c5.js').read_text(encoding='utf-8'); gone =","    ch = pathlib.Path(f'src/chapters/{key}.js' if e == '1' else f'src/chapters/e{e}/{key}.js').read_text(encoding='utf-8'); gone ="),
("which the finale does not load under that name: write its name of today in masters/v33.0/props/cuts.json and cut the lists again'\n_lists_fresh()\n",
 "which {key} does not load under that name: write its name of today in its props/cuts.json and cut the lists again'\nfor _p in sorted(pathlib.Path('assets').glob('w[0-9]*cuts.glb')): _lists_fresh(_p)      # (w55cuts: the finale's; an older chapter lifted to its level gets its own the same way: node tools/cutlists.mjs e5c4)\n"),
])
edit('tools/assemble.py',[
("(rel(out) if out.startswith(ROOT + os.sep) else out, say))      # (written beside and laid over: a kept copy of the project may share the old one's bytes)\n",
 "(rel(out) if out.startswith(ROOT + os.sep) else out, say))      # (written beside and laid over: a kept copy of the project may share the old one's bytes)\n    # (v34.0, 24 Dec 2026, H-SPEED: a chapter with lighter lists of its own things, props/cuts.json: the lists of a thing made again are cut again here, by themselves; a fifth of a second when nothing has changed. A folder without the models or the tools is told so and left alone)\n    if folder is None and out == os.path.join(ROOT, C['out']) and os.path.isfile(os.path.join(os.path.dirname(configs().get(C['key'], '/')), 'props/cuts.json')):\n        r = subprocess.run(['node', 'tools/cutlists.mjs', C['key']], capture_output=True, text=True, cwd=ROOT)\n        print(r.stdout.strip().split('\\n')[-1] if r.returncode == 0 else 'the cut lists were not looked at: ' + ([l for l in (r.stderr or r.stdout).split('\\n') if 'Error' in l] or ['?'])[0][:160])\n"),
])
edit('docs/WORKFLOW.md',[
("They are cut again by themselves whenever `masters/v33.0/assemble.py` writes the chapter; by hand `node tools/cutlists.mjs` (no browser;","They are cut again by themselves whenever the chapter is assembled; by hand `node tools/cutlists.mjs e5c5` (no browser;"),
])
