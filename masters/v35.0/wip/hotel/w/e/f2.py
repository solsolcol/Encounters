import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a=s.index("      /* (two pits and a mouth that opens as it comes:"); b=s.index("      /* (blood red along the cracks of it, and only where it is deep) */"); s=s[:a]+"""      /* (its front is dimly lit from within, and in that dim red there are two hollows and a mouth that opens as it comes: no line round anything, one eye larger than the other, all of it pulled about by the smoke's own turning, so that one is never sure what one saw) */
      + '  if (uFc > 0.0 && uK.y < 0.5) { float g = mix(1.0, wide, 0.85); vec2 z = vec2(q.z + (n - 0.5) * 0.16 * g, q.y + (a - 0.5) * 0.17 + (b - 0.5) * 0.05); float s = abs(z.x) / g, k = z.x > 0.0 ? 1.18 : 0.90, ov = length((z - vec2(0.0, 1.29)) / vec2(0.285 * g, 0.50 + 0.05 * r));\\n'
      + '    float ey = exp(-sq((s - 0.118) / (0.062 * k)) - sq((z.y - 1.485 + 0.42 * (s - 0.118) * g) / (0.056 * k))), my = 1.135 - 0.13 * r, mh = 0.055 + 0.215 * r, mo = exp(-pow(length(vec2(z.x / ((0.070 + 0.036 * r) * g), (z.y - my) / mh)), 3.2) * 0.9);\\n'
      + '    float L = 0.34 + 0.62 * exp(-sq((s - 0.178) / 0.060) - sq((z.y - 1.375) / 0.070)) + 0.50 * exp(-sq((s - 0.10) / 0.085) - sq((z.y - 1.585) / 0.036)) + 0.55 * exp(-sq(z.x / (0.021 * g)) - sq((z.y - 1.405) / 0.085)) + 0.45 * exp(-sq(z.x / (0.100 * g)) - sq((z.y - my + mh + 0.055) / 0.045));\\n'
      + '    fr = L * (1.0 - smoothstep(0.50, 1.02, ov)) * (1.0 - 0.99 * smoothstep(0.10, 0.62, ey)) * (1.0 - 0.99 * smoothstep(0.12, 0.60, mo)) * (0.45 + 1.1 * n) * smoothstep(0.75, 0.15, q.x) * uFc; }\\n'
"""+s[b:]
a="* (1.0 - 0.75 * uFc) + fr * 1.15;\\n"; assert s.count(a)==1; s=s.replace(a,"* (1.0 - 0.92 * uFc) + fr * 0.92;\\n")
a="+ vec3(0.30, 0.050, 0.020) * hot * hot * hot;"; assert s.count(a)==1; s=s.replace(a,"+ vec3(0.30, 0.050, 0.020) * min(1.4, hot * hot * hot);")
a="      + 'float n3(vec3 p) { return texture(tN, p).r; }\\n'"; assert s.count(a)==1,s.count(a); s=s.replace(a,"      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\n'")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
