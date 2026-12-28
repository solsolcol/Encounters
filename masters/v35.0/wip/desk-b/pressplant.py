import sys
p=sys.argv[1]+'src/main.js'; s=open(p,encoding='utf-8').read(); a="  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));\n  col = mix(col, vec3(lum), smoothstep(max(0.0, v0 - 0.25), v1, mv) * min(1.0, 0.4 + k));"
assert s.count(a)==1; s=s.replace(a,"  col *= 1.0 - 0.06 * k;\n"+a); open(p,'w',encoding='utf-8').write(s); print('PLANTED: the middle six in a hundred darker while pressed')
