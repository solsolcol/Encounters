# the machine's own program: the films' lane on the first machine (FARM_CARD=card1), who waits longest first, no more than two motion checks in the lean browser at once beside the lanes
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(a, b, k=1):
    global n
    p = R / 'tools/farm/card.py'; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (s.count(a), a[:110]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
rep("""LANES, FREE, BROWSERS = int(os.environ.get('FARM_LANES') or 10), 3.0, 7      #""", """CARD = os.environ.get('FARM_CARD') or 'card'      # (the folder its asks lie in: card, the second machine; card1, THE FILMS' LANE ON THE FIRST: three jobs at once at the most, in its places four to six, nothing new while a build is being made or checked, no build's suite)
LANES, FREE, BROWSERS = int(os.environ.get('FARM_LANES') or (3 if CARD == 'card1' else 10)), 3.0, 7      #""")
rep("""   card.py feed                    stands by: every three seconds it looks whether a push has laid an ask in tools/farm/card/ (farm.py ask ... --on card2) and queues it; and it is the lanes: a job begins where the machine has cores free (FREE below), ten at once at the most,
                                   the short asks first, never while a release is being built. One of these a machine: bash -c '. /root/env.sh; setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 &'""",
    """   card.py feed                    stands by: every three seconds it looks whether a push has laid an ask in its folder (tools/farm/card/; on the first machine tools/farm/card1/, FARM_CARD=card1) and queues it; and it is the lanes: a job begins where the machine has cores free (FREE below), ten at once at the most
                                   (/root/farm/lanes), the finale's before the older chapters', within that who waits longest, never while a release is being built. One of these a machine: bash -c '. /root/env.sh; setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 &'""")
rep("""    for n in a['take']: (JOBS / f'{k:.1f}{1 if len(a["take"]) <= 6 else 2}_{id_}_{n:02d}').write_text('')      # (within a rank a short ask goes before a long one)
""", """    for i, n in enumerate(a['take']): (JOBS / f'{k:.1f}{int(time.time()) - 1798000000 + 20 * i:08d}_{id_}_{n:02d}').write_text('')      # (within a rank who waits longest goes first; each further job of one ask counts as asked twenty seconds later, or one list of sixty would stand before everybody's one)
""")
rep("""(JOBS / f'1.01_{d.name}_{i:02d}').write_text('')""", """(JOBS / f'1.000000000_{d.name}_{i:02d}').write_text('')""")
rep("""(JOBS / f'1.01_{A[1]}_{int(n):02d}').write_text('')""", """(JOBS / f'1.000000000_{A[1]}_{int(n):02d}').write_text('')""")
rep("""            k, id_, i = at.split('_'); lt = light(id_, i); W = [r for r in run if not r[3]]; new =""", """            k, id_, i = at.split('_'); lt = light(id_, i); W = [r for r in run if not r[3]]
            if lt and named(id_, i).startswith('motion check') and sum(r[3] == 2 for r in run) >= 2: continue      # (each has four of those lean browsers at work, and they wear the sandbox's kernel as the others do: 13 of them 3.6 cores of it, 25 Dec 2026)
            new =""")
rep("""start_new_session=True), time.time(), slow(id_, i), lt))""", """start_new_session=True), time.time(), slow(id_, i), 2 if lt and named(id_, i).startswith('motion check') else lt))""")
rep("""light(*c[c.index('job') + 1:][:2]))] if 'job'""", """(2 if named(*c[c.index('job') + 1:][:2]).startswith('motion check') else 1) if light(*c[c.index('job') + 1:][:2]) else 0)] if 'job'""")
rep("""exec python3 -I {here} job {id_} {int(i)}'""", """{"export ENC_SEAT_FROM=4; " if CARD == "card1" else ""}exec python3 -I {here} job {id_} {int(i)}'""")
rep("""                for id_ in fetch(h, 'tools/farm/card'): queue(id_)
""", """                for id_ in fetch(h, 'tools/farm/' + CARD): queue(id_)
""")
rep("""                if b and last_b and b != last_b: suite(h, b)
""", """                if b and last_b and b != last_b and CARD == 'card': suite(h, b)
""")
rep("""    print(f'THE SECOND MACHINE: {u + k:.1f}""", """    print(f'{"THE FIRST MACHINE, its films lane" if (F / "card1").exists() else "THE SECOND MACHINE"}: {u + k:.1f}""")
rep("""    p.write_text(str(os.getpid())); JOBS.mkdir(exist_ok=True);""", """    p.write_text(str(os.getpid())); JOBS.mkdir(parents=True, exist_ok=True); (F / 'card1').touch() if CARD == 'card1' else (F / 'card1').unlink(missing_ok=True);""")
print(n, 'edits')
