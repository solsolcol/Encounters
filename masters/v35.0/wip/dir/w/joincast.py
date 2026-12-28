import subprocess, re, os
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; f='src/faces/cast.mjs'
q=subprocess.run(['git','merge-file','-p',S+'him/t6/'+f,S+'dir/w/m268/'+f,S+'dir/w/hsnap/'+f],capture_output=True,text=True); s=q.stdout
B=re.findall(r'<<<<<<< [^\n]*\n([\s\S]*?)=======\n([\s\S]*?)>>>>>>> [^\n]*\n',s); print('conflicts',q.returncode,len(B))
def one(x,a,b):
    assert x.count(a)==1,(x.count(a),a[:100]); return x.replace(a,b)
out=[]
for i,(a,b) in enumerate(B):
    if 'return { fu, mouth' in a:
        r=one(a,"(part ? edgeKey(face) : '')","(part ? edgeKey(face) + (face && K.mouth && K.mouth.back ? 'b' : '') : '')"); r=one(r,"edgeHook(THREE, sh, { face })","edgeHook(THREE, sh, { face, back: !!(face && K.mouth && K.mouth.back) })")
    elif 'm.onBeforeCompile' in a and 'function light(cam)' in a:
        r=one(b,"if (eye) glintHook(sh, G);","if (eye) glintHook(sh, G, K.glintWide);"); r=one(r,"(eye ? 'g' : '')","(eye ? K.glintWide ? 'gw' : 'g' : '')")
        r=one(r,"function light(cam) { for","function light(cam) { if (K.glint) for"); r=one(r,"    const k = K.glint(), R","    if (!K.glint) return; const k = K.glint(), R")
    else: raise SystemExit('another conflict:\n'+a[:900]+'\n----\n'+b[:900])
    out.append(r)
it=iter(out); s=re.sub(r'<<<<<<< [^\n]*\n[\s\S]*?=======\n[\s\S]*?>>>>>>> [^\n]*\n',lambda m: next(it),s); assert '<<<<' not in s
open(S+'dir/w/cast.joined.mjs','w',encoding='utf-8').write(s); print(len(s))
i=s.index('function lightOne'); print(s[i:i+2600])
