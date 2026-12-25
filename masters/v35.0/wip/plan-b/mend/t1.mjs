const rng = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const N = 302000, D = new Uint32Array(N);
const T = (n, f) => { const a = []; for (let i = 0; i < 6; i++) { const t = performance.now(); f(); a.push((performance.now() - t).toFixed(1)); } console.log(n, a.join(' ')); };
T('r alone', () => { const r = rng(5); let q = 0; for (let i = 0; i < N; i++) q += r(); D[0] = q; });
T('Math.imul r', () => { let s = 5, q = 0; for (let i = 0; i < N; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; q += s; } D[0] = q; });
T('round and write', () => { let q = 0.3; for (let i = 0; i < N; i++) { const k = Math.round((i % 256) * 0.6 + q - 0.5); D[i] = (0x283a4a | ((k < 0 ? 0 : k > 255 ? 255 : k) << 24)) >>> 0; } });
T('|0 and write', () => { let q = 0.3; for (let i = 0; i < N; i++) { const k = ((i % 256) * 0.6 + q) | 0; D[i] = 0x283a4a | ((k > 255 ? 255 : k) << 24); } });
