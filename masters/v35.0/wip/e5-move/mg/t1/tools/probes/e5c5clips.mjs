/* e5c5clips.mjs (v33.0, R12: Chad, 18 Dec 2026: "There are so many clipping issues throughout this entire chapter, did you
   notice it? Do you see it from all your pictures? I'm surprised you didnt catch any of it"). EVERY CLIP OF EPISODE 5 CHAPTER
   5, MEASURED, NOT SPOTTED (CLAUDE.md, "Things passing through one another are MEASURED"; v26.2's clipscan, v31.0's armclip,
   v28.0's limbclip): the play's phases and every film, each read at moments CLIP s apart as it plays on its own clock (the
   film held at each moment by the engine's own seek, read, and let go; every minigame the film opens let pass, aborted the
   frame it opens), and at each moment:
     X  clipscan's own measure (its ANALYSE, read from tools/probes/clipscan.mjs so the two never differ) over R m round the
        lens: every two surfaces that really cross (a person posed on that frame is an object too);
     A  armclip's (tools/probes/armclip.js): every forearm and hand of every shown person inside its own body or another's;
     K  limbclip's (tools/probes/limbclip.js): every limb's capsule in a solid or in another body.
   One JSON line a moment, written as it comes (R87: a stopped run loses nothing; a job that does not finish in its limit
   is counted "did not finish" and the next begins).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [JOBS=play:room,play:room:n,b,c,l|...] [CLIP=3] [R=12] [PHONE=1]
       OUT=<dir> sh tools/bslot.sh node tools/probes/e5c5clips.mjs
   JOBS (separated by '|'): play:<phase string> (the play's phase as the save holds it: 'room', 'room:n,b,c,l', 'hers:n',
   'ask'), open, film:<key>@<phase string> (a film from play: 'knock@room:n,b,c,l,f,k'), end:<A|B|C|D>[:<ledger>]. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const JOBS = (process.env.JOBS || 'play:room|play:room:n,b,c,l|play:hers:n|play:ask|open|film:knock@room:n,b,c,l,f,k|film:knockB@room:n,b,c,l,f,k|film:mirror@hers:n,s,t,w|film:mirrorB@hers:n,s,t,w|film:glimpse1@room:n,b|film:glimpse2@hers:n|film:glimpse3@hers:n|end:A|end:B|end:C|end:D').split('|').filter(Boolean);
const CLIP = +(process.env.CLIP || 3), R = +(process.env.R || 12), PHONE = process.env.PHONE !== '0', LIMIT = +(process.env.LIMIT || 2400);
const OUT = process.env.OUT || '/tmp/e5c5clips'; fs.mkdirSync(OUT, { recursive: true });
const CS = fs.readFileSync(new URL('./clipscan.mjs', import.meta.url), 'utf8'), A0 = CS.indexOf('const ANALYSE = '), A1 = CS.indexOf('\n};\n', A0);
const ANALYSE = (0, eval)('(' + CS.slice(A0 + 'const ANALYSE = '.length, A1 + 2) + ')');
const ARMSRC = fs.readFileSync(new URL('./armclip.js', import.meta.url), 'utf8'), LIMBSRC = fs.readFileSync(new URL('./limbclip.js', import.meta.url), 'utf8');
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const isP = (q) => /(^| )person( |$)/.test(q.a.label) || /(^| )person( |$)/.test(q.b.label);
/* (a NAMED thing: a placed model or a node with a name of its own, never only a built piece's colour) */
const named = (l) => /\S/.test(l.replace(/(^| )(col|mat):\S+/g, '').replace(/(^| )piece( |$)/g, ' ').replace(/(^| )person( |$)/g, ' '));
/* (a crossing that is not a seam: thicker than 2 cm every way; two built faces meeting in a line or a plane are a joint) */
const solid = (q) => { const a = q.at && q.at[0], b = q.at && q.at[1]; return !!a && !!b && Math.abs(b[0] - a[0]) > 0.02 && Math.abs(b[1] - a[1]) > 0.02 && Math.abs(b[2] - a[2]) > 0.02; };

