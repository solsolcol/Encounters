#!/usr/bin/env python3
"""telling.py · NO LINE IS VOICED BEFORE THE WHOLE TELLING IS WRITTEN OUT (a PreToolUse lock on every tool that makes speech; 1 Jan 2027, Chad's R414 to R417: "Why not have zavier's new lines talk about himself rather than those new lines talking about golden mile that adds absolutely no value to the story?" ... "Your rules dont even work, you dont even remember them"). A rule on a page was read in the morning and forgotten by the afternoon; this stands where the line is made. The words asked for must stand in docs/telling/<film>.md as a line marked NEW, in its place among every line round it, after the last words of the chapter before, with three answers under it."""
import sys, json, re, glob, os
try: J = json.load(sys.stdin)
except Exception: sys.exit(0)
I = J.get('tool_input') or {}; words = ' '.join(str(I.get(k) or '') for k in ('prompt', 'text', 'script')).strip()
if not words or not re.search(r'speech|in_flow|audio|voice', J.get('tool_name', ''), re.I): sys.exit(0)
KIND = json.dumps({k: v for k, v in I.items() if k not in ('prompt', 'text', 'script', 'name')}); SPEAKS = re.search(r'eleven_(?:v\d|multilingual|turbo|flash)|"(?:speech|tts|text_to_speech)"|voice_id', KIND, re.I)
if not re.search(r'generate_speech', J.get('tool_name', '')) and not SPEAKS: sys.exit(0)      # (a sound, music, a picture: nobody speaks in it)
flat = lambda s: re.sub(r'[^a-z0-9]+', ' ', re.sub(r'\[[^\]]*\]', ' ', s.lower()).replace('’', "'")).strip()
R = os.environ.get('CLAUDE_PROJECT_DIR') or os.getcwd(); want = flat(words); why = 'it stands in no file of docs/telling'
for p in glob.glob(os.path.join(R, 'docs/telling/*.md')):
    L = open(p, encoding='utf-8').read().split('\n')
    for i, l in enumerate(L):
        if not re.match(r'\s*- NEW:', l) or flat(l.split('NEW:', 1)[1]) != want: continue
        under = [q.strip() for q in L[i + 1:i + 6]]; miss = [k for k in ('tells:', 'from:', 'needed by:') if not any(q.startswith(k) and len(q) > len(k) + 24 for q in under)]
        before = any(re.match(r'\s*before:', q) and len(q) > 30 for q in L[:i]); round_ = sum(1 for q in L if re.match(r'\s*- (?!NEW)', q))
        if not miss and before and round_ >= 2: sys.exit(0)
        why = '%s has the line, but not %s' % (os.path.basename(p), ', '.join(miss + ([] if before else ['before: (the last words of the chapter before)']) + ([] if round_ >= 2 else ['the lines round it'])))
print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny', 'permissionDecisionReason': 'NO LINE IS VOICED YET (R414 to R417): ' + why + '. Write docs/telling/<chapter>-<film>.md first and READ IT ALOUD AS ONE TELLING: "before:" the last words of the chapter before; every line of the scene in its order as "- ..."; the new one in its place as "- NEW: ..." and under it "tells:" what it tells of the PERSON (what he fears, hides, wants, tells himself) that we do not know yet; "from:" how it follows from the line before, and where in his case file it stands; "needed by:" what in the next line or scene needs it. A line about a place, or to fill a gap, has no answer to these: it is not written.'}}))
