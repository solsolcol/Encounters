# people1.py: the one mend both chapter 1 and chapter 2 of episode 4 want in their people's own code: (old, new) pairs
EASE = "    const ease = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));\n"
PAIRS = [
 (EASE, EASE + """    /* (v35.0) GONE OVER TO, NOT JUMPED AT. `ease` sets off at its greatest pace, a tenth of the way in its first picture: as each line began and ended the speaker's
       head was thrown 2 to 3 cm and his hands 5 or 6, and whoever was asked to turn went round at 290 degrees a second from the first picture. A weight goes on a
       spring that never passes its mark, from the pace it had; a turn gathers its pace and is never faster than 180 degrees a second */
    const glideW = (P, k, to, rate, dt) => { const G = P.glW || (P.glW = {}), g = G[k] || (G[k] = { v: 0, x: null }); if (g.x !== P[k]) g.v = 0; if (!(dt > 0)) return (g.x = P[k]);
      const w = 2 * rate, e = Math.exp(-w * dt), d = P[k] - to, q = (g.v + w * d) * dt; g.v = (g.v - w * q) * e; return (g.x = to + (d + q) * e); };
    const turnGlide = (P, dt) => { if (P.turnTo == null) { P.turnV = 0; return; }
      const d = angTo(P.group.rotation.y, P.turnTo); P.turnV = (P.turnV || 0) + (Math.max(-3.14, Math.min(3.14, d * 3.2)) - (P.turnV || 0)) * (1 - Math.exp(-dt * 9));
      const s = P.turnV * dt; P.group.rotation.y += s * d > 0 && Math.abs(s) > Math.abs(d) ? d : s; if (Math.abs(d) < 0.01 && Math.abs(P.turnV) < 0.1) { P.turnTo = null; P.turnV = 0; } };
"""),
 ("        if (P.turnTo != null) { const d = angTo(P.group.rotation.y, P.turnTo); P.group.rotation.y += d * Math.min(1, wdt * 3.5); if (Math.abs(d) < 0.01) P.turnTo = null; }\n", "        turnGlide(P, wdt);\n"),
 ("P.sitW = ease(P.sitW, P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);", "P.sitW = glideW(P, 'sitW', P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);"),
 ("P.walkW = ease(P.walkW, (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);", "P.walkW = glideW(P, 'walkW', (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);"),
 ("P.talkW = ease(P.talkW, now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);", "P.talkW = glideW(P, 'talkW', now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);"),
 ("P.oneW = ease(P.oneW, 0, 3.0, wdt);", "P.oneW = glideW(P, 'oneW', 0, 3.0, wdt);"),
 ("P.oneW = ease(P.oneW, 1, 4.0, wdt);", "P.oneW = glideW(P, 'oneW', 1, 4.0, wdt);"),
 ("P.lookW += (want - P.lookW) * (1 - Math.exp(-wdt * 2.4));", "P.lookW = glideW(P, 'lookW', want, 2.4, wdt);"),
]
