"""edit45.py: ending C: their faces stay up until "Eyes down.", and go down one after another; the boy's does not"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
i=Y.s.index("      /* (their faces go up with the words, each on their own; and come down one after another once he has said \"Stop.\""); j=Y.s.index("      return stubFilm('endC', keys, rest.looks,",i)
Y.s=Y.s[:i]+"""      /* THE FACES GO OUT (28 Dec 2026, MAIN's direction after five strangers: "from above, held: all the pale faces turned up to us; and one after another they go out, until only hair is left; and one stays: the boy's"). Each goes up with the words, on their own moment, and stays up through "Enough. Stop."; "Eyes down." is said 3.25 s into his line: Auntie Lily first, who only wanted her boy
         to stop, Jason last, a fifth of a second apart; their chins down to the ground a pace before them, and so they go home. `DOWNC` */
      const DOWNC = ['lily', 'desmond', 'mala', 'ravi', 'rose', 'benny', 'meiling', 'jason'], downC = (n) => T.zv54C3 + 3.48 + 0.19 * DOWNC.indexOf(n);
      const cEight = (t) => others.forEach((n) => { const P1 = cast[n]; journeyF(P1, CWAYS[n], t); if (!P1 || !P1.group) return; const td = downC(n), up = smo(c01((t - tipAt[n]) / 1.1)) * (1 - smo(c01((t - td) / 0.5))), dn = smo(c01((t - td) / 0.55)) * (1 - 0.6 * smo(c01((t - td - 3.2) / 1.8))), p = P1.group.position, ry = P1.group.rotation.y;
        lookMix(P1, [[crownPt(), up], [[p.x + Math.sin(ry) * 1.5, 0.05, p.z + Math.cos(ry) * 1.5], dn]], 0.9); });
"""+Y.s[j:]
Y.done()
