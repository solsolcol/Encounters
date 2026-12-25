import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("HOURS = new Map([['opening', 1], ['play begins', 2]]);","HOURS = new Map([['opening', 1], ['the opening begins', 1.25], ['play begins', 2]]);")
# which of a phone's two frames this was: the soft things (stars, smoke, embers) are moved in every other one
rep("/* what runs on by itself, and no restart puts back:","""/* a phone moves its softest things (stars, smoke, embers) in every other frame: a segment begins after one that moved them, whatever number of frames went before */
let SOFT = false; { const g = E.stage && E.stage.updateSlow; if (typeof g === 'function') E.stage.updateSlow = function (...a) { SOFT = true; return g.apply(this, a); }; else out.errs.push('the stage has no updateSlow: its soft things are not put in step'); }
/* what runs on by itself, and no restart puts back:""")
rep("async function go(ms = BEAT) { await landed(); await P.step(ms, 1); }","async function go(ms = BEAT) { await landed(); SOFT = false; await P.step(ms, 1); }")
rep("if (HALF !== null) for (let i = 0; i < 20 + hashOf(l) % 13; i++) await go();","if (HALF !== null) for (let i = 0; i < 20 + hashOf(l) % 13; i++) await go(); for (let i = 0; i < 3 && !SOFT; i++) await go();")
rep("document.getElementById('startBtn').click(); await until(() => E.cine.active() || state() === 'play', 60);","document.getElementById('startBtn').click(); await until(() => { sd = hashOf(key + ' opening') | 0; return E.cine.active() || state() === 'play'; }, 60);      // (the same row of chance under every frame of the wait: how many went by does not tell)")
rep("if (E.cine.active()) { allBack(); if (wanted('opening'))","if (E.cine.active()) { if (!SOFT) await go(0); allBack(); await setHour('the opening begins'); if (wanted('opening'))")
open(p,'w',encoding='utf-8').write(s); print('ok')
