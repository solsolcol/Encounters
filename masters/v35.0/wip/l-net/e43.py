import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a)); s=s.replace(a,b)
i=s.index("const INIT = () => {"); j=s.index("\n};\nasync function one(key) {",i)+4; s=s[:i]+s[j:]
rep("import { LAUNCH, PAGE } from '../../testlib.mjs';","import { LAUNCH } from '../../testlib.mjs'; import { hold, begin, start } from './still.mjs';")
rep("await p.addInitScript(INIT); const t0 = Date.now(); await p.goto(PAGE + '?ch=' + key, { waitUntil: 'load', timeout: 240000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); row.boot = Date.now() - t0;","await hold(p, key, say); const t0 = Date.now(); await begin(p, key); row.boot = Date.now() - t0; let hour = 1e6;")
rep("const step = (n, dt) => p.evaluate(([n, dt]) => window.__step(n, dt), [n, dt]), st =","const step = (n, dt) => p.evaluate(([n, dt]) => window.__roll(n, dt), [n, dt]), at0 = (s) => p.evaluate(([h, s]) => { window.__at(h); window.__even(); window.__seed(s); }, [hour += 1e5, s]), film = async (t, s) => { await at0(s); await p.evaluate(t => { window.__enc.cine.seek(t); window.__enc.cine.resume(); }, Math.max(0, t - 0.4)); await step(24); }, st =")
rep("row.shots.push(name); await p.screenshot(","row.shots.push(name); await p.evaluate(() => window.__shown()); await p.screenshot(")
rep("await p.waitForTimeout(1500); await p.evaluate(() => { window.__gate(60000); window.__seed(7); }); await step(6);","await p.waitForTimeout(1500); await p.evaluate(async () => { window.__gate(60000); window.__seed(7); for (const v of document.querySelectorAll('video')) { v.pause(); await new Promise(r => { const t = setTimeout(r, 0); v.onseeked = r; v.currentTime = 1; clearTimeout(t); }); } }); await step(6);")
a=s.index("      await p.reload({ waitUntil: 'load'"); b=s.index("    if (row.first === 'cine') {",a)
s=s[:a]+"      await begin(p, key); }\n    const t1 = Date.now(); row.first = await start(p, say); row.open = Date.now() - t1;\n"+s[b:]
rep("await p.evaluate(([t, i]) => { window.__seed(100 + i); window.__enc.cine.seek(t); }, [dur * f, i]); await step(5);","await film(dur * f, 100 + i);")
rep("await p.evaluate(() => window.__seed(21)); await step(90);","await at0(21); await step(90);")
rep("await p.evaluate(([x, z, r, px]) => { const E = window.__enc; E.yaw.position.x = x;","await at0(31); await p.evaluate(([x, z, r, px]) => { const E = window.__enc; E.yaw.position.x = x;")
rep("E.pitch.rotation.x = px; window.__seed(31); }","E.pitch.rotation.x = px; }")
rep("await step(8); if (await st() === 'play') await snap(name);","await step(24); if (await st() === 'play') await snap(name);")
rep("await p.evaluate(() => { window.__seed(41); window.__enc.decide(); });","await at0(41); await p.evaluate(() => window.__enc.decide());")
rep("await p.evaluate(() => { window.__seed(43); window.__enc.pick(0); });","await at0(43); await p.evaluate(() => window.__enc.pick(0));")
rep("await p.evaluate(([t, i]) => { window.__seed(200 + i); window.__enc.cine.seek(t); }, [d2 * f, i]); await step(5);","await film(d2 * f, 200 + i);")
rep("   Chance is seeded and time stepped by this file, so one build drawn twice gives the same pictures to within its own noise (the page's own fades run on the wall's clock). The films themselves, frame for frame and to the bit: hsame.mjs. */","   One clock and one row of chances (still.mjs), and every fade of the page at its end: one build drawn twice is the same picture. The films themselves, every third of a second: hsame.mjs with SMALL=3. */")
open(p,'w',encoding='utf-8').write(s); print('ok')
