import subprocess, re
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'
def merged(a,o,b):
    q=subprocess.run(['git','merge-file','-p',a,o,b],capture_output=True,text=True); return q.stdout
def one(x,a,b,n=1):
    assert x.count(a)==n,(x.count(a),a[:140]); return x.replace(a,b)
BL=re.compile(r'<<<<<<< [^\n]*\n([\s\S]*?)=======\n([\s\S]*?)>>>>>>> [^\n]*\n')
# ---- the chapter's faces
f='masters/v32.0/parts/c_zzface.js'; s=merged(S+'dir/tree/'+f,S+'dir/w/m268/'+f,S+'dir/w/hsnap/'+f); out=[]
for a,b in BL.findall(s):
    if 'const HIMSKN54' in a:
        r=one(a,"beside: !/[?&]opt=[^&]*faceBeside:0/.test(location.search), ","beside: BESIDE54, "); r=one(r,"mouth: { mm: mouthMm54, face: true, matte: true }","mouth: { mm: mouthMm54, face: true, matte: true, back: true }")
        l=[x for x in b.split('\n') if 'const BESIDE54' in x]; assert len(l)==1; r=l[0]+'\n'+r
    elif 'function hairTick()' in a: r=a.split('\n')[0]+'\n'; assert 'function hairTick()' in r
    elif 'P.faceNear = on' in a: r=one(a," if (P.loose) { P.loose.visible = !P.hidden && d < LOOSE54.far; if (P.loose.visible) looseLight54(); }","")
    elif 'function facesStand()' in a: r=one(a,"let r = LOOSE54.ready;","let r = true;")
    else: raise SystemExit('another: '+a[:600])
    out.append(r)
it=iter(out); s=BL.sub(lambda m: next(it),s); assert '<<<<' not in s
for a,b in (("lily: 0.20 } };","lily: 0.20, zavier: 0.21 } };"),("const n = NINE.find(n => cast[n] === P), T = TONE54[n];","const n = NINE.find(n => cast[n] === P) || (P === cast.zavier ? 'zavier' : ''), T = TONE54[n];"),("_h54.set(0, 0.085, 0.012)","_h54.set(0, n === 'zavier' ? 0.125 : 0.085, 0.012)")):
    if b not in s: s=one(s,a,b)
print('left of the loose hairs:',[l[:160] for l in s.split('\n') if 'LOOSE54' in l or '.loose' in l or 'STRAND54' in l or 'looseLand' in l])
open(S+'dir/w/c_zzface.joined.js','w',encoding='utf-8').write(s)
# ---- the light's table of mine
f='masters/v32.0/parts/c_castlight.js'; s=merged(S+'dir/tree/'+f,S+'dir/w/m268/'+f,S+'dir/w/hsnap/'+f); B=BL.findall(s); assert len(B)==1; r=one(B[0][0],"locks: (m) => !!m.userData.hr54,","hairline: true,"); s=BL.sub(lambda m:r,s); open(S+'dir/w/c_castlight.joined.js','w',encoding='utf-8').write(s)
# ---- the light engine of mine
f='src/light/index.mjs'; s=merged(S+'dir/tree/'+f,S+'dir/w/m268/'+f,S+'dir/w/hsnap/'+f); B=BL.findall(s); assert len(B)==2; H="hairline: true (a moving face whose own piece carries the edge of the hair too: dark paint on it is hair as on the rest; which dark paint is not, an eye, a brow, the chapter says in its own words), "; assert H in B[0][1]
r0=one(B[0][0],"has a law for its hair already, sheen,","has a law for its hair already, "+H+"sheen,"); R="if (Object.prototype.hasOwnProperty.call(m, 'onBeforeRender')) t.onBeforeRender = m.onBeforeRender; "; assert R in B[1][1]; r1=one(B[1][0],"t.needsUpdate = true; X.twins.set(m, t);","t.needsUpdate = true; "+R+"X.twins.set(m, t);"); it=iter([r0,r1]); s=BL.sub(lambda m: next(it),s); assert '<<<<' not in s; open(S+'dir/w/light.joined.mjs','w',encoding='utf-8').write(s); print('joined')
