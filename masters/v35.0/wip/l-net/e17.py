import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("let SOFT = false; const BEAT = 50;","""/* the game's clock held still while the page's own runs on: how long it takes from Start to the opening's first picture is the build's (a faster start is no other film), and nobody in the world has moved, burnt or blown on meanwhile */
let HELD = 0; { const F = globalThis.performance, n0 = F.now.bind(F), raf = globalThis.requestAnimationFrame; F.now = () => n0() - HELD; globalThis.requestAnimationFrame = (f) => raf(t => f(t - HELD)); if (globalThis.window !== globalThis) globalThis.window.requestAnimationFrame = globalThis.requestAnimationFrame; }
let SOFT = false; const BEAT = 50;""")
rep("HOURS = new Map([['opening', 1], ['the opening begins', 1.25], ['play begins', 2]]);","HOURS = new Map([['opening', 1], ['play begins', 2]]);")
rep("const h = hourOf(l) * SLOT; if (h < P.now)","const h = hourOf(l) * SLOT + HELD; if (h < P.now)")
i=s.index("/* (and as the opening begins: how long it took"); j=s.index("async function fresh(l) {"); s=s[:i]+s[j:]
rep("await until(() => { sd = hashOf(key + ' opening') | 0; return E.cine.active() || state() === 'play'; }, 60);      // (the same row of chance under every frame of the wait: how many went by does not tell)","for (let i = 0; i < 1200 && !E.cine.active() && state() !== 'play'; i++) { sd = hashOf(key + ' opening') | 0; if (i < 400) HELD += BEAT; else if (i === 400) out.errs.push('opening: no film twenty seconds after Start'); await go(); }")
rep("if (!SOFT) await go(0); allBack(); await setHour('the opening begins'); if (wanted('opening'))","if (!SOFT) await go(0); sd = hashOf(key + ' the film') | 0; if (wanted('opening'))")
open(p,'w',encoding='utf-8').write(s); print('ok')
