import fs from 'node:fs';
const cut = (f) => { const s = fs.readFileSync(f, 'utf8'), i = s.indexOf("      const R = ROOM, K = 0.004,"), j = s.indexOf("\n    }\n", i); return s.slice(i, j); };
const src = fs.readFileSync('final/e4c5.js', 'utf8'); const rm = /function rng\([^)]*\) \{[^\n]*\n/.exec(src);
const run = (code) => { const pics = []; const env = `const ROOM = { x0: -2.0, x1: 2.0, z0: 237.5, z1: 242.5, ceil: 2.80, cx: 0, cz: 240.0 };\n${rm ? rm[0] : ''}\nconst canvas = (w, h) => [{ w, h }, { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: (I) => pics.push(I.data) }], tex = (x) => x, done = (a, b) => b, mats = [], owned = [], world = { add() {} };
  class G { setAttribute() {} setIndex() {} } const THREE = { MeshBasicMaterial: class {}, BufferGeometry: G, Float32BufferAttribute: class {}, Mesh: class {}, DoubleSide: 2, AdditiveBlending: 2, NormalBlending: 1 };\n`;
  const t0 = performance.now(); new Function('pics', 'performance', env + code)(pics, performance); return [pics, performance.now() - t0]; };
const cpu = (f) => { const t = process.cpuUsage(); f(); const u = process.cpuUsage(t); return ((u.user + u.system) / 1000).toFixed(0); };
const A = cut('work/e4c5.beforefast.js'), B = cut('final/e4c5.js'), W = process.argv[2];
if (W) { console.log(W, 'first run of a fresh program, ms of processor:', cpu(() => run(W === 'before' ? A : B))); process.exit(0); }
const [a, ta] = run(cut('work/e4c5.beforefast.js')), [b, tb] = run(cut('final/e4c5.js')); run(cut('final/e4c5.js')); const [, tc] = run(cut('final/e4c5.js'));
console.log('sheets', a.length, b.length, 'ms before', ta.toFixed(1), 'after', tb.toFixed(1), tc.toFixed(1));
a.forEach((p, i) => { let d = 0, m = 0; for (let n = 0; n < p.length; n++) if (p[n] !== b[i][n]) { d++; m = Math.max(m, Math.abs(p[n] - b[i][n])); } console.log(i, p.length / 4, 'dots', d, 'differ, at most', m); });
