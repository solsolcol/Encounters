/* winsweep — EVERY WINDOW THE GAME CAN OPEN, ON EVERY PAGE SIZE, WITH EVERY CHAPTER'S OWN WORDS IN IT (docs/HUD-LAYOUT-
   PLAN.md section 8c; v30.0, 8 Dec 2026, R94: "other custom windows that only appear in very specific chapters, such as
   the monk gallery mode, vhoosing sakyant, choosing amulet ... Any that i have not thought of or remembered? Check them
   all thoroughly"). The list of windows is tools/hud/winlist.py's, read from the source. Each is opened here on the
   FIXTURE chapter's page (seconds to boot) by the engine's own verbs and hooks, and where what a window says is a
   chapter's (its question and four answers, its outcomes, its lesson, its card, its items, its masters), THAT chapter's
   words are laid in it: every registered chapter's data is on the page (window.__CHAPTERS__), so nothing is copied here.
   Each case is read by tools/hud/wincheck.js (off the page, cut, under something, met by something, too small).

     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [ONLY=gallery,choose] [SIZES=384x650,...]
       [SHOTS=1|all] [DPR=2] [BARS=104] [VARS=2] sh tools/bslot.sh node tools/hud/winsweep.mjs
     (BARS: the page a phone's browser really leaves, tools/hud/pagebars.mjs; VARS: only the first so many contents of each window)

   One line a case, written as it comes; a case already on disk is not run again; every case has a hard limit.
   A window is opened ONCE and the page resized under it (as a phone turned, or its bars coming and going), then closed. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, run as runIn, until as untilIn, steady as steadyIn, HOME } from './states.mjs';

const OUT = process.env.OUT || '/tmp/winsweep'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const SHOTS = process.env.SHOTS === '1' || process.env.SHOTS === 'all', SHOTS_ALL = process.env.SHOTS === 'all', DPR = +(process.env.DPR || 1);
if (SHOTS) fs.mkdirSync(`${OUT}/shots-${CTX}`, { recursive: true });
const CHECK = fileURLToPath(new URL('./wincheck.js', import.meta.url)), CASE_MS = 60000;
const SIZES = (process.env.SIZES ? process.env.SIZES.split(',').map(s => s.split('x').map(Number))
  : touch ? [[320, 553], [360, 650], [384, 650], [375, 553], [384, 704], [360, 780], [390, 844], [412, 785], [430, 932], [568, 320], [740, 340], [852, 393]]
    : [[640, 480], [800, 600], [1024, 640], [1280, 720], [1920, 1080]]);
const src = (f) => fs.readFileSync(fileURLToPath(new URL('../../src/chapters/' + f, import.meta.url)), 'utf8');
/* read from the chapters' own source, never retyped: the gallery's table of masters and the three Sak Yant */
const GAL = (0, eval)('(' + src('e3/e3c3.js').match(/const GAL = (\[[\s\S]*?\n {4}\]);/)[1] + ')');
const YANTS = (0, eval)('(' + src('e3/e3c1.js').match(/const YANTS = (\[[^\]]*\]);/)[1] + ')');
const J = JSON.stringify;
/* the engine's table of items, read from its source: every item (the bag filled with them all), and those the bag offers
   a bigger view of, which are the ones with a model or a painted picture (main.js invInfoPaint: a Sak Yant has neither,
   and no player can open its bigger view) */
