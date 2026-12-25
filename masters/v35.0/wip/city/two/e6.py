import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_worldy_near.js',[
 ("bd: [0.27, 0.38, 0.60, 0.68]","bd: [0.16, 0.30, 0.88, 0.97], lm: [-1.66, 0.6, 0.785, 0.33]"),
 ("rim's share of the wheel; `bd`: how bright its body's paint is, which alone takes a car's colour */","rim's share of the wheel; `bd`: how bright its body's paint is, which alone takes a car's colour; `lm`: where its head lamps are (before z, from y to y, beyond x), as grey as its paint and not its paint */"),
 ("bd = S.bd || [9, 10, 11, 12];","bd = S.bd || [9, 10, 11, 12], lm = S.lm || [-99, 0, 0, 0];"),
 ("uBd: V(...bd) }; }","uBd: V(...bd), uLm: V(...lm) }; }"),
 ("uniform vec4 uBd; uniform vec4 uCar;","uniform vec4 uBd; uniform vec4 uLm; uniform vec4 uCar;"),
 ("* nu * (1.0 - wh));","* nu * (1.0 - wh) * (1.0 - step(vCp.z, uLm.x) * step(uLm.y, vCp.y) * step(vCp.y, uLm.z) * step(uLm.w, abs(vCp.x))));"),
 ("hands: [0.365, 1.165, -0.645, 0.62, 0.95, -0.2], cut: 0 }","hands: [0.37, 1.15, -0.69, 0.62, 0.95, -0.2], cut: 0 }"),
 ("for (const [bl, al, w, dz] of [[0.007, 0.6, 0.0045, 0.007], [0.018, 0.3, 0.007, 0.011]])","for (const [bl, al, w, dz] of [[0.008, 0.6, 0.0045, 0.002], [0.02, 0.35, 0.007, 0.005]])"),
])
