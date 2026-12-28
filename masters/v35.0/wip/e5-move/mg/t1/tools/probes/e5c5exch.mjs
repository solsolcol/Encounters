/* v33.0 (E5C5, M6) · THE EXCHANGE, PLAYED BY REAL INPUT (the plan's 9.5; CP6.1, CP6.2). From a save at the question (the real
   entry path: a save of the game's own making given the phase `ask:<ledger>`, the page reloaded, Continue tapped), the
   ending's answer pressed, then every moment of the exchange played as a player plays it, reading only what the screen
   shows (the moment's kind, and ANSWER IT's line): each round of ANSWER IT (R28, R29: the held breaths made a knock-and-
   answer) its call let knock and every dot tapped as the light reaches it (a phone: a real touch by CDP; a desktop: Space);
   DON'T MOVE a finger put down and kept still (or MOVED, a flinch); QUICK tapped (or let run out, a miss); CHANGE THE ROOM
   pressed. MISS lists what to get wrong on purpose: `r2` let the second round pass untapped, `late3` tap the third's dots a
   fifth of a second late, `dm` flinch at the first DON'T MOVE, `dm2` flinch at the second, `catch` miss the mirror, `door`
   miss A's door.
   Pictures at the moments that show the exchange (OUT), the record the card reads (stage.films.rec) after, every page
   error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... END=A [LEDGER=H,P] [PHONE=1] [MISS=r2,late3,spam4,dm,dm2,catch,door] OUT=<dir> node tools/probes/e5c5exch.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5exch'; fs.mkdirSync(OUT, { recursive: true });
/* VIRT=<ms>: from the answer on, the page's clock steps that many milliseconds a drawn frame, whatever this box takes to
   draw it (the e4c5fire.mjs way), as a phone drawing 1000/VIRT frames a second would, and every wait below is in that
   clock: a finger let go REACT ms (default 220) after the window opens, a quick ring pressed 380 ms after it shows. This
   box draws about a frame a second, so a held finger was credited up to a second a frame and leapt the half-second window
   (build 34's phone run: every breath "held", while a desktop's key read every one clean) */
const VIRT = +process.env.VIRT || 0, REACT = process.env.REACT != null ? +process.env.REACT : (VIRT ? 220 : 0);
const K = process.env.END || 'A', PHONE = !!process.env.PHONE, LEDGER = process.env.LEDGER || '', MISS = new Set((process.env.MISS || '').split(',').filter(Boolean));
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /e5c5:|threw|failed/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let shotN = 0; const shot = async (n) => { await p.screenshot({ path: `${OUT}/${String(++shotN).padStart(2, '0')}-${n}.png`, timeout: 300000 }); log('shot', n); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const cdp = PHONE ? await ctx.newCDPSession(p) : null;
/* a finger down, moved, up (a phone: real touches; a desktop: Space, and the mouse for a flinch) */
const W = PHONE ? 390 : 1280, H = PHONE ? 844 : 800, FX = Math.round(W * 0.5), FY = Math.round(H * 0.62);
let fingerDown = false;
const down = async () => { if (fingerDown) return; fingerDown = true;
  if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 1 }] }); else await p.keyboard.down('Space'); };
const move = async (dx) => { if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: FX + dx, y: FY + dx * 0.4, id: 1 }] });
  else { await p.mouse.move(FX, FY); await p.mouse.move(FX + dx * 6, FY + dx * 2, { steps: 4 }); } };
const up = async () => { if (!fingerDown) return; fingerDown = false;
  if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.keyboard.up('Space'); };
const tapAt = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const b = document.getElementById(id).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, id); await tapAt(r.x, r.y); };
/* a save of the game's own making, given the question's phase, then Continue tapped (the e5c5save.mjs way) */
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000); await frames(6);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base = (await p.evaluate(() => window.__enc.loadCheckpoint())) || {};
const save = JSON.parse(JSON.stringify(base)); save.ch = 'e5c5'; save.phase = 'ask:' + LEDGER;
/* (SANITY=<n>: the save at the question carries that much sanity, so a night already worn down can reach the black-out,
   the plan's 17.6) */
