p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/tree/fixturetest.mjs'; s=open(p,encoding='utf-8').read()
a1="let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f);"; b1="let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f);"
a2="let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f);"; b2="let i = 0; const t = performance.now(), f = () => (++i >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f);"
n1,n2=s.count(a1),s.count(a2); assert n1>=25 and n2==2,(n1,n2); s=s.replace(a1,b1).replace(a2,b2)
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""  await p.evaluate(() => { window.__enc.evDrop('a', 'a'); window.__enc.evDrop('b', 'b'); });
});
/* `slow` 0.05 s is past before the first drop, so the score floors at 0 and""","""  await p.waitForTimeout(150);      // (`slow` really past: on a real card both drops came inside its 0.05 s and were paid for their speed)
  await p.evaluate(() => { window.__enc.evDrop('a', 'a'); window.__enc.evDrop('b', 'b'); });
});
/* `slow` 0.05 s is past before the first drop, so the score floors at 0 and""")
rep("""/* (and where the run stops short, WHERE and in what state, instead of a bare timeout) */""","""/* (A WAIT OF A FEW FRAMES IS A FEW FRAMES AND A THIRD OF A SECOND, here and in every wait below: `frames(4)` was four seconds on the box this was written for, and on a real card it is 66 ms, in the middle of a button's own slide back to its place: six checks of the party's tiles read a thing still on its way) */
/* (and where the run stops short, WHERE and in what state, instead of a bare timeout) */""")
open(p,'w',encoding='utf-8').write(s); print('waits mended:',n1,n2)
