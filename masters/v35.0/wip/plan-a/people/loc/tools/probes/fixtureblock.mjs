/* fixtureblock.mjs · ONE PROOF OF fixturetest.mjs BY ITSELF, in a minute and not in forty: ENC_DIST=<a build> node tools/probes/fixtureblock.mjs <NAME>
   The proof stands in fixturetest.mjs between two marks, NAME and NAME-END, each a comment of its own (FACES-PROOF is one), and
   needs nothing but the page `p`, in play on the fixture chapter, and the list `K`. The fixture chapter is the working copy's own (src/chapters/chtest.js), laid over the
   build's, so a proof that asks the fixture for something new can be tried before the next build. Exits 1 on a promise broken. (24 Dec 2026) */
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), { LAUNCH, PAGE } = await import(path.join(ROOT, 'testlib.mjs')), name = process.argv[2] || 'FACES-PROOF';
const src = fs.readFileSync(path.join(ROOT, 'fixturetest.mjs'), 'utf8'), a = src.indexOf('/* ' + name + ' */'), z = src.indexOf('/* ' + name + '-END */'); if (a < 0 || z < a) { console.log('no such block:', name); process.exit(2); }
const b = await chromium.launch(LAUNCH), p = await (await b.newContext({ viewport: { width: 900, height: 560 } })).newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('PAGEERROR', e.message); }); p.setDefaultTimeout(180000);
await p.route(/\/assets\/chtest\.[0-9a-f]+\.js$/, r => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(path.join(ROOT, 'src/chapters/chtest.js'), 'utf8') }));
await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load' }); await p.waitForFunction(() => !!window.__enc && !!window.__enc.stage); await p.evaluate(() => document.getElementById('startBtn').click()); await p.waitForFunction(() => window.__enc.getState() === 'play', null, { polling: 300 });
const K = {}, run = Object.getPrototypeOf(async function () {}).constructor; await new run('p', 'K', src.slice(a, z))(p, K); console.log(JSON.stringify(K)); await b.close(); process.exit(bad || !Object.keys(K).length || Object.values(K).some(v => v !== true) ? 1 : 0);
