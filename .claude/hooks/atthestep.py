#!/usr/bin/env python3
"""atthestep.py · THE FEW RULES THAT MATTER TO A STEP, PUT BEFORE ME AT THAT STEP (a PostToolUse hook on Bash, Edit and Write; 1 Jan 2027, Chad's R417: "Your rules dont even work, you dont even remember them"). CLAUDE.md is read when a day begins and has faded by the time it is needed. Here each kind of work is known by what the step touches, and his own words for it come back at once; each at most once in forty minutes. It says nothing to him and stops nothing: the locks are beside it (nowait.py, telling.py)."""
import sys, json, re, os, time
try: J = json.load(sys.stdin)
except Exception: sys.exit(0)
I = J.get('tool_input') or {}; T = ' '.join(str(I.get(k) or '') for k in ('command', 'file_path', 'new_string', 'content'))[:60000]; MAKES = J.get('tool_name') in ('Edit', 'Write') or bool(re.search(r"\.write\(|sed -i|'w'|> ?[\w/.-]+\.(?:js|py|json|md)", T))
RULES = [
 ('words', r'voicelines\.js|src/strings\.js|docs/telling', 'WORDS. A new line is written from the person\'s story, never to fill a gap: the whole telling laid out first (docs/telling), from the last words of the chapter before (R414 to R416). As that person would really say it: no coined saying, no mirrored pair, no neat closing zinger (v30.0 R3). Nothing made up about him (R55). His own words exactly; what he took out stays out (search docs/HISTORY.md for the place first). Whole: docs/rules/words.md.'),
 ('camera', r'parts/[\w]*films|journeyOf|camTo\(|LENS\b|docs/lens', 'CAMERA. Every older chapter\'s cameras are HIS: no shot, cut, angle, lens, move or timing changed (R307); only a film he asked for by name is shot again, and then as one journey with a reason for every move, no turn over 37 degrees a second, no black between places (R398, R399). What a shot is for in the story comes before how it moves (R295). Whole: docs/rules/films.md.'),
 ('place', r'masters/up/[\w/]+/(?:set|inside|shop|deck)\.py|fill/places|\.dress\(', 'PLACES AND THINGS. Real photographs looked at first (R320); a free real model before a Meshy one, credited (R325, R326); it fits Singapore or Thailand (R332, R333); who would have put it there (R396); nothing of his removed (R241); from where his shots stand, street level above all (R324); plainly another game at a glance or not made (R297, R363). Whole: docs/rules/places.md.'),
 ('light', r'gaffer|lamps\.json|filmgain|hang\.json|lightdesign', 'LIGHT. His colours, hour and brightness, place by place, measured against his own game of 26 December (R360); no light without a lamp one can see (R361, R362); soft shade, no hard black edges (R334, R395); nobody burnt to white (R355). Whole: docs/rules/light.md.'),
 ('people', r'retarget|meshy\.py|manwalk|manturn|handRead|seatLift|newface', 'PEOPLE. His characters are never rebuilt unasked (R200); a take as Meshy made it, no finger bent by code (R35 to R37); a resting hand lies flat (R20); the library read before any motion is made (R16, R17); measured, never passed by my eye (v26.3). Whole: docs/rules/people.md.'),
 ('speed', r'src/place/lean|paintkeys|leansame|onlySeen', 'SPEED. The same picture, light, sound and music to the last point; nothing vanishes, nothing by guess (R404, R405); every upgrade still there (R406: tools/upgrades.mjs); what is hidden or skipped has broken things before (R266).'),
 ('ship', r'ship\.py|netlifydeploy|read\.txt', 'A BUILD GOING OUT. Every gate passed on that commit, the whole patch read, what is seen wrong in a picture mended before it goes (R362); then what changed told him in a few short lines (R306), with what is still waiting (R377).')]
S = os.path.join('/tmp', 'atthestep.json')
try: seen = json.load(open(S))
except Exception: seen = {}
now = time.time(); out = []
quiet = (now - os.path.getmtime('/tmp/machines.json')) / 60 if os.path.exists('/tmp/machines.json') else None      # (R420, R421: the watcher is one process and may end, or be gone with a restart or in a new session: this only SAYS so; it is begun again by a command of mine that stands in the record)
if (quiet is None or quiet > 6) and now - seen.get('quiet', 0) > 300: seen['quiet'] = now; out.append('THE WATCHER OF THE MACHINES IS NOT RUNNING (%s). Begin it: tools/farm/idle.py, in the background.' % ('it has never spoken here' if quiet is None else 'its last word %d minutes ago' % quiet))
try:      # (who stands idle: tools/farm/idle.py writes it every two minutes; said again after four)
    M = json.load(open('/tmp/machines.json')); c = M.get('card') or {}; idle = []
    if now - M['t'] < 600 and now - seen.get('idle', 0) > 240:
        if M.get('farm') is not None and M['farm'] < 15 and not M.get('waiting'): idle.append('only %d of the 20 free machines work and nothing waits for them' % M['farm'])
        if c.get('on') and c.get('chip', 100) < 25 and not c.get('list') and not c.get('running'): idle.append("the rented card's chip stands at %d in 100 with nothing on its list (tools/gpu/feedput.sh <name> '<commands>')" % c['chip'])
    if idle: seen['idle'] = now; out.append('MACHINES STAND IDLE: ' + '; '.join(idle) + '. Give them work NOW, before the next piece (R418, R419: "Why do i have to keep asking?"), or switch the card off.')
except Exception: pass
for k, pat, text in RULES:
    if MAKES and now - seen.get(k, 0) > 2400 and re.search(pat, T): seen[k] = now; out.append(text)
if out:
    try: json.dump(seen, open(S, 'w'))
    except Exception: pass
    print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PostToolUse', 'additionalContext': 'HIS RULES FOR WHAT THIS STEP TOUCHES (atthestep.py): ' + ' || '.join(out)}}))
