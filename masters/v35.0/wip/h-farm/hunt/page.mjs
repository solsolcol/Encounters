/* a page of the built finale held open in plain Node; every in/<name>.js is evaluated inside the chapter's own closure and answered into out/<name>.txt
   ENC_DIST=<build> [FRAME=phone] [CHFILE=<an assembled chapter>] node page.mjs <folder> */
import fs from 'node:fs'; import path from 'node:path';
const R = '/home/user/Encounters', D = process.argv[2], DIST = process.env.ENC_DIST, PHONE = process.env.FRAME === 'phone';
const { plainBrowser } = await import(R + '/tools/filmcheck/plainpage.mjs'); const { openDoor } = await import(R + '/tools/lab/door.mjs');
const f = fs.readdirSync(DIST + '/assets').find(x => /^e5c5\..*\.js$/.test(x)), hooked = openDoor(fs.readFileSync(process.env.CHFILE || DIST + '/assets/' + f, 'utf8'));
const b = await plainBrowser({ dist: DIST, ch: 'e5c5', phone: PHONE, hooked }), c = await b.newContext(), p = await c.newPage(), log = (s) => fs.appendFileSync(D + '/log.txt', s + '\n');
fs.writeFileSync(D + '/log.txt', ''); p.on('pageerror', e => log('PAGEERROR ' + String(e.stack || e.message).slice(0, 500))); p.on('console', m => log('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 300)));
await p.goto('http://localhost/?ch=e5c5&opt=lightWarm:0,preroll:0'); await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 240000 });
if (!process.env.NOSTART) { await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' && typeof window.__labEval === 'function', null, { timeout: 600000 }); }
await p.waitForFunction(() => { const w = window, n = (w.__enc.loads && w.__enc.loads().pending) || 0; w.__fcLanded = n ? 0 : (w.__fcLanded || 0) + 1; return w.__fcLanded > 3; }, null, { timeout: 240000 });
log('READY ' + new Date().toISOString());
for (;;) {
  const L = fs.readdirSync(D + '/in').filter(x => x.endsWith('.js')).sort(); if (fs.existsSync(D + '/in/stop')) break;
  for (const n of L) { const src = fs.readFileSync(D + '/in/' + n, 'utf8'); fs.unlinkSync(D + '/in/' + n); let r; const t0 = Date.now();
    try { r = await p.evaluate(async (s) => { const v = await window.__labEval(s); return typeof v === 'string' ? v : JSON.stringify(v); }, src); } catch (e) { r = 'ERR ' + (e.stack || e.message); }
    fs.writeFileSync(D + '/out/' + n.replace(/\.js$/, '.tmp'), String(r) + '\n(' + ((Date.now() - t0) / 1000).toFixed(1) + ' s)\n'); fs.renameSync(D + '/out/' + n.replace(/\.js$/, '.tmp'), D + '/out/' + n.replace(/\.js$/, '.txt')); }
  await new Promise(r => setTimeout(r, 60));
}
process.exit(0);
