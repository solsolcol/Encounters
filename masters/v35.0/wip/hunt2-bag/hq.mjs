/* hq.mjs <question.js ...>: asked inside the chapter in plain Node, as lightjerk.mjs opens it; `return` what is wanted. (the head is lightjerk's)
   lightjerk.mjs <film ...>: THE LIGHT ON EVERY PERSON, PICTURE BY PICTURE, in plain Node (no browser). Each film stepped thirty times a second with the page's clock going as far; at each picture the light their shader is handed is worked out at nine places of a body
   (its uniforms, the shader's own sums), and what goes from one picture to the next by more than it may, with no cut there, is written: the place, the second, before and after, and what else changed. ENC_DIST=<build> [FRAME=phone] */
const R = process.env.ENC_TOOLS || new URL('../tools/', import.meta.url).pathname; const fs = (await import('node:fs')).default, path = (await import('node:path')).default;
const { openDoor } = await import(R + 'lab/door.mjs'), { playFn } = await import(R + 'filmcheck/chapter.mjs'), { plainBrowser } = await import(R + 'filmcheck/plainpage.mjs');
const DIST = path.resolve(process.env.ENC_DIST || 'dist'), PHONE = process.env.FRAME === 'phone', CH = 'e5c5', a = fs.readdirSync(DIST + '/assets').find(f => f.startsWith(CH + '.') && f.endsWith('.js')), hooked = openDoor(fs.readFileSync(process.env.CHFILE || path.join(DIST, 'assets', a), 'utf8'));
const b = await plainBrowser({ dist: DIST, ch: CH, phone: PHONE, hooked }), c = await b.newContext(), p = await c.newPage(); p.on('pageerror', e => console.log('PAGEERROR', String(e.message).slice(0, 300)));
await c.addInitScript(playFn()); await p.goto('http://localhost/?ch=' + CH + '&opt=lightWarm:0,preroll:0', { waitUntil: 'commit' });
await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn') && typeof window.__labEval === 'function', null, { timeout: 240000, polling: 60 }); await p.evaluate(() => window.__play.open());
const rec = fs.readFileSync(R + 'gpu/rec.mjs', 'utf8'), FILMS = /const FILMS = `([\s\S]*?)`;/.exec(rec)[1];
await p.evaluate(js => window.__labEval(js), `window.FILM = (k) => { const K = ${FILMS}, [X, T] = K.of(k); try { filmLightSet(null); cabPeople(null); if (k !== 'open') WORLD.cabAt(null); } catch (e) {} if (X.begin) X.begin(F1.api, F1.s); return [X, T]; }, 1`);
for (const f of process.argv.slice(2)) { const js = fs.readFileSync(f, 'utf8'), r = await p.evaluate(async (js) => { try { return await window.__labEval('(async () => {' + js + '})()'); } catch (e) { return 'ERROR ' + (e && e.stack || e); } }, js); console.log('== ' + f.split('/').pop()); console.log(typeof r === 'string' ? r : JSON.stringify(r)); }
process.exit(0);
