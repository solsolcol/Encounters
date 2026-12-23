S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
def rep(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:110]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
H=S+'parts/b_worldh_hotel.js'
rep(H,[
# the concrete: grey, its stains sparse and wide (the first cut's fine even runs read as planks)
("        '  c *= 0.74 + 0.34 * texture2D(uHvT, s * vec2(0.047, 0.071)).r + 0.16 * texture2D(uHvT, s * 0.53).g;',",
 "        '  c *= 0.70 + 0.36 * texture2D(uHvT, s * vec2(0.047, 0.071)).r + 0.22 * texture2D(uHvT, s * 0.53).g;',"),
("        '  float run = smoothstep(0.44, 0.80, texture2D(uHvT, vec2(s.x * 0.31, s.y * 0.03)).b), jr = exp(-je * 3.6) * deck;',\n"
 "        '  return mix(c, c * vec3(0.32, 0.31, 0.28), uHvK.x * clamp(wall * (0.62 * run + 0.42 * jr) + (1.0 - wall) * 0.3 * jr, 0.0, 0.85)); }',",
 "        '  float run = smoothstep(0.60, 0.90, texture2D(uHvT, vec2(s.x * 0.087, s.y * 0.011)).b) * smoothstep(0.35, 0.65, texture2D(uHvT, s * vec2(0.021, 0.013)).r), jr = exp(-je * 5.0) * deck * (0.4 + 0.6 * texture2D(uHvT, vec2(seg * 0.37, 0.5)).g);',\n"
 "        '  return mix(c, c * vec3(0.36, 0.35, 0.33), uHvK.x * clamp(wall * (0.55 * run + 0.38 * jr) + (1.0 - wall) * 0.25 * jr, 0.0, 0.85)); }',"),
("        '  return lit * 0.9 + alb * (hvLamps(n, P) + vec3(0.80, 0.92, 1.0) * e + bn + sg) * uHvK.y; }']).join('\\n');",
 "        '  lit = mix(vec3(dot(lit, vec3(0.3, 0.59, 0.11))) * vec3(1.0, 0.985, 0.96), lit, 0.45);',\n"
 "        '  return lit + alb * (hvLamps(n, P) + vec3(0.80, 0.92, 1.0) * 1.25 * e + bn + sg) * uHvK.y; }']).join('\\n');"),
("via: hook(M({ map: wPic(wConcrete(55605), 3.0, 3.0), color: 0xb5aea2, roughness: 0.94, emissive: 0x070605 }), VIA, 'hvVia', FV) };",
 "via: hook(M({ map: wPic(wConcrete(55605), 3.0, 3.0), color: 0xb4b2ac, roughness: 0.94, emissive: 0x070707 }), VIA, 'hvVia', FV),\n"
 "        /* the porch's ceiling: painted panels with a shadow gap, warm with the light the floor gives back */\n"
 "        soff: (() => { const [pc, px] = wCanvas(256, 256); px.fillStyle = '#cfc4ae'; px.fillRect(0, 0, 256, 256); for (let i = 0; i < 1800; i++) { px.fillStyle = 'rgba(90,76,54,0.05)'; px.fillRect(gr() * 256, gr() * 256, 3, 3); } px.fillStyle = '#4c4234'; px.fillRect(0, 0, 256, 3); px.fillRect(0, 0, 3, 256); const t = wPic(pc, 1.25, 1.25); return M({ map: t, emissiveMap: t, emissive: 0x54422c, roughness: 0.9 }); })() };"),
# the lift lobbies: dimmer, and a dark one here and there
("fq(K.win, xa, xb, yb + 0.5, yb + 2.86, zc, 1, HVCELL(f === 4 || f === 9 ? 5 : 11));",
 "const lb = HVCELL(f === 4 || f === 9 ? 5 : 11); fq(K.lob, xa, xb, yb + 0.5, yb + 2.86, zc, 1, (f * 7) % 3 === 1 ? [lb[2], lb[1], lb[0], lb[3]] : lb);"),
("win: B({ map: winT, color: 0xdedede }),","win: B({ map: winT, color: 0xdedede }), lob: B({ map: winT, color: 0xa4a09a }),"),
# the signals
("L.push([X + f * 0.34, yy - 0.34, z, 0, 0, 0.62, 0, 0.62, 0, 0.10, 0.34, 0.24]); };","L.push([X + f * 0.34, yy - 0.34, z, 0, 0, 0.42, 0, 0.42, 0, 0.08, 0.30, 0.21]); };"),
("yb = GY_DRIVE + 2.82; boxW(","yb = GY_DRIVE + 4.12; boxW("),
("const mR = roadSheet.m = B({ color: 0xc4c4c4 });","const mR = roadSheet.m = B({ color: 0xa8a8a8 });"),
])
s=open(H,encoding='utf-8').read()
i=s.index("        /* THE BLADE SIGN on the corner the taxis come from"); j=s.index("        bar(mGalv, [cx - 9.4, y1, tz - 1.2]",i); s=s[:i]+s[j:]
a="      hvLight(gL, L, \"the hotel's wall lamps on its stone\");\n"
assert s.count(a)==1
s=s.replace(a,'''      /* THE PORCH: its four columns in the hotel's granite on black feet under a cream head, its edge a cream band on three sides over a bronze line with a warm light tucked behind it, its
         ceiling in panels with two long light troughs; and standing on its front corner, the one the taxis come from, the hotel's BLADE SIGN, its two faces read along the road (the
         neighbours' fronts hide everything of the tower lower than their roofs from down there): the word stacked, its Thai over it (w55road) */
      hvOwn(gL, () => { const z0 = ST.drive[0], z1 = ST.drive[1], zm = (z0 + z1) / 2, X = LOB.x;
        for (const [px, pz] of [[-6, 4.0], [6, 4.0], [-6, 11.5], [6, 11.5]]) { const cz = LOB.z + pz; rbox(K.clad, X + px, 2.0 + GY_DRIVE / 2, cz, 0.5, 4.0 - GY_DRIVE, 0.5, 0.03); rbox(K.gran, X + px, GY_DRIVE + 0.17, cz, 0.58, 0.34, 0.58, 0.02);
          rbox(mBrass, X + px, GY_DRIVE + 0.36, cz, 0.55, 0.035, 0.55, 0.008); rbox(K.trim, X + px, 3.8, cz, 0.62, 0.3, 0.62, 0.03); rbox(mBrass, X + px, 3.63, cz, 0.55, 0.035, 0.55, 0.008); }
        boxW(K.soff, X, 3.995, zm, 14.0, 0.002, z1 - z0 - 0.02, 32);
        for (const zt of [LOB.z + 5.0, LOB.z + 11.0]) { boxW(mSodiumWarm, X, 3.986, zt, 9.6, 0.012, 0.07, 32); for (const e of [-0.09, 0.09]) boxW(K.trim, X, 3.975, zt + e, 9.7, 0.045, 0.05, 63 & ~16); L.push([X, 3.982, zt, 5.6, 0, 0, 0, 0, 0.75, 0.30, 0.21, 0.11], [X, GY_DRIVE + 0.007, zt, 5.4, 0, 0, 0, 0, 1.5, 0.10, 0.072, 0.040]); }
        boxW(K.trim, X, 4.12, z1 + 0.04, 14.2, 0.62, 0.1, 63 & ~2); boxW(mBrass, X, 3.8, z1 + 0.035, 14.16, 0.035, 0.11, 63 & ~2); boxW(mSodiumWarm, X, 3.776, z1 - 0.02, 13.9, 0.01, 0.03, 32); L.push([X, 4.02, z1 + 0.094, 7.0, 0, 0, 0, 0.34, 0, 0.16, 0.11, 0.055]);
        for (const sx of [-1, 1]) { boxW(K.trim, X + sx * 7.05, 4.12, zm, 0.1, 0.62, z1 - z0, 4 | 8 | 16 | 32); boxW(mBrass, X + sx * 7.05, 3.8, zm, 0.11, 0.035, z1 - z0, 4 | 8 | 32); }
        if (have('w55road')) { const sx = X - 6.4, za = z1 - 1.86, zb = z1 - 0.16, ya = 4.9, yb = ya + 4.95; boxW(mSteelDark, sx, (ya + yb) / 2, (za + zb) / 2, 0.26, yb - ya + 0.12, zb - za + 0.12, 63);
          for (const pz of [za + 0.3, zb - 0.3]) boxW(mSteelDark, sx, 4.66, pz, 0.16, 0.52, 0.16, 15); bar(mGalv, [sx + 0.1, 8.6, zm + 3.2], [sx + 2.2, 4.42, zm + 3.2], 0.035, 5);
          for (const f of [-1, 1]) { const xx = sx + f * 0.136, l = f > 0 ? zb : za, r = f > 0 ? za : zb; hvUV(roadSheet(), [xx, ya, l], [xx, ya, r], [xx, yb, r], [xx, yb, l], [1, 1], [1, 0.65625], [0, 0.65625], [0, 1]); }
          glow(sx, (ya + yb) / 2, (za + zb) / 2, 8.0, 0xff4a30, 0.15, 'street', gL); wetSrc(sx, (ya + yb) / 2, zb, 1.0, 0xff5038, 0.42); } });
'''+a)
open(H,'w',encoding='utf-8').write(s)
rep(S+'parts/b_world.js',[
("      rbox(mStonePale, LOB.x + px, 2.0 + GY_DRIVE / 2, LOB.z + pz, 0.5, 4.0 - GY_DRIVE, 0.5, 0.03);\n      for (const yy of [GY_DRIVE + 0.18, 3.7]) rbox(mBrass, LOB.x + px, yy, LOB.z + pz, 0.53, 0.05, 0.53, 0.01);\n      solidBox(0.6, 1.2, 0.6, LOB.x + px, 0.6, LOB.z + pz); }",
 "      solidBox(0.6, 1.2, 0.6, LOB.x + px, 0.6, LOB.z + pz); }      // (the columns themselves, the porch's edge and its ceiling: hotelFoot, b_worldh_hotel.js)"),
("      boxW(mStonePale, LOB.x, 4.05, pz1 + 0.02, 14.04, 0.7, 0.04, 1 | 32);\n      boxW(mBrass, LOB.x, 3.78, pz1 + 0.045, 14.06, 0.03, 0.01, 1);\n",""),
("      boxW(mSoffit, LOB.x, 3.995, (ST.drive[0] + ST.drive[1]) / 2, 14.0, 0.002, ST.drive[1] - ST.drive[0] - 0.02, 32);\n",""),
])
b=open(S+'parts/b_world.js',encoding='utf-8').read(); k=b.index("const pz1 = ST.drive[1];"); print(b[k-80:k+300]); print('pz1 uses', b.count('pz1'))
