# mend65.py <folder>/ : a strength of light nobody has ever seen, taken out
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("        filmLightAim(cam, 1.9);                                                       // (the people in the glass lit for the glass's own eye: c_cast.js)\n",""),
])
edit('masters/v33.0/parts/c_cast.js',[
("and his reflection spoke out of the dark). `k`: the key's strength in it (a mirror's glass takes some of the light away) */\n",
 "and his reflection spoke out of the dark) */\n"),
("    function filmLightAim(cam, k = 1) {\n      FLU.kc.value.copy(flKey).multiplyScalar(k); { const g = k > 1 ? 1 + (k - 1) * 0.5 : k; for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0] * g, flFace.g * f[1] * g, flFace.b * f[2] * g); } }\n",
 "    function filmLightAim(cam) {\n      FLU.kc.value.copy(flKey); for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0], flFace.g * f[1], flFace.b * f[2]); }\n"),
])
