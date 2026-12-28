import sys
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: print('!!',f,n,'times:',a[:110]); sys.exit(1)
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok',len(pairs))
edit('tools/filmcheck/chapter.mjs',[
 ("     tables()         every chapter that has a table */",
  "     tables()         every chapter that has a table\n     byGame('e4c5')   whether its films are played by the game itself (its table says `by: 'game'`: play.js is laid in the page first, and playFn() is it) */"),
 ("export function pageFn(CH, plant = '') {",
  "export const byGame = (CH) => /\\bby: 'game'/.test(tableOf(CH));\nexport const playFn = (fps = 30) => { const s = fs.readFileSync(path.join(HERE, 'play.js'), 'utf8'); return '(' + s.slice(s.indexOf('\\n(FPS) =>') + 1).trim() + ')(' + fps + ');'; };\nexport function pageFn(CH, plant = '') {"),
 ("  if (plant) {", "  const game = byGame(CH); if (game) t = `(K) => window.__play.table((${t})(K), K)`;      // (its films are descriptions of where each begins, made into films there; its people are found by it where the table does not say)\n  if (plant) {"),
 ("  return fn.replace(MARK, () => t); }\nexport function filmFn",
  "  const f = fn.replace(MARK, () => t); return game ? `(() => { const { THREE, scene, camera, yaw, pitch } = ctx, EYE = 1.62, F1 = window.__play, faceOf = undefined; return ${f.trim()}; })()` : f; }      // (`game`: what the measures ask of a closure, by the engine's own kit: not every older chapter takes all of it out of its `ctx`; F1.seg is the shot play.js counts)\nexport function filmFn"),
])
edit('tools/lab/door.mjs',[
 ("if (!one(HEAD) || more) throw new Error('the door has no place in this chapter'); return s.replace(HEAD, () => HEAD.slice(0, -1) + EVAL); }",
  "if (!one(HEAD) || more) throw new Error('the door has no place in this chapter'); return s.replace(HEAD, () => HEAD.slice(0, -1) + EVAL + HOOK); }"),
 (" EVAL = '\\n    window.__labEval = (src) => eval(src);\\n';",
  " EVAL = '\\n    window.__labEval = (src) => eval(src);\\n', HOOK = '    if (window.__play) window.__play.hook(ctx);\\n';      // (HOOK: where the motion check plays a chapter's films by the game itself, tools/filmcheck/play.js; nothing where nobody laid it)"),
])
edit('tools/filmcheck/plant.js',[
 ("if (kind === 'lens') { if (t > 2 && !S) { S = 1; yaw.position.x += 0.12; } return; }",
  "if (kind === 'lens') { if (t > 2 && !S) { S = 1; yaw.position.x += 0.12; if (C.from) window.__play.lens[0] += 0.12; } return; }"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("import { lists, pageFn } from './chapter.mjs';", "import { byGame, lists, pageFn, playFn } from './chapter.mjs';"),
 ("let fn; try { fn = pageFn(CH, PLANT); }", "let fn, GAME; try { fn = pageFn(CH, PLANT); GAME = byGame(CH); }"),
 ("const LEAN = QUICK && process.env.LEAN,", "const LEAN = QUICK && !GAME && process.env.LEAN,"),
 ("if (BARE1) await p.addInitScript(\"if (typeof window.createImageBitmap", "if (GAME) await ctx.addInitScript(playFn()); if (BARE1) await p.addInitScript(\"if (typeof window.createImageBitmap"),
 ("await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });\n",
  "if (GAME) { await p.waitForFunction(() => typeof window.__labEval === 'function', null, { timeout: 120000, polling: 60 }); await p.evaluate(() => window.__play.open()); } else {\nawait p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });\n"),
 ("if (E.cineSeek) E.cineSeek(12.5); });       // (a seek holds the film where it is: nothing of the engine's poses the people while they are measured)\n",
  "if (E.cineSeek) E.cineSeek(12.5); }); }      // (a seek holds the film where it is: nothing of the engine's poses the people while they are measured)\n"),
 ("await new Promise(r => setTimeout(r, QUICK ? 300 : 1500)); if (first)", "await new Promise(r => setTimeout(r, QUICK ? GAME ? 0 : 300 : 1500)); if (first)"),
 ("opt = LENS ? '{ lens: 6 }' : EYES ? '{ eyes: true }' : STANCE ? '{ stance: true }' : '{}') => p.evaluate(({ fn, name, opt }) => window.__labEval('(' + fn + ')(' + JSON.stringify(name) + ', ' + opt + ')'), { fn, name, opt });",
  "opt = LENS ? '{ lens: 6 }' : EYES ? '{ eyes: true }' : STANCE ? '{ stance: true }' : '{}') => p.evaluate(async ({ fn, name, opt, game }) => { const ask = (n, o) => window.__labEval('(' + fn + ')(' + JSON.stringify(n) + ', ' + o + ')'); if (game && name) { const how = await ask('', '{ from: ' + JSON.stringify(name) + ' }'); if (how == null || how === 'null') throw new Error('its table has no such film'); await window.__play.begin(name, JSON.parse(how)); } return ask(name, opt); }, { fn, name, opt, game: GAME });"),
 ("const LIMIT = PLANT ? 400 : 120,", "const LIMIT = GAME ? 900 : PLANT ? 400 : 120,"),
 ("await Promise.all(Array.from({ length: PAGES }, async (_, i) => { const p = await open1(_, i); P.push(p); await list(p); while (order.length) await one(order.shift(), p); }));",
  "await Promise.all(Array.from({ length: PAGES }, async (_, i) => { let p = await open1(_, i); P.push(p); await list(p); while (order.length) { await one(order.shift(), p); if (GAME && order.length) { const c = p.context(), k = P.indexOf(p); await c.close().catch(() => {}); p = await open1(_, i); P[k] = p; } } }));      // (a film the game plays has a page of its own: what one left behind is not the next one's)"),
])
