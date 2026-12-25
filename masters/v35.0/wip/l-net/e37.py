import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("""   [CHFILE=<a chapter's file in its place>]""","""   THE SAME FILM, EVERY THIRD OF A SECOND: SMALL=3 (pictures a second) plays each film through once and keeps only small pictures of it (104 wide, <film>-<phone|desk>.rgb, as rec.mjs keeps its own). Then: python3 tools/gpu/changed.py <folder A> <folder B>, and it says which seconds of which films a change touches, and nothing else.
   [CHFILE=<a chapter's file in its place>]""")
rep("""  window.__shot = () => {""","""  /* `n` small pictures of the film that is running, one every `k` of its frames (30 a second), each with chances of its own */
  let sc = null; window.__small = async (n, k, seed, at) => { const E = window.__enc, C = E.renderer.domElement, w = 104, h = Math.round(w * C.height / C.width / 2) * 2, o = { n: 0, w, h, over: false, t: [], b: '' }; if (!sc) { sc = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); sc.canvas.width = w; sc.canvas.height = h; } const u = new Uint8Array(n * w * h * 3); let still = 0, was = -1;
    for (let i = 0; i < n; i++) { if (!E.cine.active()) { o.over = true; break; } window.__seed(seed + at + i); await window.__roll(k, 1000 / 30); if (!E.cine.active()) { o.over = true; break; } const t = E.cine.t(); if (t - was < 0.01) { if (++still > 5) { E.cine.seek(t + 0.5); E.cine.resume(); still = 0; } } else still = 0; was = t;      /* (a film that waits for his hand is moved on past it) */
      const F = document.getElementById('cineFade'), a = F ? +(F.style.opacity || 0) : 0; sc.imageSmoothingEnabled = true; sc.imageSmoothingQuality = 'high'; sc.globalAlpha = 1; shade(); frame(0); sc.drawImage(C, 0, 0, w, h); if (a > 0) { sc.globalAlpha = Math.min(1, a); sc.fillStyle = F.style.background || F.style.backgroundColor || '#000'; sc.fillRect(0, 0, w, h); sc.globalAlpha = 1; }
      const q = sc.getImageData(0, 0, w, h).data; for (let j = 0, m = o.n * w * h * 3; j < q.length; j += 4) { u[m++] = q[j]; u[m++] = q[j + 1]; u[m++] = q[j + 2]; } o.t.push(+t.toFixed(3)); o.n++; }
    let z = ''; const v = u.subarray(0, o.n * w * h * 3); for (let i = 0; i < v.length; i += 8192) z += String.fromCharCode.apply(null, v.subarray(i, i + 8192)); o.b = btoa(z); return o; };
  window.__shot = () => {""")
rep("""shoot = async (what, T) => { for""","""SMALL = +(process.env.SMALL || 0), filmed = async (what) => { const f = what.replace(/[^\\w.-]+/g, '_'), nm = f + '-' + (DESK ? 'desk' : 'phone'), k = Math.max(1, Math.round(30 / SMALL)), fd = fs.openSync(path.join(OUT, nm + '.rgb'), 'w'), at = []; let r = null, m = 0; await p.evaluate(([h, s]) => { window.__at(h); window.__even(); window.__seed(s); window.__enc.cine.seek(0); window.__enc.cine.resume(); }, [hour += 1e6, hash(nm) | 0]);
  while (m < 600 * SMALL) { r = await p.evaluate(a => window.__small(...a), [24, k, hash(nm) & 0xffffff, m]); if (r.n) fs.writeSync(fd, Buffer.from(r.b, 'base64')); m += r.n; at.push(...r.t); if (r.over || !r.n) break; } fs.closeSync(fd); n += m; fs.writeFileSync(path.join(OUT, nm + '.json'), JSON.stringify({ film: f, key: CH, fps: 30 / k, from: 0, n: m, small: [r.w, r.h], exact: true, clock: 'hsame ' + k, at })); log(what, m, 'small pictures', errs ? errs + ' errors' : ''); }, shoot = async (what, T) => { if (SMALL) return filmed(what); for""")
rep("""let hour = 1e6, n = 0;
""","""let hour = 1e6, n = 0;      // (SMALL: play is not a film, it is left out)
""")
rep(""": [...(first === 'cine' ? ['opening'] : []), 'play', ...(PLAY[CH] || []).map(q => 'phase:' + q), ...films,""",""": [...(first === 'cine' ? ['opening'] : []), ...(process.env.SMALL ? [] : ['play', ...(PLAY[CH] || []).map(q => 'phase:' + q)]), ...films,""")
open(p,'w',encoding='utf-8').write(s); print('ok')
