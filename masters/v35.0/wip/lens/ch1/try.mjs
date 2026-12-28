/* try.mjs: chapter 1's void deck, its first ending: where could a lens stand, and is there a boy to look at? One page, the live build, nothing changed in it: the prologue's own boy is posed by his own takes, a lens of mine put where a shot would have it, one picture drawn at a phone's page and one at a desktop's */
import { chromium } from 'playwright'; import fs from 'node:fs'; import { LAUNCH, PAGE } from '/home/user/Encounters/testlib.mjs';
const OUT = '/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ch1/'; const L = JSON.parse(fs.readFileSync(OUT + 'list.json', 'utf8'));
const b = await chromium.launch(LAUNCH), ctx = await b.newContext({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 1 }), p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.route(/\/assets\/(opuspack|audiopack)[^/]*\.bin$/, (r) => r.fulfill({ status: 200, contentType: 'application/octet-stream', body: Buffer.from([0x4D, 0x5A, 0x50, 0x31, 2, 0, 0, 0, 0x7B, 0x7D]) }));
await p.goto(PAGE + '?ch=ch1&opt=lightWarm:0,preroll:0', { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => { const E = window.__enc; const s = document.getElementById('startBtn'); if (s) s.click(); });
await p.waitForFunction(() => { const E = window.__enc; return E.getState() === 'cine' && E.stage && E.stage.boyPose; }, null, { timeout: 400000, polling: 500 }); console.log('in the film');
await p.waitForTimeout(4000); await p.evaluate(() => { const c = window.__enc.cine; if (c.seek) c.seek(60); }).catch(e => console.log('seek', e.message)); await p.waitForTimeout(6000);
console.log(await p.evaluate(() => { const E = window.__enc, S = E.stage; return JSON.stringify({ keys: Object.keys(E).filter(k => /scene|camera|renderer|ghost|yaw/i.test(k)), stage: Object.keys(S).filter(k => /boy|pro|mem|pile|drum|fire/i.test(k)), pile: S.pile && S.pile.pos }); }));
for (const q of L) { try {
  const r = await p.evaluate((q) => { const E = window.__enc, S = E.stage, scene = E.scene, R = E.renderer, T = S.boy.position.constructor;
    S.proRoot.visible = true; S.memRoot.visible = false; if (S.flyNote) S.flyNote.visible = false; S.boy.visible = q.boy !== false; if (q.at) { S.boy.position.set(q.at[0], q.at[1] || 0, q.at[2]); S.boy.rotation.y = q.ry; }
    if (S.boyLook) { S.boyLook.target = q.look ? new T(...q.look) : null; S.boyLook.w = q.look ? 1 : 0; S.boyLook.cone = q.cone || 0.9; } if (q.take) S.boyPose(...q.take);
    if (S.fireLight) S.fireLight.intensity = q.fire ?? 14; const G = E.ghost; if (G) { G.visible = !!q.her; if (q.her) { G.position.set(q.her[0], q.her[1] || 0, q.her[2]); G.rotation.y = q.herRy || 0; if (E.ghostOpacity) E.ghostOpacity(q.herK ?? 1); } }
    const cam = E.camera.clone(), out = []; cam.matrixAutoUpdate = true;
    for (const [n, w, h] of [['phone', 390, 656], ['desk', 1280, 560]]) { const i = n === 'phone' ? 0 : 1, eye = Array.isArray(q.eye[0]) ? q.eye[i] : q.eye, aim = Array.isArray(q.aim[0]) ? q.aim[i] : q.aim; cam.position.set(...eye); cam.up.set(0, 1, 0); cam.fov = (Array.isArray(q.fov) ? q.fov[i] : q.fov); cam.aspect = w / h; cam.near = 0.04; cam.updateProjectionMatrix(); cam.lookAt(...aim); cam.updateMatrixWorld(true); if (cam.parent) cam.parent = null;
      const was = R.getPixelRatio(); const sz = new (Object.getPrototypeOf(S.boy.position).constructor)(); R.setPixelRatio(1); R.setSize(w * (n === 'phone' ? 2 : 1), h * (n === 'phone' ? 2 : 1), false); R.setScissorTest(false); R.setViewport(0, 0, w * (n === 'phone' ? 2 : 1), h * (n === 'phone' ? 2 : 1)); R.autoClear = true; R.clear(); R.render(scene, cam); out.push([n, R.domElement.toDataURL('image/jpeg', 0.9)]); R.setPixelRatio(was); }
    return out; }, q);
  for (const [n, d] of r) fs.writeFileSync(OUT + q.name + '-' + n + '.jpg', Buffer.from(d.split(',')[1], 'base64')); console.log(q.name, r.map(x => x[1].length)); } catch (e) { console.log(q.name, 'ERR', e.message.slice(0, 300)); } }
await b.close();
