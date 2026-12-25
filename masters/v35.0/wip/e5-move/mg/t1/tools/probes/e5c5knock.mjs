/* e5c5knock.mjs (v33.0, R54 and R57 of the finale) · THE KNOCK AS ONE TAKE, PHOTOGRAPHED: a save of the game's own making in his
   room with the knock heard ('room:...k'), Continue; he is stood where FROM puts him (x,z,yaw; default by his mirror, the room's
   far side) and the door's own hotspot pressed (its onInteract, as the badge or E would), and the knock's film (KN: z_tail.js
   knockClock) held at named moments of its clock and photographed.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHONE=1] [FROM='x,z,yaw'] [AT=<list>] OUT=<dir> node tools/probes/e5c5knock.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, DPR = +(process.env.DPR || (PHONE ? 2 : 1)), OUT = process.env.OUT || '/tmp/e5c5knock'; fs.mkdirSync(OUT, { recursive: true });
const FROM = (process.env.FROM || '6.6,-27.0,0.4').split(',').map(Number);
const AT = (process.env.AT || '0.2,0.8,1.4,her-0.6,her-0.1,ch55k1+1,zv55k5+0.5,hold+0.4,end-0.1').split(',');
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: DPR });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', (e) => { errs++; log('PAGE ERROR', String(e).slice(0, 300)); });
p.on('console', (m) => { if (m.type() === 'error' || /e5c5/.test(m.text())) log('console', m.type(), m.text().slice(0, 240)); });
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, id);
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); };
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base = (await p.evaluate(() => window.__enc.loadCheckpoint())) || {};
const save = JSON.parse(JSON.stringify(base)); save.ch = 'e5c5'; save.phase = 'room:n,b,c,l,f,k';
await p.addInitScript((s) => { try { if (!sessionStorage.getItem('knSave')) { sessionStorage.setItem('knSave', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, JSON.stringify(save));
await boot(); await tapEl('startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 1500000, polling: 300 });
await new Promise(r => setTimeout(r, 2500));
log('placed', JSON.stringify(await p.evaluate((F) => { const E = window.__enc; E.yaw.position.x = F[0]; E.yaw.position.z = F[1]; E.yaw.rotation.y = F[2]; E.pitch.rotation.x = -0.05;
  return [E.yaw.position.x, E.yaw.position.y, E.yaw.position.z]; }, FROM)));
await new Promise(r => setTimeout(r, 1500));
const pressed = await p.evaluate(() => { const H = (window.__enc.stage.hotspots || []).find(h => h.id === 'door914'); return H ? !!H.onInteract() : 'no hotspot'; });
log('door pressed', pressed);
await p.waitForFunction(() => { const E = window.__enc; return E.getState() === 'cine' && E.stage.films.KN && E.stage.films.state().film === 'knock'; }, null, { timeout: 600000, polling: 100 });
const T = await p.evaluate(() => JSON.parse(JSON.stringify(window.__enc.stage.films.KN)));
log('knock clock', JSON.stringify(Object.fromEntries(Object.entries(T).map(([k, v]) => [k, +(+v).toFixed(2)]))));
const momentOf = (a) => { const m = /^([a-zA-Z_][a-zA-Z0-9_]*)?([+-][0-9.]+)?$/.exec(a.trim()); if (!m) return null; const b0 = m[1] ? T[m[1]] : 0; if (m[1] && !Number.isFinite(b0)) return null; return (b0 || 0) + (m[2] ? +m[2] : 0) + (!m[1] && !m[2] ? +a : 0); };
let n = 0;
for (const a of AT) { const t = momentOf(a); if (t == null) continue;
  const ok = await p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || E.cine.t() >= t; }, t, { polling: 'raf', timeout: 600000 }).then(() => true).catch(() => false);
  const live = ok && await p.evaluate(() => { const E = window.__enc; if (E.getState() !== 'cine') return false; E.cine.seek(E.cine.t()); return true; });
  if (!live) { log('the film ended before', a); break; }
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const f = `${OUT}/${PHONE ? 'p' : 'd'}-${String(++n).padStart(2, '0')}-${a.replace(/[^a-z0-9+.-]/gi, '_')}.png`;
  await p.screenshot({ path: f, timeout: 300000 });
  log('shot', a, JSON.stringify(await p.evaluate(() => { const S = window.__enc.stage; return { t: +window.__enc.cine.t().toFixed(2), shot: S.films.shot(), cam: S.dbg.cam() }; })), f.split('/').pop());
  await p.evaluate(() => window.__enc.cine.resume()); }
log('ERRORS', errs); await b.close(); process.exit(errs ? 1 : 0);
