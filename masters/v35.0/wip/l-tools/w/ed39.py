import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("import { byGame, lists, pageFn, playFn } from './chapter.mjs';","import { byGame, lists, pageFn, playFn } from './chapter.mjs'; import { plainBrowser } from './plainpage.mjs'; import os from 'node:os';"),
 ("const QUICK = !!process.env.QUICK, PAGES = Math.max(1, +process.env.PAGES || 1),","const PLAIN = !!process.env.PLAIN, QUICK = PLAIN || !!process.env.QUICK, PAGES = Math.max(1, +process.env.PAGES || (PLAIN ? Math.min(8, os.availableParallelism(), Math.floor(os.freemem() / 1.6e9)) : 1)),"),
 ("F = QUICK ? await feed(DIST, asset, hooked, CH) : null,","F = QUICK && !PLAIN ? await feed(DIST, asset, hooked, CH) : null,"),
 ("const LEAN = QUICK && process.env.LEAN, bare = async (_, i) => { for","const LEAN = PLAIN ? 'plain Node' : QUICK && process.env.LEAN, bare = async (_, i) => { if (PLAIN) return plainBrowser({ dist: DIST, ch: CH, phone: PHONE, hooked }); for"),
 ("if (QUICK) await (BARE1 ? p : ctx).addInitScript(STUB);","if (QUICK) await (BARE1 ? p : ctx).addInitScript(PLAIN ? ';' : STUB);"),
 ("await p.goto((QUICK ? F.url : PAGE) + '?ch='","await p.goto((F ? F.url : PAGE) + '?ch='"),
 ("(BARE1 ? ', Lightpanda' :","(PLAIN ? ', plain Node' : BARE1 ? ', Lightpanda' :"),
 ("const ok = !fresh && !dnf && !errs && !ONLY.length && !LENS && !EYES && !PLANT && !process.env.CHFILE && !process.env.TRY;","const clean = !fresh && !dnf && !errs && !ONLY.length && !LENS && !EYES && !PLANT && !process.env.CHFILE && !process.env.TRY, ok = clean && !PLAIN;"),
 ("log(ok ? 'PASSED: '","log(clean && PLAIN ? 'NOTHING NEW: ' + films.length + ' films (' + known + ' known, ' + meant + ' meant); asked in plain Node: the pass is written by the check a build has before it is sent' : ok ? 'PASSED: '"),
])
