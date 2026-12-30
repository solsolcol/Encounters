/* loadbar.mjs · THE LOADING NUMBER GOES BY TIME, NOT BY HOW MANY THINGS (30 Dec 2026, Chad's R372: "the loading timer or progress bar seems very inaccurate now, it runs fast and then stays at 99% for a very long time in every chapter"). It had counted files: the last of them in, it said 99, and all that the chapter is then made ready with (its pictures sent to the chip, its programs, every light, every coming shot drawn
   once) went on for a third of the whole wait behind that 99. Now the wait is told in its own steps, each worth the time it really takes: as long as it took on this very device the last time this chapter was loaded; for a chapter this device has not loaded yet, in the shares the last one took; on a new device, in the shares measured on a slow phone's speed. Between two steps it moves on by the clock, ever more slowly as the
   step runs over its time, and never past the step's own end: it says 99 only at the very end */
const KEY = 'mz.encounters.loadtimes', DEF = { T: 11000, P: [0.55, 0.64, 0.74, 0.78, 0.9, 1] };      // (the ends of: the files in, the pictures sent, the programs made, Spirit Vision's, the light states, everything drawn once)
export function loadBar({ now = () => performance.now(), store = null } = {}) {
  const box = () => { try { return store || localStorage; } catch { return null; } }, read = () => { try { return JSON.parse(box().getItem(KEY) || '{}') || {}; } catch { return {}; } }, sane = (q) => q && q.T > 300 && Array.isArray(q.P) && q.P.length === DEF.P.length && q.P.every((v, i) => v >= 0 && v <= 1.0001 && (!i || v >= q.P[i - 1])) ? q : null;
  let on = false, key = '', t0 = 0, at = [], plan = DEF, shown = 0, got = 0;
  return {
    begin(k) { if (on && k === key) return; const J = read(); on = true; key = k; t0 = now(); at = []; shown = got = 0; plan = sane(J[k]) || (sane(J.last) ? { T: J.last.T, P: J.last.P } : DEF); },
    got(f) { if (on && !at.length) got = Math.max(got, Math.min(1, f || 0)); },
    /* the n-th step is over (0: the files are in). Told again after a second round of making ready: the later time counts */
    step(n) { if (!on) return; const t = now() - t0; for (let i = at.length; i <= n; i++) at[i] = t; at.length = Math.max(at.length, n + 1); },
    value() { if (!on) return 0; const t = now() - t0, i = at.length; if (i >= plan.P.length) return 0.99; const a = i ? plan.P[i - 1] : 0, b = plan.P[i], due = Math.max(120, (b - a) * plan.T), x = (t - (i ? at[i - 1] : 0)) / due; let k = 1 - Math.exp(-1.7 * x); if (!i) k = 0.45 * got * Math.min(1, 0.25 + x) + 0.55 * k;
      shown = Math.max(shown, Math.min(0.99, a + (b - a) * Math.min(0.985, k))); return shown; },
    end() { if (!on) return; on = false; const T = now() - t0; if (T < 300 || !at.length) return; const P = DEF.P.map((_, i) => +Math.min(1, (i < at.length && i < DEF.P.length - 1 ? at[i] : T) / T).toFixed(3)); for (let i = 1; i < P.length; i++) P[i] = Math.max(P[i], P[i - 1]); try { const J = read(), was = sane(J[key]), q = { T: Math.round(was ? was.T * 0.4 + T * 0.6 : T), P }; J[key] = q; J.last = q; box().setItem(KEY, JSON.stringify(J)); } catch { /* it is told by the measured shares next time as well */ } },
    get plan() { return plan; }, get on() { return on; }, get at() { return at.slice(); }
  };
}
