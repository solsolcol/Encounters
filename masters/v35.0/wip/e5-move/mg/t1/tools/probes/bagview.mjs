/* v29.1 (R124): THE PHRA NGAN IN THE BAG, ON A DESKTOP AND A PHONE. R112 made the first master's Nang Kwak a Phra Ngan (its
   icon e-phrangan, its picture iconphrangan, its turning view e4phranganhd: main.js ITEM_DEFS.nangkwak); R113 photographed
   the bag on a phone only. A chapter booted (?ch=, so the bag starts empty), the piece given (kit.give, as episode 4 chapter
   1's tray gives it), the bag opened by its own button (a click, or a tap on a phone), the piece's cell pressed so its view
   opens, and each step photographed at the window's real size (DPR 2), every page error kept.
     ENC_DIST=<snap> CHROMIUM_PATH=... [CH=e4c2] [VIEW=desktop|phone] [ITEM=nangkwak] [OUT=dir]
       sh tools/bslot.sh node tools/probes/bagview.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CH = process.env.CH || 'e4c2', DESK = process.env.VIEW !== 'phone', ITEM = process.env.ITEM || 'nangkwak';
const OUT = (process.env.OUT || '/tmp/bagview') + '-' + (DESK ? 'desktop' : 'phone'); fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const press = async (sel) => { const r = await p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(); return q.width ? { x: q.x + q.width / 2, y: q.y + q.height / 2 } : null; }, sel);
  if (!r) return false; if (DESK) await p.mouse.click(r.x, r.y); else await p.touchscreen.tap(r.x, r.y); return true; };
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000); await p.waitForTimeout(5000);
console.log('given', await p.evaluate((id) => { const k = window.__enc.kit; return k && k.give ? (k.give(id), true) : 'no kit.give'; }, ITEM));
await p.waitForTimeout(2500);
if (DESK) await p.evaluate(() => document.exitPointerLock && document.exitPointerLock());
console.log('bag button pressed', await press('#invBtn'));
await p.waitForFunction(() => window.__enc.getState() === 'inventory', null, { timeout: 60000, polling: 250 }).catch(() => console.log('BAG DID NOT OPEN'));
await p.waitForTimeout(4000);
await p.screenshot({ path: `${OUT}/1-bag.png`, timeout: 240000 });
/* the piece's cell: the bag's cells carry their item's id */
const cell = await p.evaluate((id) => { const all = [...document.querySelectorAll('#inv [data-id], #inv [data-item], #inv .invCell, #inv .slot')];
  const c = all.find(e => (e.dataset.id || e.dataset.item || '') === id) || all.find(e => /phra ngan/i.test(e.textContent || ''));
  if (!c) return { found: false, cells: all.slice(0, 8).map(e => (e.className || '') + ':' + (e.dataset.id || e.dataset.item || '')) };
  const q = c.getBoundingClientRect(); return { found: true, x: q.x + q.width / 2, y: q.y + q.height / 2, cls: c.className }; }, ITEM);
console.log('the piece in the bag', JSON.stringify(cell));
if (cell.found) { if (DESK) await p.mouse.click(cell.x, cell.y); else await p.touchscreen.tap(cell.x, cell.y); await p.waitForTimeout(5000);
  await p.screenshot({ path: `${OUT}/2-piece.png`, timeout: 240000 }); }
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
