/* winplant — THE WINDOWS' CHECK'S OWN PLANTED FAULTS (docs/HUD-LAYOUT-PLAN.md section 3 and section 9 F; v30.0, build 41;
   Chad's R85 and R86: "Your automated tests are weak and prone to missing things"; "You need to figure out better ways
   that are 100% reliable"). tools/hud/hudplant.mjs measures the play HUD's check (hudcheck.js) by spoiling the HUD in
   known ways; until this file nothing measured the WINDOWS' check (wincheck.js), which every window sweep since build
   31 has leaned on. Each plant below spoils an open window in one known way; the window is read by wincheck exactly as
   tools/hud/winsweep.mjs reads it; the fault must be in what it reports, must name the thing that was spoiled, and
   must not have been there before the plant. Then the plant is undone.

     ENC_DIST=<build> CHROMIUM_PATH=... [SIZES=384x650,390x844] [WINS=menu,decide] [ONLY=name,...]
       sh tools/bslot.sh node tools/hud/winplant.mjs

   NO LIST OF WHAT A WINDOW HOLDS LIVES HERE: each plant finds its own thing in whatever window is open (its first
   button, its first sentence, its panel), so a window changed tomorrow is planted in all the same. Plant and reading
   are ONE task of the page: the game's own fit of a window runs on the frame after and would mend some of them.
   Exit 0 only if every plant that could be laid was caught. A plant with nothing to lay it on in that window is counted
   "not laid" and said so.

   ITS FIRST RUN caught 24 of 34. The ten misses were three kinds, read on 24 Dec 2026 and none of them met by moving the number:
     - a button pushed off the right edge (4): the check had taken it for one that scrolling reaches, because a window that
       scrolls down answers that it could scroll sideways too. THE CHECK WAS BLIND: mended in wincheck.js (`sideways`);
     - a button drawn 28 px across (4): the game gives a press within a finger's reach of a small button to that button
       (main.js pressAt), so a small button standing alone IS a finger's size to press: the plant was no fault as laid.
       It is laid now as the fault it can be: two small buttons side by side, each left with half the space between them;
     - the false "more below" mark over the decision's sheet (2): the plant had laid its mark inside the sheet, whose blurred
       backdrop makes the page's coordinates its own, so the mark stood off the page. Laid now where the game lays it,
       on the window's layer.
   And one plant more: words inside a picture drawn at a fifth of their written size (`picWordsTiny`), which the check read as
   written until the same day. */
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, steady, run as runIn, until as untilIn } from './states.mjs';

const CHECK = fileURLToPath(new URL('./wincheck.js', import.meta.url));
const SIZES = (process.env.SIZES || '384x650,390x844').split(',').map(s => s.split('x').map(Number));
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
/* the windows planted in: two that every chapter opens, each opened as tools/hud/winsweep.mjs opens it */
const WINS = {
  menu: { root: '#menu', open: `E.menuOpen();`, close: `E.menuClose();` },
  decide: { root: '#decide', open: `K.objective('BIND a Prai with Zavier, then FIRE and BAG it with Pho. 8 left.', { complete: false }); E.decide();`, wait: `E.getState() === 'decide'`, close: `E.dismissDecision(); K.objective(null, { complete: false });`, pre: 1600 },
};
const WANT = (process.env.WINS || 'menu,decide').split(',').filter(k => WINS[k]);

/* (in the page. `root` is the open window. Each plant answers with what puts the page back, or null when the window has
   nothing to lay it on. A planted thing is given the id __plantA (or __plantB) for as long as the plant stands, so the
   check's own report names it and "caught" cannot be claimed for some other fault of the same kind) */
