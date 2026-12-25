# edit2.py : filmcheck.mjs and page.js: where everybody stood is told, kept with the known list, and handed to the page
import sys
T=sys.argv[1]
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('filmcheck.mjs',[
 ("import { byGame, lists, pageFn, playFn } from './chapter.mjs';","import { byGame, lists, opened, pageFn, playFn, whoFn } from './chapter.mjs';"),
 ("if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());","if (GAME) await (BARE1 ? p : ctx).addInitScript(whoFn(CH, PHONE)); if (GAME) await (BARE1 ? p : ctx).addInitScript(playFn());"),
 ("await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 120000, polling: QUICK ? 60 : 'raf' });","if (GAME) await opened(p, 120000); else await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 120000, polling: QUICK ? 60 : 'raf' });"),
 ("if (GAME) { await p.waitForFunction(() => typeof window.__labEval === 'function', null, { timeout: 120000, polling: 60 }); await","if (GAME) { await"),
 ("  for (const k in d.looked || {})","  for (const k in d.stood || {}) { if (stood[k] && String(stood[k]) !== String(d.stood[k])) { errs++; log(f.padEnd(9), k + ' STOOD ELSEWHERE as the chapter began (' + stood[k] + ', and ' + d.stood[k] + ' in this film\\'s page): two pages of one chapter are not the same'); } stood[k] = d.stood[k]; } for (const k in d.looked || {})"),
 ("let films = [], LONGP = null; const looked = {},","let films = [], LONGP = null; const stood = {}, looked = {},"),
 ("out.new = fresh; out.known = known;","if (Object.keys(looked).length) out.looked = looked; out.new = fresh; out.known = known;"),
 ("const all = now.filter(q => !ALLOW.some(e => covers(e, q.film, q)));","const all = now.filter(q => !ALLOW.some(e => covers(e, q.film, q))).sort((a, b) => a.film < b.film ? -1 : a.film > b.film ? 1 : a.t0 - b.t0 || (a.kind + a.who + a.note < b.kind + b.who + b.note ? -1 : 1));"),
 ("at: out.at, sha1: sha, faults: all,","at: out.at, sha1: sha, ...(Object.keys(stood).length ? { who: Object.fromEntries(Object.entries(stood).sort((a, b) => a[0] < b[0] ? -1 : 1)) } : {}), faults: all,"),
])
edit('page.js',[("cuts: GP ? GP.cuts : undefined, waits:","cuts: GP ? GP.cuts : undefined, stood: GP ? GP.stood : undefined, waits:")])
