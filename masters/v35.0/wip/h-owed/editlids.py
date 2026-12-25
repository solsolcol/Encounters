import subprocess,os
K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; f='src/faces/skin.mjs'
s=subprocess.run(['git','-C','/home/user/Encounters','show','HEAD:'+f],capture_output=True,text=True,check=True).stdout
a="""  rep('#include <morphnormal_vertex>', lids ? 'fxSum(); objectNormal += fxN + fxBN * lidW(position.xy);' : 'fxSum(); objectNormal += fxN + fxBN;');
"""
b="""  /* (A SHUT LID IS LESS ROUND THAN THE BALL UNDER IT. Its paint is even, but the light on its own roundness made a pale bead of it in a dark ring: the lid's middle as bright as her cheek, the crease over it a third of that (ending C, second 144.8 to 149.7: asleep, her head down). On
     the lid's own skin alone, by the lids' numbers, and only as far as the lid has come down, its roundness is turned seven tenths of the way to straight out of the face; open, nothing) */
  rep('#include <morphnormal_vertex>', lids ? 'fxSum(); objectNormal += fxN + fxBN * lidW(position.xy); { vec2 qN = position.xy * uLdR.xy + uLdR.zw; vec4 dN = texture2D(uLdD, clamp(qN, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vN = dN.r * 4.0 - 1.0, wN = uLdB * step(0.0, qN.x) * step(qN.x, 1.0) * step(0.0, qN.y) * step(qN.y, 1.0) * smoothstep(-1.0, -0.35, vN) * smoothstep(vN - 0.05, vN + 0.05, uLdB) * smoothstep(0.0, 0.18, dN.b) * smoothstep(0.0, 0.18, 1.0 - dN.b) * smoothstep(0.003, 0.0062, dN.g * 0.016); objectNormal = mix(normalize(objectNormal), vec3(0.0, 0.0, 1.0), 0.7 * wN); }' : 'fxSum(); objectNormal += fxN + fxBN;');
"""
assert s.count(a)==1; t=s.replace(a,b)
for d,x in (('a',s),('b',t)):
    p=K+'pl/'+d+'/'+f; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(x)
