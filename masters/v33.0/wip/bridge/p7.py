B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("uPx: { value: new THREE.Vector2(1, 1) }, uC: { value: new THREE.Color(...col) } }), transparent: true,","uPx: { value: new THREE.Vector2(1, 1) }, uC: { value: new THREE.Color(...col) } }), side: THREE.DoubleSide, transparent: true,")
rep("uHalf: { value: new THREE.Vector2(gw / 2, gh / 2) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,","uHalf: { value: new THREE.Vector2(gw / 2, gh / 2) } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,")
rep("new THREE.PlaneGeometry(420, 90)","new THREE.PlaneGeometry(420, 330)")
rep("vec3(0.006, 0.010, 0.018) * exp(-abs(y) / 26.0);","vec3(0.006, 0.010, 0.018) * exp(-abs(y) / 22.0);")
rep("if (tb > 0 && tb < 1.1) FU.uWave.value.set(tb * 2.3, Math.min(1, tb / 0.05) * Math.pow(1 - tb / 1.1, 1.5) * 1.2);","if (tb > 0 && tb < 0.45) FU.uWave.value.set(tb * 2.6, Math.min(1, tb / 0.05) * Math.pow(1 - tb / 0.45, 1.5) * 1.2);")
rep("[0.62, 0.74, 0.90], 6.0);","[0.62, 0.74, 0.90], 4.2);")
rep("[1.9, 0.62, 0.18], 11.0);","[1.9, 0.62, 0.18], 7.0);")
open(p,'w',encoding='utf-8').write(s); print('ok')
