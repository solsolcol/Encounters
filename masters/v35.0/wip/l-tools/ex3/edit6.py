# edit6.py <tools/filmcheck/> : a film read without one of its people is not read, in any chapter; the check waits for each of them; no list is laid from such a run
import sys
T=sys.argv[1]
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('filmcheck.mjs',[
 ("  if (GAME && d.absent && d.absent.length) dnf++;      // (a film of the twenty read without somebody is not read: on a full machine a browser lost Grandmaster Pho's file, and seventeen faults with him)",
  "  if (d.absent && d.absent.length) { dnf++; console.log('        ' + f.padEnd(9) + 'NOT READ: ' + d.absent.join(', ') + ' never landed'); }      // (in every chapter and the finale: on a machine with thirty browsers open the gate of chapter 1 of episode 5 PASSED with Grandmaster Pho nowhere in its eight films, and the finale was read with nobody in it, \"0 new\": 25 Dec 2026)"),
 ("""if (!GAME) await p.waitForFunction(() => { const w = window, n = (w.__enc.loads && w.__enc.loads().pending) || 0;""",
  """if (!GAME) await here(p);
if (!GAME) await p.waitForFunction(() => { const w = window, n = (w.__enc.loads && w.__enc.loads().pending) || 0;"""),
 ("const call = (name, p = P[0], opt = LENS ? '{ lens: 6 }' : EYES ? '{ eyes: true }' : STANCE ? '{ stance: true }' : '{}') => p.evaluate(",
  """/* EVERYBODY IS HERE BEFORE A FILM IS READ, each by name (page.js `lost`): as the page opens nothing may have been asked for yet, so what is still on its way says nothing by itself. Who has not come in four minutes is told, is not waited for again, and no film passes without them */
const late = new Set(), here = async (p) => { let w = []; for (const t = Date.now(); ;) { w = JSON.parse(await call('', p, '{ landing: true }')).filter(q => !late.has(q)); if (!w.length) return; if (Date.now() - t > (+process.env.LANDMS || 240000)) break; await new Promise(r => setTimeout(r, 60)); } for (const q of w) late.add(q); };
const call = async (name, p = P[0], opt = LENS ? '{ lens: 6 }' : EYES ? '{ eyes: true }' : STANCE ? '{ stance: true }' : '{}') => (!GAME && name && await here(p), p.evaluate("""),
 ("return ask(name, opt); }, { fn, name, opt, game: GAME });","return ask(name, opt); }, { fn, name, opt, game: GAME }));"),
 ("if (REBASE && !ONLY.length) { const all = now.filter(","if (REBASE && !ONLY.length && (dnf || blind)) log('NO LIST IS LAID: this run did not read everything it should'); else if (REBASE && !ONLY.length) { const all = now.filter("),
 ("let films = [], LONGP = null;","let films = [], LONGP = null, blind = 0;"),
 ("for (const k of must) if (k !== 'shade' && !looked[k]) { fresh++;","for (const k of must) if (k !== 'shade' && !looked[k]) { fresh++; blind++;"),
])
edit('page.js',[
 ("  if (OPT.what) return JSON.stringify(","""  /* WHAT A FILM WOULD BE READ WITHOUT (25 Dec 2026): one of its people, a door its table names, or any file of the chapter that failed or was still on its way as the film began (the taxi, his bag, a lamp: the engine's own count of what it asked for; what the film itself asks for as it goes cannot land while it is stepped through). Nothing of it may be missing: the check waits for each, and a film read without one is not read */
  const lost = (way) => { const L = Object.keys(CAST).filter(n => !CAST[n] || !CAST[n].ready); for (const [n, D] of C.doors ? C.doors() : []) if (!D || !D.piv) L.push('the door ' + n); try { for (const r of window.__enc.loads().log) if (r.err || (way && !r.t1)) L.push('the file ' + r.key + (r.err ? ' (' + String(r.err).slice(0, 80) + ')' : '')); } catch { /* an engine without that count */ } return [...new Set(L)]; };
  if (OPT.landing) return JSON.stringify(lost(true));
  const LACK = NAME && !OPT.from ? lost(true) : [];
  if (OPT.what) return JSON.stringify("""),
 ("absent: Object.keys(CAST).filter(n => !CAST[n] || !CAST[n].ready),","absent: [...new Set([...LACK, ...lost(false)])],"),
])
edit('README.md',[("IT IS LAID FROM THE CHAPTER AS IT IS LIVE, never from a file that is to replace it:","A film read without one of its people, a door its table names or any file of the chapter is NOT READ, in any chapter: the check waits for each of them by name, a run that lacks one passes nothing, and no list is laid from it. IT IS LAID FROM THE CHAPTER AS IT IS LIVE, never from a file that is to replace it:")])
print('laid')