async function measure(p, job, t, out) {
  const c = await p.evaluate(() => { const E = window.__enc, v = E.camera.position.clone(); E.camera.getWorldPosition(v); return [v.x, v.y, v.z]; });
  /* (a moment with nothing in range, the black before the first picture, is a moment with no clips: never the end of the job) */
  const X = await p.evaluate(ANALYSE, [0.1, R, 0.05, c[0], c[2]]).catch(e => ({ objects: 0, people: 0, pairs: [], err: String(e).slice(0, 160) }));
  const pairs = X.pairs || [];
  const A = await p.evaluate(() => { try { return window.__armclip ? window.__armclip() : null; } catch (e) { return 'ERR ' + e.message; } });
  const K = await p.evaluate(() => { try { return window.__limbs ? window.__limbs() : null; } catch (e) { return 'ERR ' + e.message; } });
  const shot = await p.evaluate(() => { try { const F = window.__enc.stage.films; return F && F.shot ? F.shot() : ''; } catch { return ''; } });
  /* every pair with a person or a named thing in it is kept, and every crossing thicker than a seam; of the rest (built faces
     meeting) a count, and the first 10 */
  const keep = pairs.filter(q => isP(q) || named(q.a.label) || named(q.b.label) || solid(q)), rest = pairs.filter(q => !keep.includes(q));
  const row = { job, t: +t.toFixed(2), shot, cam: c.map(q => +q.toFixed(2)), objects: X.objects, people: X.people, err: X.err,
                pairs: keep, seams: rest.length, seamsFirst: rest.slice(0, 10), arms: A, limbs: K };
  fs.appendFileSync(out, JSON.stringify(row) + '\n');
  log(job, 't', t.toFixed(1), shot || '', 'pairs', pairs.length, '(people', pairs.filter(isP).length + ')', 'arms', Array.isArray(A) ? A.length : A, 'limbs', K && K.length != null ? K.length : (K && typeof K === 'object' ? Object.keys(K).length : K));
}
async function install(p) { await p.evaluate(ARMSRC); await p.evaluate(LIMBSRC); }
async function boot(p, url) { await p.goto(url, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); }
async function tapEl(p, id) {
  await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, id);
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y);
}
/* a film playing on its own clock, held and read every CLIP s (each minigame it opens let pass) */
async function runFilm(p, job, out) {
  await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 600000, polling: 200 });
  await install(p);
  let next = 0.3, n = 0;
  for (;;) {
    const st = await p.waitForFunction((t) => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent();
      if (E.getState() !== 'cine' || !E.cine.active()) return { done: true }; return E.cine.t() >= t ? { t: E.cine.t() } : false; }, next, { polling: 'raf', timeout: 900000 }).then(h => h.jsonValue()).catch(() => ({ done: true }));
    if (st.done) break;
    const held = await p.evaluate(() => { const E = window.__enc; if (E.getState() !== 'cine') return null; E.cine.seek(E.cine.t()); return E.cine.t(); });
    if (held == null) break;
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await measure(p, job, held, out); n++;
    await p.evaluate(() => window.__enc.cine.resume());
    next = held + CLIP;
  }
  log(job, 'film done,', n, 'moments read');
}
async function toPhase(p, ph) {
  await boot(p, PAGE + '?ch=e5c5');
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000);
  await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play' || E.getState() === 'decide'; }, null, { timeout: 600000, polling: 300 });
  await p.waitForTimeout(4000);
}
for (const job of JOBS) {
  const out = `${OUT}/${job.replace(/[^a-z0-9]+/gi, '_')}.jsonl`;
  if (fs.existsSync(out) && fs.readFileSync(out, 'utf8').includes('"done":true')) { log(job, 'already read'); continue; }
  const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + String(e).slice(0, 200)));
  const work = (async () => {
    if (job.startsWith('play:')) {
      await toPhase(p, job.slice(5)); await install(p);
      await measure(p, job, 0, out);
    } else if (job === 'open') {
      await boot(p, PAGE + '?ch=e5c5'); await p.evaluate(() => document.getElementById('startBtn').click());
      await runFilm(p, job, out);
    } else if (job.startsWith('film:')) {
      const [key, ph] = job.slice(5).split('@');
      await toPhase(p, ph);
      log(job, 'film started', await p.evaluate((k) => window.__enc.kit.film(k, { layFirst: true }), key));
      await runFilm(p, job, out);
    } else if (job.startsWith('end:')) {
      const [K, L = ''] = job.slice(4).split(':');
      await boot(p, PAGE); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot(p, PAGE);
      await tapEl(p, 'startBtn'); await toPlay(p, 1500000);
      await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
      const base = (await p.evaluate(() => window.__enc.loadCheckpoint())) || {};
      const save = JSON.parse(JSON.stringify(base)); save.ch = 'e5c5'; save.phase = 'ask:' + L.split('').join(',');
      await p.addInitScript((s) => { try { if (!sessionStorage.getItem('clSave')) { sessionStorage.setItem('clSave', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, JSON.stringify(save));
      await boot(p, PAGE); await tapEl(p, 'startBtn');
      await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 1500000, polling: 300 });
      await p.waitForTimeout(1500);
      const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
      if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
      await runFilm(p, job, out);
    }
  })();
  const ok = await Promise.race([work.then(() => 'ok', e => 'ERROR ' + String(e).slice(0, 300)), new Promise(r => setTimeout(() => r('did not finish'), LIMIT * 1000))]);
  fs.appendFileSync(out, JSON.stringify({ job, done: ok === 'ok', result: ok, errs }) + '\n');
  log(job, ok, errs.length ? errs.join(' | ').slice(0, 300) : '');
  await ctx.close().catch(() => {});
}
/* (the browser's close can hang after the last job: it is given 15 s, and the run ends either way, so a chain of probes goes on) */
await Promise.race([b.close(), new Promise(r => setTimeout(r, 15000))]);
process.exit(0);
