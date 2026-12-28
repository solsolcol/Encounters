# join3.py : e5c3's parts joined to its faces (exact strings, each once)
def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:160]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
P = 'masters/v31.0/parts/'
ed(P + 'c_cast.js', [
 ("    function castOne(name, key, st) {\n", "    /* (v35.0, R291) WHO HAS A FACE THAT MOVES WEARS IT IN THE PLACE OF THE FULL BODY: the same body, `<key>hf` (c_zzface.js); where its file is not in the build, the full body as it was */\n    const FULL53 = (n) => (have('p53' + n + 'hf') ? 'p53' + n + 'hf' : 'p53' + n + 'h');\n    function castOne(name, key, st) {\n"),
 ("skins: { 0: key + 'h' }, blobW: 0.7", "skins: { 0: FULL53(name) }, blobW: 0.7"),
 ("    if (have('p53desmondh')) parseOnce('p53desmondh')", "    if (FULL53('desmond') === 'p53desmondh' && have('p53desmondh')) parseOnce('p53desmondh')"),
 ("    for (const [P0, a, b] of [[cast.lily, [0.206, 0.393, 0.071], [-0.210, 0.389, 0.066]], [cast.desmond, [0.191, 0.393, 0.075], [-0.226, 0.360, 0.016]]]) {\n", "    const PITS53 = { lily: [[0.206, 0.393, 0.071], [-0.210, 0.389, 0.066]], desmond: [[0.191, 0.393, 0.075], [-0.226, 0.360, 0.016]] };\n    for (const [P0, [a, b]] of [[cast.lily, PITS53.lily], [cast.desmond, PITS53.desmond]]) {\n"),
 ("      if (P0 && have(P0.key + 'h')) parseOnce(P0.key + 'h').then(", "      if (P0 && have(P0.key + 'h') && FULL53(P0.key.slice(3)) === P0.key + 'h') parseOnce(P0.key + 'h').then("),
 ("      peopleTick(wdt, st !== 'cine');\n      if (st !== 'cine') { peopleLevels(); lodTick(); }\n", "      if (FACES53) FACES53.before(); peopleTick(wdt, st !== 'cine');                // (their faces: c_zzface.js)\n      if (st !== 'cine') { if (FACES53) FACES53.near(); peopleLevels(); if (FACES53) FACES53.mid(); lodTick(); }\n      if (FACES53) FACES53.play(wdt, st);\n"),
 ("    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }", "    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)) && (!FACES53 || FACES53.stand()); }"),
])
ed(P + 'c_play.js', [("    function speakerStarts(name) {\n      const L = LINES[name],", "    function speakerStarts(name) {\n      if (FACES53) FACES53.say(name); const L = LINES[name],")])
ed(P + 'd_play.js', [("filmCut: (n, how) => { if (how !== 'draw') return; lodTick(); peopleLevels(); if (HIM53) HIM53.drawn(); },", "filmCut: (n, how) => { if (FACES53) FACES53.cut(n, how); if (how !== 'draw') return; lodTick(); peopleLevels(); if (FACES53) FACES53.mid(); if (HIM53) HIM53.drawn(); },")])
ed('masters/v31.0/assemble.py', [
 ("mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }\"),\n", "mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }\"\n     # a face whose file keeps its list ready made (tools/face/listpack.mjs) has no movements of its own to bring: their names and the list are laid on it as it lands\n     \"\\n          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }\"),\n    # a full body with a face that moves is opened in its turn, not all at once (src/faces/folk.mjs `turn`)\n    (\"      parseOnce(key).then(({ scene: src }) => {\\n        if (!alive || !P.model) return;\\n        const made = [];\", \"      (i === 0 && FACES53 && /hf$/.test(key) ? FACES53.turn(P, () => parseOnce(key)) : parseOnce(key)).then(({ scene: src }) => {\\n        if (!alive || !P.model) return;\\n        const made = [], kept = i === 0 && FACES53 && /hf$/.test(key) ? FACES53.kept(src) : null;\"),\n"),
])
ed('masters/v31.0/people/keys.json', [
 ("\"key\": \"p53pimh\", \"file\": \"p53pimh.glb\", \"note\": \"Pim's full body (300,000 triangles), drawn within 2.2 m and in close shots; bound at run time to p53pim's bones by name\"", "\"key\": \"p53pimhf\", \"file\": \"p53pimhf.glb\", \"note\": \"Pim's FULL body with a face that moves (v35.0, 28 Dec 2026, R291): p53pimh.glb itself, at rest the same person, with the finale's 73 movements, real teeth and a tongue (masters/v31.0/people/heads.sh pim); bound at run time to p53pim's bones by name; drawn whenever she is near enough to be read (c_zzface.js)\""),
 (" {\"group\": \"people\", \"key\": \"p53desmondh\", \"file\": \"p53desmondh.glb\", \"note\": \"Desmond's full body (300,000 triangles, every one the generator made), drawn within 2.2 m and in close shots; no takes of its own: bound at run time to p53desmond's bones by name (v26.5)\"},\n", ""),
])
s = open('masters/v31.0/people/keys.json', encoding='utf-8').read(); import re
i = s.index(',\n {"group": "people", "key": "p53lilyh"'); j = s.index('}', i) + 1; s = s[:i] + s[j:]; open('masters/v31.0/people/keys.json', 'w', encoding='utf-8').write(s); import json; print([r['key'] for r in json.loads(s)])
ed(P + 'a_head.js', [
 ("      'p53faces', 'p55zav', 'p55zavh', 'p55zavsk'\n", "      'p53faces', 'p55zav', 'p55zavh', 'p55zavsk',\n      /* Desmond and Auntie Lily with faces that move: the next chapter's own full bodies of the same two (their rows: masters/v32.0/people/keys.json; declared in `reuseInEpisode`) */\n      'p53desmondhf', 'p53lilyhf'\n"),
 ("      p55zavsk: \"his skin's own lines and shine\" },", "      p55zavsk: \"his skin's own lines and shine\",\n      p53desmondhf: \"Desmond himself with a face that moves: the full body episode 5 chapter 4 wears for the same man (v35.0, R291)\",\n      p53lilyhf: \"Auntie Lily herself with a face that moves: the full body episode 5 chapter 4 wears for the same woman\" },"),
])
