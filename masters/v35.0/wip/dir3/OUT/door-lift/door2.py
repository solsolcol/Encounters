# door2.py <copy>: his marks, his looks, his face; the pictures of THE DOOR. After door1.py
import sys
C=sys.argv[1]+'/masters/v31.0/parts/'
def edit(f,ps):
    s=open(C+f,encoding='utf-8').read()
    for a,b in ps:
        n=s.count(a); assert n==1,(f,n,a[:100]); s=s.replace(a,b)
    open(C+f,'w',encoding='utf-8').write(s); print(f,len(ps))
s=open(C+'c_zzahim.js',encoding='utf-8').read(); i=s.index("        door: (T) => [[T.open - 0.24, {"); j=s.index("\n",i)
s=s[:i]+"""        door: (T) => [[T.open - 0.24, { x: 0.62, z: -73.6, ry: Math.PI / 2, at: [3, 1.1, -73.6] }], [T.open + 2.75, null], [T.strike, { x: 0.62, z: -73.6, ry: Math.PI / 2, at: [5, 1.35, -72.8] }], [T.hit, { x: -0.55, z: -73.68, ry: Math.PI / 2, bent: true }], [T.ds53d2 - 0.1, null], [T.pull + 0.75, { x: 0.02, z: -73.7, ry: Math.PI / 2 }], [T.gather - 0.1, null]],"""+s[j:]
s=s.replace("        door: (T) => [[T.hit + 1.18, T.end, [1.0, 1.35, -73.6]]],","        door: (T) => [[T.open - 0.3, T.open + 1.75, [3.6, 0.8, -73.3]], [T.open + 1.75, T.open + 2.75, [5.2, 1.3, -72.7]], [T.strike, T.hit + 0.1, [5.0, 1.36, -72.8]], [T.hit + 3.0, T.pull + 2.6, [1.0, 1.35, -73.6]], [T.pull + 2.6, T.end, [1.5, 1.62, -73.4]]],")
a="films: [FILMSAPI.films, ['open'], FILMSAPI]"; assert s.count(a)==1; s=s.replace(a,"films: [FILMSAPI.films, ['open', 'door'], FILMSAPI]")
a="      deeds: { open: () => ["; assert s.count(a)==1; s=s.replace(a,"      deeds: { door: (T, F) => [...F.fear(T.strike + 0.02, T.hit - T.strike + 0.12), ...F.hurt(T.hit + 0.35, T.chant - 0.3), ...F.hurt(T.blow + 1.4, T.gather, 0.6)], open: () => [")
open(C+'c_zzahim.js','w',encoding='utf-8').write(s); print('c_zzahim')
edit('c_yfilm.js',[
("    const shotF = (name, t) => SHOTS53.at(","    const SILL53 = [FL5.x + 0.70, 1.62, FL5.z + doorZ(3)];      // (his eyes on 508's sill, looking in: the door's film)\n    const shotF = (name, t) => SHOTS53.at("),
("const blowEye = [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], blowAt = [D.x + 0.6, 1.25, D.z];","const blowEye = [FL5.x - 0.50, 0.93, D.z - 0.06], blowAt = [D.x + 0.6, 1.25, D.z];      // (from where he sits against the shut door opposite)"),
("          if (i === F.tubes.length - 1) k = Math.max(k, 0.5);","          if (t >= T.hit + 0.6 && t < T.blow + 1.1 && Math.abs(tz - D.z) < 1.3) k = 0.07 + 0.26 * Math.max(0, Math.sin(t * 23) * Math.sin(t * 7.1 + 1.3));      // (the tube over 508's door will not quite die)\n          if (i === F.tubes.length - 1) k = Math.max(k, 0.5);"),
])
s=open(C+'z_shots.js',encoding='utf-8').read(); i=s.index("      door: (T) => [\n"); j=s.index("\n      ],\n",i)+len("\n      ],\n")
new=open(sys.argv[2],encoding='utf-8').read(); s=s[:i]+new+s[j:]
a="const ON53 = ['open'];"; assert s.count(a)==1; s=s.replace(a,"const ON53 = ['open', 'door'];")
a="return !q || !!q.eyes; }"; assert s.count(a)==1; s=s.replace(a,"return !q || !!q.eyes || !!q.his; }")
a="    const DOORIN = (z0) => Object.assign({ wide: [5.2, 1.3, -4.7 + z0], at: [1.0, 1.15, -5.5 + z0], fov: [62, 46], focus: null }, H0);"; assert s.count(a)==1
s=s.replace(a,a+"\n    /* the same as the opening left it: whoever stands in the door from his belt up, the door the frame round him */\n    const WELCOME = (z0) => Object.assign(DOORIN(z0), { at: [1.0, 1.565, -5.5 + z0], fov: 23 });")
open(C+'z_shots.js','w',encoding='utf-8').write(s); print('z_shots')
edit('c_yfilm.js',[("if (name === 'open') { const q = shotF(name, t); lightF(q && q.light ? q.light : typeof lk === 'function' ? lk(t) : lk); } else f1Look(typeof lk === 'function' ? lk(t) : lk);",
 "const q = shotF(name, t); if (q) lightF(q.light ? q.light : typeof lk === 'function' ? lk(t) : lk); else f1Look(typeof lk === 'function' ? lk(t) : lk);")])
