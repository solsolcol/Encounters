import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the cloth goes over the mattress's edges and down its two sides to the frame: where it had ended on the edge itself it met the model's own sheet in a line torn like paper
a=s.index("g = kept || new THREE.PlaneGeometry(0.862, 0.835, 58, 56); if (!kept) {"); b=s.index("bedCloth.g[seed] = g; }",a)+len("bedCloth.g[seed] = g; }")
s=s[:a]+"""g = kept || new THREE.BufferGeometry(); if (!kept) { owned.push(g); const NI = 44, NE = 10, NX = NI + 2 * NE, NZ = 56, V = [], ix = [];      /* (over the mattress's rounded edges and down its two sides to the frame, three millimetres off the model's own as it was measured: ending ON the edge it met the model's sheet in a line torn like paper) */
        const side = (s, z, k) => { const r = Math.max(0, Math.min(1, (z + 0.26) / 0.5)), e = r * r * (3 - 2 * r), A = s < 0 ? 0.4130 + 0.0115 * e : 0.4135, B = s < 0 ? 0.4245 + 0.0050 * e : 0.4248, w = 0.0008 + 0.0008 * Math.sin(z * 31 + s * 2.1 + seed) + 0.0005 * Math.sin(z * 73 + seed); return [[0.4000, base(s * 0.4000, z) + 0.0024], [A + 0.0030, 0.4127], [B + 0.0030, 0.4024], [0.4369, 0.3815], [0.4393 + w * 0.5, 0.3600], [0.4419 + w, 0.3300], [0.4452 + w, 0.2920], [0.4448 + w * 0.6, 0.2700], [0.4386, 0.2500], [0.4290, 0.2350]][k - 1]; };
        for (let j = 0; j <= NZ; j++) { const z = -0.4175 + 0.835 * j / NZ, q = z + 0.1375; for (let i = 0; i <= NX; i++) { const l = NE - i, r = i - NE - NI; if (l > 0 || r > 0) { const s = l > 0 ? -1 : 1, [x, y] = side(s, q, Math.max(l, r)); V.push(s * x, y, z); } else { const x = -0.385 + 0.770 * (i - NE) / NI, e = Math.min(1, (0.400 - Math.abs(x)) / 0.05); V.push(x, base(x, q) + 0.0019 + Math.max(-0.0007, lift(x, q)) * e, z); } } }
        for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const o = j * (NX + 1) + i; ix.push(o, o + NX + 1, o + 1, o + 1, o + NX + 1, o + NX + 2); } g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(V.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); bedCloth.g[seed] = g; }"""+s[b:]
# the key's own light: a little of its own picture, as under a lamp; and that lamp's light on the ledge beside it
put("mTagN = M({ map, roughness: 0.36, emissive: 0x040201 }), mKeyN = M({ map, roughness: 0.33, metalness: 0.75, emissive: 0x060504 });","near = { map, emissive: 0xffffff, emissiveMap: map, alphaTest: 0.5, side: THREE.DoubleSide }, mTagN = M({ ...near, roughness: 0.34, emissiveIntensity: 0.13 }), mKeyN = M({ ...near, roughness: 0.30, metalness: 0.70, emissiveIntensity: 0.10 });")
put("y.clearRect(0, 0, 512, 512);\n","y.clearRect(0, 0, 512, 512); { const q = y.createRadialGradient(560, 210, 20, 520, 230, 520); q.addColorStop(0, 'rgba(196,132,70,0.26)'); q.addColorStop(0.45, 'rgba(150,98,50,0.14)'); q.addColorStop(1, 'rgba(120,76,40,0)'); y.fillStyle = q; y.beginPath(); y.arc(256, 256, 256, 0, 6.283); y.fill(); }\n")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
