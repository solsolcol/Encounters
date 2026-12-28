# THREE PLACES AND NOBODY CHOOSES (MAIN, 25 Dec 2026, 02:26): every edit on a string that stands there once
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:110]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'
# ---- the machines
rep(F, """T0 = time.time(); CARD2 = pathlib.Path('/tmp/enc-farm/card2.json')      # ({"session": "<its id>"}, laid there while the second machine is on and taken away before it is stopped, never in the repository; "held": "<why, until when>" beside it: nothing is sent there meanwhile)""",
       """T0 = time.time(); CARD2 = pathlib.Path('/tmp/enc-farm/card2.json')      # ({"session": "<its id>"}, laid there while the second machine is on and taken away before it is stopped, never in the repository; "held": "<why, until when>" beside it: nothing is sent there meanwhile)
CARDS = {'card2': CARD2, 'card1': CARD2.with_name('card1.json')}; ROOMS = {'github': 'ask', 'card2': 'card', 'card1': 'card1'}      # (card1: the lane for films and exact pictures on the first machine, behind every build; the folders their asks are laid in)
def session(at): return json.loads(CARDS[at].read_text())['session'] if CARDS[at].exists() else '(the machine is off)'
FILM = re.compile(r'(?<!--check )(?:(?<=^)|(?<=[\\s=;&|(]))(?:tools/gpu|farm-with)/(?:rec|recany|hsame)\\.mjs\\b')      # (what makes a moving film, or holds pictures against one another to the last digit: it needs the card. Stills are drawn on GitHub, whose files come home by themselves)
PLAIN = ('faces on the lines', 'every chapter', 'chapter', 'inventory ', 'net ')      # (no browser: held by the cores alone, on the second machine they pass its lanes)""")
# ---- where an ask goes
a = """    held = json.loads(CARD2.read_text()).get('held') if CARD2.exists() else ''
    if held: o.get('on') == 'card2' and say(f'the second rented machine takes no check now ({held}): this goes to GitHub'); return 'github'
    if o.get('on') in ('github', 'card2') or not CARD2.exists():
        if o.get('on') == 'card2' and not CARD2.exists(): sys.exit('the second rented machine is not on (no /tmp/enc-farm/card2.json): ask without --on')
        return o.get('on') or 'github'
    if 'at' not in o:
        g, c = when(rank(jobs, o)); n = sum(secs_of(j[0], 1) * 1.3 for j in jobs) / 6; m = sum(secs_of(j[0], 0) + 35 for j in jobs) / 20; o['at'] = 'card2' if c + n < g + m else 'github'; say(f'about {(c + n) / 60:.0f} minutes on the second rented machine, {(g + m) / 60:.0f} on GitHub: it goes to the {"rented one" if o["at"] == "card2" else "GitHub ones"} (--on github | card2 to have it otherwise)')
    return o['at']
"""
rep(F, a, """    is_on = {k: json.loads(p.read_text()) for k, p in CARDS.items() if p.exists()}; takes = {k for k, d in is_on.items() if not d.get('held')}; w = o.get('on')
    if w in CARDS:
        if w not in is_on: sys.exit(f'{w} is not on (no {CARDS[w]}): ask without --on')
        if w not in takes: say(f'{w} takes nothing now ({is_on[w]["held"]}): this goes to GitHub'); return 'github'
    if w: return w
    if 'at' not in o:
        if any(FILM.search(str(r)) for _, r, _ in jobs):
            o['at'] = next((k for k in ('card1', 'card2') if k in takes), 'github'); o['at'] != 'github' and say(f'a moving film, or pictures held to the last digit: it needs the card, and goes to the {"first" if o["at"] == "card1" else "second"} rented machine\\'s lane'); return o['at']
        o['at'] = 'github'
        if 'card2' in takes:
            if jobs and all(j[0] in CARD for j in jobs): o['at'] = 'card2'; say('it needs the card: the second rented machine'); return o['at']
            here, there, full = weigh(jobs, rank(jobs, o))
            if full and there < here: o['at'] = 'card2'
            say(f'GitHub\\'s machines are {"all at work" if full else "not all at work"}: ' + (f'about {here / 60:.0f} minutes there, {there / 60:.0f} on the second rented one: it goes to the {"rented one" if o["at"] == "card2" else "GitHub ones"}' if full else 'it goes there') + ' (--on github | card2 to have it otherwise)')
    return o['at']

def weigh(jobs, k, before=0):
    \"\"\"(until it is answered on GitHub, until it is answered on the second machine: seconds; whether GitHub's twenty are all at work). An ask is answered when its longest job is, or when a machine's share of all of it is done, whichever is later. `before`: machine-seconds of asks that stand before it in the line at home\"\"\"
    g, c = when(k); a = [secs_of(j[0], 0) + 35 for j in jobs]; b = [secs_of(j[0], 1) * 1.3 for j in jobs]; plain = all(j[0].startswith(PLAIN) for j in jobs)
    try: W = [j for j in waiting(20) if not j['gone'] and not j['held']]; full = sum(j['on'] for j in W) + (len(jobs) if len(jobs) < 4 else 4) > 20 or any(not j['on'] for j in W)
    except RuntimeError: full = True
    return g + before / 20 + max(max(a, default=0), sum(a) / 20), (0 if plain else c) + max(max(b, default=0), sum(b) / 6), full
""")
rep(F, """def place(o, jobs=()):
    \"\"\"where an ask goes: where it was told to, or where it will be answered first (MAIN, 24 Dec 2026: the second machine first, what it cannot carry to GitHub; it begins a job only where it has a core and a browser's place free, by its own clocks: card.py)\"\"\"
""", """def place(o, jobs=()):
    \"\"\"where an ask goes, and NOBODY CHOOSES (MAIN, 25 Dec 2026): what makes a moving film or holds pictures to the last digit to the first machine's own lane, three places at the most and every build before it; the five tests that need a card to the second; EVERYTHING ELSE TO GITHUB, and to the second machine only while GitHub's twenty are all at work and it would answer sooner. (A browser's test takes three to six times as long in that machine's crowd: `text` 26 s on GitHub and 181 there, a walk 105 and 336)\"\"\"
""")
# ---- the seconds, as they were measured in the night of 24 Dec 2026 on both
rep(F, """T = {'fixture': (4700, 900), 'hud': (1000, 400), 'hud motion': (1500, 480), 'leak': (900, 330), 'step': (400, 105), 'cine': (500, 150), 'resume': (340, 90), 'inv': (300, 90), 'restart': (260, 90), 'menu': (190, 60), 'sound': (200, 110), 'motion check': (100, 60), 'every chapter': (60, 40), 'text': (30, 20)}""",
       """T = {'fixture': (4700, 1140), 'hud': (1000, 500), 'hud motion': (1500, 720), 'hud phone': (2400, 3200), 'hud realpage': (1000, 1080), 'hud rewrite': (900, 830), 'hud windows': (900, 540), 'hud bars': (600, 500), 'hud planted': (600, 550), 'hud states': (1500, 900), 'leak': (900, 540), 'step': (400, 170), 'cine': (500, 600), 'resume': (320, 300), 'inv': (230, 280), 'restart': (200, 260), 'menu': (190, 250), 'final': (170, 250), 'pile': (170, 250), 'title': (150, 220), 'tick': (200, 260), 'ghost': (50, 510), 'hosted': (70, 300), 'perf': (130, 300), 'sound': (190, 510), 'motion check': (110, 145), 'every chapter': (30, 38), 'faces on the lines': (15, 20), 'text': (26, 180)}      # (measured, two hours of the night of 24 Dec 2026, on the second machine in its crowd)""")
