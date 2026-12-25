import sys,re
d=sys.argv[1]; h=open(d+'/hsame.mjs',encoding='utf-8').read(); w=open(d+'/sweep.mjs',encoding='utf-8').read()
def one(s,a,b):
    assert s.count(a)==1,(a[:100],s.count(a)); return s.replace(a,b)
i=h.index("/* in the page, before anything of the game's: the clock, the frames and the timers are this file's */\nconst INIT = () => {"); j=h.index("\n};\nconst b = await chromium.launch(LAUNCH)",i)+4; init=h[i:j]
init=init.replace("const INIT = () => {","export const INIT = () => {")
init=init[:-3]+"""  /* (nothing of the page is eased by the page's own clock: the bars stand where they stand, a window is open when it opens, a fade is at its end, and a lens that aims past a window's edge aims the same) */
  window.__shown = () => new Promise(r => raf(() => raf(r))); document.addEventListener('DOMContentLoaded', () => { const e = document.createElement('style'); e.textContent = '*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; animation-duration: 0s !important; animation-delay: 0s !important }'; document.head.appendChild(e); });
};
"""
a=h.index("if (process.env.CHFILE) await p.route(",j); g=h.index("await p.goto(PAGE + '?ch=' + CH",a); z=h.index("log(CH, 'open:'",g); routes=h[a:g]; go=h[g:z]
still="""/* still.mjs · A PAGE OF THE GAME HELD BY ONE CLOCK AND ONE ROW OF CHANCES: what hsame.mjs (films and phases, to the bit) and sweep.mjs (the whole page) share. One build drawn twice through it is the same picture on one kind of graphics card, so what differs between two builds is a change.
     hold(p, key, log): before the page is opened; begin(p, key): opens it (the title); start(p, log): Start is pressed, as far as its opening's first moment, or play.
   Then, in the page: __at(hour), __seed(n), __even(), __roll(frames, ms), __until(js, frames), __shot(), __small(...), __shown().
   [CHFILE=<a chapter's file in its place>] [SWAP=<asset>=<file>,...] [OPTQ=<?opt=...>] */
import fs from 'node:fs'; import path from 'node:path'; import { PAGE } from '../../testlib.mjs';
"""+init
r=routes.replace("(gf, 'utf8')","(gf, 'utf8')")
still+="export async function hold(p, key, log = () => {}) { const DIST = process.env.ENC_DIST || 'dist'; await p.addInitScript(INIT);\n"+"".join('  '+l+'\n' for l in one(routes,"new RegExp('/assets/' + CH + ","new RegExp('/assets/' + key + ").rstrip('\n').split('\n'))+"}\n"
x=go.index("await p.evaluate(() => { const E = window.__enc; if (E.setMuted)"); openit=go[:x].rstrip(); rest=go[x:]
still+="export async function begin(p, key) { "+one(openit,"'?ch=' + CH","'?ch=' + key")+" }\n"
k=rest.index("/* (its clock is"); m=rest.index("await p.addStyleTag("); n=rest.index("for (let i = 0; i < 9000",m)
note="/* (its clock is this file's from the press on Start: nothing has run on by itself, for longer in one run than in another, when the first picture is taken. A tenth of a second of its time, then real time for whatever lands on its own: the film begins after the same number of its frames however busy the machine is) */\n"
still+=note+"export async function start(p, log = () => {}) { "+rest[:k].rstrip()+"\n  "+rest[n:].rstrip()+" return p.evaluate(() => window.__enc.getState()); }\n"
h=h[:i]+h[j:a]+"await hold(p, CH, log); await begin(p, CH); await start(p, log);\n"+h[z:]
h=one(h," await p.addInitScript(INIT);\n","\n")
h=one(h,"import { LAUNCH, PAGE } from '../../testlib.mjs';","import { LAUNCH } from '../../testlib.mjs'; import { hold, begin, start } from './still.mjs';")
h=one(h,"DIST = process.env.ENC_DIST || 'dist', ","")
open(d+'/hsame.mjs','w',encoding='utf-8').write(h); open(d+'/still.mjs','w',encoding='utf-8').write(still); print('ok')
