# s9 (25 Dec 2026): ending A's held walk let go and taken again. The standing check steps it only held; stepped as a player holds it (FILMS.endAtap, tools/filmcheck/films/e5c4.js) his eyes jumped by 121 to 180 degrees a second in one frame at every letting go and every taking hold, and Ryan's hands and foot by 55 to 108 mm.
# (what it costs him, when each sound is asked for and the red edge stay on the numbers they were on, up and pull: only what the picture does goes by the soft ones)
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
F='c_yfilm.js'
rep(F, "turn: 0.22, start: 0.06, lag: 0.22, fill: 10,", "turn: 0.22, start: 0.06, lag: 0.13, soft: 0.1, eyes: 0.22, fill: 10,")
rep(F, "upSaid: false, laughed: false, hairOff: 0, done: false, ft: 0, T: null }); }\n", "upSaid: false, laughed: false, hairOff: 0, done: false, ft: 0, T: null, soft: {}, eyeUp: 0, eyePull: 0 }); }\n")
rep(F, "      h += angTo(h, hT) * 0.42 * WLK.pull; p = lp(p, 0.05, WLK.up);\n", "      h += angTo(h, hT) * 0.42 * WLK.eyePull; p = lp(p, 0.05, WLK.eyeUp);\n")
rep(F, "    /* THE HOLD'S FRAME (the event calls it every frame it runs: wall time) */\n", """    /* LET GO AND TAKEN AGAIN (v35.0). His eyes, his step and Ryan's each went for where they were wanted at full speed from the first frame: 121 to 180 degrees a second in one frame, each time a player let go
       of the hold or took it again. They set off and arrive as a head and a body do: three small lags one behind another, of `lag` seconds each; and when the hold is over, what is left of them runs out by
       itself, `x` lags later (a pure function of the film's clock again) */
    function wkSoft(k, to, dt, lag) { const a = WLK.soft[k] || (WLK.soft[k] = [0, 0, 0]), q = 1 - Math.exp(-dt / lag); a[0] += (to - a[0]) * q; a[1] += (a[0] - a[1]) * q; a[2] += (a[1] - a[2]) * q; return a[2]; }
    const wkLeft = (a, x) => (a[2] + a[1] * x + a[0] * x * x / 2) * Math.exp(-x);
    /* THE HOLD'S FRAME (the event calls it every frame it runs: wall time) */
""")
rep(F, "WLK.at += (WLK.pos - WLK.at) * (1 - Math.exp(-dt / WLKP.lag)); const s2", "WLK.at = wkSoft('at', WLK.pos, dt, WLKP.lag); const s2")
rep(F, "      WLK.eMove += ((go > 0.15 * dt ? 1 : 0) - WLK.eMove) * Math.min(1, dt / 0.25); WLK.rMove += ((rGo > 0.15 * dt ? 1 : 0) - WLK.rMove) * Math.min(1, dt / 0.25);\n",
       "      /* (a walk is worn as much as they go: whole from 0.6 m a second) */\n      const e1 = Math.max(dt, 1e-3) * 0.6; WLK.eMove = wkSoft('e', smo(c01(go / e1)), dt, WLKP.soft); WLK.rMove = wkSoft('r', smo(c01(rGo / e1)), dt, WLKP.soft);\n")
rep(F, "      WLK.pull = upTo ? Math.min(1, WLK.pull + dt / 2.6) : Math.max(0, WLK.pull - dt / 0.6);\n", "      WLK.pull = upTo ? Math.min(1, WLK.pull + dt / 2.6) : Math.max(0, WLK.pull - dt / 0.6);\n      WLK.eyeUp = wkSoft('up', upTo, dt, WLKP.eyes); WLK.eyePull = wkSoft('pull', WLK.pull, dt, WLKP.eyes);\n")
rep(F, "    function wkAfter(u) { const O = WLK.over; if (!O) return; const e = Math.exp(-u / WLKP.lag); WLK.at = 1 - (1 - O.at) * e; WLK.rMove = O.r * e; WLK.eMove = O.e * e; }\n",
       "    function wkAfter(u) { const O = WLK.over; if (!O) return; WLK.at = 1 - wkLeft(O.at, u / WLKP.lag); WLK.rMove = wkLeft(O.r, u / WLKP.soft); WLK.eMove = wkLeft(O.e, u / WLKP.soft); WLK.eyeUp = wkLeft(O.up, u / WLKP.eyes); WLK.eyePull = wkLeft(O.pull, u / WLKP.eyes); }\n")
rep(F, "    function walkADone() { WLK.pos = 1; if (WLK.at < 0.9) WLK.at = 1; WLK.over = { at: WLK.at, r: WLK.rMove, e: WLK.eMove }; WLK.up = 0;",
       "    function walkADone() { const S = (k) => (WLK.soft[k] || [0, 0, 0]).slice(), far = WLK.at < 0.9; WLK.pos = 1; if (far) WLK.at = 1; WLK.over = { at: far ? [0, 0, 0] : S('at').map(a => 1 - a), r: S('r'), e: S('e'), up: S('up'), pull: S('pull') }; WLK.up = 0;")
