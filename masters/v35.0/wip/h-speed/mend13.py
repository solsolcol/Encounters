import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/cutlists.mjs',[
("So the file keeps the sha1 of every model it was cut from, and build.py STOPS while one of them is another file now.\n",
 "So the file keeps the print of every shape it was cut from (its index's and its points' own stored bytes: a skin's weights, its paint or a take may change and the lists still lie on it), and build.py STOPS while one of them is another shape now.\n"),
("await Promise.all([MS.ready,","/* a mesh's own shape as its file keeps it (build.py `_shape` reads it the same way) */\nconst shapeOf = (file) => { const b = fs.readFileSync(file), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), at = (i) => { const v = j.bufferViews[j.accessors[i].bufferView], m = v.extensions?.EXT_meshopt_compression || v, o = 28 + n + (m.byteOffset || 0); return b.subarray(o, o + m.byteLength); };\n  return (name) => { const q = j.meshes[j.nodes.find(x => x.mesh !== undefined && (x.name || '') === name).mesh].primitives[0]; return crypto.createHash('sha1').update(at(q.indices)).update(at(q.attributes.POSITION)).digest('hex').slice(0, 16); }; };\nawait Promise.all([MS.ready,"),
("rep = []; made[S.file] = crypto.createHash('sha1').update(fs.readFileSync(S.file)).digest('hex');","rep = [], shape = shapeOf(S.file); made[S.file] = {};"),
("    rep.push(`${node.getName()} ${T0}: ${line.join(', ')}`); }","    if (line.length) made[S.file][node.getName()] = shape(node.getName()); rep.push(`${node.getName()} ${T0}: ${line.join(', ')}`); }"),
])
s=open(R+'build.py',encoding='utf-8').read(); a=s.index("# THE LIGHTER LISTS ARE CUT FROM OTHER MODELS' OWN TRIANGLES"); b=s.index("_lists_fresh()\n\ndef swap(")
new='''# THE LIGHTER LISTS ARE CUT FROM OTHER MODELS' OWN TRIANGLES (assets/w55cuts.glb: tools/cutlists.mjs). A model made again no longer fits its lists, and the game then draws it whole and says nothing: the two leads' heads were made again in builds
# 173 to 175 and until 197 every soft-focus frame drew 144,000 triangles more. The file keeps the print of each shape it was cut from (its index's and its points' own stored bytes): one that is another shape now stops the build (24 Dec 2026, H-SPEED)
def _shape(p, name):
    b = pathlib.Path(p).read_bytes(); n = int.from_bytes(b[12:16], 'little'); j = json.loads(b[20:20 + n]); h = hashlib.sha1()
    q = next((j['meshes'][x['mesh']]['primitives'][0] for x in j['nodes'] if 'mesh' in x and x.get('name', '') == name), None)
    for i in (q['indices'], q['attributes']['POSITION']) if q else ():
        v = j['bufferViews'][j['accessors'][i]['bufferView']]; v = (v.get('extensions') or {}).get('EXT_meshopt_compression') or v; o = 28 + n + v.get('byteOffset', 0); h.update(b[o:o + v['byteLength']])
    return h.hexdigest()[:16]
def _lists_fresh(p='assets/w55cuts.glb'):
    b = pathlib.Path(p).read_bytes(); made = (json.loads(b[20:20 + int.from_bytes(b[12:16], 'little')])['scenes'][0].get('extras') or {}).get('made') or {}
    old = [f'{f} ({m})' for f, L in made.items() for m, h in L.items() if not pathlib.Path(f).exists() or _shape(f, m) != h]
    assert made and not old, f'{p}: ' + (f'its lists were cut from another {", ".join(old)} than the one here' if old else 'it does not say what its lists were cut from') + ', so those models would be drawn whole a second time in every soft-focus frame. Cut them again: node tools/cutlists.mjs masters/v33.0/props/cuts.json ' + p
'''
names=s[a:b]; keep=''
i=names.find("    # (and a model that goes by another name now")
if i>=0: keep=names[i:]
s=s[:a]+new+(keep if keep else '')+s[b:]; open(R+'build.py','w',encoding='utf-8').write(s); print('build.py',bool(keep))
