/* steps.mjs · EVERY FOOTFALL HEARD AS IT IS SEEN, FOR ANYBODY (24 Dec 2026; the finale's rule of R207, c_yfilm.js footFall). feet.mjs says when a foot comes down; this plays one step of the chapter's own sounds there: never the same twice running and in no order, a little uneven, softer where somebody only sets a foot right,
   as loud as the picture has them near and on their side of it. One at a time: a step begun ends the one before it, and of two at the same instant the nearer is heard. A chapter gives:
     steps: { sounds: { road: ['a step', 'another'], tile: [...] }, on: (s) => 'road', vol: 0.4 or { road: 0.4 }, pitch: 1 or { ryan: 0.86 }, play: false }
   `on` is handed { who, side, share, at: [x, y, z], speed, take } and names the floor (null: not heard); `play`: true to be heard in play as well as in films. No sound is made here and none is shared: a chapter's steps are its own files */
export function stepsKit(THREE, ENG) {
  const V = { s: null, at: -1e9, vol: 0, who: null, n: 0, i: {} }, v = new THREE.Vector3(), c01 = (x) => Math.max(0, Math.min(1, x));
  return { fall(X, s, o) {
    if (!ENG.snd || (!ENG.film() && !o.play)) return; const floor = o.on ? o.on(s) : Object.keys(o.sounds)[0], set = floor && o.sounds[floor]; if (!set || !set.length) return;
    const cam = ENG.camera, E = cam.matrixWorld.elements, f = Math.tan(cam.fov * Math.PI / 360), size = 1.7 / (2 * f * Math.max(0.5, Math.hypot(E[12] - s.at[0], E[13] - s.at[1] - 0.9, E[14] - s.at[2]))), odd = (m) => { const q = Math.sin((V.n + 1) * m + s.at[0] * 7.13) * 43758.5453; return q - Math.floor(q); };
    const of = (q, k, d) => q == null ? d : typeof q === 'number' ? q : q[k] == null ? d : q[k], vol = of(o.vol, floor, 0.4) * Math.max(0.22, Math.pow(c01(size / 0.85), 0.45)) * s.share * (0.8 + 0.3 * odd(12.9898)), now = performance.now(); if (now - V.at < 70 && V.who !== s.who && V.vol >= vol) return;
    v.set(s.at[0], s.at[1] + 0.5, s.at[2]).applyMatrix4(cam.matrixWorldInverse); const pan = Math.max(-1, Math.min(1, v.x / (f * cam.aspect * Math.max(0.5, Math.abs(v.z))))) * 0.4;
    if (V.s && V.s.__g && now - V.at < 360) V.s.__g.gain.setTargetAtTime(0, V.s.context.currentTime, 0.012);
    const was = V.i[floor] || 0, i = set.length < 2 ? 0 : (was + 1 + Math.floor(odd(39.4251) * (set.length - 1))) % set.length; V.i[floor] = i; V.s = ENG.snd(set[i], vol, of(o.pitch, s.who, 1) * (0.96 + 0.08 * odd(78.233)), pan); V.n++; V.at = now; V.vol = vol; V.who = s.who;
  } };
}
