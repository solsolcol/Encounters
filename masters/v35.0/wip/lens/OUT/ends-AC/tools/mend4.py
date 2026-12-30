p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/b_worldv_village.js'; s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
# --- dishes: their own shape under the lamps, and a shade where they stand
one("mIn = lit54v({ map: sheet, roughness: 0.34 }, 0.42, 0.62), mOut = lit54v({ map: sheet, roughness: 0.34 }, 0.075, 0.46), mSh = B({ map: poolTex, color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false });",
"""mIn = lit54v({ map: sheet, roughness: 0.34 }, 0.25, 0.85), mOut = lit54v({ map: sheet, roughness: 0.34 }, 0.075, 0.46);
      /* (the shade under a dish: whole to two thirds of the way out, then gone by the edge) */
      const mSh = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.52, 'rgba(255,255,255,0.9)'); g.addColorStop(0.72, 'rgba(255,255,255,0.36)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c; })(), false)), color: 0x0c0906, transparent: true, opacity: 0.55, depthWrite: false });""")
one("piece54v(m, new THREE.SphereGeometry(1, 7, 5).scale(0.027, 0.005, 0.019).translate(-0.082, -0.002, 0), put54v(x + Math.sin(a) * s * 0.05, y + h, z + Math.cos(a) * s * 0.05, a + s * 0.3, 0, 0.05), TWR.steel); }","piece54v(m, s ? new THREE.BoxGeometry(0.052, 0.0018, 0.017).translate(-0.088, -0.003, 0) : new THREE.SphereGeometry(1, 7, 5).scale(0.027, 0.005, 0.019).translate(-0.082, -0.002, 0), put54v(x + Math.sin(a) * s * 0.05, y + h, z + Math.cos(a) * s * 0.05, a + s * 0.3, 0, 0.05), TWR.steel); }")
# --- the mop's head: thicker, wetter
one("0.0052, 4); if (out)","0.0074, 5); if (out)"); one("0.17 + q() * 0.05, pz + Math.sin(a) * 0.178], 0.0050, 4); }","0.17 + q() * 0.05, pz + Math.sin(a) * 0.178], 0.0072, 5); }")
# --- the hedge: clipped: a flat top, a shoulder; its leaves an ixora's, a finger long; a night's green
one("SEC = [[-0.44, 0], [-0.49, 0.22], [-0.50, 0.46], [-0.46, 0.66], [-0.34, 0.82], [-0.12, 0.90], [0.14, 0.90], [0.35, 0.81], [0.47, 0.64], [0.50, 0.44], [0.49, 0.20], [0.44, 0]];","SEC = [[-0.45, 0], [-0.49, 0.24], [-0.50, 0.52], [-0.485, 0.76], [-0.40, 0.915], [-0.15, 0.965], [0.15, 0.965], [0.40, 0.915], [0.485, 0.76], [0.50, 0.52], [0.49, 0.24], [0.45, 0]];")
one("h = tall * end * (1 + 0.075 * n1(t, 1.9, 0.6) + 0.055 * n1(t, 5.3, 2.2) + 0.05 * n1(t, 11.0, 4.0)), w = end * (1 + 0.07 * n1(t, 1.3, 3.1) + 0.05 * n1(t, 6.1, 1.0)), lean = 0.05 * n1(t, 0.9, 5.0);","h = tall * end * (1 + 0.030 * n1(t, 0.9, 0.6) + 0.034 * n1(t, 5.3, 2.2) + 0.042 * n1(t, 11.0, 4.0)), w = end * (1 + 0.045 * n1(t, 1.3, 3.1) + 0.045 * n1(t, 6.1, 1.0)), lean = 0.04 * n1(t, 0.9, 5.0);")
one("mL.userData.wlc54.set(0.046, 0.100, 0.028, 0.45);","mL.userData.wlc54.set(0.033, 0.069, 0.021, 0.45); mL.userData.wls54.z = 3.3; mL.userData.wls54.w = 0.42;")
one("vec3(1.55, 1.30, 0.62), a * a)","vec3(1.38, 1.20, 0.66), a * a)"); one("(1.0 + 1.5 * smoothstep(26.0, 9.0,","(1.0 + 0.8 * smoothstep(26.0, 9.0,")
one("const mS = lampLit(M({ map: wPic(wShoots54(54731), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }), { k: 0.9, thin: 0.5, olive: 0.2, night: 0.6 }); mS.color.multiplyScalar(0.95);","const mS = B({ map: wPic(wShoots54(54731), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, color: 0x9fb08c });      // (unlit: a shoot has light through it from every side; lit by the sky alone they stood as black flies over the leaves)\n     ")
one("up = 0.13 + 0.05 * n1(a[3], 3.3, k);","up = 0.10 + 0.05 * n1(a[3], 3.3, k);")
# --- the taxi: its plate where a plate is; lamps that are red
one("* step(abs(vTx.x), 0.33) * step(vTx.y, 0.98);","* step(abs(vTx.x), 0.30) * step(0.56, vTx.y) * step(vTx.y, 0.86);")
one("uTxL: { value: 0.62 }","uTxL: { value: 0.30 }"); one("vec3(1.0, 0.035, 0.012) * txR * uTxL","vec3(1.0, 0.012, 0.004) * txR * uTxL")
# --- inland goes on round to the hill's side, the same picture turned about
one("const t = tex(done(THREE, c, false)); t.anisotropy = 4; const m = B({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false });","const t = tex(done(THREE, c, false)); t.anisotropy = 4; t.wrapS = THREE.MirroredRepeatWrapping; const m = B({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false });")
one("const N = 14, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N, z = 166 - 128 * u, px = -104 + 13 * Math.pow(Math.abs(u - 0.5) * 2, 2);","const N = 20, pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N * 1.42, z = 166 - 128 * u, px = -104 + 13 * Math.pow(Math.min(1, Math.abs(u - 0.5) * 2), 2);")
open(p,'w',encoding='utf-8').write(s); print('mended')
