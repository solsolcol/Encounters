# edit2.py : filmcheck.mjs and page.js: where everybody stood is told, kept with the known list, and handed to the page
import sys
T=sys.argv[1]
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('filmcheck.mjs',[
 ("if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());","if (GAME) await (BARE1 ? p : ctx).addInitScript('window.__WHO = ' + JSON.stringify(BASED.who || {}) + ';' + (process.env.EARLY ? 'window.__EARLY = ' + (+process.env.EARLY || 0) + ';' : '')); if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());"),
 ("await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 120000, polling: QUICK ? 60 : 'raf' });","/* (a chapter the game plays keeps every timer of its page for itself from its first line, play.js: it is asked from here) */\nconst until = async (f, ms) => { for (const t = Date.now(); !await p.evaluate(f);) { if (Date.now() - t > ms) throw new Error('the page did not open in ' + ms / 1000 + ' s'); await new Promise(r => setTimeout(r, 60)); } };\nif (GAME) await until(() => !!window.__enc && !!document.getElementById('startBtn'), 120000); else await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 120000, polling: QUICK ? 60 : 'raf' });"),
 ("if (GAME) { await p.waitForFunction(() => typeof window.__labEval === 'function', null, { timeout: 120000, polling: 60 }); await","if (GAME) { await until(() => typeof window.__labEval === 'function', 120000); await"),
 ("  for (const k in d.looked || {})","  for (const k in d.stood || {}) { if (stood[k] && String(stood[k]) !== String(d.stood[k])) { errs++; log(f.padEnd(9), k + ' STOOD ELSEWHERE as the chapter began (' + stood[k] + ', and ' + d.stood[k] + ' in this film\\'s page): two pages of one chapter are not the same'); } stood[k] = d.stood[k]; } for (const k in d.looked || {})"),
 ("let films = [], LONGP = null; const looked = {},","let films = [], LONGP = null; const stood = {}, looked = {},"),
 ("at: out.at, sha1: sha, faults: all,","at: out.at, sha1: sha, ...(Object.keys(stood).length ? { who: Object.fromEntries(Object.entries(stood).sort((a, b) => a[0] < b[0] ? -1 : 1)) } : {}), faults: all,"),
])
edit('page.js',[("cuts: GP ? GP.cuts : undefined, waits:","cuts: GP ? GP.cuts : undefined, stood: GP ? GP.stood : undefined, waits:")])
