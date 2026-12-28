import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the lamp's light on the ledge has no edge
put("{ const q = y.createRadialGradient(560, 210, 20, 520, 230, 520); q.addColorStop(0, 'rgba(196,132,70,0.26)'); q.addColorStop(0.45, 'rgba(150,98,50,0.14)'); q.addColorStop(1, 'rgba(120,76,40,0)'); y.fillStyle = q; y.beginPath(); y.arc(256, 256, 256, 0, 6.283); y.fill(); }","{ const q = y.createRadialGradient(330, 236, 6, 300, 246, 206); q.addColorStop(0, 'rgba(188,124,64,0.24)'); q.addColorStop(0.35, 'rgba(160,104,54,0.155)'); q.addColorStop(0.7, 'rgba(134,86,46,0.05)'); q.addColorStop(1, 'rgba(120,76,40,0)'); y.fillStyle = q; y.fillRect(0, 0, 512, 512); }")
# the car that waits: the one that stands there already, its lamps lit
a=s.index("    /* THE CAR THAT WAITS FOR THEM at the street's end"); b=s.index("    function van(on) {"); s=s[:a]+"""    /* THE CAR THAT WAITS FOR THEM along the street in the mornings of B and D: WORLD.van(on): the one that stands at the near kerb all night, its driver come: its tail lamps on, a light inside, its own lamps' two pools on the road before it (nothing the more is drawn when it is off) */
    function van53(X) { const g = van53.g = new THREE.Group(); g.name = 'the lamps of the car that waits'; g.visible = false; gL.add(g); const x = X - 13.0, z = ST.kerb + 1.15, y = GY_ROAD;
      for (const s of [-1, 1]) { glow(x + 2.20, y + 0.98, z + s * 0.66, 0.30, 0xff2a14, 0.85, 'street', g); glow(x + 2.24, y + 0.98, z + s * 0.66, 0.95, 0xe01a0c, 0.30, 'street', g); pool(x - 4.6, y + 0.013, z + s * 0.62, 4.4, 1.7, 0xfff0d0, 0.42, { parent: g }); }
      pool(x + 3.0, y + 0.012, z, 1.9, 2.0, 0xd02010, 0.22, { parent: g }); glow(x + 0.15, y + 1.10, z, 0.9, 0xffe2b0, 0.32, 'street', g); }
"""+s[b:]
put("""    w54suvfar: "the white car that waits at the street's end in the mornings, its lamps on: episode 5 chapter 4's far car park (WORLD.van)",\n""","")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
