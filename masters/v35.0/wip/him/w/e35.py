import sys
R=sys.argv[1].rstrip('/')+'/'; p=R+'masters/v31.0/assemble.py'; s=open(p,encoding='utf-8').read()
a='''"const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"),'''
assert s.count(a)==1
b='''"const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"
     # (a face whose file keeps its list ready made, tools/face/listpack.mjs: Master Zavier's p55zavn. Its movements' names and the list are laid on it as it lands)
     "\\n          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }"),
    ("      parseOnce(key).then(({ scene: src }) => {\\n        if (!alive || !P.model) return;\\n        const made = [];", "      parseOnce(key).then(({ scene: src }) => {\\n        if (!alive || !P.model) return;\\n        const made = [], kept = i === 0 && ctx.faces && ctx.faces.kept ? ctx.faces.kept(src) : null;"),'''
s=s.replace(a,b); open(p,'w',encoding='utf-8').write(s); print('ok v31 assemble')
