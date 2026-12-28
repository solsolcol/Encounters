# edit275.py: small mends laid straight on the landing version (w/g/fin.index) and, where the file is mine, on ag/dir3/tree too
import subprocess,sys,os
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; env=dict(os.environ,GIT_DIR=D+'w/g/.git',GIT_INDEX_FILE=D+'w/g/fin.index')
def g(*a,inp=None):
    r=subprocess.run(['git',*a],capture_output=True,input=inp,env=env)
    if r.returncode: sys.exit('git '+' '.join(a)[:100]+': '+r.stderr.decode()[-300:])
    return r.stdout
def one(s,a,b,w=''):
    assert s.count(a)==1,(w,s.count(a),a[:140]); return s.replace(a,b)
P='masters/v31.0/parts/'
def edit(f,pairs,mine=False):
    s=g('cat-file','blob',':'+P+f).decode()
    for a,b in pairs: s=one(s,a,b,f)
    h=g('hash-object','-w','--stdin',inp=s.encode()).decode().strip(); g('update-index','--add','--cacheinfo',f'100644,{h},{P+f}')
    if mine:
        p=D+'tree/'+P+f; t=open(p,encoding='utf-8').read()
        for a,b in pairs: t=one(t,a,b,'tree '+f)
        open(p+'.n','w',encoding='utf-8').write(t); os.replace(p+'.n',p)
    print(f,len(pairs),'laid',h[:8])
# 1 THE PICTURE OF A WELCOME: nearer, from his thighs up; and when he is past, the lens looks down at the sill
z=g('cat-file','blob',':'+P+'z_shots.js').decode(); i=z.index("        Object.assign({ t: O.room - 0.53, light: 'WELCOME',"); j=z.index('\n',i); old=z[i:j]; why=old[old.index("why: '")+6:old.index("' }, DOORIN(0))")]
new="""        /* (MAIN's reader, 28 Dec 2026: from further off it was two shoes and two arms. A longer lens on the same spot: the door is the frame of him, from his thighs up. He goes past; the lens does not go with him: it looks down, at the sill) */
        Object.assign({ t: O.room - 0.53, only: 'phone', light: 'WELCOME', why: '"""+why+"""' }, DOORIN(0), { at: [1.0, 1.42, -5.5], fov: 28, to: { at: [1.0, 0.44, -5.5] }, starts: 2.55, ends: 3.5 }),
        Object.assign({ t: O.room - 0.53, only: 'desktop', light: 'WELCOME', why: '"""+why+"""' }, DOORIN(0), { at: [1.0, 1.42, -5.5], fov: 27, to: { at: [1.0, 0.44, -5.5] }, starts: 2.85, ends: 3.75 }),"""
a14="focus: 'zavier', light: 'HALLDOOR', why: 'WHO LETS HIM IN:"
edit('z_shots.js',[(old,new),(a14,"focus: 'zavier', soft: 0.55, light: 'HALLDOOR', why: 'WHO LETS HIM IN:")],mine=True)
# 2 the town on the pane fades toward him, and does not stop in an oval
c=g('cat-file','blob',':'+P+'c_yfilm.js').decode(); a="for (let i = 0; i < 7; i++) { const q = 1.34 - 0.055 * i; g.globalAlpha = 0.34;"
edit('c_yfilm.js',[(a,"for (let i = 0; i < 16; i++) { const q = 2.6 - 0.105 * i; g.globalAlpha = 0.19;")],mine=True)
# 3 the little house's two strings of lamps hang from its own corners: the eaves' (0.345, 0.30) and the table's two end posts
edit('b_worlds_street.js',[("e = 0.402, zf = 0.396, zb = -0.424;","e = 0.352, zf = 0.318, zb = -0.372;"),
  ("swag(Rl, [sx - 0.46, sz + 0.464], [sx + 0.46, sz + 0.464], 1.436, 0.050, 4, 2);","swag(Rl, [sx - 0.462, sz + 0.432], [sx + 0.462, sz + 0.432], 1.402, 0.046, 4, 2);      /* (its wire is tied to the two posts: it had ended in the air) */"),
  ("for (const L of [E, Rl]) { wire(L);","for (const L of [E, Rl]) { wire(L === Rl ? [[sx - 0.462, 1.398, sz + 0.432], ...L, [sx + 0.462, 1.398, sz + 0.432]] : [...L, L[0]]);")])
# 4 the street's lamps: the glass under each head burns (its light lay on the road, its halo in the air, and the head was black)
edit('b_world.js',[("        lathe(mSteelDark, [[0.0, 0], [0.18, 0.02], [0.2, 0.08], [0.0, 0.1]], px, 8.45, pz - 1.3, 12);","        lathe(mSteelDark, [[0.0, 0], [0.18, 0.02], [0.2, 0.08], [0.0, 0.1]], px, 8.45, pz - 1.3, 12); lathe(mSodium, [[0.0, -0.052], [0.10, -0.040], [0.162, -0.008], [0.170, 0.012], [0.0, 0.012]], px, 8.45, pz - 1.3, 12);"),
  ("      for (const [px, pz] of poles) { post(mPole,","      const mSodium = B({ color: 0xffc27a }); for (const [px, pz] of poles) { post(mPole,")])
# 5 his marks at 304: he stands in the door until the breath is out, and comes in without hurry
h=D+'w/himeng/parts/c_zzahim.js'; t=open(h,encoding='utf-8').read(); a="[24.91, 0.42, -5.6], [25.12, 0.42, -5.6], [25.95, 1.05, -5.58], [26.8, 2.0, -5.15], [27.55, 2.58, -4.45], [28.2, 3.2, -3.78]"; b="[24.91, 0.42, -5.6], [25.5, 0.42, -5.6], [26.3, 1.05, -5.58], [27.1, 2.0, -5.15], [27.8, 2.58, -4.45], [28.4, 3.2, -3.78]"
t=one(t,a,b,'himeng'); open(h,'w',encoding='utf-8').write(t); f='c_zzahim.js'; edit(f,[(a,b)])