if (process.env.SANITY && save.stats) save.stats.sanity = +process.env.SANITY;
await p.addInitScript((s) => { try { if (!sessionStorage.getItem('exSave')) { sessionStorage.setItem('exSave', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, JSON.stringify(save));
await boot(); await tapEl('startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 1500000, polling: 300 });
await sleep(1500); log('at the question, ledger', LEDGER || '(none)');
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
await tapAt(bt.x, bt.y); log('answered', K);
/* (CP8.2) THE THEVADA'S VOICE: every take the exchange asks the stage to say (S.tv), with the film's clock as it asks, read
   whether the page is muted or not (a muted page plays nothing, and its voice log would stay empty) */
await p.evaluate(() => { const S = window.__enc.stage; if (!S || !S.tv || S.__tvWrapped) return; const f = S.tv; window.__tvlog = [];
  S.tv = (n, v) => { const X = S.films && S.films.ex, t = X && Number.isFinite(X.lastT) ? +X.lastT.toFixed(2) : null; window.__tvlog.push([n, t, v]); return f(n, v); }; S.__tvWrapped = true; });
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 });
if (VIRT) { await p.evaluate((STEP) => {
    const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
    window.__virt = realNow(); performance.now = () => window.__virt;
    /* (a touch's own time is read as the clock's now: the engine credits a hold from the finger's time, which must be on
       the same clock as the frames it is credited in) */
    Object.defineProperty(Event.prototype, 'timeStamp', { configurable: true, get() { return window.__virt; } });
    window.requestAnimationFrame = (cb) => realRaf(() => cb(window.__virt));
    const tick = () => { window.__virt += STEP; realRaf(tick); }; realRaf(tick); }, VIRT);
  log('the page clock now steps', VIRT, 'ms a frame; a reaction is', REACT, 'ms'); }
const nowMs = () => VIRT ? p.evaluate(() => performance.now()) : Promise.resolve(Date.now());
const untilMs = (t) => VIRT ? p.waitForFunction((t) => performance.now() >= t, t, { polling: 'raf', timeout: 600000 }) : sleep(Math.max(0, t - Date.now()));
/* the exchange, played */
const read = () => p.evaluate(() => { const E = window.__enc, d = E.kitDebug(), ev = d.event, br = document.getElementById('evBreath'), S = E.stage, F = S.films;
  return { st: E.getState(), kind: ev ? ev.kind : null, started: ev ? ev.started : null, briefing: ev ? ev.briefing : null, down: ev ? ev.down : null,
           ring: br && !br.classList.contains('hide') ? ['live', 'held', 'band', 'near', 'shut'].filter(c => br.classList.contains(c)).join('+') : '',
           sanity: Math.round(E.kit.stat('sanity')), rec: Object.assign({}, F.rec), ex: { on: F.ex.on, press: +F.ex.press.toFixed(2), shake: +F.ex.shake.toFixed(2), crack: F.ex.crack, pose: F.ex.pose, tilt: +F.ex.tilt.toFixed(2) } }; });
let rounds = 0, dms = 0, quicks = 0, lastKind = null, took = {}, t0 = Date.now();
while (Date.now() - t0 < 1000 * 60 * (VIRT ? 90 : 20)) {   // (VIRT: a page clock stepped a frame at a time on this box plays the night ten times slower: build 125's runs stopped at the fourth round at 20 minutes)
  const r = await read();
  if (r.st !== 'cine' && !r.kind) break;
  if (r.kind !== lastKind) {
    if (lastKind === 'hold') await up();
    if (r.kind) log('moment', r.kind, JSON.stringify(r.ex), 'sanity', r.sanity);
    if (r.kind === 'echo') rounds++;
    if (r.kind === 'hold') { dms++; took['dm' + dms] = { t: Date.now() }; }
    if (r.kind === 'timed') { quicks++; took['q' + quicks] = { t: Date.now() }; }
    lastKind = r.kind;
  }
  if (r.kind === 'echo') {
    /* ANSWER IT (R28, R29): the first round's window read and START pressed; then each round's call let knock (photographed
       in the first two), and every dot tapped as the light reaches it, by a real touch (a phone) or Space (a desktop), each
       tap sent the drawn frame the event's own clock reaches the dot (VIRT: on the page's clock, so it lands as a player's
       would, within a frame); MISS `r<n>` lets round n pass untapped, `late<n>` taps its dots a fifth of a second late */
    const E = took['e' + rounds] || (took['e' + rounds] = {});
    if (r.briefing) { if (!E.started) { E.started = true; await sleep(600); await shot('answer-it-brief'); await tapEl('evBtn'); log('START pressed'); } }
    else if (!E.played) {
      E.played = true;
      const n = rounds + (rounds >= 5 ? 1 : 0);   // (the answers' own numbers: the fifth is DON'T MOVE)
      await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'echo' || (d.ecCall0 != null && d.ecB && d.t >= d.ecCall0 + d.ecPre + d.ecB[d.ecB.length - 1] * 0.5); }, null, { polling: 'raf', timeout: 600000 }).catch(() => {});
      if (n <= 2) await shot('round' + n + '-call');
      const B = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d && d.kind === 'echo' ? { b: d.ecB, a0: d.ecAns0, pre: d.ecPre } : null; });
      const skip = MISS.has('r' + n), late = MISS.has('late' + n) ? 0.2 : 0, spam = MISS.has('spam' + n);
      /* (R90, 22 Dec 2026: "the rhythm minigame lets a player to spam taps to clear it") `spam<n>`: round n answered by tapping every 0.11 s from its answer's first light to its last */
      if (B && spam) { for (let i = 0, x = B.a0 + B.pre - 0.02; x < B.a0 + B.pre + B.b[B.b.length - 1] + 0.1; i++, x += 0.11) {
          const got = await p.waitForFunction((q) => { const d = window.__enc.kitDebug().event; if (!d || d.kind !== 'echo' || d.ecEnd >= 0) return 'gone'; return d.t >= q - 0.012 ? 'now' : false; }, x, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
          if (got !== 'now') break;
          if (PHONE) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 60 + i }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } else await p.keyboard.press('Space');
          if (i === 3) await shot('round' + n + '-spam'); } }
      if (B && !skip && !spam) for (let j = 0; j < B.b.length; j++) {
        const target = B.a0 + B.pre + B.b[j] + late;
        const got = await p.waitForFunction((x) => { const d = window.__enc.kitDebug().event; if (!d || d.kind !== 'echo') return 'gone'; return d.t >= x - 0.012 ? 'now' : false; },
          target, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
        if (got !== 'now') { log('round', n, 'dot', j, got); break; }
        if (PHONE) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 20 + j }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
        else await p.keyboard.press('Space');
        if (n === 1 && j === 1) await shot('round1-answer');
        if (late && j === 0) { await sleep(60); await shot('round' + n + '-late'); }
      }
      const res = await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'echo' || d.ecEnd >= 0 ? (d && d.kind === 'echo' ? d.ecG : 'gone') : false; }, null, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
      if (n === 1 || n === 7) await shot('round' + n + '-end');
      log('round', n, skip ? 'let pass' : spam ? 'SPAMMED' : 'tapped', 'grades', JSON.stringify(res), JSON.stringify(await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d && d.kind === 'echo' ? { ok: d.ok, score: d.score, extra: d.ecX, st: d.ecStrict } : null; })));
    }
  } else if (r.kind === 'hold') {
    const D = took['dm' + dms];
    if (!fingerDown) { await down(); D.downAt = await nowMs(); }
    const ms = D.downAt != null ? (await nowMs()) - D.downAt : 0;
    if (!D.s1 && ms > 3500) { D.s1 = true; await shot('dontmove' + dms + '-pressing'); }
    if (MISS.has(dms === 1 ? 'dm' : 'dm2') && !D.moved && ms > 4200) { D.moved = true; await move(26); log('FLINCH at DON\'T MOVE', dms); await sleep(700); await shot('dontmove' + dms + '-flinch'); }
  } else if (r.kind === 'timed') {
    const Q = took['q' + quicks];
    if (!Q.done) {
      const isDoor = K === 'A' && /P/.test(LEDGER) && quicks === 1, miss = isDoor ? MISS.has('door') : MISS.has('catch');
      /* (pressed first, then photographed: the ring closes in a second of the game's clock, and a picture taken first on
         this box took longer than that) */
      /* (two drawn frames first: a press inside the ring's first 0.15 s is not a press, by design, and this box's first
         frame after the ring opens can come inside it: build 34's C read a miss for a press made too soon) */
      if (!miss) { if (VIRT) await untilMs((await nowMs()) + 380); else await frames(2);
        if (PHONE) await tapAt(FX, FY); else await p.keyboard.press('e'); log('QUICK pressed', isDoor ? 'door' : 'catch');
        await shot(isDoor ? 'quick-door-pressed' : 'quick-catch-pressed'); }
      else { await sleep(250); await shot(isDoor ? 'quick-door' : 'quick-catch'); log('QUICK let run out', isDoor ? 'door' : 'catch'); }
      Q.done = true;
    }
  } else if (r.kind === 'guard') {
    /* THE NIGHT's card at the ending's last picture: read, photographed, CONTINUE pressed */
    if (!took.card) { took.card = true; await sleep(900);
      const words = await p.evaluate(() => { const b = document.getElementById('evPrompt'); return b ? b.innerText : ''; });
      log('THE NIGHT card:', JSON.stringify(words)); await shot('night-card'); await tapEl('evBtn'); log('CONTINUE pressed'); }
  } else if (r.kind === 'tap') {
    if (!took.change) { took.change = true; await sleep(600); await shot('change-the-room'); await tapEl('evBtn'); log('CHANGE THE ROOM pressed'); }
  } else {
    /* between moments: the voice answering, the quiet, the set-down or broken mirror */
    if (r.ex.pose !== 'hang' && !took['pose-' + r.ex.pose]) { took['pose-' + r.ex.pose] = true; await sleep(900); await shot('mirror-' + r.ex.pose); }
    if (r.ex.crack && !took.crackShot && r.ex.pose === 'hang') { took.crackShot = true; await sleep(300); await shot('glass-cracked'); }
  }
  await sleep(90);
}
await up();
const fin = await read(); log('after the exchange', JSON.stringify(fin.rec), 'sanity', fin.sanity, 'state', fin.st);
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 600000, polling: 500 }).catch(() => {});
await sleep(2000); await shot('card');
log('end', await p.evaluate(() => window.__enc.getState()));
console.log('RECORD', JSON.stringify(fin.rec));
console.log('THEVADA', JSON.stringify(await p.evaluate(() => window.__tvlog || null)));
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 30)) console.log(' ', e);
await b.close();
process.exit(errs.length ? 1 : 0);
