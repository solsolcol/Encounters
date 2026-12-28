import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed('masters/v31.0/props/signs/signs.py',[("def keypad(w, h):\n","""def nodurian(w):
    \"\"\"no fruit that smells: every small hotel of the south asks it of its guests\"\"\"
    im = Image.new('RGBA', (w * SS, w * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = SS; d.ellipse([2 * s, 2 * s, (w - 2) * s, (w - 2) * s], fill=(232, 228, 214)); P = []; n = 34
    for i in range(n * 2): a = i * math.pi / n; r = (1.0 if i % 2 else 0.84); P.append((w * s / 2 + math.cos(a) * r * 19 * s, w * s / 2 + 1.5 * s + math.sin(a) * r * 22 * s))
    d.polygon(P, fill=(120, 124, 52)); r = np.random.default_rng(77)
    for i in range(60): a, q = r.random() * 6.3, r.random() ** .5 * .8; x, y = w * s / 2 + math.cos(a) * q * 18 * s, w * s / 2 + 1.5 * s + math.sin(a) * q * 21 * s; d.polygon([(x - 2.2 * s, y + 1.6 * s), (x + 2.2 * s, y + 1.6 * s), (x, y - 2.4 * s)], fill=(156, 158, 78), outline=(84, 88, 34))
    d.rectangle([w * s / 2 - 2 * s, 9 * s, w * s / 2 + 2 * s, 17 * s], fill=(96, 66, 36)); d.ellipse([5 * s, 5 * s, (w - 5) * s, (w - 5) * s], outline=(186, 34, 28), width=6 * s); a = w * .16; d.line([(a * s, a * s), ((w - a) * s, (w - a) * s)], fill=(186, 34, 28), width=6 * s); return im


def keypad(w, h):
"""),
("cell('welcome', 668, 570, 464, 150, welcome(464, 150));","cell('push', 680, 728, 104, 52, plate(104, 52, (126, 26, 24), [(18, 'ผลัก', F('tb', 21), (240, 232, 214)), (39, 'PUSH', F('lb', 13), (240, 232, 214))], 25, (226, 206, 180))); cell('pull', 790, 728, 104, 52, plate(104, 52, (28, 58, 96), [(18, 'ดึง', F('tb', 21), (240, 232, 214)), (39, 'PULL', F('lb', 13), (240, 232, 214))], 26, (206, 206, 200))); cell('nodurian', 900, 726, 72, 72, nodurian(72))\ncell('welcome', 668, 570, 464, 150, welcome(464, 150));")])
ed(D+'b_worldh_hall.js',[("welcome: [668, 570, 464, 150],","welcome: [668, 570, 464, 150], push: [680, 728, 104, 52], pull: [790, 728, 104, 52], nodurian: [900, 726, 72, 72],")])
# ------------------------------------------------ the light: the sodium lamps, the hall's own light on the forecourt, the shrine's bulbs
ed(D+'b_worldl_light.js',[
 ("      uStS: street53().uS };","""      uStS: street53().uS,
      /* THE STREET'S OWN LAMPS, the same way (no lamp of the scene's): uStN how strong the sodium row burns, what stays of the even light out there, how much of the hall's own light comes out through its glass, how bright the little house's bulbs are; uLL its bulbs (x, y, z, strength); uLC their colour */
      uStN: { value: new THREE.Vector4(0, 1, 0, 0) }, uLL: { value: rlV4(3) }, uLC: { value: new THREE.Vector3(1.0, 0.66, 0.30) } };"""),
 ("uPM[2], uStS; varying vec3 vRLp;\\n'","uPM[2], uStS, uStN, uLL[3]; uniform vec3 uLC; varying vec3 vRLp;\\n'"),
 ("    const RLBODY = '\\n#ifdef RE_IndirectDiffuse\\n","""    /* the street: two lamps of the row nearest a point (8.3 m up, 12 m apart, each giving its light downward), and the hall's glass front as one tall lit pane; the little house's bulbs with their own small shine */
    const RLSTREET = 'vec3 stLamps(vec3 p, vec3 n) { float d0 = mod(p.x + 60.0, 12.0) - 6.0; vec3 c = vec3(0.0); for (int i = 0; i < 2; i++) { vec3 L = vec3(-(d0 - (i == 0 ? 0.0 : (d0 > 0.0 ? 12.0 : -12.0))), 8.3 - p.y, 70.3 - p.z); float d2 = dot(L, L) + 0.2, l = inversesqrt(d2), nl = max(0.0, dot(n, L) * l * 0.94 + 0.06); c += vec3(1.0, 0.55, 0.19) * nl * max(0.0, L.y * l) / d2; } return c; }\\n'
      + 'vec3 stHall(vec3 p, vec3 n) { float d = max(0.02, p.z - 62.5), x = smoothstep(6.6, 3.6, abs(p.x)), h = clamp(2.5 - p.y, 0.05, 2.6), g = 1.0 - d / sqrt(d * d + h * h), v = h / sqrt(d * d * 0.8 + h * h); return vec3(1.0, 0.80, 0.55) * x * (max(0.0, n.y) * g * 0.62 + max(0.0, -n.z) * v * 0.80); }\\n';
    const RLBODY = '\\n#ifdef RE_IndirectDiffuse\\nif (vRLp.z > 62.56 && vRLp.z < 100.0 && uStN.w + uStN.x > 0.0) { vec3 sn = inverseTransformDirection(normal, viewMatrix); reflectedLight.directDiffuse *= uStN.y; reflectedLight.directSpecular *= uStN.y; irradiance *= uStN.y;\\n#ifdef RE_IndirectSpecular\\niblIrradiance *= uStN.y; radiance *= uStN.y;\\n#endif\\n'
      + 'irradiance += stLamps(vRLp, sn) * uStN.x + stHall(vRLp, sn) * uStN.z; vec3 sv = normalize(cameraPosition - vRLp); for (int i = 0; i < 3; i++) { vec4 B = uLL[i]; if (B.w <= 0.0 || uStN.w <= 0.0) continue; vec3 L = B.xyz - vRLp; float d2 = dot(L, L); if (d2 > 9.0) continue; float il = inversesqrt(d2 + 1e-5), nl = dot(sn, L) * il; if (nl <= 0.0) continue; vec3 E = uLC * (uStN.w * B.w * nl / (d2 + 0.004)) * smoothstep(9.0, 4.0, d2); irradiance += E;\\n'
      + 'float rr = max(material.roughness, 0.22), e = min(180.0, 2.0 / (rr * rr * rr * rr) - 1.0), nh = max(0.0, dot(sn, normalize(L * il + sv))); reflectedLight.directSpecular += E * material.specularColor * (e + 8.0) * 0.0398 * 0.6 * pow(nh, e); } }\\n'
      + '"""),
 ("vec3 rw = uRLw; if (rw.x > 0.0) rw.x *= rlIn(","vec3 rw = uRLw; if (rw.x > 0.0) rw.x *= rlIn("),
 (".replace('#include <common>', '#include <common>\\n' + RLGLSL)",".replace('#include <common>', '#include <common>\\n' + RLGLSL + RLSTREET)"),
])
