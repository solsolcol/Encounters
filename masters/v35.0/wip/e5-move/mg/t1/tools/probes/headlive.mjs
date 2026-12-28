/* v29.0 · A HEAD AS A FILM PLAYS IT (Chad, 2 Dec 2026, R102 of docs/V29.0-E5C1-PLAN.md: "After pho says 'show us the way',
   marcus head spins in many directions at fast speed before settling"). headturn.mjs reads a take; a film lays looks
   (f1Gaze, lookNow) and turns (f1Walk) over it, and only the film PLAYING shows what the head does. The film is reached as
   lensclip reaches it, plays (never sought), and from half a second before FROM the page's clock advances exactly STEP
   seconds a drawn frame (bodyin.mjs's LIVE clock); on each drawn frame from FROM to UNTIL the person's FACE direction in
   the world is read (the head's turn since its bind, on +z: the game's own gazeTick reading) as a heading and a pitch in
   degrees, with the body's own heading and the face's turn against it (the neck's share). At the end: the fastest the face
   swung (degrees a second, over 0.1 s), every turn-back (the face's heading moving one way more than 8 degrees, then the
   other way more than 8: one "many directions" count), and the face's total travel.
     ENC_DIST=<snap> CHROMIUM_PATH=... CH=e5c1 JOB=open WHO=marcus FROM=17 UNTIL=26 STEP=0.05 [OUT=dir]
       sh tools/bslot.sh node tools/probes/headlive.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH } from '../../testlib.mjs';
import { VIEWS, boot, reachFilm } from './lensclip.mjs';

const CH = process.env.CH || 'e5c1', JOB = process.env.JOB || 'open', WHO = process.env.WHO || 'marcus';
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), STEP = +(process.env.STEP || 0.05);
const OUT = process.env.OUT || '/tmp/headlive';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch(LAUNCH), p = await b.newPage(VIEWS.desktop), errs = [], log = (...a) => console.log(...a);
  await boot(p, CH, log, errs);
  await reachFilm(p, JOB, { PHONE: false });
  await p.evaluate(({ FROM, UNTIL, STEP, WHO }) => {
    const E = window.__enc, P = E.stage.dbg.cast[WHO], rows = window.__headLive = [];
    const V3 = E.camera.position.constructor, Q = E.camera.quaternion.constructor;
    const f0 = new V3(), q = new Q(), gq = new Q(), b0 = new V3();
    const read = (t) => {
      if (!P || !P.ready || !P.head) return { t, none: true };
      P.group.updateWorldMatrix(true, true); P.head.getWorldQuaternion(q);
      f0.set(0, 0, 1); if (P.headRest) f0.applyQuaternion(P.headRest); f0.applyQuaternion(q).normalize();
      P.group.getWorldQuaternion(gq); b0.set(0, 0, 1).applyQuaternion(gq).normalize();
      const deg = (r) => r * 180 / Math.PI, head = deg(Math.atan2(f0.x, f0.z)), body = deg(Math.atan2(b0.x, b0.z));
      let rel = head - body; rel = ((rel + 540) % 360) - 180;
      return { t, head: +head.toFixed(1), pitch: +deg(Math.asin(Math.max(-1, Math.min(1, f0.y)))).toFixed(1), body: +body.toFixed(1), rel: +rel.toFixed(1),
               at: [+P.group.position.x.toFixed(2), +P.group.position.z.toFixed(2)], take: P.cur || null };
    };
    window.__headDone = false;
    const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
    let virt = 0, slow = false;
    const slowDown = () => { slow = true; virt = realNow(); performance.now = () => virt;
      window.requestAnimationFrame = (cb) => realRaf(() => cb(virt + 5000));
      const tick = () => { virt += STEP * 1000; realRaf(tick); }; realRaf(tick); };
    const f = () => {
      if (!E.cine.active()) { window.__headDone = true; return; }
      const t = E.cine.t(); if (t > UNTIL) { window.__headDone = true; return; }
      if (!slow && t >= FROM - 0.5) slowDown();
      if (t >= FROM) rows.push(read(+t.toFixed(3)));
      realRaf(f);
    };
    realRaf(f);
  }, { FROM, UNTIL, STEP, WHO });
  await p.waitForFunction(() => window.__headDone, null, { timeout: 2400000, polling: 1000 });
  const R = (await p.evaluate(() => window.__headLive)).filter(r => r && !r.none);
  fs.writeFileSync(OUT + '/headlive-' + CH + '-' + JOB.replace(/[^a-z0-9]+/gi, '_') + '-' + WHO + '.json', JSON.stringify(R));
  const wrap = (d) => ((d + 540) % 360) - 180;
  let fastest = { v: 0, t: null }, travel = 0, turnbacks = [], dir = 0, run = 0, runFrom = null;
  for (let i = 1; i < R.length; i++) {
    const d = wrap(R[i].head - R[i - 1].head), dt = Math.max(1e-3, R[i].t - R[i - 1].t); travel += Math.abs(d);
    const j = R.findIndex((r) => r.t >= R[i].t - 0.1), dd = Math.abs(wrap(R[i].head - R[Math.max(0, j)].head)) / Math.max(1e-3, R[i].t - R[Math.max(0, j)].t);
    if (dd > fastest.v) fastest = { v: +dd.toFixed(0), t: R[i].t };
    const s = Math.sign(d); if (s === 0) continue;
    if (s === dir || dir === 0) { if (dir === 0) runFrom = R[i - 1].t; dir = s; run += Math.abs(d); }
    else { if (run > 8) turnbacks.push({ at: R[i - 1].t, swung: +run.toFixed(0), from: runFrom }); dir = s; run = Math.abs(d); runFrom = R[i - 1].t; }
  }
  for (const r of R) console.log(r.t.toFixed(2), 'head', r.head, 'pitch', r.pitch, 'body', r.body, 'neck', r.rel, 'at', JSON.stringify(r.at), r.take || '');
  console.log('SUMMARY', JSON.stringify({ frames: R.length, travel: +travel.toFixed(0), fastestDegPerSec: fastest, turnbacks }));
  if (errs.length) console.log('ERRORS', errs.slice(0, 8));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
