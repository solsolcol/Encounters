/* e5c4takeread.mjs (v32.0, the tracker's M6b.3) · A GHOST'S TAKES READ AS NUMBERS, before a strike is composed on them.
   A strike's last frame must put a face (or a headless collar and two hands) in front of the lens, and a picture taken to
   see whether it does comes after the guess. So each take of each body the game poses is laid at N moments on the body
   standing at the origin, facing +z, and what the game needs is read in the body's own frame (x to its left, y up,
   z ahead of it, metres): its head, its neck, its hips, each hand, each foot; and from those, how far the head leads the
   body's own spot, how high it rides, and which way that lead points (a take that turns as it lunges).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4takeread.mjs
       WHO=soldier,pontianak,redlady   (default all three)      TAKES=Grab,Float   (default every take of each)
       N=16   moments a take
   One JSON line a take: { who, take, dur, rows: [[t, head xyz, neck xyz, hips xyz, left hand xyz, right hand xyz, left foot
   y z, right foot y z]] }, and a short table of the same on the console. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4takeread'; fs.mkdirSync(OUT, { recursive: true });
const WHO = (process.env.WHO || 'soldier,pontianak,redlady').split(','), TAKES = process.env.TAKES ? process.env.TAKES.split(',') : null, N = +(process.env.N || 16);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
const rows = fs.createWriteStream(`${OUT}/takes.jsonl`, { flags: 'w' });
for (const who of WHO) {
  const ok = await p.waitForFunction((who) => { const D = window.__enc.stage.dbg, R = D.rails.people(), P = who === 'soldier' ? R.SOLDIERS[0].P : who === 'pontianak' ? R.PONTI.P : R.LADY.P; return P && P.ready; }, who, { timeout: 300000, polling: 300 }).then(() => true, () => false);
  if (!ok) { console.log(who, 'never landed'); continue; }
  const takes = await p.evaluate((who) => { const D = window.__enc.stage.dbg, R = D.rails.people(), P = who === 'soldier' ? R.SOLDIERS[0].P : who === 'pontianak' ? R.PONTI.P : R.LADY.P;
    return { takes: Object.keys(P.acts).map(k => [k, +P.acts[k].getClip().duration.toFixed(3)]), pace: P.pace || null, travel: P.travel || null, bones: Object.keys(P.bone || {}).slice(0, 40) }; }, who);
  console.log(`\n== ${who}: pace ${JSON.stringify(takes.pace)} | travel taken out ${JSON.stringify(takes.travel)}\n   bones: ${takes.bones.join(' ')}`);
  for (const [tk, dur] of takes.takes) {
    if (TAKES && !TAKES.includes(tk)) continue;
    const res = await p.evaluate(({ who, tk, dur, N }) => {
      const D = window.__enc.stage.dbg, T = D.THREE, R = D.rails.people(), P = who === 'soldier' ? R.SOLDIERS[0].P : who === 'pontianak' ? R.PONTI.P : R.LADY.P;
      const g = P.group, was = { p: g.position.clone(), r: g.rotation.clone(), v: g.visible };
      g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.visible = true;
      const B = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null, v = new T.Vector3();
      const at = (bn) => { const o = B(bn); if (!o) return null; o.getWorldPosition(v); g.worldToLocal(v); return [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)]; };
      const out = [];
      for (let k = 0; k <= N; k++) { const t = Math.min(dur - 0.002, dur * k / N); D.fn.pose(P, tk, t); g.updateWorldMatrix(true, true);
        out.push([+t.toFixed(3), at('Head'), at('neck') || at('Neck'), at('Hips'), at('LeftHand'), at('RightHand'), at('LeftFoot'), at('RightFoot')]); }
      g.position.copy(was.p); g.rotation.copy(was.r); g.visible = was.v;
      return out; }, { who, tk, dur, N });
    rows.write(JSON.stringify({ who, take: tk, dur, rows: res }) + '\n');
    console.log(`-- ${who} ${tk} (${dur} s)   t | head x y z | lead (m) at (deg) | hips y z | L hand x y z | R hand x y z | feet y (L R) apart z`);
    for (const r of res) { const [t, h, nk, hp, lh, rh, lf, rf] = r; if (!h) continue;
      const lead = Math.hypot(h[0], h[2]), ang = Math.atan2(h[0], h[2]) * 180 / Math.PI;
      console.log(`   ${String(t).padStart(6)} | ${h.map(x => x.toFixed(2).padStart(6)).join('')} | ${lead.toFixed(2)} ${ang.toFixed(0).padStart(4)} | ${hp ? hp[1].toFixed(2) + ' ' + hp[2].toFixed(2) : ''} | ${lh ? lh.map(x => x.toFixed(2).padStart(6)).join('') : ''} | ${rh ? rh.map(x => x.toFixed(2).padStart(6)).join('') : ''} | ${lf ? lf[1].toFixed(2) : ''} ${rf ? rf[1].toFixed(2) : ''} ${lf && rf ? (lf[2] - rf[2]).toFixed(2) : ''}`); }
  }
}
rows.end();
console.log('ERRORS', errs.length, errs.slice(0, 6));
await b.close(); process.exit(errs.length ? 1 : 0);
