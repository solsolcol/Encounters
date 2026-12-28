# p12.py: ending D: he steps clear of the wheel as he straightens, and the lens steps back four tenths of a second sooner, so all of him comes up inside the picture and his teacher is seen beside him
R='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/'; f='c_ufilm.js'; s=open(R+f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("put(P, KR.x + CLEAR_R * smo(c01((up - 0.8) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: up as the lens steps back from them, on his feet for his own word; and clear of the wheel once he is up: over his rise that took him out at the picture's edge, near enough to the lens to hide his teacher)",
    "put(P, KR.x + CLEAR_R * smo(c01((up - 0.35) / 0.7)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: up as the lens steps back from them, on his feet for his own word, clear of the wheel as he straightens: begun sooner, and with the lens still near, he came up at the picture's edge and hid his teacher)")
i=s.index("{ t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D"); s=s[:i]+s[i:].replace("{ t: E.rise + 3.4, name: 'rise', eye: S_EYE,","{ t: E.rise + 3.0, name: 'rise', eye: S_EYE,",1)
rep("{ t: E.rise + 5.4, name: 'stand', eye: D_ALL[0],","{ t: E.rise + 5.0, name: 'stand', eye: D_ALL[0],")
open(R+f,'w',encoding='utf-8').write(s); print('laid')
