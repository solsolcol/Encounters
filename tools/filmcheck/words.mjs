/* words.mjs · A MEND THAT LOOKS FOR WORDS WHICH ARE NO LONGER THERE STOPS THE BUILD (24 Dec 2026). Most of the game's paints change three.js's own programs by their words: `sh.fragmentShader.replace('these words', 'those')`. Where the words have moved, replace finds nothing, does
   nothing and SAYS nothing. The lashes' hook took the film's light from behind off them that way; build 179 gave that line one more factor, and from 179 to 188 every shut eye had a pale fringe that no check of ours could see. So in the pages of the films' check (filmcheck.mjs),
   once their films are stepped, every paint that has a hook of its own is handed its program's text once more, as three.js hands it, and every replace, replaceAll and split its hooks ask of that text is watched. Each of these is NEW, by name, and stops the build:
     words that are not there: the words, the pieces they were for, the line of our own source that asks;
     a hook that fails;
     a place in the source that no paint of the whole check ever asked: a mend nobody has run is a mend nobody has seen work.
   words.json names the few that MAY, each with its reason and, where it is one chapter's alone, "ch": { "words", "on": a pattern for the pieces that need not have them, "why" }, { "words", "some": true, "why" } (laid on every paint, for words that only one of them has: found on none, it is NEW again) or
   { "words", "in": the function it stands in, for one that nothing here asks, "why" }.
   Nothing is compiled and nothing drawn: 75 thousandths of a second on eight pages at once. By hand, any chapter at its opening film (nothing drawn there either; there an unasked place is only told, for play may ask it later):
     ENC_DIST=<a build> node tools/filmcheck/words.mjs e4c5 e5c1 ...        exit 1 where one finds nothing */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');

/* IN THE PAGE (sent there as text): (THREE, the roots whose paints are read, a name for a piece's owner) => { paints, asks, words, lost, sites, bad } */
export function look(THREE, roots, owner) {
  const IDS = { MeshDepthMaterial: 'depth', MeshDistanceMaterial: 'distance', MeshNormalMaterial: 'normal', MeshBasicMaterial: 'basic', MeshLambertMaterial: 'lambert', MeshPhongMaterial: 'phong', MeshToonMaterial: 'toon', MeshStandardMaterial: 'physical', MeshPhysicalMaterial: 'physical',
    MeshMatcapMaterial: 'matcap', LineBasicMaterial: 'basic', LineDashedMaterial: 'dashed', PointsMaterial: 'points', ShadowMaterial: 'shadow', SpriteMaterial: 'sprite' };      // (three.js's own table, WebGLPrograms: which of its programs a paint is given)
  const stock = THREE.Material.prototype.onBeforeCompile, paints = new Map(), P = String.prototype, was = { replace: P.replace, replaceAll: P.replaceAll, split: P.split }, all = new Map(), sites = {}, bad = []; let on = null, asks = 0;
  const note = (m, o) => { for (const q of [].concat(m)) if (q && q.isMaterial && q.onBeforeCompile !== stock && !paints.has(q)) paints.set(q, o); };
  for (const r of roots) if (r) r.traverse(o => { if (o.material) note(o.material, o); if (o.customDepthMaterial) note(o.customDepthMaterial, o); if (o.customDistanceMaterial) note(o.customDistanceMaterial, o); });
  const site = () => { const f = was.split.call(new Error().stack || '', '\n').slice(3).map(l => /assets\/([a-z0-9]+)\.[0-9a-f]+\.js:(\d+):(\d+)/.exec(l)).filter(Boolean)[0]; return f ? f[1] + ':' + f[2] + ':' + f[3] : ''; };
  const watch = (how) => function (a) {
    if (on && this.length > 60 && (typeof a === 'string' || a instanceof RegExp)) { const s = String(this), w = String(a), k = how + '|' + w, at = site(); let e = all.get(k); if (!e) all.set(k, e = { words: w, how, n: 0, found: 0, on: new Set(), at: '' }); asks++; if (at) sites[at] = (sites[at] || 0) + 1;
      if (typeof a === 'string' ? s.indexOf(a) < 0 : s.search(a) < 0) { e.n++; e.on.add(on); if (!e.at) e.at = at; } else e.found++; }
    return was[how].apply(this, arguments); };
  const nameOf = (m, o) => { const up = []; for (let q = o; q && up.length < 2; q = q.parent) if (q.name) up.push(q.name); const w = owner && owner(o); return (w ? w + "'s " : '') + (up.join(' in ') || o.type) + ' (' + (m.name ? m.name + ', ' : '') + m.type + ')'; };
  for (const h of Object.keys(was)) P[h] = watch(h);
  try { for (const [m, o] of paints) { const lib = THREE.ShaderLib[IDS[m.type]], own = m.isShaderMaterial; if (!lib && !own) { bad.push(nameOf(m, o) + ': no program of three.js is known for it'); continue; }
      const sh = { shaderID: IDS[m.type], shaderType: m.type, shaderName: m.type, name: m.type, vertexShader: own ? m.vertexShader : lib.vertexShader, fragmentShader: own ? m.fragmentShader : lib.fragmentShader, defines: m.defines, uniforms: own ? m.uniforms : THREE.UniformsUtils.clone(lib.uniforms),
        skinning: !!o.isSkinnedMesh, instancing: !!o.isInstancedMesh, batching: !!o.isBatchedMesh, morphTargets: !!(o.geometry && o.geometry.morphAttributes && o.geometry.morphAttributes.position), map: !!m.map, normalMap: !!m.normalMap };
      on = nameOf(m, o); try { m.onBeforeCompile(sh, window.__enc.renderer); } catch (e) { bad.push(on + ': ' + String(e && e.message).slice(0, 200)); } }
  } finally { on = null; for (const h of Object.keys(was)) P[h] = was[h]; }
  return { paints: paints.size, asks, words: [...all.values()].map(e => e.words), lost: [...all.values()].filter(e => e.n).map(e => ({ words: e.words, how: e.how, found: e.found, on: [...e.on], at: e.at })), sites, bad };
}

