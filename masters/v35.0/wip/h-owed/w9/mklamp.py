# w9/mklamp.py · waystest --lamp --three: three moments of a chapter entered from the title's list (its opening, play where he begins, the best answer's ending), each with chapter 1's lamp as it burns and without: the strongest of each kind kept, its mean change told -> exam/lamp-tool.patch
import subprocess, difflib
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
a=subprocess.run(['git','-C',R,'show','HEAD:waystest.mjs'],capture_output=True,text=True,check=True).stdout; s=a
def r(x,y,n=1):
    global s; assert s.count(x)==n,(s.count(x),x[:140]); s=s.replace(x,y)
r("n !== 'lamp' && n !== 'card'","n !== 'lamp' && n !== 'three' && n !== 'card'")
r("LAMP = !!opt('lamp', false),","LAMP = !!opt('lamp', false), THREE3 = !!opt('three', false),")
# the mean of the change, in levels of 255
r("let n = 0, m = 0, e = 0, x0 = 1e9,","let n = 0, m = 0, e = 0, sum = 0, x0 = 1e9,")
r("if (d) { n++; if (d > 6) e++;","if (d) { n++; sum += d; if (d > 6) e++;")
r("most: m, box: n ? [x0, y0, x1, y1] : null };","most: m, mean: +(sum / (p.width * p.height)).toFixed(2), box: n ? [x0, y0, x1, y1] : null };")
# its own strength as he meets it: the middle of its flicker (14 x 0.79), whatever the hour
r("o.color.getHexString() === 'ff7a26').map(o => [o, o.intensity]);","o.color.getHexString() === 'ff7a26').map(o => [o, 11.06]);")
r("n++; const q = await pics(f[0], f[1]), z = await pics(f[0], f[2]); fs.rmSync(f[2]); if (q.eye > EYE","n++; const q = await pics(f[0], f[1]), z = await pics(f[0], f[2]); fs.rmSync(f[2]); if (THREE3) { const kind = name.replace(/[-\\d].*$/, ''), was = best[kind]; all.push([name, q.mean, z.mean, q.eye, q.most]); log(key, name + ':', 'mean', q.mean, 'levels,', q.eye, '% by more than 6, at most', q.most, '(two frames of the same:', z.mean + ')'); const m = q.mean - z.mean; if (!was || m > was[1]) { best[kind] = [name, m, f[0], f[1]]; if (was) for (const g of was.slice(2)) fs.rmSync(g, { force: true }); } else for (const g of f.slice(0, 2)) fs.rmSync(g, { force: true }); return; } if (q.eye > EYE")
r("if (LAMP) { for (const key of L) { let p = null, n = 0; const seen = [];","if (LAMP) { for (const key of L) { let p = null, n = 0; const seen = [], best = {}, all = [];")
r("    if (await p.evaluate(() => window.__enc.getState()) === 'cine') await film('opening', 9);\n    for (const ph of [null, ...(PLAY[key] || [])]) {","""    if (THREE3) { if (await p.evaluate(() => window.__enc.getState()) === 'cine') await film('opening', 7); await stand(null); for (let q = 0; q < 4; q++) { await p.evaluate((q) => { const E = window.__enc; if (!q) window.__y0 = E.yaw.rotation.y; E.yaw.rotation.y = window.__y0 + q * Math.PI / 2; }, q); await two('play-' + 'ahead left behind right'.split(' ')[q]); }
      const w = await p.evaluate(() => { const C = window.__enc.chapter.choices, i = C.findIndex(c => c.verdict === 'best'), v = (c) => Object.values(c.d || {}).reduce((a, b) => a + (+b || 0), 0); return i >= 0 ? i : C.map((c, i) => [v(c), i]).sort((a, b) => b[0] - a[0])[0][1]; }); const no = await toEnding(p, key, w); if (no) log(key, 'its best answer', no); else await film('ending' + 'ABCD'[w], 7);
      log(key + ':', 'THREE', Object.entries(best).map(([k, q]) => `${k}: ${q[0]} ${q[1].toFixed(2)}`).join('; ')); fs.writeFileSync(path.join(OUT, key + (DESK ? '-desk' : '-phone') + '-three.json'), JSON.stringify({ lamps, best: Object.fromEntries(Object.entries(best).map(([k, q]) => [k, [q[0], +q[1].toFixed(2), path.basename(q[2]), path.basename(q[3])]])), all })); await p.close(); continue; }
    if (await p.evaluate(() => window.__enc.getState()) === 'cine') await film('opening', 9);
    for (const ph of [null, ...(PLAY[key] || [])]) {""")
out='diff --git a/waystest.mjs b/waystest.mjs\n'+''.join(difflib.unified_diff(a.splitlines(True),s.splitlines(True),'a/waystest.mjs','b/waystest.mjs'))
open(K+'/exam/lamp-tool.patch','w',encoding='utf-8').write(out); open(K+'/w9/waystest.mjs','w',encoding='utf-8').write(s); print(len(out))
