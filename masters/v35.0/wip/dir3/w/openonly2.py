import re,os,subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; P=D+'tree2/masters/v31.0/parts/'; TR=D+'tree/masters/v31.0/parts/'; M='/home/user/Encounters'; H=open(D+'w/open.base').read().strip()
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:150]); return s.replace(a,b)
tip=subprocess.run(['git','-C',M,'show',H+':masters/v31.0/parts/c_yfilm.js'],capture_output=True,text=True,check=True).stdout; wr(D+'w/cy.tip',tip)
df=subprocess.run(['diff','-U0',D+'w/cy.tip',TR+'c_yfilm.js'],capture_output=True,text=True).stdout.split('\n'); out=df[:2]; keep=False
for l in df[2:]:
    m=re.match(r'@@ -(\d+)',l)
    if m: keep=int(m[1])<=103 and int(m[1]) not in (25,39,47)
    if keep: out.append(l)
wr(D+'w/cy.patch','\n'.join(out)+'\n'); wr(P+'c_yfilm.js',tip); r=subprocess.run(['patch','-s','--no-backup-if-mismatch',P+'c_yfilm.js',D+'w/cy.patch'],capture_output=True,text=True); print('patch',r.returncode,r.stdout[:300],r.stderr[:300])
c=rd(P+'c_yfilm.js'); mine=rd(TR+'c_yfilm.js')
c=one(c,"          f1Look(typeof lk === 'function' ? lk(t) : lk);\n","          /* (v35.0, z_shots.js) in a film shot again a picture of the list may say its own light */\n          if (name === 'open') { const q = shotF(name, t); lightF(q && q.light ? q.light : typeof lk === 'function' ? lk(t) : lk); } else f1Look(typeof lk === 'function' ? lk(t) : lk);\n")
c=one(c,"card508.visible = false; if (onEnd) onEnd(); }","card508.visible = false; if (name === 'open') { WORLD.light('w508', null); WORLD.light('shrine', null); footLight(0); glassTown(false); } if (onEnd) onEnd(); }")
L=c.split('\n'); k=[i for i,l in enumerate(L) if 'function placeW(o)' in l]; assert len(k)==1; del L[k[0]-1:k[0]+1]; c='\n'.join(L)
i=mine.index("    /* THE LIGHT UNDER HIS SHUT DOOR"); j=mine.index("    /* HIS BREATH OVER THE TWO ON THE SOFA",i); foot=mine[i:j]
i=mine.index("    const _lz = [0, 1.5, 0]; const atHim"); j=mine.index("    function desDoor(",i); help_=mine[i:j]
a="    function picOpen(T) {"; c=one(c,a,help_+foot+a); wr(P+'c_yfilm.js',c)
z=rd(D+'w/zs.tmp'); z=one(z,"return SHOTS[name] && T ? SHOTS[name](T) : null; };","return ON53.includes(name) && SHOTS[name] && T ? SHOTS[name](T) : null; };"); wr(P+'z_shots.js',z)
h=rd(P+'c_zzahim.js'); h=one(h,"films: [FILMSAPI.films, ['open', 'door', 'lift'], FILMSAPI]","films: [FILMSAPI.films, ['open'], FILMSAPI]"); wr(P+'c_zzahim.js',h); print('films laid')