const LIB = `
  const seen = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && (typeof e.checkVisibility !== 'function' || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
  const own = (e) => Array.from(e.childNodes).filter(n => n.nodeType === 3).map(n => n.nodeValue).join(' ').replace(/\\s+/g, ' ').trim();
  const all = Array.from(root.querySelectorAll('*')).filter(seen);
  const onPage = (e) => { const q = e.getBoundingClientRect(); return q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth; };
  const btns = all.filter(e => e.matches('button') && onPage(e) && !e.disabled);
  const words = all.filter(e => !e.matches('button') && !e.closest('button') && own(e).split(' ').length >= 4 && onPage(e));
  const undo = [];
  const tag = (e, id) => { const was = e.getAttribute('id'); e.id = id; undo.push(() => { if (was === null) e.removeAttribute('id'); else e.id = was; }); };
  const css = (e, o) => { const was = e.getAttribute('style'); for (const k in o) e.style.setProperty(k, o[k], 'important'); undo.push(() => { if (was === null) e.removeAttribute('style'); else e.setAttribute('style', was); }); };
  const back = () => () => { while (undo.length) undo.pop()(); };
  const faced = () => { let best = null, a = 0; for (const e of all) { const cs = getComputedStyle(e), q = e.getBoundingClientRect(); const face = (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0; if (face && q.width * q.height > a && q.width < innerWidth * 1.5 && !e.closest('[aria-hidden="true"]')) { a = q.width * q.height; best = e; } } return best; };
`;
const PLANTS = [
  /* (past the page's edge or past the side of the window that holds it: either word is right, by where the window ends) */
  { name: 'buttonOffRight', what: "the window's first button pushed 30 px off the page's right edge", kind: ['off', 'cut'], has: ['#__plantA'],
    js: `const b = btns[0]; if (!b) return null; tag(b, '__plantA'); const q = b.getBoundingClientRect(); css(b, { translate: (innerWidth - q.right + 30) + 'px 0px' }); return back();` },
  { name: 'buttonUnder', what: "something laid over the first button's middle", kind: 'under', has: ['#__plantA'],
    js: `const b = btns[0]; if (!b) return null; tag(b, '__plantA'); const q = b.getBoundingClientRect(), c = document.createElement('div'); c.style.cssText = 'position:fixed;z-index:2147483000;pointer-events:auto;background:#400;left:' + (q.left + q.width / 2 - 12) + 'px;top:' + (q.top + q.height / 2 - 12) + 'px;width:24px;height:24px'; document.body.appendChild(c); undo.push(() => c.remove()); return back();` },
  { name: 'buttonSmall', what: 'the first button drawn 28 px across with another of its size 2 px beside it, so each is left half the space between them to press', kind: 'small', has: ['#__plantA'],
    js: `const b = btns[0]; if (!b) return null; const c = b.cloneNode(true); c.removeAttribute('id'); tag(b, '__plantA'); const o = { width: '28px', height: '28px', 'min-width': '0', 'min-height': '0', padding: '0', margin: '0', overflow: 'hidden', flex: 'none' };
         css(b, o); for (const k in o) c.style.setProperty(k, o[k], 'important'); c.style.setProperty('position', 'absolute', 'important'); c.style.setProperty('left', '0'); c.style.setProperty('top', '0'); b.after(c); undo.push(() => c.remove());
         const q = b.getBoundingClientRect(), r = c.getBoundingClientRect(); c.style.setProperty('translate', (q.right + 2 - r.left) + 'px ' + (q.top - r.top) + 'px', 'important'); return back();` },
  { name: 'wordsCut', what: 'the first sentence clipped by the box that holds it', kind: 'cut', has: ['#__plantA'],
    js: `const w = words[0]; if (!w || !w.parentElement || w.parentElement === root) return null; tag(w, '__plantA'); css(w.parentElement, { 'max-height': '6px', overflow: 'hidden' }); return back();` },
  { name: 'wordsTiny', what: 'the first sentence drawn in 7 px letters', kind: 'tiny', has: ['#__plantA'],
    js: `const w = words[0]; if (!w) return null; tag(w, '__plantA'); css(w, { 'font-size': '7px' }); return back();` },
  { name: 'wordsOnButton', what: 'the first sentence moved onto the first button', kind: 'meet', has: ['#__plantA', '#__plantB'],
    js: `const w = words[0], b = btns[0]; if (!w || !b) return null; tag(w, '__plantA'); tag(b, '__plantB'); const q = w.getBoundingClientRect(), s = b.getBoundingClientRect(); css(w, { translate: (s.left + 6 - q.left) + 'px ' + (s.top + s.height / 2 - q.height / 2 - q.top) + 'px' }); return back();` },
  { name: 'windowOffTop', what: "the window's panel pushed 40 px past the page's top", kind: 'off', has: ['the window itself'],
    js: `const p = faced(); if (!p) return null; const q = p.getBoundingClientRect(); css(p, { translate: '0px ' + (-(q.top + 40)) + 'px' }); return back();` },
  { name: 'scrollsUnsaid', what: "the window's panel made to scroll (120 px tall) with nothing to say so", kind: 'nocue', has: ['#__plantA'],
    js: `const p = faced(); if (!p || p.scrollHeight < 200) return null; tag(p, '__plantA'); css(p, { 'max-height': '120px', height: '120px', 'overflow-y': 'auto', 'align-content': 'start' }); for (const c of root.querySelectorAll('.winCue')) css(c, { display: 'none' }); return back();` },
  { name: 'buttonUnderFold', what: 'a button left under the fold of a panel made to scroll', kind: 'fold', has: ['button'],
    js: `const p = faced(); if (!p || p.scrollHeight < 200 || !p.querySelector('button')) return null; css(p, { 'max-height': '120px', height: '120px', 'overflow-y': 'auto', 'align-content': 'start' }); for (const c of root.querySelectorAll('.winCue')) css(c, { display: 'none' }); return back();` },
  { name: 'falseMark', what: 'the mark that says "more below" laid over the foot of a panel with nothing more below', kind: 'falsecue', has: ['#__plantA'],
    js: `const p = faced(); if (!p) return null; tag(p, '__plantA'); css(p, { 'overflow-y': 'auto' }); if (p.scrollHeight - p.clientHeight > 8) { back()(); return null; } const q = p.getBoundingClientRect(), c = document.createElement('i'); c.className = 'winCue on'; c.style.cssText = 'position:fixed;display:block;opacity:1;visibility:visible;pointer-events:none;background:#640;left:' + q.left + 'px;top:' + (Math.min(q.bottom, innerHeight) - 22) + 'px;width:' + q.width + 'px;height:22px'; (p.closest('.layer') || p).appendChild(c); undo.push(() => c.remove()); return back();` },
  { name: 'picWordsTiny', what: 'a line of words inside a picture, written at 12 and drawn at under 3', kind: 'tiny', has: ['#__plantA'],
    js: `const w = words[0] || btns[0]; if (!w) return null; const N = 'http://www.w3.org/2000/svg', g = document.createElementNS(N, 'svg'), t = document.createElementNS(N, 'text'); g.setAttribute('viewBox', '0 0 600 40'); g.style.cssText = 'display:block;width:140px;height:9.3px;flex:none'; t.setAttribute('x', '4'); t.setAttribute('y', '20'); t.style.fontSize = '12px'; t.style.fill = '#fff'; t.textContent = 'A few words too small to read'; t.id = '__plantA'; g.appendChild(t); w.after(g); undo.push(() => g.remove()); return back();` },
].filter(P => !ONLY || ONLY.has(P.name));