/* THE SOURCE'S OWN LIST: every `.replace('words'` of a shader's text, in the chapter as the page runs it and in the faces' engine (src/faces). A place in the chapter is known by its line and column, so it is known whether that very one was asked; the engine is built into one
   long line, and there the words must do */
const LIT = /\.(replace|replaceAll|split)\(\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\$]|\$(?!\{))*`|\/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n])+\/[a-z]*)/g, SHADER = /#include <|gl_(FragColor|Position)|\bvarying\b|\buniform\b|\bvec[234]\b|totalEmissiveRadiance|diffuseColor|outgoingLight|void main|[\w.]+ \*?\+?= /;
export function places(text, name, exact) { const out = []; let line = 1, bol = 0; for (const m of text.matchAll(LIT)) { const at = m.index + 1; for (let i = text.indexOf('\n', bol); i >= 0 && i < at; i = text.indexOf('\n', bol)) { line++; bol = i + 1; }
    let w; try { w = String((0, eval)(m[2])); } catch { continue; } if (!SHADER.test(w) || /^\s*(\/\/|\*|\/\*(?!.*\*\/))/.test(text.slice(bol, at))) continue; out.push({ words: w, name, line, col: at - bol + 1, exact }); } return out; }

/* what the pages of one check saw, judged. `ran`: the chapter's text as the page ran it (with the check's door in it), `raw`: as it was built. => { lost: [a line each], unasked: [a line each], said, meant } */
/* (a chapter that does not play its people by the faces' engine asks none of its mends) */
export function judge(seen, { CH, ran, raw = ran, may } = {}) {
  const MAY = (may || JSON.parse(fs.readFileSync(path.join(HERE, 'words.json'), 'utf8'))).filter(a => !a.ch || a.ch === CH), R = ran.split('\n'), B = raw.split('\n'), lost = new Map(), sites = new Set(), words = new Set(), bad = new Set(), used = new Set(); let paints = 0, asks = 0;
  const dirs = [], D = path.join(ROOT, 'masters'), UP = path.join(D, 'up', CH, 'parts'); if (fs.existsSync(UP)) for (const f of fs.readdirSync(UP)) if (f.endsWith('.js')) dirs.push([`masters/up/${CH}/parts/${f}`, fs.readFileSync(path.join(UP, f), 'utf8').split('\n')]);
  if (fs.existsSync(D)) for (const v of fs.readdirSync(D)) { const a = path.join(D, v, 'assemble.py'); if (fs.existsSync(a) && new RegExp('\\b' + CH + '\\.js\\b|KEY = [\'"]' + CH).test(fs.readFileSync(a, 'utf8'))) for (const s of ['parts', 'pinned']) if (fs.existsSync(path.join(D, v, s))) for (const f of fs.readdirSync(path.join(D, v, s))) if (f.endsWith('.js')) dirs.push([`masters/${v}/${s}/${f}`, fs.readFileSync(path.join(D, v, s, f), 'utf8').split('\n')]); }
  const E = /\bctx\.faces\b/.test(raw) && fs.existsSync(path.join(ROOT, 'src/faces')) ? fs.readdirSync(path.join(ROOT, 'src/faces')).filter(f => f.endsWith('.mjs')).map(f => ['src/faces/' + f, fs.readFileSync(path.join(ROOT, 'src/faces', f), 'utf8')]) : [];
  const fnOf = (n) => { const deep = (l) => /^ */.exec(l)[0].length; let d = deep(R[n - 1]); for (let i = n - 1; i >= 0; i--) { const l = R[i]; if (!l.trim() || (deep(l) >= d && i !== n - 1)) continue; const m = /^\s*(?:export )?(?:async )?function\*? ([\w$]+)|^\s*(?:const|let|var) ([\w$]+) = (?:async )?(?:function|\([^)]*\) =>|[\w$]+ =>)/.exec(l); if (m && deep(l) <= 4) return m[1] || m[2]; d = Math.min(d, Math.max(deep(l), 1)); } return ''; };
  const own = (n) => { const L = R[n - 1]; let at = `${CH}.js:${B[n - 1] === L ? n : n - (R.length - B.length)}`; if (L && L.trim().length > 20) for (const [f, l] of dirs) { const i = l.indexOf(L); if (i >= 0) { at = f + ':' + (i + 1); break; } } const g = fnOf(n); return (g ? g + ', ' : '') + at; };
  const where = (at, w) => { const [n, l] = String(at).split(':'); if (n === CH) return own(+l); for (const v of [w, JSON.stringify(w).slice(1, -1)]) for (let k = v.length; k >= Math.min(16, v.length); k--) for (const [f, t] of E) { const i = t.indexOf(v.slice(0, k)); if (i >= 0) return f + ':' + t.slice(0, i).split('\n').length + (k < v.length ? ', or words like them' : ''); } return n === 'game' ? 'the engine (src/faces, src/main.js)' : at || 'not known where'; };
  for (const s of seen) { paints = Math.max(paints, s.paints); asks = Math.max(asks, s.asks); for (const k in s.sites) sites.add(k); for (const w of s.words) words.add(w); for (const b of s.bad) bad.add(b); for (const e of s.lost) { const k = e.how + '|' + e.words, o = lost.get(k) || lost.set(k, { ...e, found: 0, on: new Set() }).get(k); o.found = Math.max(o.found, e.found); for (const q of e.on) o.on.add(q); } }
  const show = (w) => JSON.stringify(w.length > 90 ? w.slice(0, 87) + '...' : w), out = [], un = []; let meant = 0, n = 0;
  for (const e of lost.values()) { const left = [...e.on].filter(q => { const a = MAY.find(a => a.words === e.words && (a.some ? e.found > 0 : a.on && new RegExp(a.on).test(q))); if (a) used.add(a); return !a; }); meant += left.length < e.on.size; if (left.length) out.push(`${show(e.words)} is looked for and is not there (${where(e.at, e.words)}), for ${left.length} piece${left.length > 1 ? 's' : ''}${e.found ? ' (on ' + e.found + ' it is)' : ''}: ${left.slice(0, 3).join(', ')}${left.length > 3 ? ' ...' : ''}`); }
  for (const b of bad) out.push('a hook that fails: ' + b);
  for (const q of [...places(ran, CH, true), ...E.flatMap(([f, t]) => places(t, f, false))]) { n++; if (q.exact ? sites.has(q.name + ':' + q.line + ':' + q.col) : words.has(q.words)) continue; const f = q.exact ? own(q.line) : q.name + ':' + q.line, a = MAY.find(a => a.in && a.words === q.words && f.startsWith(a.in + ',')); if (a) { used.add(a); meant++; continue; } un.push(`${show(q.words)} is a mend that nothing in this check ever asked for (${f})`); }
  const old = MAY.filter(a => !used.has(a)); return { lost: out, unasked: un, meant, said: `the words of ${paints} paints' own mends: ${words.size} kinds asked ${asks} times from ${n} places${out.length ? '' : ', every one found'}${meant ? ` (${meant} meant: words.json)` : ''}${old.length ? `; words.json names ${old.length} that nothing meets any more: ${old.map(a => show(a.words)).join(', ')}` : ''}` };
}

