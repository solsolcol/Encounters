/* nightwin.mjs <chapter> ... · ARE THE EVENING'S LIT WINDOWS LIT BY DAY? (2 Jan 2027, found by the test that enters a chapter four ways: a paint noted `night` was shown the moment its picture landed, whatever the hour had said before. On a phone the pictures land after the hour is set; on the tests' own clock they do not, so no photograph showed it.)
   Each chapter is opened as a phone opens it, no clock held: a little into its opening and then in play, every such paint in the world is read: is it drawn while its place stands at no night, or not drawn while it is night?
     ENC_DIST=<build> node tools/place/nightwin.mjs e3c4 e5c1 ...        exit 1: one is */
import { chromium } from 'playwright'; import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH); let bad = 0;
for (const c of process.argv.slice(2)) {
  const x = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await x.newPage(); await p.goto(PAGE + '?ch=' + c, { waitUntil: 'domcontentloaded' });
  const read = (at) => p.evaluate(() => { const o = {}; window.__enc.scene.traverse(q => { const m = q.material; if (!m || !m.userData || !m.userData.full || !m.userData.night) return; const U = m.userData.of && m.userData.of.nk, k = q.name || '?'; o[k] = o[k] || [0, 0, U ? U.value : null]; o[k][m.visible ? 0 : 1]++; }); return o; }).then(o => { for (const k in o) { const [on, off, nk] = o[k], no = nk == null ? null : (nk > 0 ? off > 0 : on > 0); if (no) bad++; console.log((no ? 'NO  ' : 'ok  ') + c, at, k, on, 'drawn,', off, 'not; the night stands at', nk == null ? 'not told' : nk.toFixed(2)); } });
  try { await p.waitForSelector('#startBtn, #start', { timeout: 120000 }).catch(() => 0); await p.evaluate(() => { const e = document.querySelector('#startBtn') || document.querySelector('#start'); if (e) e.click(); });
    await p.waitForFunction(() => window.__enc && ['cine', 'play'].includes(window.__enc.getState()), null, { timeout: 240000 }); await p.waitForTimeout(6000); await read('opening'); await toPlay(p); await p.waitForTimeout(5000); await read('play'); } catch (e) { console.log('BROKE', c, String(e.message).slice(0, 160)); bad++; }
  await x.close();
}
await b.close(); process.exit(bad ? 1 : 0);
