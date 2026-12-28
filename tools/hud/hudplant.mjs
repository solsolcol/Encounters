/* hudplant — THE SWEEP'S OWN PLANTED FAULTS (docs/HUD-LAYOUT-PLAN.md section 3 and section 9 F; v30.0, 9 Dec 2026; Chad's R85
   and R86: "Your automated tests are weak and prone to missing things"; "You need to figure out better ways that are
   100% reliable"). A check is as strong as the share of real faults it catches, and that share is MEASURED here, not
   claimed: each plant below spoils the HUD in one known way (a thing moved onto another, pushed off the page, drawn
   under a finger's size, its words clipped), the page is read by tools/hud/hudcheck.js exactly as the sweep reads it,
   and the fault must be in what it reports, and must not have been there before the plant. Then the plant is undone.

     ENC_DIST=<build> CHROMIUM_PATH=... [SIZES=390x844,740x340] [ONLY=name,...] sh tools/bslot.sh node tools/hud/hudplant.mjs

   Plant and reading are ONE task of the page: the game's own placing logic runs on the frame after, and would move a
   planted thing clear again before anything read it (which is the logic working, and no test of the check).
   Exit 0 only if every plant that could be laid was caught. A plant whose thing is not on the page at that size is
   counted "not laid" and said so, never passed over in silence. */
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
import { ALLOW, WORLD, PARKED, STATES, openPlay, steady, enter, leave } from './states.mjs';

const CHECK = fileURLToPath(new URL('./hudcheck.js', import.meta.url));
const SIZES = (process.env.SIZES || '390x844,740x340').split(',').map(s => s.split('x').map(Number));
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
/* (in the page: `onto(a, b, dx, dy)` moves thing a so its corner stands dx, dy inside thing b; `by(a, dx, dy)` moves it by
   that much; `css(a, {..})` sets inline styles. Each returns what puts it back, or null when a thing is not there) */
const LIB = `
  const seen = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && (typeof e.checkVisibility !== 'function' || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
  const by = (a, dx, dy) => { const e = document.querySelector(a); if (!seen(e)) return null; const was = e.style.translate; e.style.translate = dx + 'px ' + dy + 'px'; return () => { e.style.translate = was; }; };
  const onto = (a, b, dx, dy) => { const e = document.querySelector(a), t = document.querySelector(b); if (!seen(e) || !seen(t)) return null; const q = e.getBoundingClientRect(), s = t.getBoundingClientRect(); return by(a, s.left - q.left + (dx || 0), s.top - q.top + (dy || 0)); };
  const css = (a, o) => { const e = document.querySelector(a); if (!seen(e)) return null; const was = e.getAttribute('style'); for (const k in o) e.style.setProperty(k, o[k], 'important'); return () => { if (was === null) e.removeAttribute('style'); else e.setAttribute('style', was); }; };
`;
const PLANTS = [
  { name: 'objOnStats', what: 'the objective moved onto the stats', state: 'obj', js: `return onto('#objective .obox', '#stats', 6, 6);`, kind: 'meet', has: ['#objective', '#stats'] },
  { name: 'bannerOnBag', what: 'the banner moved onto the bag button', state: 'presence', js: `return onto('#haunt .hbadge', '#invBtn', -20, 4);`, kind: 'meet', has: ['haunt', 'invBtn'] },
  { name: 'subtitleOnWeapon', what: 'the subtitle moved onto the weapon buttons', state: 'interactFull', js: `return onto('#caption', '#weaponHud', 6, 6);`, kind: 'meet', has: ['caption', 'weaponHud'] },
  { name: 'torchHalfOff', what: 'the torch button pushed half off the right edge', state: 'buttons', js: `return by('#torchBtn', 30, 0);`, kind: 'off', has: ['torchBtn'] },
  { name: 'torchGone', what: 'the torch button pushed wholly off the page', state: 'buttons', js: `return by('#torchBtn', 0, 3000);`, kind: 'gone', has: ['torchBtn'] },
  { name: 'fireSmall', what: 'the fire button drawn 28 px across', state: 'weapon', js: `return css('#weaponHud .fireBtn', { width: '28px', height: '28px', 'min-width': '0', 'min-height': '0', overflow: 'hidden' });`, kind: 'small', has: ['fire'] },
  { name: 'objWordsCut', what: "the objective's words clipped by their box", state: 'obj', js: `return css('#objTxt', { display: 'inline-block', 'max-width': '34px', overflow: 'hidden', 'white-space': 'nowrap' });`, kind: 'cut', has: ['obj'] },
  { name: 'badgeOnWeapon', what: 'the interact badge moved onto the weapon buttons', state: 'interactFull', js: `return onto('#interact .ibadge', '#weaponHud', 4, 4);`, kind: 'meet', has: ['ibadge', 'weaponHud'] },
  { name: 'hintOnWeapon', what: 'the walk hint moved up onto the weapon buttons', state: 'hintFull', js: `const h = document.querySelector('#hint'), w = document.querySelector('#weaponHud'); if (!seen(h) || !seen(w)) return null; const was = h.style.transform; h.style.transform = 'translateY(' + (w.getBoundingClientRect().top - h.getBoundingClientRect().top + 12) + 'px)'; return () => { h.style.transform = was; };`, kind: 'meet', has: ['hint', 'weaponHud'] },
  { name: 'partyOnObjective', what: 'the party list moved onto the objective', state: 'fightParty', js: `return onto('#tagParty', '#objective .obox', 4, 4);`, kind: 'meet', has: ['tagParty', '#objective'] },
  { name: 'countOnStats', what: "the fight's count moved onto the stats", state: 'fight', js: `return onto('#tagCount', '#stats', 8, 8);`, kind: 'meet', has: ['tagCount', '#stats'] },
  { name: 'statsOnBag', what: 'the stats moved under the bag button', state: 'buttons', js: `const s = document.querySelector('#stats'), b = document.querySelector('#invBtn'); if (!seen(s) || !seen(b)) return null; const q = s.getBoundingClientRect(), r = b.getBoundingClientRect(); return by('#stats', r.right - q.right, r.top - q.top - 10);`, kind: 'meet', has: ['#stats', 'invBtn'] },
  { name: 'subtitleOffLeft', what: 'the subtitle pushed 60 px off the left edge', state: 'caps', js: `const c = document.querySelector('#caption'); if (!seen(c)) return null; return by('#caption', -(c.getBoundingClientRect().left + 60), 0);`, kind: 'off', has: ['caption'] },
  /* (v35.0, the 120th seam: the words of a line in a film, on what a film draws) */
  { name: 'saidOnSkip', what: "a line's words in a film moved onto the Skip button", state: 'filmSaid', js: `const c = document.querySelector('#caption'), s = document.querySelector('#cineSkip'); if (!seen(c) || !seen(s)) return null; const q = c.getBoundingClientRect(), r = s.getBoundingClientRect(); return by('#caption', r.right - q.right, r.bottom - q.bottom);`, kind: 'meet', has: ['caption', 'cineSkip'] },
  { name: 'saidUnderPhone', what: "a line's words in a film left at their rest, under its drawn phone", state: 'filmSaidPhone', js: `return onto('#caption', '#filmPhone', -4, 40);`, kind: 'meet', has: ['caption', 'filmPhone'] },
  { name: 'actOnParty', what: 'a fight button moved onto the party list', state: 'fightParty', js: `return onto('#tagA0', '#tagParty', 4, 4);`, kind: 'meet', has: ['tagA0', 'tagParty'] },
  { name: 'eyeOnTorch', what: 'the eye button moved onto the torch button', state: 'buttons', js: `return onto('#visionBtn', '#torchBtn', 6, 6);`, kind: 'meet', has: ['visionBtn', 'torchBtn'] },
  { name: 'bagSmall', what: 'the bag button drawn 26 px across, its press with it', state: 'buttons', js: `return css('#invBtn', { width: '26px', height: '26px', 'min-width': '0', 'min-height': '0', padding: '0', overflow: 'hidden', 'clip-path': 'inset(0)' });`, kind: 'small', has: ['invBtn'] },
].filter(P => !ONLY || ONLY.has(P.name));