/* the finale's own page (its closure's door open): every body's near skin asked for and its hooks laid, whoever is in the picture; then the look */
/* (an older chapter may keep no list of its people: then nobody owns a thing by name) */
const ALL = '(typeof people === "undefined" ? [] : people)', OWNER = '(o) => { for (let q = o; q; q = q.parent) { const Q = ' + ALL + '.find(Q => Q.group === q); if (Q) return Q.key; } return ""; }';
export async function seenIn(p) { const go = (js) => p.evaluate(js => window.__labEval(js), js);
  await go('(() => { for (const Q of ' + ALL + ') if (Q.o && Q.o.fullFilm && Q.lv && !Q.lv[0] && typeof fullOn === "function") fullOn(Q); })()'); for (let i = 0; i < 100 && await go(ALL + '.some(Q => Q.ready && Q.o && Q.o.fullFilm && Q.lv && !Q.lv[0])'); i++) await new Promise(r => setTimeout(r, 60));
  return go(`(() => { if (typeof filmLightHook === "function") for (const Q of ${ALL}) if (Q.ready && Q.group) filmLightHook(Q); return (${look})(THREE, [scene], ${OWNER}); })()`); }

/* BY HAND, ANY CHAPTER */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { chromium } = await import('playwright'), { LAUNCH } = await import('../../testlib.mjs'), { feed } = await import('./feed.mjs'), DIST = process.env.ENC_DIST || 'dist', STUB = fs.readFileSync(path.join(HERE, 'glstub.js'), 'utf8'); let refused = 0;
  const b = await chromium.launch({ executablePath: LAUNCH.executablePath, args: ['--no-sandbox', '--disable-gpu', '--disable-gpu-compositing', '--disable-accelerated-2d-canvas', '--disable-software-rasterizer'] });
  for (const CH of process.argv.slice(2)) { const asset = fs.readdirSync(path.join(DIST, 'assets')).find(f => new RegExp('^' + CH + '\\.[0-9a-f]+\\.js$').test(f)); if (!asset) { console.log(CH + ': not in ' + DIST); refused++; continue; } const raw = fs.readFileSync(path.join(DIST, 'assets', asset), 'utf8');
    const F = await feed(DIST, asset, raw + `\n;(() => { const c = window.__CHAPTERS__ && window.__CHAPTERS__['${CH}']; if (c) { const b = c.build; c.build = function (x) { window.__ctx = x; return b.apply(this, arguments); }; } })();`, CH), ctx = await b.newContext({ viewport: { width: 960, height: 540 } }), p = await ctx.newPage(); await ctx.addInitScript(STUB);
    try { await p.goto(F.url + '?ch=' + CH + '&opt=lightWarm:0,preroll:0', { waitUntil: 'commit', timeout: 120000 }); await p.waitForFunction(() => !!window.__enc && !!document.getElementById('startBtn'), null, { timeout: 120000, polling: 60 }); await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
      await p.waitForFunction(() => /cine|play/.test(window.__enc.getState()) && !!window.__ctx, null, { timeout: 240000, polling: 200 }); await new Promise(r => setTimeout(r, 2500));
      const s = await p.evaluate(`(() => { const x = window.__ctx, R = new Set([x.scene, window.__enc.scene, x.handScene].filter(Boolean)); return (${look})(x.THREE, [...R]); })()`), J = judge([s], { CH, ran: raw }); console.log(CH + ': ' + J.said); for (const r of J.lost) { refused++; console.log('  NOT THERE ' + r); } for (const r of J.unasked) if (!/\(src\/faces\//.test(r)) console.log('  not asked here ' + r);
    } catch (e) { refused++; console.log(CH + ': NOT READ: ' + String(e.message).slice(0, 200)); } await ctx.close(); F.close(); }
  await b.close(); process.exit(refused ? 1 : 0);
}
