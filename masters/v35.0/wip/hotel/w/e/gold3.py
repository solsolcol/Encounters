import sys,os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/gold/masters/v31.0/parts/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
ed('b_worldx_smoke.js',[("smoothstep(0.05, 0.13, y) * smoothstep(0.09, 0.17, abs(z))","smoothstep(0.05, 0.13, y) * smoothstep(0.125, 0.20, abs(z))"),("k *= uTh.w > 0.5 ? 0.42 * smoothstep(","k *= uTh.w > 0.5 ? 0.30 * smoothstep(")])
ed('c_play.js',[("(lily ? 1.05 : 0.39) * k","(lily ? 0.62 : 0.39) * k")])
