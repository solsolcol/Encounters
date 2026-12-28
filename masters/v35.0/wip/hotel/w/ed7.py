import sys,re
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worlds_street.js',[
 ("const x = X + 1.2, y = 3.045, z = Z + 4.66, c = Math.cos(0.77), s = Math.sin(0.77),","const x = X + 1.2, y = 2.895, z = Z + 4.71, c = Math.cos(0.75), s = Math.sin(0.75),"),
 ("bar(mSteelDark, [x - 0.115, y + 0.075, z], [x - 0.115, y - 0.02, z], 0.006, 5); bar(mSteelDark, [x + 0.115, y + 0.075, z], [x + 0.115, y - 0.02, z], 0.006, 5);","for (const e of [-0.112, 0.112]) bar(mSteelDark, [x + e, y + 0.10, z], [x + e, y - 0.02, z], 0.006, 5);"),
])
ed(D+'b_worldl_light.js',[
 ("vec3 L = vec3(1.2, 3.02, 64.66) - p; float d2 = dot(L, L), l = inversesqrt(d2 + 1e-4), c = dot(L, vec3(0.0, 0.6931, -0.7208)) * l;","vec3 L = vec3(1.2, 2.87, 64.75) - p; float d2 = dot(L, L), l = inversesqrt(d2 + 1e-4), c = dot(L, vec3(0.0, 0.685, -0.7285)) * l;"),
])
ed(D+'b_worldh_hall.js',[
 ("{ const ux = X + 2.92, uz = z - 0.30;","{ const ux = X + 4.36, uz = z - 0.30;"),
 ("'rgba(255,255,250,0.045)' : 'rgba(40,30,20,0.040)'","'rgba(255,255,250,0.034)' : 'rgba(40,30,20,0.026)'"),
 ("const a = 0.10 + r() * 0.26, px = i * 256 + 10 + r() * 236, py = j * 256 + 10 + r() * 236; x.fillStyle = `rgba(70,62,50,${a})`; if (r() < 0.86) x.fillRect(px, py, 1, 1); else x.fillRect(px, py, 2 + r() * 5, 1);","const a = 0.08 + r() * 0.18, px = i * 256 + 10 + r() * 236, py = j * 256 + 10 + r() * 236; x.fillStyle = `rgba(96,88,76,${a})`; if (r() < 0.93) x.fillRect(px, py, 1, 1); else x.fillRect(px, py, 2 + r() * 2, 1);"),
 ("    /* the row of floors, one picture for every car,","    /* (for the picture from across the road that is there to be counted: the plant at the right of the door stands aside, k 0 its place, 1 a step and a half along the glass) */\n    function plantAside(k) { const p = things.plantR; if (p) p.position.x = LOB.x + 1.75 + 1.20 * c01(k || 0); }\n    /* the row of floors, one picture for every car,"),
 # the round lamps have a small bloom of their own (those that go out after midnight apart from those that stay)
 ("      /* what the ceiling carries besides: a smoke alarm","      { const L = (n) => HALLDOWN[n].map(([dx, dz]) => [X + dx, H - 0.02, Z + dz, 0.40, 0xffd6a0, 0.42]); HALLPANE.glow = glowField([...L('door'), ...L('lift')], 'lobby', gL); glowField([...L('sofa'), ...L('desk')], 'lobby', gL); }\n      /* what the ceiling carries besides: a smoke alarm"),
])
ed(D+'b_world.js',[
 ("curtainsAt, key: keyOn, doorGlass, lightTable,","curtainsAt, key: keyOn, doorGlass, plantAside, lightTable,"),
 ("fanAt(0); doorGlass(0, 'both');","fanAt(0); doorGlass(0, 'both'); plantAside(0);"),
 ("GLASS53 = { q: null, m: null },","GLASS53 = { q: null, m: null }, FLOOD53 = { m: null },"),
])
R=D+'b_worldr_rooms.js'; s=open(R,encoding='utf-8').read()
a="      if (name === 'r304') pane53(R.P, 0, zb + 0.77, zt - 0.77, 0.89, 2.16, g3);\n"; assert s.count(a)==1; s=s.replace(a,'')
i=s.index("    function pane53("); j=s.index("    /* A MADE BED IS NOT A BOARD:"); k=s.rindex("\n    /*",0,i)+1; print('taken out:',s[k:i][:300]); s=s[:k]+s[j:]
a=s[s.index("const r = rng(seed), PX = [0.43,"):s.index("      const F = []; for (let i = 0; i < 7; i++) F.push(")]
T=open('/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/clothtab.txt').read().strip()
s=s.replace(a,"""const r = rng(seed), BX = [-0.43, -0.42, -0.41, -0.395, -0.37, -0.33, -0.26, -0.15, 0, 0.15, 0.26, 0.33, 0.37, 0.395, 0.41, 0.42, 0.43], BZ = [-0.262, -0.21, -0.13, -0.04, 0.05, 0.13, 0.19, 0.25, 0.32, 0.42, 0.50, 0.535], BY = bedTop53();
      const base = (x, z) => { let i = 0, j = 0; while (i < 15 && x > BX[i + 1]) i++; while (j < 10 && z > BZ[j + 1]) j++; const u = Math.max(0, Math.min(1, (x - BX[i]) / (BX[i + 1] - BX[i]))), v = Math.max(0, Math.min(1, (z - BZ[j]) / (BZ[j + 1] - BZ[j]))), q = (a, b) => BY[b * 17 + a]; return 0.38 + 1e-4 * ((q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v); };
""")
a="p.setY(i, base(x) + (z > 0.2 && x < 0 ? 0.004 * Math.min(1, (z - 0.2) * 6) : 0) - 0.0014 * (1 - k) + (0.0016 + Math.max(-0.0008, lift(x, z))) * k); }"; assert s.count(a)==1
s=s.replace(a,"p.setY(i, base(x, z) - 0.0014 * (1 - k) + (0.0017 + Math.max(-0.0007, lift(x, z))) * k); }")
a="    /* A MADE BED IS NOT A BOARD:"; s=s.replace(a,"    /* the made bed's own top as it was measured (masters/v31.0/props/bedmend/clothtab.py), tenths of a millimetre over 38 cm, nothing of it standing through the cloth */\n    function bedTop53() { return [%s]; }\n"%T+a)
open(R,'w',encoding='utf-8').write(s); print(R,len(s))
