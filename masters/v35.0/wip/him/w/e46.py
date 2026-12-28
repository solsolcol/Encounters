import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("const HAIR = { value: new THREE.Vector4(0, -999, 0, 0.175) };", "const HAIR = { value: new THREE.Vector4(0, -999, 0, 0.21) };      /* (his hair stands up fourteen centimetres over his brow: a ball of 0.175 round his head left its spikes out, and they alone gave back the lamps: \"a grey tuft on a black cap\") */\n "),
 ("const h = new THREE.Vector3(0, 0.085, 0.012).applyQuaternion(P.headRest)", "const h = new THREE.Vector3(0, 0.125, 0.012).applyQuaternion(P.headRest)"),
])
ed('masters/v32.0/parts/c_zzface.js',[
 ("ball: { mala: 0.30, meiling: 0.22, lily: 0.20 } };", "ball: { mala: 0.30, meiling: 0.22, lily: 0.20, zavier: 0.21 } };"),
 ("const n = NINE.find(n => cast[n] === P), T = TONE54[n];", "const n = NINE.find(n => cast[n] === P) || (P === cast.zavier ? 'zavier' : ''), T = TONE54[n];"),
 ("_h54.set(0, 0.085, 0.012)", "_h54.set(0, n === 'zavier' ? 0.125 : 0.085, 0.012)"),
])
p=R+'masters/v35.0/him/near.sh'; s=open(p,encoding='utf-8').read(); a='(cd "$ENC_DEPS" && node glbspot.mjs "$T/b.glb" "$T/c.glb" sheet="$T/s2.png")'; assert s.count(a)==1
s=s.replace(a,'$MP tools/face/flecks.py "$T/dump" "$T/s2.png" "$T/s3.png"      # (4: the light flecks in his dark hair, "white flecks in Zavier\'s hair", are the hair round them: 680 texels of the sheet, and the bare sheet beside his hair\'s charts)\n'+a.replace('s2.png','s3.png')); open(p,'w',encoding='utf-8').write(s); print('ok near.sh')
