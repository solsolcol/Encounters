import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("    { const g = place('cab', 'w55cab', 0, 0, 0, 0, { parent: cabG, done: (m) => { const mc = cabMat(),",
 "    { const g = place('cab', 'w55cab', 0, 0, 0, 0, { parent: cabG, done: (m) => { m.traverse(o => { if (o.isMesh) o.encFirst = -1; });      // (v34.0, H-SPEED: drawn after the people in it and before the street: tools/patchthree.mjs, who stands in front is drawn first)\n      const mc = cabMat(),"),
("      glass.onBeforeRender = draw;\n",
 "      glass.onBeforeRender = draw; glass.encFirst = -3;      // (v34.0, H-SPEED: before every other solid thing, so its picture is made before the frame is begun, never in the middle of it: a phone's card would put the half-drawn frame away and fetch it back)\n"),
("      m.onBeforeRender = draw; }\n    function roadMirror(on)",
 "      /* (v34.0, H-SPEED) the road itself is see-through and among the last things drawn: its picture was made with the whole frame standing half done. A thing of no size, drawn before every solid one, asks for it; and what that drawing set for its own eye is put back for the picture, as after a glass */\n      const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); owned.push(g0); const m0 = B({ color: 0x000000, fog: false }); mats.push(m0);\n      const ask = new THREE.Mesh(g0, m0); ask.name = \"the wet road's picture, asked for before the frame\"; ask.frustumCulled = false; ask.encFirst = -3; ask.onBeforeRender = (r, sc, cam) => { if (MIR.busy) return; draw(r, sc, cam); filmLightAim(cam); mirrorOut(r, cam); }; m.add(ask); }\n    function roadMirror(on)"),
])
edit('masters/v33.0/props/cuts.json',[
('{"key": "w52chair", "file": "assets/w52chair.glb",','{"key": "w55bistro", "file": "assets/w55bistro.glb",'),
('{"key": "w52napkin", "file": "assets/w52napkin.glb",','{"key": "w55napkin", "file": "assets/w55napkin.glb",'),
('{"key": "e4phone", "file": "assets/e4phone.glb",','{"key": "w55handset", "file": "assets/w55handset.glb",'),
])
edit('build.py',[
("Cut them again: node tools/cutlists.mjs masters/v33.0/props/cuts.json ' + p\n",
 "Cut them again: node tools/cutlists.mjs masters/v33.0/props/cuts.json ' + p\n    # (and a model that goes by another name now: the finale's napkin, telephone and café chair were given names of their own on 23 Dec 2026, and nobody saw that their lists still said the old ones)\n    ch = pathlib.Path('src/chapters/e5/e5c5.js').read_text(encoding='utf-8'); gone = [f for f in made if f\"'{pathlib.Path(f).stem}'\" not in ch]\n    assert not gone, f'{p}: it holds lists for {\", \".join(gone)}, which the finale does not load under that name: write its name of today in masters/v33.0/props/cuts.json and cut the lists again'\n"),
])
