import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/cutlists.mjs',[
("   (its vertices, its index count and the index's own sum are checked), so a model remade later simply draws whole until this is run again.\n",
 "   (its vertices, its index count and the index's own sum are checked), so a model remade later simply draws whole until this is run again: which nobody saw for five builds (24 Dec 2026: the two leads' heads made again in 173 to 175, 144,000\n   triangles more in every soft-focus frame). So the file keeps the sha1 of every model it was cut from, and build.py STOPS while one of them is another file now.\n"),
("import fs from 'node:fs'; import { NodeIO, Document }","import fs from 'node:fs'; import crypto from 'node:crypto'; import { NodeIO, Document }"),
("scene = D.createScene('cuts'); let total = 0;","scene = D.createScene('cuts'), made = {}; let total = 0;"),
("for (const S of spec) { const d = await io.read(S.file), rep = [];","for (const S of spec) { const d = await io.read(S.file), rep = []; made[S.file] = crypto.createHash('sha1').update(fs.readFileSync(S.file)).digest('hex');"),
("D.createExtension(EXTMeshoptCompression).setRequired(true); fs.writeFileSync(OUT,","scene.setExtras({ made }); D.createExtension(EXTMeshoptCompression).setRequired(true); fs.writeFileSync(OUT,"),
])
edit('build.py',[
("def swap(text, old, new, where):      # (24 Dec 2026, H-REVIEW:",
'''# THE LIGHTER LISTS ARE CUT FROM OTHER MODELS' OWN TRIANGLES (assets/w55cuts.glb: tools/cutlists.mjs). A model made again no longer fits its lists, and the game then draws it whole and says nothing: the two leads' heads were made again in builds
# 173 to 175 and until 197 every soft-focus frame drew 144,000 triangles more. The file keeps the sha1 of each model it was cut from: one that is another file now stops the build (24 Dec 2026, H-SPEED)
def _lists_fresh(p='assets/w55cuts.glb'):
    b = pathlib.Path(p).read_bytes(); made = (json.loads(b[20:20 + int.from_bytes(b[12:16], 'little')])['scenes'][0].get('extras') or {}).get('made') or {}
    old = [f for f, h in made.items() if not pathlib.Path(f).exists() or hashlib.sha1(pathlib.Path(f).read_bytes()).hexdigest() != h]
    assert made and not old, f'{p}: ' + (f'its lists were cut from another {", ".join(old)} than the one here' if old else 'it does not say what its lists were cut from') + ', so those models would be drawn whole a second time in every soft-focus frame. Cut them again: node tools/cutlists.mjs masters/v33.0/props/cuts.json ' + p
_lists_fresh()

def swap(text, old, new, where):      # (24 Dec 2026, H-REVIEW:'''),
])