const b = await chromium.launch(LAUNCH);
const errs = [];
const p = await openPlay(b, true, errs);
await p.addScriptTag({ path: CHECK });
await steady(p);
const settle = async () => { await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(260); };
let caught = 0, laid = 0, notLaid = 0; const missed = [];
for (const wn of WANT) {
  const Wn = WINS[wn];
  for (const [w, h] of SIZES) {
    await p.setViewportSize({ width: w, height: h });
    await steady(p);
    await runIn(p, Wn.open);
    if (Wn.wait) await untilIn(p, Wn.wait);
    if (Wn.pre) await p.waitForTimeout(Wn.pre);
    await settle();
    for (const P of PLANTS) {
      const r = await p.evaluate(([sel, lib, js]) => {
        const root = document.querySelector(sel);
        const read = () => { void document.body.offsetWidth; const q = window.__winCheck(sel, { touch: true, extra: '.soundBtn' }); return (q && q.faults) || []; };
        const key = (f) => f.kind + '|' + f.what + '|' + f.where;
        const pre = read();
        const undo = (new Function('root', lib + js))(root);
        if (!undo) return { laid: false };
        let post; try { post = read(); } finally { undo(); }
        const was = new Set(pre.map(key));
        return { laid: true, fresh: post.filter(f => !was.has(key(f))).map(f => ({ kind: f.kind, what: f.what, where: f.where })) };
      }, [Wn.root, LIB, P.js]);
      if (!r.laid) { notLaid++; console.log(`  ${wn} ${w}x${h} ${P.name}: NOT LAID (this window has nothing to lay it on)`); continue; }
      laid++;
      const kinds = [].concat(P.kind);
      const hit = r.fresh.find(f => kinds.includes(f.kind) && P.has.every(s => (f.what + ' ' + f.where).includes(s)));
      if (hit) { caught++; console.log(`  ${wn} ${w}x${h} ${P.name}: caught (${hit.kind}: ${hit.what.slice(0, 60)})`); }
      else { missed.push(`${wn} ${w}x${h} ${P.name}`); console.log(`  ${wn} ${w}x${h} ${P.name}: MISSED: ${P.what}; wanted "${kinds.join('" or "')}" naming ${P.has.join(' and ')}; the check reported ${r.fresh.length ? r.fresh.slice(0, 6).map(f => f.kind + ' ' + f.what.slice(0, 40) + ' @ ' + f.where).join(' || ') : 'nothing new'}`); }
    }
    await runIn(p, Wn.close);
    await settle();
  }
}
await b.close();
console.log(`planted faults in windows: ${caught} of ${laid} caught${notLaid ? `; ${notLaid} not laid` : ''}${missed.length ? '; MISSED: ' + missed.join(', ') : ''}; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
process.exit(missed.length || errs.length ? 1 : 0);
