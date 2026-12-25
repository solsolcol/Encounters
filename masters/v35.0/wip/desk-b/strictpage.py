# the strict page's harness told of the files read beside the page. python3 -I strictpage.py <tree/>
import sys
p = sys.argv[1] + 'csptest.mjs'; s = open(p, encoding='utf-8').read(); a = "await b.close(); srv.close();"; assert s.count(a) == 1
s = s.replace(a, r"""/* v35.0 (25 Dec 2026) · THE SITE'S OWN FILES UNDER THE SAME POLICY. The reader beside the page (main.js, readAside) is a worker made from a blob, and this policy refuses it: the page must find that out by itself, ask for every file as it always did, and play must come. The same page without the policy beside it, where the reader reads */
{ const { PAGE } = await import('./testlib.mjs'), seen = {};
  for (const strict of [false, true]) { const c = await b.newContext({ viewport: { width: 600, height: 400 } }), p = await c.newPage(); let refused = 0, errs = []; p.on('console', m => { if (/worker/i.test(m.text()) && /Content Security|Refused/i.test(m.text())) refused++; }); p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
    if (strict) await p.route(u => u.href.split('?')[0] === PAGE, async r => { const a = await r.fetch(); await r.fulfill({ response: a, headers: { ...a.headers(), 'content-security-policy': CSP } }); });
    await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 180000 }); await p.waitForFunction(() => window.__enc && !window.__enc.readAside().waits && (window.__enc.readAside().read || window.__enc.readAside().off), null, { timeout: 180000, polling: 200 });
    await p.evaluate(() => document.getElementById('startBtn').click()); await p.waitForFunction(() => window.__enc.getState() === 'play' && !window.__enc.loads().pending, null, { timeout: 180000, polling: 200 }); seen[strict ? 'strict' : 'open'] = { ...await p.evaluate(() => { const E = window.__enc, L = E.loads(); return { ...E.readAside(), failed: L.failed ? (L.failed.length ?? L.failed) : 0 }; }), refused, errs }; await c.close(); }
  const O = seen.open, S = seen.strict, ok = O.at && !O.off && O.read > 0 && !O.back && !O.refused && S.refused > 0 && S.off && !S.at && !S.read && S.back > 0 && !O.errs.length && !S.errs.length; console.log('the site, a worker allowed and refused:', ok ? 'both play' : 'WRONG', JSON.stringify(seen)); if (!ok) process.exitCode = 1; }
""" + a)
open(p, 'w', encoding='utf-8').write(s); print('csptest.mjs')