const ITEMS_ALL = [], ITEMS_VIEW = [];
{ const M = fs.readFileSync(fileURLToPath(new URL('../../src/main.js', import.meta.url)), 'utf8');
  const from = M.indexOf('const ITEM_DEFS = {'), body = M.slice(from, M.indexOf('\n};', from));
  const cuts = []; for (const m of body.matchAll(/^  (\w+): \{/gm)) cuts.push([m[1], m.index]);
  cuts.forEach(([id, at], i) => { const txt = body.slice(at, i + 1 < cuts.length ? cuts[i + 1][1] : body.length);
    ITEMS_ALL.push(id); if (/\b(model|art):/.test(txt)) ITEMS_VIEW.push(id); }); }
/* every chapter of the run, in the page's own order */
const CH = `Object.keys(window.__CHAPTERS__).filter(k => k !== 'chtest' && !window.__CHAPTERS__[k].preview)`;
/* THE WINDOWS. root: what wincheck reads. open / close: the engine's own verb or hook, in the page (E the game's test
   object, K the play kit). variants(p): the contents it can hold, each { v: its name, js: what lays it }. `from`: the
   screen it is opened from ('play' unless said) */
const $ = `(id) => document.getElementById(id)`;
const WINS = {
  menu: { root: '#menu', open: `E.menuOpen();`, close: `E.menuClose();` },
  /* (the title screen, reached as a player reaches it from a run: the pause menu's own way back. A probe's page keeps no
     save, so it is the title of a first visit; the page is opened afresh after it) */
  title: { root: '#title', flow: 'own', open: `E.returnToTitle();`, wait: `E.getState() === 'title'`, close: null },
  /* (the chapters' selector is reached from the pause menu, as a player reaches it in a run: opened straight from play,
     which no player can do, it stood over the round buttons the menu hides, and the check rightly said they met its
     Close button: 227 "new" findings that were the probe's own) */
  chapters: { root: '#chapters', open: `for (const k of ${CH}) E.markReached(k); E.menuOpen(); E.openChapters();`, close: `E.closeChapters(); E.menuClose();`,
    variants: `Array.from(document.querySelectorAll('#chTabs button')).map((b, i) => ({ v: 'episode' + (i + 1), js: "document.querySelectorAll('#chTabs button')[" + i + "].click();" }))` },
  chapterAsk: { root: '#chapters', open: `for (const k of ${CH}) E.markReached(k); E.menuOpen(); E.openChapters(); const rows = document.querySelectorAll('#chList button, #chList .chRow'); if (rows[1]) rows[1].click();`, close: `E.closeChapters(); E.menuClose();` },
  /* (THE TITLE'S OWN TWO WINDOWS, OPENED FROM THE TITLE, as a player reaches them: the New-game question behind the title's
     New game button, the credits behind its Credits link. Until 9 Dec 2026 both were opened straight from play, which no
     player can do, and stood under play's round buttons: the two "old findings" of every desktop sweep at 640 x 480 (the
     question's words met by the eye button, the credits' close button under the menu button's name) were the probe's
     own. The title is reached by the pause menu's way back, the window opened there, and the page opened afresh after) */
  newConfirm: { root: '#newConfirm', flow: 'own', open: `E.returnToTitle();`, wait: `E.getState() === 'title'`, close: null,
    variants: `[{ v: '-', js: "document.getElementById('newConfirm').classList.remove('hide');" }]` },
  credits: { root: '#credits', flow: 'own', open: `E.returnToTitle();`, wait: `E.getState() === 'title'`, close: null,
    variants: `[{ v: '-', js: "document.getElementById('creditsLink').click();" }]` },
  /* (the chapter card is laid over play here, where the game shows it with the torch's and the eye's buttons taken away
     (body.cardup, which the engine sets from its own state every frame and a probe cannot hold): only the three it
     leaves up are read beside it. Read with all of them, the eye's key label "met" five long titles in an 800 x 600
     window, which no player sees) */
  chapterCard: { root: '#chapter', extra: '#mute, #menuBtn, #invBtn', open: `const c = document.getElementById('chapter'); c.dataset.was = c.style.opacity; c.classList.remove('hide'); c.style.opacity = '1';`, close: `const c = document.getElementById('chapter'); c.classList.add('hide'); c.style.opacity = c.dataset.was || '';`,
    variants: `${CH}.map(k => ({ v: k, js: "const C = window.__CHAPTERS__['" + k + "'], T = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; }; T('chapLabel', C.cardLabel); T('chapTitle', C.cardTitle);" }))` },
  decide: { root: '#decide', open: `E.decide();`, wait: `E.getState() === 'decide'`, close: `E.dismissDecision();`, gone: `window.__enc.getState() === 'play'`,
    variants: `${CH}.map(k => ({ v: k, js: "const C = window.__CHAPTERS__['" + k + "']; document.getElementById('qtext').innerHTML = C.prompt; const w = document.getElementById('choices'); w.textContent = ''; C.choices.forEach(c => { const b = document.createElement('button'); b.className = 'choice'; b.innerHTML = '<span class=\\"key\\">' + c.k + '</span><span>' + c.text + '</span>'; w.appendChild(b); });" }))` },
  /* (v30.0, build 38: THE DECISION WITH NO OBJECTIVE UP, as episode 1 plays it: the sheet then stops under the stats where
     it still shows everything (the registry's `underIf`), and this is the only window whose fit reads the stats.
     Not in the net before, so nothing would have shown what that changed on an upright phone) */
  decideBare: { root: '#decide', open: `window.__objWas = document.getElementById('objTxt').textContent; K.objective(null, { complete: false }); E.decide();`, wait: `E.getState() === 'decide'`, close: `E.dismissDecision(); if (window.__objWas) K.objective(window.__objWas, { complete: false });`, gone: `window.__enc.getState() === 'play'`,
    variants: `${CH}.map(k => ({ v: k, js: "const C = window.__CHAPTERS__['" + k + "']; document.getElementById('qtext').innerHTML = C.prompt; const w = document.getElementById('choices'); w.textContent = ''; C.choices.forEach(c => { const b = document.createElement('button'); b.className = 'choice'; b.innerHTML = '<span class=\\"key\\">' + c.k + '</span><span>' + c.text + '</span>'; w.appendChild(b); });" }))` },
  decideClock: { root: '#decide', open: `E.decide(); document.getElementById('dclock').classList.remove('hide');`, wait: `E.getState() === 'decide'`, close: `document.getElementById('dclock').classList.add('hide'); E.dismissDecision();`, gone: `window.__enc.getState() === 'play'`,
    variants: `['e2c4', 'e2c5', 'e4c3', 'e5c2'].filter(k => window.__CHAPTERS__[k]).map(k => ({ v: k, js: "const C = window.__CHAPTERS__['" + k + "']; document.getElementById('qtext').innerHTML = C.prompt; const w = document.getElementById('choices'); w.textContent = ''; C.choices.forEach(c => { const b = document.createElement('button'); b.className = 'choice'; b.innerHTML = '<span class=\\"key\\">' + c.k + '</span><span>' + c.text + '</span>'; w.appendChild(b); });" }))` },
  /* (the outcome card: its rows are the engine's own, from the fixture's first answer; its words each chapter's four) */
  result: { root: '#result', flow: 'result', close: null,
    variants: `${CH}.flatMap(k => window.__CHAPTERS__[k].choices.map((c, i) => ({ v: k + '.' + c.k, js: "const c = window.__CHAPTERS__['" + k + "'].choices[" + i + "]; document.getElementById('say').innerHTML = c.say; const t = document.getElementById('teach'); t.textContent = c.teach || ''; t.closest('.teachbox').classList.remove('veiled');" })))` },
  complete: { root: '#complete', flow: 'complete', close: null,
    variants: `${CH}.map(k => ({ v: k, js: "const C = window.__CHAPTERS__['" + k + "'], c = document.getElementById('core'); c.innerHTML = C.core; c.style.fontSize = ''; if (window.__enc.cardFit) window.__enc.cardFit();" }))` },
  /* (with every chapter's rank on record, as a player who finished the episode has: the card's five rows are those) */
  episode: { root: '#episode', flow: 'episode', close: null, open: `${CH}.forEach((k, i) => E.markSealed(k, 55 + (i * 9) % 40, ['S', 'A', 'B', 'C'][i % 4]));`,
    /* (the card comes in over some seconds, a row at a time, its button last: read once the button is in) */
    /* (24 Dec 2026: THE EPISODES ARE ASKED OF THE GAME. Written by hand as 1 to 4, this list never opened episode 5's card, whose two-line title and closing words stood its CONTINUE under the edge of a 1280 x 720 window: found by a play through it by real taps, not here. And each with A+, the widest rank there is) */
    variants: `[...new Set(${CH}.map(k => +(window.__CHAPTERS__[k].episode || 1)))].sort((a, b) => a - b).map(n => ({ v: 'episode' + n, js: "const b = document.getElementById('epBtn'); b.classList.remove('in'); window.__enc.episodeCard(" + n + ");", pre: 400, wait: "document.getElementById('epBtn').classList.contains('in')",
      /* (a probe's page keeps no record of finished chapters, so the card comes up with no ranks: once it is in, each of
         its five rows is given a rank and a score, and the card its own, as a player who finished the episode has them;
         the same elements, the engine's own classes) */
      after: "const R = ['S', 'A', 'B', 'A', 'C']; document.querySelectorAll('#epTally .epStop').forEach((s, i) => { s.classList.remove('none'); s.querySelector('.r').textContent = R[i % 5]; s.querySelector('.s').textContent = (97 - i * 9) + '%'; }); document.getElementById('epRank').textContent = 'A+'; document.getElementById('epScore').textContent = '87%';" }))` },
  /* (THE BAG WITH AN ITEM TAPPED, every item in turn, by the press that shows its words: 24 Dec 2026. Until then the bag was read
     only as it opens, with nothing picked, which is the one moment its words are a line long) */
  inv: { root: '#inv', open: `for (const id of ${J(ITEMS_ALL)}) { try { K.give(id); } catch (e) {} } E.invOpen();`, close: `E.invClose();`,
    variants: `[{ v: '-', js: '' }].concat([...document.querySelectorAll('#inv .slot[data-item]')].map(el => el.dataset.item).map(id => ({ v: 'picked.' + id, js: "const el = document.querySelector('#inv .slot[data-item=\\"" + id + "\\"]'), r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));" })))` },
  invZoom: { root: '#invZoom', open: `for (const id of ${J(ITEMS_ALL)}) { try { K.give(id); } catch (e) {} } E.invOpen();`, close: `try { E.ivZoomClose(); } catch (e) {} E.invClose();`,
    variants: `${J(ITEMS_VIEW)}.map(id => ({ v: id, js: "try { window.__enc.ivZoomClose(); } catch (e) {} window.__enc.ivZoomOpen('" + id + "');" }))` },
  unlock: { root: '#unlock', open: ``, close: `E.unlockClose();`,
    variants: `[['amulet', null], ['timkp', null], ['holywater', null], ...${J(YANTS)}.map(y => [y, window.__CHAPTERS__.e3c1.words.yantSub])].map(([id, sub]) => ({ v: id, js: "try { window.__enc.unlockClose(); } catch (e) {} window.__enc.kit.unlock('" + id + "'" + (sub ? ", { sub: " + JSON.stringify(sub) + " }" : "") + ");" }))` },
  picture: { root: '#picture', open: `K.picture('w4t_oldphotofull', { ar: 1168 / 880 });`, wait: `E.pictureState && E.pictureState().open !== false`, close: `E.pictureClose();` },
  chooseYant: { root: '#choose', open: `const W = window.__CHAPTERS__.e3c1.words; K.choose(${J(YANTS)}, { label: W.yantLabel, title: W.yantTitle, confirm: W.yantConfirm, hint: W.yantHint });`, close: `E.chooseClose();`,
    variants: `[{ v: 'none', js: '' }].concat(${J(YANTS)}.map((y, i) => ({ v: 'picked.' + y, js: "window.__enc.chooseSel(" + i + ");" })))` },
  choosePiece: { root: '#choose', open: `const W = window.__CHAPTERS__.e4c1.words; K.choose(['nangkwak', 'takrut', 'phayant'], { label: W.chooseLabel, title: W.chooseTitle });`, close: `E.chooseClose();`,
    variants: `[{ v: 'none', js: '' }].concat([0, 1, 2].map(i => ({ v: 'picked.' + i, js: "window.__enc.chooseSel(" + i + ");" })))` },
  gallery: { root: '#gallery', open: `const W = window.__CHAPTERS__.e3c3.words, g = (k, f) => W['m' + k + f] || '';
      const pages = ${J(GAL)}.map(x => ({ id: x.id, name: g(x.k, 'Name'), aka: g(x.k, 'Aka'), plaque: g(x.k, 'Thai'), lived: g(x.k, 'Lived'), era: g(x.k, 'Era'), temple: g(x.k, 'Temple'),
        known: [1, 2, 3].map(n => g(x.k, 'Known' + n)).filter(Boolean),
        story: [...['Significance', 'Story1', 'Story2', 'Story3'].map(f => g(x.k, f)), g(x.k, 'Story4') && { text: g(x.k, 'Story4'), rule: true }].filter(Boolean), images: x.images }));
      window.__winGal = K.gallery({ pages, label: W.galLabel, seen: pages.map(q => q.id) });`, wait: `E.galleryState && !!E.galleryState()`, close: `E.galleryClose();`,
    /* (the gallery turns one page a press, no more than one every half second: each page is waited for) */
    variants: `${J(GAL)}.map((x, i) => ({ v: x.id, pre: 650, js: "const E = window.__enc; if (E.galleryState().i < " + i + ") E.galleryGo(1);", wait: "window.__enc.galleryState().i === " + i }))` },
  /* (the loss that begins again is asked for from inside a fight: the fixture's own is opened first) */
  retry: { root: '#retryCard', open: `S.fightOpen({});`, wait: `K.tagState().on`, close: null, flow: 'own',
    variants: `[{ v: 'again', more: false }, { v: 'againAndLead', more: true }].map(o => ({ v: o.v, pre: 300, js: "const E = window.__enc, W = window.__CHAPTERS__.e4c5.words; try { if (E.retryState().open) E.retryPress('again'); } catch (e) {} E.kit.retry({ title: W.lostSay, line: '', button: W.lostAgain, more: " + (o.more ? "W.lostLead" : "null") + ", onPress() {} });", wait: "window.__enc.retryState().open" }))` },
  /* (the run lost: episode 4 chapter 4's own words, and the faint every chapter can end in) */
  over: { root: '#over', flow: 'own', close: null,
    variants: `[{ v: 'e4c4', js: "const W = window.__CHAPTERS__.e4c4.words; window.__enc.kit.lose({ say: W.lostSay, teaching: W.lostTeach });" }]`, waitAfter: `!document.getElementById('over').classList.contains('hide')`, card: ['over', 'retryBtn'] },
};
/* (pages meant to be read down, which fade their own foot: every other window that scrolls must say so) */
const LISTS = new Set(['credits', 'gallery']);
const names = Object.keys(WINS), only = process.env.ONLY ? process.env.ONLY.split(',') : names;
const file = `${OUT}/${CTX}.jsonl`, done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { try { const r = JSON.parse(l); done.add(r.win + '|' + r.v + '|' + r.w + 'x' + r.h); } catch (e) { /* (a line cut short by a stopped run) */ } }

const b = await chromium.launch(LAUNCH);
const errs = [], [w0, h0] = touch ? HOME.phone : HOME.desk;
let p = await openPlay(b, touch, errs, DPR);
await p.addScriptTag({ path: CHECK });
await steadyIn(p);
const run = (js) => runIn(p, js), until = (js) => untilIn(p, js);
const settle = async () => { await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(160); };
/* A CARD IS READ ONCE IT HAS FINISHED COMING IN (its rows counted, its teaching typed, its button offered): read sooner,
   its button is not there to be found under the fold. The card's own hurry (a press anywhere on it) is used, then its
   button waited for */
async function cardDone(layer, btn) {
  for (let i = 0; i < 120; i++) {
    const waiting = await p.evaluate(([layer, btn]) => { const L = document.getElementById(layer), B = document.getElementById(btn);
      if (L) L.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return !B || B.classList.contains('waiting'); }, [layer, btn]);
    if (!waiting) return;
    await p.waitForTimeout(250);
  }
  throw new Error('the card never finished coming in');
}
/* the two card flows: the fixture's own first answer, its scene skipped, to its outcome card; then on to the finished card */
async function toResult() {
  await run(`E.decide();`); await until(`E.getState() === 'decide'`);
  /* (a press in the sheet's first moments is not a press: the engine's own guard. Waited out, and asked again if it was) */
  await p.waitForTimeout(1600);
  await run(`E.pick(0);`);
  for (let i = 0; i < 200; i++) {
    const st = await run(`return E.getState();`);
    if (st === 'result') { await cardDone('result', 'nextBtn'); return; }
    if (st === 'decide' && i % 8 === 7) await run(`E.pick(0);`);
    if (st === 'cine') await p.evaluate(() => { const s = document.getElementById('cineSkip'); if (s && !s.classList.contains('hide')) s.click(); });
    await p.waitForTimeout(300);
  }
  throw new Error('no outcome card');
}
let n = 0, bad = 0;
for (const name of only) {
  const Wn = WINS[name]; if (!Wn) continue;
  const t0 = Date.now();
  try {
    await p.setViewportSize({ width: w0, height: h0 });
    if (Wn.flow === 'result') await toResult();
    else if (Wn.flow === 'complete') { if ((await run(`return E.getState();`)) !== 'result') await toResult(); await p.evaluate(() => document.getElementById('nextBtn').click()); await until(`E.getState() === 'complete' || !document.getElementById('complete').classList.contains('hide')`); }
    else if (Wn.open) await run(Wn.open);
    if (Wn.wait) await until(Wn.wait);
    await settle();
    const vars = (Wn.variants ? await run('return ' + Wn.variants + ';') : [{ v: '-', js: '' }]).slice(0, +process.env.VARS || undefined);
    for (const va of vars) {
      const todo = SIZES.filter(([w, h]) => !done.has(name + '|' + va.v + '|' + w + 'x' + h));
      if (!todo.length) continue;
      if (va.pre) await p.waitForTimeout(va.pre);
      if (va.js) { await p.evaluate((js) => { (new Function(js))(); if (window.__enc && window.__enc.winFit) window.__enc.winFit(); }, va.js); await settle(); await p.waitForTimeout(name === 'gallery' || name === 'invZoom' || name === 'unlock' ? 500 : 0); }
      if (va.wait) await p.waitForFunction((js) => (new Function('return (' + js + ')'))(), va.wait, { timeout: 20000, polling: 100 });
      if (va.after) { await p.evaluate((js) => { (new Function(js))(); if (window.__enc && window.__enc.winFit) window.__enc.winFit(); }, va.after); await settle(); }
      if (Wn.waitAfter) await p.waitForFunction((js) => (new Function('return (' + js + ')'))(), Wn.waitAfter, { timeout: 30000, polling: 150 });
      if (Wn.card) { await cardDone(Wn.card[0], Wn.card[1]); await p.evaluate(() => { if (window.__enc && window.__enc.winFit) window.__enc.winFit(); }); await settle(); }
      for (const [w, h] of todo) {
        const one = (async () => {
          await p.setViewportSize({ width: w, height: h });
          await settle();
          const r = await p.evaluate(([sel, touch, extra]) => window.__winCheck(sel, { touch, extra }), [Wn.root, touch, Wn.extra || '.soundBtn']);
          return Object.assign({ win: name, v: va.v, w, h }, r);
        })();
        let row;
        try { row = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('limit')), CASE_MS))]); }
        catch (e) { row = { win: name, v: va.v, w, h, dnf: String(e && e.message || e) }; }
        /* (what counts against a window: anything off the page, cut, covered or met; a box that scrolls with nothing to
           say so, and a button only scrolling reaches where nothing says so: neither in a window that is a list) */
        const hard = (row.faults || []).filter(f => f.kind !== 'small' && f.kind !== 'tiny' && !((f.kind === 'fold' || f.kind === 'nocue') && LISTS.has(name)) && !(f.kind === 'fold' && f.said));
        if (row.dnf || row.missing || row.hidden || hard.length) bad++;
        if (SHOTS && (SHOTS_ALL || row.dnf || row.missing || row.hidden || hard.length)) { try { await p.screenshot({ path: `${OUT}/shots-${CTX}/${name}_${String(va.v).replace(/[^A-Za-z0-9_.-]/g, '')}_${w}x${h}.png` }); } catch (e) { /* (no picture: the row still says what was read) */ } }
        fs.appendFileSync(file, JSON.stringify(row) + '\n'); n++;
      }
      await p.setViewportSize({ width: w0, height: h0 });
    }
    if (Wn.close) { await run(Wn.close); if (Wn.gone) await p.waitForFunction((js) => (new Function('return (' + js + ')'))(), Wn.gone, { timeout: 15000, polling: 100 }).catch(() => {}); }
    console.log(`${name}: ${vars.length} content(s) x ${SIZES.length} page size(s), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  } catch (e) {
    console.log(`${name}: COULD NOT BE OPENED OR READ (${String(e && e.message || e).slice(0, 160)})`);
    fs.appendFileSync(file, JSON.stringify({ win: name, v: '-', w: 0, h: 0, dnf: 'open: ' + String(e && e.message || e).slice(0, 200) }) + '\n'); bad++;
  }
  /* (the card flows end the run of the fixture: a new page for whatever comes next) */
  if (Wn.flow || (await run(`return E.getState();`).catch(() => 'gone')) !== 'play') {
    await p.context().close().catch(() => {});
    p = await openPlay(b, touch, errs, DPR); await p.addScriptTag({ path: CHECK }); await steadyIn(p);
  }
}
await b.close();
console.log(`${CTX}: ${n} case(s) read, ${bad} with something off the page, cut, covered or met (or not opened); page errors: ${errs.length ? errs.slice(0, 4).join(' | ') : 'none'}`);
process.exit(errs.length ? 1 : 0);
