/* owedpatch.mjs · TWO TESTS MADE READY FOR THE RENTED CARD'S MACHINE (24 Dec 2026, for tools/gpu/owed.sh). Each is written as a copy beside the original, on that machine only; nothing of what is tested or how it plays is touched, and a line that has moved stops it here,
   not in the middle of a night.
   night: tools/probes/e5c5whole.mjs plays the finale's whole night by real presses and photographs every scene up to the exchange, but nothing of the ending's film. The copy also takes a picture every nine seconds of any film after the question is answered; writes down
          every order the game gives and every OBJECTIVE COMPLETE; and stands still at the question while the file HOLD names is there (its drawing asleep, so it costs nothing), so that one night in one sitting can be played in two jobs of the queue.
   hud:   hudtest.mjs runs its eight checks one after another. The copy runs only those LANE names (1 to 8, `3p` and `3d` the phone's half and the desktop's half of the third), so that four lanes share four cores.
     node tools/gpu/owedpatch.mjs night|hud <the original> <the copy, in the same folder> */
import fs from 'node:fs'; const [, , WHAT, A, B] = process.argv; let s = fs.readFileSync(A, 'utf8'); const was = s.length;
const stop = (w) => { console.error('MOVED: ' + w); process.exit(1); };
const put = (at, add, after = true) => { if (s.split(at).length !== 2) stop(at.slice(0, 90)); s = s.replace(at, () => (after ? at + add : add + at)); };
if (WHAT === 'night') {
  put("await card('night');\n", `/* (owed) the orders as the page shows them, and the ending's pictures */
await p.evaluate(() => { const O = window.__orders = [], el = document.getElementById('objective'), tx = document.getElementById('objTxt'), t0 = performance.now(); let last = ''; const see = () => { const t = el.classList.contains('hide') ? '' : tx.textContent.trim(); if (t && t !== last) O.push([Math.round((performance.now() - t0) / 1000), t]); last = t; }; new MutationObserver(see).observe(el, { attributes: true, childList: true, subtree: true, characterData: true }); see(); });
let filmsOn = false, filmN = 0, filmBusy = false; const filmTimer = setInterval(async () => { if (!filmsOn || filmBusy) return; filmBusy = true; try { const st = await p.evaluate(() => { const E = window.__enc, F = E.stage && E.stage.films; return E.getState() === 'cine' && !(F && F.ex && F.ex.on); }); if (st) await shot('film-' + String(++filmN).padStart(2, '0')); } catch { /* (the page between two states) */ } filmBusy = false; }, 9000); filmTimer.unref();
`, false);
  put("const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')]", `if (process.env.HOLD && fs.existsSync(process.env.HOLD)) { await p.evaluate(() => { const real = window.requestAnimationFrame.bind(window), H = []; window.requestAnimationFrame = (cb) => { H.push(cb); return 0; }; window.__wake = () => { window.requestAnimationFrame = real; for (const f of H) real(f); }; });
  log('AT THE QUESTION, asleep'); fs.writeFileSync(OUT + '/at', ''); while (fs.existsSync(process.env.HOLD)) await sleep(500); await p.evaluate(() => window.__wake()); await sleep(2500); log('awake'); }
`, false);
  put("if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);\n", 'filmsOn = true;\n');
  put("console.log('RECORD', JSON.stringify(fin.rec));\n", "clearInterval(filmTimer);\nconst orders = await p.evaluate(() => window.__orders || []); console.log('ORDERS', JSON.stringify(orders)); console.log('ORDERS GIVEN', orders.filter(o => !/COMPLETE/i.test(o[1])).length, 'COMPLETE SHOWN', orders.filter(o => /COMPLETE/i.test(o[1])).length);\n", false);
} else if (WHAT === 'hud') {
  let n = 0; s = s.replace(/^\{ const /gm, () => `if (LANE.some(l => l[0] === '${++n}')) { const `); if (n !== 8) stop('hudtest.mjs has ' + n + ' checks, not 8');
  put('const checks = {};\n', "const LANE = (process.env.LANE || '1,2,3p,3d,4,5,6,7,8').split(',');\n");
  put("['desk', '1280x720']]", ".filter(([c]) => LANE.some(l => l === '3' || l === '3' + c[0]))");
} else stop('night or hud?');
fs.writeFileSync(B, s); console.log('written ' + B + ' (' + (s.length - was) + ' letters more than the original)');
