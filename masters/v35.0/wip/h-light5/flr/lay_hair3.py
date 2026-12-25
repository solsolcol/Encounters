# lay_hair3.py <parts> [lab] : the finale's third parcel of light: hair by night strand by strand, the skin under a hair line, dark cloth, the lobby's downlights on its walls
import sys,json
D=sys.argv[1]; LAB=len(sys.argv)>2 and sys.argv[2]=='lab'; p=D if D.endswith('.js') else D+'/b_worldz_people.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
one('hb: { value: new THREE.Vector2(0, 0) }','hb: { value: new THREE.Vector3(0, 0, 0) }'); one('uniform vec2 uPlHb;','uniform vec3 uPlHb;')
one("if (uPlHb.x > 0.0) { a1 *= 1.0 + uPlHb.y; a2 *= 1.0 + uPlHb.y; float s2 = (0.25 + 1.75 * smoothstep(0.0006, 0.008, lu)) * uPlHb.x / str;","if (uPlHb.x + uPlHb.y > 0.0) { float sf = 0.25 + 1.75 * smoothstep(0.0006, 0.008, lu), g2 = (1.0 + uPlHb.y) * mix(1.0, sf / str, uPlHb.z); a1 *= g2; a2 *= g2; float s2 = sf * uPlHb.x / str;")
if LAB:
    one("if (mornNew) U.hb.value.set(...MORN55.strand); else U.hb.value.set(0, 0);","if (mornNew) U.hb.value.set(MORN55.strand[0], MORN55.strand[1], 0); else { const q_ = (window.__HB || {})[P.key.replace(/h$/, '')]; if (q_) U.hb.value.set(q_[0], q_[1], q_[2]); else U.hb.value.set(0, 0, 0); }")
    one("U.up.value.set(_plF.x, _plF.y, _plF.z, v || !f ? 0 : f[0]); if (f) U.fr.value.set(f[1], f[2], f[3], f[4]);","const f_ = (window.__FR || {})[P.key.replace(/h$/, '')] || f; U.up.value.set(_plF.x, _plF.y, _plF.z, f_ ? (v && !(window.__FR || {})[P.key.replace(/h$/, '')] ? 0 : f_[0]) : 0); if (f_) U.fr.value.set(f_[1], f_[2], f_[3], f_[4]);")
    one("    const plVision = ","    window.__PLN = PLN; window.__PLMc = PLM; window.__castf = () => cast;\n    const plVision = ")
open(p,'w',encoding='utf-8').write(s)
p=D if D.endswith('.js') else D+'/b_world.js'; s=open(p,encoding='utf-8').read()
# the lobby's downlights on the walls
A="if (wall) { const [wx, wz, ry] = wall; pool(wx, 2.35, wz, 1.0, 2.0, 0xffdcb0, 0.12, { parent: gLin, ry, rx: 0, look: 'lobby' }); } };"
TEX='''const wallTex = tex(done(THREE, (() => { const W = 128, H = 192, [c, x] = wCanvas(W, H), I = x.createImageData(W, H), a = 0.45, E = []; let top = 0;
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = ((i + 0.5) / W - 0.5) * 2.4, h = (j + 0.5) / H * 2.35, r = Math.hypot(a, u, h), q = Math.min(1, Math.max(0, (h / r - 0.5) / 0.42)), e = q * q * (3 - 2 * q) * a / (r * r * r) * Math.min(1, (1 - (j + 0.5) / H) * 3) * Math.min(1, (1.2 - Math.abs(u)) * 3); E.push(e); if (e > top) top = e; }
        E.forEach((e, k) => { I.data[k * 4] = I.data[k * 4 + 1] = I.data[k * 4 + 2] = Math.round(255 * Math.pow(e / top, 1 / 2.2)); I.data[k * 4 + 3] = 255; }); x.putImageData(I, 0, 0); return c; })(), false));
      '''
if LAB:
    one("      const down = (x, y, z, r, wall) => {","      "+TEX+"window.__WP = []; window.__SC = []; window.__RLG = RLG;\n      const down = (x, y, z, r, wall) => {")
    one(A,"if (wall) { const [wx, wz, ry] = wall; pool(wx, 2.35, wz, 1.0, 2.0, 0xffdcb0, 0.12, { parent: gLin, ry, rx: 0, look: 'lobby' }); window.__WP.push(gLin.children[gLin.children.length - 1]); pool(wx, 2.125, wz, 2.4, 2.35, 0xffdcb0, 0.4, { parent: gLin, ry, rx: 0, map: wallTex, look: 'lobby' }); const q_ = gLin.children[gLin.children.length - 1]; q_.visible = false; window.__SC.push(q_); } };")
    one("        pool(px + nx * 0.006, y + 0.1, pz + nz * 0.006, 1.3, 1.7, 0xffd49a, 0.2, { parent: gLin, ry: nx > 0 ? Math.PI / 2 : nx < 0 ? -Math.PI / 2 : 0, rx: 0, look: 'lobby' });","        pool(px + nx * 0.006, y + 0.1, pz + nz * 0.006, 1.3, 1.7, 0xffd49a, 0.2, { parent: gLin, ry: nx > 0 ? Math.PI / 2 : nx < 0 ? -Math.PI / 2 : 0, rx: 0, look: 'lobby' }); (window.__SP = window.__SP || []).push(gLin.children[gLin.children.length - 1]);")
open(p,'w',encoding='utf-8').write(s); print('laid')
