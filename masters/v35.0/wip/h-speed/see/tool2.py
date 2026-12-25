import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a)); s=s.replace(a,b)
rep("import { WAY, END } from '../net/ways.mjs';","import { WAY, END, PLAY, LOOK } from '../net/ways.mjs';")
rep("for (const [w, ts] of (ASK.length ? ASK : ['opening=6,20,40', 'play']).map(","const ends = await p.evaluate(() => (window.__enc.chapter.scenes || []).length), EVERY = ['opening', 'play', ...(LOOK[KEY] || PLAY[KEY] || []), ...films, ...'ABCDEF'.slice(0, ends)], [PI, PN] = (process.env.PART || '1/1').split('/').map(Number);\nfor (const [w, ts] of (ASK.length ? ASK : PROVE ? EVERY.filter((_, i) => i % PN === PI - 1) : ['opening=6,20,40', 'play']).map(")
rep("Its exit: 0 the same,","Without names, everything there is: the opening, play, every phase, film and ending (PART=2/3: the second third of them, a page each). SHOTS=<a folder>: the place where they differ, with the rule, without it, and the points that differ, cut out of the pictures. Its exit: 0 the same,")
open(p,'w',encoding='utf-8').write(s)
