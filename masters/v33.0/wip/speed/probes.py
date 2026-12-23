R='/home/user/Encounters/tools/probes/'
def rep(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
rep(R+'e5c5stall.mjs',[
("import { LAUNCH, PAGE } from '../../testlib.mjs';\nconst PHONE","import { LAUNCH, PAGE } from '../../testlib.mjs';\nimport { swapAssets } from './swap.mjs'; import { newAssets } from './newassets.mjs'; import { routeChapter } from './chroute.mjs';   // (R157, 23 Dec 2026: CHFILE=<an assembled chapter> NEW=\"<key>=<file>;...\" SWAP=... serve what is not built yet over the snapshot; DPR=<pixels a point>, for a run that only counts)\nconst PHONE"),
("deviceScaleFactor: 2, isMobile: true, hasTouch: true }","deviceScaleFactor: +(process.env.DPR || 2), isMobile: true, hasTouch: true }"),
("const p = await ctx.newPage(); let errs = 0;","const p = await ctx.newPage(); let errs = 0; await routeChapter(p, process.env.ENC_DIST || 'dist', CH); await swapAssets(p); await newAssets(p, process.env.ENC_DIST || 'dist');")])
rep(R+'glstate.mjs',[
("import { LAUNCH, PAGE } from '../../testlib.mjs';\nconst PHONE","import { LAUNCH, PAGE } from '../../testlib.mjs';\nimport { swapAssets } from './swap.mjs'; import { newAssets } from './newassets.mjs'; import { routeChapter } from './chroute.mjs';   // (R157, 23 Dec 2026: CHFILE, NEW and SWAP serve what is not built yet over the snapshot; DPR=<pixels a point>: a combination does not depend on it, and a small page is quick)\nconst PHONE"),
("deviceScaleFactor: 2, isMobile: true, hasTouch: true }","deviceScaleFactor: +(process.env.DPR || 2), isMobile: true, hasTouch: true }"),
("const p = await ctx.newPage(); let errs = 0;","const p = await ctx.newPage(); let errs = 0; await routeChapter(p, process.env.ENC_DIST || 'dist', CH); await swapAssets(p); await newAssets(p, process.env.ENC_DIST || 'dist');")])
print('probes taught')