const b = await chromium.launch(LAUNCH);
const errs = [];
const p = await openPlay(b, true, errs);
await p.addScriptTag({ path: CHECK });
await steady(p);
const settle = async () => { await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(260); };
let caught = 0, laid = 0, notLaid = 0; const missed = [];
let cur = null;
for (const P of PLANTS) {
  if (!STATES[P.state]) { console.log(`${P.name}: no state "${P.state}" (skipped)`); notLaid++; continue; }
  for (const [w, h] of SIZES) {
    if (cur !== P.state) { if (cur) await leave(p, cur); await enter(p, P.state); cur = P.state; }
    await steady(p);
    await p.setViewportSize({ width: w, height: h });
    await settle();
    const r = await p.evaluate(([lib, js, allow, world, parked]) => {
      const read = () => { const held = window.__hudFreeze(0); void document.body.offsetWidth; const q = window.__hudCheck({ allow, touch: true, world, parked }); window.__hudThaw(held); return q.faults.filter(f => f.kind !== 'meant'); };
      const pre = read();
      const undo = (new Function(lib + js))();
      if (!undo) return { laid: false };
      let post; try { post = read(); } finally { undo(); }
      const key = (f) => f.kind + '|' + f.a + '|' + (f.b || '');
      const was = new Set(pre.map(key));
      return { laid: true, fresh: post.filter(f => !was.has(key(f))).map(f => ({ kind: f.kind, a: f.a, b: f.b, px: f.px })) };
    }, [LIB, P.js, ALLOW, WORLD, PARKED]);
    if (!r.laid) { notLaid++; console.log(`  ${P.name} ${w}x${h}: NOT LAID (its thing is not on the page here)`); continue; }
    laid++;
    const hit = r.fresh.find(f => f.kind === P.kind && P.has.every(s => (f.a + ' ' + (f.b || '')).includes(s)));
    if (hit) { caught++; console.log(`  ${P.name} ${w}x${h}: caught (${hit.kind} ${hit.a}${hit.b ? ' | ' + hit.b : ''}, ${hit.px} px)`); }
    else { missed.push(`${P.name} ${w}x${h}`); console.log(`  ${P.name} ${w}x${h}: MISSED: ${P.what}; wanted "${P.kind}" naming ${P.has.join(' and ')}; the check reported ${r.fresh.length ? r.fresh.map(f => f.kind + ' ' + f.a + (f.b ? ' | ' + f.b : '')).join('; ') : 'nothing new'}`); }
  }
}
if (cur) await leave(p, cur).catch(() => {});
await b.close();
console.log(`planted faults: ${caught} of ${laid} caught${notLaid ? `; ${notLaid} not laid` : ''}${missed.length ? '; MISSED: ' + missed.join(', ') : ''}; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
process.exit(missed.length || errs.length ? 1 : 0);
