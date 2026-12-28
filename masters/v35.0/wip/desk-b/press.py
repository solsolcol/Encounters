# the engine's test: the middle of the pressed picture read with the page's clock standing still
import sys
p=sys.argv[1]+'fixturetest.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""  const ghost0 = await p.evaluate(() => { const E = window.__enc; if (!E.ghostOff) return null; E.ghostOff(true); return true; });
  const on2 = [], same2 = [];
  for (let i = 0; i < 3; i++) {
    await p.evaluate(() => window.__enc.kit.press(1, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === true, null, { timeout: 120000, polling: 20 }); await fr(2);
    const X = await mid(), tX = Date.now();
    await p.evaluate(() => window.__enc.kit.press(0, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === false, null, { timeout: 120000, polling: 20 }); await fr(2);
    const Y = await mid(), tY = Date.now(); await fr(3);
    while (Date.now() - tY < tY - tX) await fr(1);
    const Z = await mid();
    on2.push(diff(X, Y)); same2.push(diff(Y, Z));
  }
""","""  /* (24 Dec 2026, DESK B: AND NOW THE CLOCK STANDS STILL FOR ALL THREE. Red again on H-SPEED's cut, on a machine with eight browsers open: smoke and embers do not drift by the same amount in two equal waits. With the page's clock held nothing in the middle moves at all, so pressed and
     not pressed are one picture, or the pass has touched the middle: no pairs, no medians, no luck) */
  const ghost0 = await p.evaluate(() => { const E = window.__enc; if (!E.ghostOff) return null; E.ghostOff(true); return true; });
  const on2 = [], same2 = [], hf = (n) => p.evaluate((n) => window.__clk.frames(n), n);
  await hf(2); await p.evaluate(() => window.__clk.hold()); await hf(3);
  for (let i = 0; i < 3; i++) {
    await p.evaluate(() => window.__enc.kit.press(1, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === true, null, { timeout: 120000, polling: 20 }); await hf(3);
    const X = await mid();
    await p.evaluate(() => window.__enc.kit.press(0, { secs: 0 }));
    await p.waitForFunction(() => window.__enc.press().tex === false, null, { timeout: 120000, polling: 20 }); await hf(3);
    const Y = await mid(); await hf(3); const Z = await mid();
    on2.push(diff(X, Y)); same2.push(diff(Y, Z));
  }
  await p.evaluate(() => window.__clk.go());
""")
rep("""  const med = (a) => [...a].sort((x, y) => x - y)[1];
  R.middleKept = med(on2) <= Math.max(1.5, 2 * med(same2) + 1);
""","""  R.middleKept = Math.max(...on2) <= 1.5 && Math.max(...same2) <= 1;
""")
open(p,'w',encoding='utf-8').write(s); print('the pressed middle, with the clock still')
