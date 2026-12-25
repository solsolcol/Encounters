# mklab.py <filmpart.mjs> <lab.mjs> : from the recorder of any chapter's films, a lab of single pictures: LAB=<jobs.json> node lab.mjs <out> <chapter>:-   jobs: [{ "film", "t": [s, ...], "sets": [{ "n": name, "js": what is run in the page before the picture }] }]
import sys, re
s = open(sys.argv[1], encoding='utf-8').read()
a = s.index('async function film(key, name) {'); b = s.index('    const dur = await p.evaluate((h)', a); head = s[a:b]
i = head.index('    const { p, again }'); begin = head[i:]
lab = '''const LAB = JSON.parse(fs.readFileSync(process.env.LAB, 'utf8')), TAG = process.env.TAG || 'now';
async function begin(key, name, errs) { let from = '';
''' + begin.replace("name + '-'", "name + '-'") + '''    await p.evaluate((h) => { window.__hand.how = h; window.__hand.said = []; }, HAND[key + ':' + name] || 'hold'); return p; }
async function lab(key, J) { const errs = [], dir = path.join(OUT, key); fs.mkdirSync(dir, { recursive: true }); const t0 = Date.now(), notes = [];
  try { const p = J.play === undefined ? await begin(key, J.film, errs) : await (async () => { const { p, again } = await page(key, 'play', errs); if (!again) await play(p); if (J.play) await phase(p, J.play); await p.evaluate(async () => { const E = window.__enc; if (E.cine.active()) { E.cine.skip(); await window.__fast(6, () => E.getState() === 'play'); } await window.__fast(2); await window.__landed(); }); return p; })();
    if (J.js) notes.push(await p.evaluate(async (c) => { try { return await (0, eval)(c); } catch (e) { return 'JS ' + e.message; } }, J.js));
    for (const t of J.t || [0]) { const at = J.play === undefined ? (await p.evaluate(([a, f, m]) => window.__rec.skip(a, f, m), [t, FPS, J.settle || 6])).t : 0;
      for (const S of J.sets || [{ n: '' }]) { const v = await p.evaluate(async (c) => { let v = null; window.__blind = false; if (c) try { v = await (0, eval)(c); } catch (e) { v = 'JS ' + e.message; } await window.__fast(1 / 30, null, 1 / 30); return v; }, S.js || ''); if (S.nopic !== true) await p.screenshot({ path: path.join(dir, [key, J.film || 'play_' + String(J.play || 'start').replace(/[^a-zA-Z0-9]+/g, '_'), SCR, String(t.toFixed(2)).padStart(6, '0'), TAG + (S.n ? '_' + S.n : '')].join('-') + '.jpg'), type: 'jpeg', quality: 90, scale: 'device', animations: 'allow', caret: 'initial', timeout: 40000 }); if (v !== null && v !== undefined) notes.push([J.film, t, S.n, v]); } if (Math.abs(at - t) > 0.12 && J.play === undefined) notes.push('ASKED ' + t + ' GOT ' + at); }
    log(key, J.film || J.play, 'done in', ((Date.now() - t0) / 1000).toFixed(0) + ' s', errs.length ? 'ERRORS ' + errs.length + ': ' + errs[0] : ''); }
  catch (x) { log(key, J.film || J.play, 'DID NOT FINISH:', String(x.message).split('\\n')[0].slice(0, 260), errs[0] || ''); await drop(); }
  if (notes.length) console.log('NOTES ' + JSON.stringify(notes)); }
for (const w of WANT) { const key = w.split(':')[0]; for (const J of LAB) await lab(key, J); await drop(); }
await ctx.close().catch(() => {}); log('ALL DONE'); process.exit(0);
'''
s = s[:a] + s[s.index('/* WHAT HE SEES IN PLAY', a):s.index("const LIST = /^@/", a)] + lab
s = s.replace("import { LAUNCH, PAGE } from '../testlib.mjs'", "import { LAUNCH, PAGE } from '../testlib.mjs'")
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('lab', len(s))
