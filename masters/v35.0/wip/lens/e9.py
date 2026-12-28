def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
# what a tool needs to lay a measure on the picture: the lens as it was laid, and whose faces the shot is of
edit('src/films/over.mjs',[
 ("if (X && X.shot) { fov = SH.frame(X, t, step, whole);","if (X && X.shot) { fov = SH.frame(X, t, step, whole); X.fovNow = fov;"),
 ("z: S.shot.z, now: S.shot.now } : null }","z: S.shot.z, now: S.shot.now, yaw: S.shot.yaw, pitch: S.shot.pitch, fov: S.shot.fovNow, of: S.shot.P ? S.shot.P.map(q => q[0].bone.id) : S.shot.H ? [S.shot.H.bone.id] : [] } : null }"),
 ("who: whoOf(C) || null, why: C.why || null }))","who: whoOf(C) || null, why: C.why || null, lit: C.key !== undefined }))"),
])
edit('tools/films/board.mjs',[
 ("[with=<file>]        a film:","[with=<file>] [keys=1]        a film:"),
 ("   What it writes: <film>/<phone|desk>/<number>","""   `keys=1`: THE LIGHT ON A FACE, MEASURED (Chad's finale: "each face has its own soft light, or it is the darkest thing in the picture"): in every shot whose light the director has not written, each face is held against what stands behind its head, in the picture as it is drawn; where it is more than a stop darker (half as bright), the lamp is tried at two strengths and the one taken that
   brings it to half a stop under. The pictures are drawn with it, and <film>/keys.json says it, for tools/films/keep.mjs --keys to write into the chapter (`filmLife.found`), where the game finds it
   What it writes: <film>/<phone|desk>/<number>"""),
 ("const b = await chromium.launch(LAUNCH);\n","""const sharp = opt.keys ? (await import('sharp')).default : null, lin = Float64Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
/* how many stops darker the darkest of these faces is than what stands behind its head: the skin between brow and chin, its middle tones; and a ring round the head from the shoulders up, inside the film's bars */
async function stops(s, asp) { const { data, info } = await sharp(Buffer.from(s.pic, 'base64')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), W = info.width, H = info.height, n = s.now, out = []; if (!n || !n.fov) return null; const h = Math.tan(n.fov * Math.PI / 360), ca = Math.cos(n.yaw), sa = Math.sin(n.yaw), cp = Math.cos(n.pitch), sp = Math.sin(n.pitch), Y = (x, y) => { const i = (Math.round(y) * W + Math.round(x)) * 3; return 0.2126 * lin[data[i]] + 0.7152 * lin[data[i + 1]] + 0.0722 * lin[data[i + 2]]; }, top = s.bars[0] * H + 2, bot = s.bars[1] * H - 2;
  for (const f of s.faces) { if (!n.of.includes(f[0])) continue; const dx = f[1] - n.x, dy = f[2] - 0.035 * f[4] - n.y, dz = f[3] - n.z, z = -(dx * sa * cp - dy * sp + dz * ca * cp); if (z < 0.2) continue; const px = H / (2 * z * h), cx = W / 2 + (dx * ca - dz * sa) * px, cy = H / 2 - (dx * sa * sp + dy * cp + dz * ca * sp) * px, l = Math.hypot(dx, dz), to = -(f[5] * dx + f[7] * dz) / (l * (Math.hypot(f[5], f[7]) || 1)); if (to < 0.3 || 0.19 * f[4] * px / H < 0.05) continue;
    const skin = [], back = [], q = f[4] * px; for (let a = -1; a <= 1; a += 0.1) for (let b = -1; b <= 1; b += 0.1) if (a * a + b * b < 1) { const x = cx + a * 0.05 * q, y = cy + b * 0.07 * q; if (x > 1 && x < W - 2 && y > top && y < bot) skin.push(Y(x, y)); } for (let r = 0.19; r < 0.55; r += 0.04) for (let g = -0.2; g <= Math.PI + 0.2; g += 0.16) { const x = cx + Math.cos(g) * r * q, y = cy - Math.sin(g) * r * q; if (x > 1 && x < W - 2 && y > top && y < bot) back.push(Y(x, y)); } if (skin.length < 40 || back.length < 40) continue;
    skin.sort((a, b) => a - b); back.sort((a, b) => a - b); const mean = (v, a, b) => { const w = v.slice(Math.floor(v.length * a), Math.ceil(v.length * b)); return w.reduce((p, c) => p + c, 0) / w.length; }; out.push({ face: mean(skin, 0.35, 0.85), back: (mean(back, 0.45, 0.55) + mean(back, 0, 1)) / 2 }); }
  return out.length ? out.sort((a, b) => b.back / b.face - a.back / a.face)[0] : null; }
const b = await chromium.launch(LAUNCH);
"""),
 ("      for (let j = 0; j < at.length && live; j++) { live = await p.evaluate(t => window.__run(t), at[j]); if (!live) break;",
  """      if (sharp) await p.evaluate(() => window.__enc.lifeKey(null));
      for (let j = 0; j < at.length && live; j++) { live = await p.evaluate(t => window.__run(t), at[j]); if (!live) break;
        if (sharp && j === 0 && !s.lit && ['face', 'over', 'two'].includes(s.kind)) { const look = async (k) => { const q = await p.evaluate(k => { const E = window.__enc; E.lifeKey(k); const s = window.__shot(), L = E.life(); return { pic: s.pic, bars: s.bars, now: L.shots && L.shots.now, faces: L.faces }; }, k); return stops(q); }, a = await look(0); if (a && Math.log2(a.back / a.face) > 1) { const want = a.back / Math.SQRT2, one = await look(1), two = await look(2.2); let k = 2.2; if (one && one.face >= want) k = Math.max(0.4, Math.log(want / a.face) / Math.max(1e-6, Math.log(one.face / a.face))); else if (one && two && two.face >= want) k = 1 + 1.2 * Math.log(want / one.face) / Math.max(1e-6, Math.log(two.face / one.face)); k = +Math.min(2.2, k).toFixed(2); await p.evaluate(k => window.__enc.lifeKey(k), k); lit.push([+s.t0.toFixed(2), k, +Math.log2(a.back / a.face).toFixed(1)]); log(kind, film, 'shot', s.i + 1, 'its faces', Math.log2(a.back / a.face).toFixed(1), 'stops darker than what stands behind them: k', k); } else await p.evaluate(() => window.__enc.lifeKey(0)); }"""),
 ("const pics = []; let live = true;","const pics = [], lit = []; let live = true;"),
 ("R[film] = { film, dur, pics, notes,","R[film] = { film, dur, pics, notes, lit,"),
 ("if (Object.keys(o).length) fs.writeFileSync(path.join(OUT, film + (more ? '@' + more[0] : ''), 'board.json'), JSON.stringify(o)); } }",
  "if (Object.keys(o).length) { const D = path.join(OUT, film + (more ? '@' + more[0] : '')); fs.writeFileSync(path.join(D, 'board.json'), JSON.stringify(o)); if (sharp) { const by = new Map(); for (const v of Object.values(o)) for (const [t, k] of v.lit) by.set(t, [...(by.get(t) || []), k]); fs.writeFileSync(path.join(D, 'keys.json'), JSON.stringify({ [film === 'opening' ? 'intro' : /^[A-F]$/.test(film) ? 'end' + film : film]: [...by].sort((a, b) => a[0] - b[0]).map(([t, v]) => [t, +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2)]) })); } } } }"),
])
edit('chaptertest.mjs',[
 ("console.log('errors:', errs.length ? errs : 'none');","""/* v35.0 (28 Dec 2026, R291): A FILM SHOT AGAIN (`filmLife.<film>.shots`): every shot has its second and one kind; its first begins with the film; and where its lens is to be looked for, the place has been found beforehand (tools/films/keep.mjs): a search on the picture a cut falls on is two or three pictures late on a phone */
for (const [key, ch] of Object.entries(chapters)) { const L = ch.filmLife; if (!L || typeof L !== 'object') continue; let n = 0; const KIND = ['eyes', 'face', 'over', 'two', 'thing', 'wide', 'with'];
  for (const [film, D] of Object.entries(L)) { if (film === 'found' || !D || !Array.isArray(D.shots)) continue; let was = -1; for (const C of D.shots) { n++; const ks = KIND.filter(k => C && C[k] != null); if (!C || !Number.isFinite(C.t)) { errs.push(`${key}: filmLife.${film}: a shot with no second to begin at (t: ${C && C.t})`); continue; } if (ks.length !== 1) errs.push(`${key}: filmLife.${film}: the shot at ${C.t.toFixed(2)} s is ${ks.length ? ks.join(' and ') : 'of no kind'}`); if (C.t < was) errs.push(`${key}: filmLife.${film}: the shot at ${C.t.toFixed(2)} s stands after one that begins later`); was = C.t; }
    if (D.shots.length && Number.isFinite(D.shots[0].t) && D.shots[0].t > 0.01) errs.push(`${key}: filmLife.${film}: its first shot begins at ${D.shots[0].t.toFixed(2)} s: say what the film opens on (eyes: true)`);
    for (const pg of ['phone', 'desk']) { const F = ((L.found || {})[film] || {})[pg] || {}, miss = D.shots.filter(C => C && Number.isFinite(C.t) && ['face', 'over', 'two', 'thing'].some(k => C[k] != null) && !C.eye && (!C.only || C.only === (pg === 'phone' ? 'phone' : 'desktop')) && !F[C.t.toFixed(2)]); if (miss.length) errs.push(`${key}: filmLife.${film}: ${miss.length} shots whose place on a ${pg === 'phone' ? 'phone' : 'desktop'} was not found beforehand (${miss.slice(0, 4).map(C => C.t.toFixed(2)).join(', ')} s): node tools/films/keep.mjs ${key} --write <its parts>/z_found.js`); } }
  if (n) console.log(`${key}: ${n} shots in its films' own lists`); }

console.log('errors:', errs.length ? errs : 'none');"""),
])
