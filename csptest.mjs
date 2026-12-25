import http from 'http';
import fs from 'fs';
import { chromium } from 'playwright';
import { LAUNCH } from './testlib.mjs';

// ENC_WRAPPED (v21.13): a snapshot of wrapped.html, so a harness run can
// outlive the next build (testlib's ENC_DIST is the same idea).
const html = fs.readFileSync(process.env.ENC_WRAPPED || new URL('./wrapped.html', import.meta.url));
// Serve the page under a strict CSP: inline script allowed, but no blob:
// or data: image sources. This began as a model of the claude.ai artifact
// sandbox; that artifact was retired 30 Aug 2026 and the constraint no
// longer ships. The test stays because the constraint is what SHAPED the
// loaders — rescueTextures' hand-parsed GLB, createImageBitmap, decode of
// raw audio bytes — and those are the fragile pieces (see LEARNINGS). It
// is the guard that stops someone "simplifying" one back to a blob: URL.
// Both legs serve the SAME wrapped.html bytes; only the policy differs,
// which is what makes this a controlled comparison. (Before v3.4 the
// control leg used testlib's PAGE — harmless while PAGE was also
// wrapped.html, but PAGE now serves the hosted build, which would have
// made the two legs differ by build AND policy at once.)
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'";
const srv = http.createServer((req, res) => {
  const head = { 'Content-Type': 'text/html' };
  if (!req.url.startsWith('/nocsp')) head['Content-Security-Policy'] = CSP;
  res.writeHead(200, head);
  res.end(html);
});
await new Promise(r => srv.listen(8099, r));

const b = await chromium.launch(LAUNCH);
for (const [label, url] of [['no CSP (wrapped)','http://localhost:8099/nocsp'],
                            ['strict CSP','http://localhost:8099/']]) {
  const p = await b.newPage({viewport:{width:600,height:400}});
  const blocked=[];
  p.on('console', m => { const t=m.text(); if(/Content Security|Refused/i.test(t)) blocked.push(t.slice(0,90)); });
  // the page is 4.5 MB and two of these run at once on a two-core box;
  // the default 30 s navigation timeout is not enough for that
  p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(60000);
  await p.goto(url); await p.waitForTimeout(7000);
  const r = await p.evaluate(()=>{
    const out = {hdb:null, ghost:null, logo:null};
    const scan = (root) => { let withImg=0, total=0;
      root.traverse(o=>{ if(!o.isMesh) return;
        const ms=Array.isArray(o.material)?o.material:[o.material];
        for(const m of ms){ if(!m.map) continue; total++;
          if(m.map.image && (m.map.image.width>0)) withImg++; } });
      return total ? `${withImg}/${total} textures have pixels` : 'no textured materials'; };
    const world = window.__enc.yaw.parent.children.find(o=>o.isGroup);
    let blk=null; world.traverse(o=>{ if(!blk && o.name && o.name.includes('TTH')) blk=o; });
    out.hdb = blk ? scan(blk.parent) : 'block not found';
    out.ghost = scan(window.__enc.ghost);
    // the title logo goes through the same no-URL path as the model textures,
    // so it has to survive the same policy
    const cv = document.getElementById('logo');
    if (!cv) out.logo = 'canvas gone — it fell back to the heading';
    else {
      const d = cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
      let lit = 0;
      for (let i = 3; i < d.length; i += 4 * 97) if (d[i] > 8) lit++;
      out.logo = lit > 500 ? `painted (${lit} lit samples)` : `BLANK (${lit} lit samples)`;
    }
    return out;
  });
  console.log(label.padEnd(22), '| HDB:', r.hdb, '| ghost:', r.ghost, '| logo:', r.logo);
  if (blocked.length) console.log('   CSP violations:', blocked.slice(0,3));
  await p.close();
}
/* v35.0 (25 Dec 2026) · THE SITE'S OWN FILES UNDER THE SAME POLICY. The reader beside the page (main.js, readAside) is a worker made from a blob, and this policy refuses it: the page must find that out by itself, ask for every file as it always did, and play must come. The same page without the policy beside it, where the reader reads */
{ const { PAGE } = await import('./testlib.mjs'), seen = {};
  for (const strict of [false, true]) { const c = await b.newContext({ viewport: { width: 600, height: 400 } }), p = await c.newPage(); let refused = 0, errs = []; p.on('console', m => { if (/worker/i.test(m.text()) && /Content Security|Refused/i.test(m.text())) refused++; }); p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
    if (strict) await p.route(u => u.href.split('?')[0] === PAGE, async r => { const a = await r.fetch(); await r.fulfill({ response: a, headers: { ...a.headers(), 'content-security-policy': CSP } }); });
    await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 180000 }); await p.waitForFunction(() => window.__enc && !window.__enc.readAside().waits && (window.__enc.readAside().read || window.__enc.readAside().off), null, { timeout: 180000, polling: 200 });
    await p.evaluate(() => document.getElementById('startBtn').click()); await p.waitForFunction(() => window.__enc.getState() === 'play' && !window.__enc.loads().pending, null, { timeout: 180000, polling: 200 }); seen[strict ? 'strict' : 'open'] = { ...await p.evaluate(() => { const E = window.__enc, L = E.loads(); return { ...E.readAside(), failed: L.failed ? (L.failed.length ?? L.failed) : 0 }; }), refused, errs }; await c.close(); }
  const O = seen.open, S = seen.strict, ok = O.at && !O.off && O.read > 0 && !O.back && !O.refused && S.refused > 0 && S.off && !S.at && !S.read && S.back > 0 && !O.errs.length && !S.errs.length; console.log('the site, a worker allowed and refused:', ok ? 'both play' : 'WRONG', JSON.stringify(seen)); if (!ok) process.exitCode = 1; }
await b.close(); srv.close();
