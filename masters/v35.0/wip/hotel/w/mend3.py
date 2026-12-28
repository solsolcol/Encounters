import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worldl_light.js',[
 # what a polished floor gives back is the light that comes from where it looks, not the light that falls on it
 ("vec3 rs = rE * RECIPROCAL_PI; radiance = mix(radiance, rs * uRLp.y * (0.55 + 0.45 * min(radiance * 2.2, vec3(2.5))), on * rsp);","vec3 rr = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix), rs = rlAll(rp + rr * 0.25, rr, rw) * uRLp.z * RECIPROCAL_PI; radiance = mix(radiance, rs * uRLp.y * (0.55 + 0.45 * min(radiance * 2.2, vec3(2.5))), on * rsp);"),
 ("radiance += ptGlass(vRLp, inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix), material.roughness); }","radiance += ptGlass(vRLp, rr, material.roughness); }"),
 # the canopy's shadow
 ("nl = max(0.0, dot(n, L) * l * 0.94 + 0.06); c +=","nl = max(0.0, dot(n, L) * l * 0.94 + 0.06); if (p.y < 3.17) { float t = (3.17 - p.y) / L.y; vec2 h = p.xz + L.xz * t; nl *= 1.0 - 0.92 * smoothstep(2.35, 2.05, abs(h.x)) * smoothstep(64.85, 64.55, h.y); } c +="),
 ("s: 0.6 }, c5:","s: 1 }, c5:"),("k: 1, keep: 0.10, s: 0.6 },\n      car3:","k: 1, keep: 0.10, s: 1 },\n      car3:"),
 ("    const RLKEEP = {","    /* (the numbers above, for whoever sets them from pictures: tools/probes/lab.mjs, `pre: 'W.lightTable().RLAT.lob.k = 2'`) */\n    function lightTable() { return { RLP, RLAT, RLG, RLPT, RLU, ST53 }; }\n    const RLKEEP = {"),
])
ed(D+'b_world.js',[("curtainsAt, key: keyOn, doorGlass,","curtainsAt, key: keyOn, doorGlass, lightTable,"),
 ("wPic(wVeneer(53006, [118, 78, 48], true), 1.0, 1.0)","wPic(wVeneer(53006, [118, 78, 48]), 1.0, 1.0)")])
ed(D+'b_worldh_hall.js',[
 ("const wall = (s, d0, d1, ya, yb, t, m, r = 0.002) => rbox(m, X + s * (x1 - t / 2), (ya + yb) / 2, z((d0 + d1) / 2), t, yb - ya, d1 - d0, r),","const wall = (s, d0, d1, ya, yb, t, m, r = 0.002) => rbox(m, X + s * (x1 - t / 2), (ya + yb) / 2, z((d0 + d1) / 2), d1 - d0, yb - ya, t, r, Math.PI / 2),"),
])
ed(D+'b_worlds_street.js',[("s, [0.62, 0.72, 0.30]); }","s, [0.62, 0.72, 0.11]); }")])
