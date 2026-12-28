import sys,os
P=sys.argv[1]
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
ed('b_worldx_smoke.js',[
 # her wisp: narrow, dense enough to be seen, gone as it has passed
 ("rad = (0.016 + mix(0.150, 0.235, uK.w) * pow(x + 1e-4, 0.85))","rad = (0.016 + mix(mix(0.150, 0.235, uK.w), 0.115, uTh.w) * pow(x + 1e-4, 0.85))"),
 ("exp(-1.9 * max(0.0, T - 0.42 - 0.20 * uK.w))","exp(-1.9 * max(0.0, T - 0.42 - 0.20 * uK.w)) * (1.0 - uTh.w * smoothstep(0.38, 0.62, T))"),
 ("k *= uTh.w > 0.5 ? 0.30 * smoothstep(-0.32, -0.18, y) * (1.0 - smoothstep(-0.09, 0.05, y)) * smoothstep(-0.06, 0.07, z) * (1.0 - smoothstep(0.13, 0.24, z)) :","k *= uTh.w > 0.5 ? 1.0 :"),
 ("k *= smoothstep(0.06 + 0.50 * uK.w, 0.30 + 0.72 * uK.w, t)","k *= smoothstep(0.06 + mix(0.50, 0.30, uTh.w) * uK.w, 0.30 + mix(0.72, 0.48, uTh.w) * uK.w, t)")])
ed('c_play.js',[
 ("      plumeLay(V, T, from, dir, soft ?","      /* (over Lily the breath itself is seen: a wisp that goes by on her right, past the jaw and the neck: it leaves a hand's breadth beside the lens and a little under it, and turns in toward her) */\n      const by = lily ? [from[0] - dir[2] * 0.150, from[1] - 0.040, from[2] + dir[0] * 0.150] : from, to = lily ? [dir[0] + dir[2] * 0.045, dir[1] - 0.005, dir[2] - dir[0] * 0.045] : dir;\n      plumeLay(V, T, by, to, soft ?"),
 ("(lily ? 0.62 : 0.30) * k","(lily ? 0.76 : 0.30) * k")])