rep(F, """    return T.get(n, (240, 45) if n.startswith('walk') else (45 * n.count(' '),) * 2 if n.startswith('inventory') else (260, 120))[1 if on2 else 0]""",
       """    return T.get(n, (105, 330) if n.startswith('walk') else (45 * n.count(' '),) * 2 if n.startswith('inventory') else (75 * n.count(' '),) * 2 if n.startswith('net ') else (110, 145) if n.startswith('motion') else (260, 300))[1 if on2 else 0]""")
# ---- the line at home looks at the second machine by the same measure
rep(F, """                looked = time.time(); g, c = when(k); A = sum(int(q.split('-')[3]) for q in L[:L.index(me.name)]) if me.name in L else 0; there = c + sum(secs_of(j[0], 1) * 1.3 for j in jobs) / 6; here = g + (A * 155 + sum(secs_of(j[0], 0) + 35 for j in jobs)) / 20
                if there < here: say(""", """                looked = time.time(); A = sum(int(q.split('-')[3]) for q in L[:L.index(me.name)]) if me.name in L else 0; here, there, full = weigh(jobs, k, A * 185)
                if full and there < here: say(""")
# ---- (the engine's test asks by itself where it would go)
rep(F, """and not o.get('quiet') and place(o) == 'github':""", """and not o.get('quiet') and not (CARD2.exists() and not json.loads(CARD2.read_text()).get('held')):""")
# ---- the ask itself
rep(F, """    ASK = R / ('tools/farm/card' if place(o, jobs) == 'card2' else 'tools/farm/ask'); on2 = ASK.name == 'card'
""", """    at = place(o, jobs); ASK = R / 'tools/farm' / ROOMS[at]; on2 = at != 'github'
""")
rep(F, """at='card2' if on2 else 'github', rank=o['rk']""", """at=at, rank=o['rk']""")
rep(F, """say(f'ASKED {id_}: {len(jobs)} jobs on {c[:8]}{" · ON THE SECOND RENTED MACHINE" if on2 else ""}')""", """say(f'ASKED {id_}: {len(jobs)} jobs on {c[:8]}{" · ON THE SECOND RENTED MACHINE" if at == "card2" else " · ON THE FIRST RENTED MACHINE, in the films' own lane" if on2 else ""}')""")
rep(F, """session_id {json.loads(CARD2.read_text())["session"]}, timeout_s 55, command: python3 -I /root/farm/card.py show {id_}\\n""", """session_id {session(at)}, timeout_s 55, command: python3 -I /root/farm/card.py show {id_}\\n""")
rep(F, """    if x['at'] == 'card2': say(f'its words: mcp__Higgsfield__gpu_rental_exec, session_id {json.loads(CARD2.read_text())["session"] if CARD2.exists() else "(the machine is off)"}, timeout_s 55, command: python3 -I /root/farm/card.py show {a}'); sys.exit(3)""",
       """    if x['at'] in CARDS: say(f'its words: mcp__Higgsfield__gpu_rental_exec, session_id {session(x["at"])}, timeout_s 55, command: python3 -I /root/farm/card.py show {a}'); sys.exit(3)""")
