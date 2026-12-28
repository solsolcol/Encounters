/* v31.0 (E5C3, R14's debug): EVERY TAKE OF EVERY PERSON, ITS LOWEST SOLE, ON EACH BODY. feetscan.mjs found Desmond's soles 1.0 to
   1.7 cm under the floor wherever he stood or walked (his rest and his walk, the near body and the far one), though the
   people's machinery sets each take down by its own lowest contact (groundTakes: 3 mm in). That reads its lowest contact
   from a few points of each foot chosen in the body's bind pose (the farthest along 64 directions); this reads EVERY vertex
   that rides a foot or a toe (half its weight or more), at 24 moments of each take (its window where it has one), on each of
   the person's two bodies (level 0 the full one, level 1 the far one), with the take's own ground offset as the game lays
   it (P.model.position.y), and writes, per person and take, the lowest sole against the floor (y 0 under the group).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [WHO=desmond,pim,lily] node tools/probes/e5c3feet.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const WHO = (process.env.WHO || 'desmond,pim,lily').split(',');
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 400 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.waitForFunction((W) => W.every(n => { const P = window.__enc.stage.dbg.cast[n]; return P && P.ready; }), WHO, { timeout: 600000, polling: 500 });
const out = await p.evaluate((W) => {
  const E = window.__enc, D = E.stage.dbg, THREE = D.THREE, R = {};
  const v = new THREE.Vector3(), inv = new THREE.Matrix4();
  for (const n of W) {
    const P = D.cast[n]; R[n] = {};
    D.fn.put(P, 0, 0, 0, 0); P.hidden = false; P.group.visible = true;
    for (const lvl of [0, 1]) {
      const skins = (P.lv && P.lv[lvl]) || []; if (!skins.length) continue;
      /* the vertices that ride a foot or a toe, per skin */
      const feet = skins.map(q => { const sk = q.skeleton, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight, pos = q.geometry.attributes.position;
        const isF = sk.bones.map(bn => /(Left|Right)(Foot|Toe\w*)$/.test(bn.name)), list = [];
        for (let i = 0; i < pos.count; i++) { let fw = 0; for (let c = 0; c < 4; c++) if (isF[si.getComponent(i, c)]) fw += sw.getComponent(i, c); if (fw >= 0.5) list.push(i); }
        return list; });
      for (const name of Object.keys(P.acts || {})) {
        const A = P.acts[name], d = A.getClip().duration, Wn = P.win && P.win[name];
        if (/Sit|sit/.test(name)) continue;
        for (const k in P.acts) { P.acts[k].enabled = true; P.acts[k].setEffectiveWeight(k === name ? 1 : 0); P.acts[k].play(); }
        if (P.w) for (const k in P.w) P.w[k] = k === name ? 1 : 0;
        let lo = Infinity, hiLo = -Infinity;
        for (let m = 0; m < 24; m++) {
          const t = Wn ? ((Wn[0] + Wn[1] * m / 23) % d + d) % d : Math.min(d - 1e-3, d * m / 23);
          A.time = t; P.mixer.update(0);
          P.model.position.y = -(P.offY && P.offY[name] || 0);
          P.group.updateMatrixWorld(true); inv.copy(P.group.matrixWorld).invert();
          let mm = Infinity;
          skins.forEach((q, si) => { for (const i of feet[si]) { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(inv); if (v.y < mm) mm = v.y; } });
          if (mm < lo) lo = mm; if (mm > hiLo) hiLo = mm;
        }
        R[n][name] = R[n][name] || {}; R[n][name]['L' + lvl] = { lowest: +lo.toFixed(4), offY: +(P.offY && P.offY[name] || 0).toFixed(4), grounded: !!(P.grounded && P.grounded[name]),
                                                                  rep: P.groundRep && P.groundRep[name] ? P.groundRep[name].off : null };
      }
    }
  }
  return R;
}, WHO);
for (const n of Object.keys(out)) for (const t of Object.keys(out[n])) console.log(n.padEnd(8), t.padEnd(28), JSON.stringify(out[n][t]));
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
