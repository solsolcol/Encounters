# edit4.py : what the other tools and the pages of words need: chapter.mjs, see.mjs, ask.mjs, the two READMEs, the tables' `must`
import sys, json, os, re
T=sys.argv[1]
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('chapter.mjs',[
 ("export const byGame = (CH) =>","""/* where each man of one body stood as the chapter began, as its known list tells it (play.js `named`): laid in the page before play.js, so that a name means the same man in every tool */
export const whoFn = (CH, phone) => { let w = {}; try { w = JSON.parse(fs.readFileSync(path.join(lists(CH), 'baseline' + (phone ? '-phone' : '') + '.json'), 'utf8')).who || {}; } catch { /* no list yet: west to east */ } return 'window.__WHO = ' + JSON.stringify(w) + ';' + (process.env.EARLY ? 'window.__EARLY = ' + (+process.env.EARLY || 0) + ';' : ''); };
/* the page of a chapter the game plays, standing and ready for `__play.open()`. It keeps its timers and its frames for itself from its first line, so it is asked from out here, never by a wait that runs in it */
export const opened = async (p, ms = 240000) => { for (const t = Date.now(); !await p.evaluate(() => !!window.__enc && !!document.getElementById('startBtn') && typeof window.__labEval === 'function' && !!window.__play);) { if (Date.now() - t > ms) throw new Error('the page did not open in ' + ms / 1000 + ' s'); await new Promise(r => setTimeout(r, 60)); } };
export const byGame = (CH) =>"""),
])
edit('see.mjs',[
 ("import { playFn, pageFn, byGame } from './chapter.mjs';","import { playFn, pageFn, byGame, opened, whoFn } from './chapter.mjs';"),
 ("await T.addInitScript(playFn()); if (!PLAIN)","await T.addInitScript(whoFn(CH, PHONE)); await T.addInitScript(playFn()); if (!PLAIN)"),
 ("await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn') && typeof window.__labEval === 'function', null, { timeout: 240000, polling: 60 }); await p.evaluate(() => window.__play.open());","await opened(p); await p.evaluate(() => window.__play.open());"),
])
edit('ask.mjs',[
 ("import { pageFn, filmFn, playFn, byGame, tables } from './chapter.mjs';","import { pageFn, filmFn, playFn, byGame, tables, opened, whoFn } from './chapter.mjs';"),
 ("if (GAME) await p.addInitScript(playFn());","if (GAME) { await p.addInitScript(whoFn(CH, PHONE)); await p.addInitScript(playFn()); }"),
 ("{ waitUntil: 'commit' }); await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 240000, polling: 60 });","{ waitUntil: 'commit' }); if (!GAME) await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 240000, polling: 60 });"),
 ("if (GAME) { await p.waitForFunction(() => typeof window.__labEval === 'function', null, { timeout: 240000, polling: 60 }); await","if (GAME) { await opened(p); await"),
])
edit('films/README.md',[
 ("the clock set to one hour, chances and every take begun from one place as the film's page is ready: the same run twice says the same faults to the last digit.","""and THE SAME RUN SAYS THE SAME FAULTS TO THE LAST DIGIT, here and in a browser, however long the curtain hung (`EARLY=300`: ten seconds more of it, and not a row moves; 25 Dec 2026, L-TOOLS): the clock is the check's own from the page's first line; every file lands in the order it was asked for, with nothing drawn in between; under the curtain the stage
stands still and is asked one number of times; the pictures are made up to one count (a phone draws half a crowd at every other one); every picture has a row of chances of its own. Until then a corporal who paces had come as far as the page had played, and stood in another place in every run.

**The same man has the same name.** Men of one body are told apart by where they stood as the chapter began, west to east (`cg_man2`, `cg_man2 2`, ...), never by who landed first; the known list keeps that place (`who`, laid by `--rebase`), and in every later run and every later file of the chapter each name is the man nearest it."""),
])
edit('README.md',[
 ("and nothing","and nothing") if False else ("- `baseline.json`: KNOWN when the check was first laid on the chapter, each still to be mended.","- `baseline.json`: KNOWN when the check was first laid on the chapter, each still to be mended. IT IS LAID FROM THE CHAPTER AS IT IS LIVE, never from a file that is to replace it: NEW means new against what Chad has now, and it names no row the live chapter does not show (25 Dec 2026: lists laid from the mended files had called the live chapter's own faults new). `who` in it: where each man of one body stood as the chapter began, by which he keeps his name."),
])
M=json.load(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'must.json'))) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'must.json')) else {}
for k,L in M.items():
    f=T+'films/'+k+'.js'; s=open(f,encoding='utf-8').read(); a=re.search(r"(?m)^    (by: 'game',|films: (?:\{|FILMS,))",s); assert a and 'must:' not in s,k
    if L: s=s[:a.start()]+"    must: "+json.dumps(L).replace('"',"'")+",      // (what a whole run must have had before it to read)\n"+s[a.start():]; open(f,'w',encoding='utf-8').write(s)
print('the tools and the words: laid')