# ---- one glance, and the switch
rep(F, """    else: say('THE SECOND MACHINE: off')
""", """    else: say('THE SECOND MACHINE: off')
    if CARDS['card1'].exists(): d = json.loads(CARDS['card1'].read_text()); say(f'THE FIRST MACHINE\\'S LANE FOR FILMS (three places, every build before it)' + (f': HELD: {d["held"]}' if d.get('held') else '') + f'. Its own words: session_id {d["session"]}, command: python3 -I /root/farm/card.py now')
""")
rep(F, """    elif do == 'card2':      # (card2 on""", """    elif do == 'card1':      # (card1 on <session id> | held "<why>" | off: the films' lane on the first machine)
        p = CARDS['card1']; d = json.loads(p.read_text()) if p.exists() else {}
        if rest[0] == 'on': p.write_text(json.dumps({'session': rest[1] if len(rest) > 1 else d['session']}))
        elif rest[0] == 'held': p.write_text(json.dumps(dict(d, held=rest[1])))
        else: p.unlink(missing_ok=True)
        say(p.read_text() if p.exists() else 'off')
    elif do == 'card2':      # (card2 on""")
rep(F, """            --on card2 | github           where: the second rented machine (with the card: tools/farm/card.py), or GitHub's. Unsaid: where it will be answered first. THE RENTED ONE'S WORDS ARE READ THERE, the ask says how; exit 3: asked, not answered here""",
       """            --on github | card2 | card1   NOT NEEDED, it is known from the command: a moving film or pictures held to the last digit (tools/gpu/rec.mjs, recany.mjs, hsame.mjs) go to the films' lane on the first rented machine (a script of your own that films: --on card1), everything else to GitHub, and to the second rented machine while GitHub's twenty are all at work and it would answer sooner. A RENTED ONE'S WORDS ARE READ THERE, the ask says how; exit 3: asked, not answered here""")
rep(F, """  python3 -I tools/farm/farm.py card2 on [<session>] | held "<why>" | off      the second machine takes asks and every build's own suite, or none""", """  python3 -I tools/farm/farm.py card2 on [<session>] | held "<why>" | off      the second machine takes asks and every build's own suite, or none      (card1 ...: the films' lane on the first)""")
print(n, 'edits')
