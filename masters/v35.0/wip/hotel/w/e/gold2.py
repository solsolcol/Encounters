import sys,os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/gold/masters/v31.0/parts/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
ed('b_worldx_smoke.js',[
 ("return k * smoothstep(-0.035, 0.075, p.z) * exp(-sq((p.z - 0.095) / 0.095) - sq((p.y + 0.090) / 0.150)) * smoothstep(0.80, 1.0, p.x) * (1.0 - smoothstep(1.30, 1.46, p.x));","return k * (0.13 + smoothstep(-0.030, 0.070, p.z)) * exp(-sq(max(0.0, abs(p.z - 0.060) - 0.030) / 0.085) - sq((p.y + 0.060) / 0.165)) * smoothstep(0.80, 1.0, p.x) * (1.0 - smoothstep(1.30, 1.46, p.x));"),
 ("k *= uTh.w > 0.5 ? 0.45 * smoothstep(-0.34, -0.20, y) * (1.0 - smoothstep(-0.12, -0.03, y)) * smoothstep(-0.10, 0.05, o.z + d.z * t) : mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)), uK.w); }",
  "float z = o.z + d.z * t; k *= uTh.w > 0.5 ? 0.42 * smoothstep(-0.32, -0.18, y) * (1.0 - smoothstep(-0.09, 0.05, y)) * smoothstep(-0.06, 0.07, z) * (1.0 - smoothstep(0.13, 0.24, z)) : mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)) * (1.0 - smoothstep(0.05, 0.13, y) * smoothstep(0.09, 0.17, abs(z))), uK.w); }"),
 ("mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.82, 0.46), uTh.w)","mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.85, 0.55), uTh.w)"),
 ("mix(vec3(1.0, 0.57, 0.20), vec3(1.0, 0.80, 0.52), uTh.w)","mix(vec3(1.0, 0.57, 0.20), vec3(0.92, 1.0, 0.86), uTh.w)")])
ed('c_play.js',[("soft ? (lily ? 0.50 : 0.43) * k : 0, 1, null, 3.4, lily);","soft ? (lily ? 1.05 : 0.39) * k : 0, 1, null, lily ? 4.8 : 3.4, lily);")])
