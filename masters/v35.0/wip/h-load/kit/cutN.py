# cutN.py <tree> : (after L) the equipment's figure and items behind the card after the film. (Tried and dropped, no gain to be measured: the shaders' reports read later, the pictures sent up as they land)
from cutlib import *
s=get('src/main.js')
s=opt(s,'zavLater')
# ---- what the film does not show waits for the card after it
s=rep(s,"""  const items = curtainItems();
  try { zavInit(); zavLoad(); } catch {}
  for (const id of items) { try { ivModel(id); itemArtGet(id); } catch {} }   // the model and the painted icon
""","""  const items = curtainItems();
  /* v34.0 (24 Dec 2026, the wait measured): NOT BEFORE A FILM: the figure in the equipment panel, with a renderer of its own and a studio lit for it, and the models of what he carries are seen by nobody until he plays. They are asked for behind the chapter's card, which
     stands between the film and play and waits as this curtain does (their files come down meanwhile: prefetchFirst). Anything already asked for, by the title, is waited for: nothing of it may land in the film */
  const film = pre.intro && OPT.zavLater;
  if (!film) {
    try { zavInit(); zavLoad(); } catch {}
    for (const id of items) { try { ivModel(id); itemArtGet(id); } catch {} }   // the model and the painted icon
  }
""")
s=rep(s,"    const extras = packsIn && !zav.loading && items.every(id => iv.state[id] === 'ready' || iv.state[id] === 'none');\n","    const extras = packsIn && !zav.loading && items.every(id => iv.state[id] === 'ready' || iv.state[id] === 'none' || (film && !iv.state[id]));\n")
s=rep(s,"""    setTimeout(() => prefetchAhead(nextChapterKey()), 8000);   // and the next chapter starts arriving (DOWNLOAD AHEAD)
""","""    if (film) prefetchFirst(items);
    setTimeout(() => prefetchAhead(nextChapterKey()), 8000);   // and the next chapter starts arriving (DOWNLOAD AHEAD)
""")
s=rep(s,"function prefetchPump() {\n","""/* (what this chapter's card will ask for, down before anything of the next chapter's: the bytes alone, into the browser's own store) */
function prefetchFirst(items) {
  if (!HOSTED) return; const L = [zav.model && zav.key === zavKey() ? null : zavKey()]; for (const id of items) { const d = ITEM_DEFS[id]; if (d && !iv.state[id]) L.push(d.model, d.art); }
  prefetchQ.unshift(...L.filter(k => k && ASSET_MAP[k] && !_assetSeen.has(k) && !prefetched.has(k) && !prefetchQ.includes(k))); prefetchPump();
}
function prefetchPump() {
""")
s=rep(s,"  const items = curtainItems();\n  /* v34.0 (24 Dec 2026, the wait measured): NOT BEFORE A FILM:","  if (silent && OPT.zavLater) revealAt = 0;             // (the card after a film covers the world again: what lands under it lands in time)\n  const items = curtainItems();\n  /* v34.0 (24 Dec 2026, the wait measured): NOT BEFORE A FILM:")
# what the last warm made ready holds whatever has landed since, if nothing of it stands in the world: the figure's and the items' own warm is all there is to do
s=rep(s,"  const D = warm.done; if (!OPT.titleWarm || !D || D.stage !== stage || D.seq !== loadSeq || D.key !== warmKey(items) || !D.sigs.has(lightSig()) || (pre.intro && !D.film)) return false;","  const D = warm.done; if (!OPT.titleWarm || !D || D.stage !== stage || D.key !== warmKey(items) || !D.sigs.has(lightSig()) || (pre.intro && !D.film)) return false;")
s=rep(s,"/* is all that stands now what the last whole warm made ready: the same world, nothing landed since, the light one it was warmed in, and not a thing in it that is new or looks otherwise */","/* is all that stands now what the last whole warm made ready: the same world, the light one it was warmed in, and not a thing in it that is new or looks otherwise (a file that has landed since and stands nowhere in it is nothing to warm) */")
s=rep(s,"(held ? warmFrames() : warmBegin(items, true)).then((ok) =>","(held ? warmExtras(items).then(warmFrames) : warmBegin(items, true)).then((ok) =>")
s=rep(s,"""  try { zavWarm(); } catch {}
  for (const id of items) {
    if (iv.state[id] !== 'ready') continue;
    try { up(iv.r, iv.models[id]); ivRender(id, 64, 64, 0.6, 0.3, 1); } catch {}
    await warmRest(R); if (R.dead) return false;
  }
  warmAt(R, 0.5);
""","""  await warmExtras(items, R); if (R.dead) return false;
  warmAt(R, 0.5);
""")
s=rep(s,"/* two frames drawn under the cover: the first draw of everything","""/* (the equipment panel's figure and the items, each in its own renderer; a model already made ready is passed over) */
const ivWarmed = new WeakSet();
async function warmExtras(items, R = null) {
  try { zavWarm(); } catch {}
  for (const id of items) {
    const M = iv.models[id]; if (iv.state[id] !== 'ready' || !M || ivWarmed.has(M)) continue; ivWarmed.add(M);
    try { const tex = new Set(); M.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) for (const k in m) { const v = m[k]; if (v && v.isTexture) tex.add(v); } }); for (const t of tex) { try { iv.r.initTexture(t); } catch { /* one bad texture must not stop the rest */ } } ivRender(id, 64, 64, 0.6, 0.3, 1); } catch {}
    if (R) { await warmRest(R); if (R.dead) return; }
  }
}
/* two frames drawn under the cover: the first draw of everything""")
put('src/main.js',s)
# the stall probe: what is made under the card after the film (black, the film's clock gone) is not in the film
if os.path.exists(R+'tools/probes/e5c5stall.mjs'):
    t=get('tools/probes/e5c5stall.mjs')
    t=rep(t,"{ const up = F.filter(q => q.st === 'cine' && (q.texBytes > 2.5e5 || q.bufBytes > 2.5e5 || q.progs || q.link));\n","{ const sent = F.filter(q => q.st === 'cine' && (q.texBytes > 2.5e5 || q.bufBytes > 2.5e5 || q.progs || q.link)), up = sent.filter(q => q.ct >= 0), card = sent.filter(q => !(q.ct >= 0));      // (24 Dec 2026: the film's clock is gone under the chapter's card after it, black over everything, where the equipment's figure is now made ready)\n  lines.push(`under the card after the film: ${card.length} frames sent something`);\n")
    # and the film after the title has stood, or come into from the chapter before
    t=rep(t,"     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [CH=e5c5] [CAP=900] OUT=<dir> node tools/probes/e5c5stall.mjs\n","     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [CH=e5c5] [CAP=900] OUT=<dir> node tools/probes/e5c5stall.mjs\n     WAIT=done: the title left standing until its own work is done (main.js titleWork), then Start; FROM=e5c4: that chapter played first and this one come into from it, as a player does (24 Dec 2026)\n")
    t=rep(t,"await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 900000 });\nawait p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });\n","""const FROM = process.env.FROM || '';
if (FROM) await p.addInitScript(() => { try { localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c5', t: 1 })); } catch (e) { /* none */ } });
await p.goto(PAGE + (FROM ? '' : '?ch=' + CH), { waitUntil: 'load', timeout: 900000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
if (FROM) { if (!await p.evaluate((c) => window.__enc.startChapter(c), FROM)) throw new Error('startChapter refused ' + FROM); await p.waitForFunction(() => ['cine', 'play', 'chapter'].includes(window.__enc.getState()), null, { timeout: 900000, polling: 300 }); await toPlay(p, 900000);
  await p.waitForFunction((c) => { const E = window.__enc; return E.chapterKey() === c && E.getState() === 'play' && (!E.stage.ready || E.stage.ready()); }, FROM, { timeout: 900000, polling: 300 }); await p.waitForTimeout(3000); log('playing ' + FROM); }
if (process.env.WAIT === 'done') { await p.waitForFunction(() => window.__enc.warm && window.__enc.warm().done && !window.__enc.loads().pending, null, { timeout: 900000, polling: 500 }); await p.waitForTimeout(2000); log('the title has done its work'); }
""")
    t=rep(t,"import { LAUNCH, PAGE } from '../../testlib.mjs';\nimport { swapAssets }","import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';\nimport { swapAssets }")
    t=rep(t,"  requestAnimationFrame(f);\n  document.getElementById('startBtn').click();\n});\nlog('start pressed');","  requestAnimationFrame(f);\n  if (from) E.startChapter(next); else document.getElementById('startBtn').click();\n}, [FROM, CH]);\nlog('start pressed');")
    t=rep(t,"await p.evaluate(() => {\n  const E = window.__enc, W = window.__stall;\n","await p.evaluate(([from, next]) => {\n  const E = window.__enc, W = window.__stall;\n")
    put('tools/probes/e5c5stall.mjs',t)
print('N laid')
