B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/'
def rep(f,pairs):
    s=open(B+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(B+f,'w',encoding='utf-8').write(s)
rep('b_worldu_above.js',[("    const ABOVE55 = { g: null, tris: 0, houses: 0 };\n","")])
s=open(B+'b_world.js',encoding='utf-8').read(); a="    const CARS55 = { sets: [], c: new THREE.Color(), m: new THREE.Matrix4() };"
assert s.count(a)==1; s=s.replace(a,"    const ABOVE55 = { g: null, m: null, lamps: [], pools: [], standing: [], houses: 0 };                          // (what is drawn from a room only: b_worldu_above.js)\n"+a); open(B+'b_world.js','w',encoding='utf-8').write(s); print('ok')
