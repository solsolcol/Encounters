#!/usr/bin/env python3
"""nowait.py · NOTHING SLOW IS WAITED FOR (1 Jan 2027, Chad's R411, R412: "You have been working very slow the past few days, what is the biggest bottleneck?", "this is the 10000th time i told you to be efficient with your time and you still dont remember it, why?"). Measured that evening (tools/hours.py): of 72 hours, 63 in every 100 were spent standing in front of pictures, checks, builds and other machines. The rule had been written down for months (docs/WORKFLOW.md, law 2) and nothing ever stopped me; this does.
Claude Code asks it before every shell step (.claude/settings.json, hooks.PreToolUse). A step that is slow and NOT run behind is refused, with what to do instead. Run behind (run_in_background: true) anything may take as long as it likes: its end is told by itself. His own words are still put on record first, in the foreground (tools/rec.py). If this file itself fails, nothing is refused."""
import json, re, sys
MOST = 60_000      # a foreground step may take a minute, no more
SLOW = r'tools/build\.mjs|npm run build|bk\.sh|place/see\.mjs|filmcheck\.mjs|inventory-run|inventory\.mjs|silent\.mjs|runtests\.mjs|\b\w+test\.mjs|playcost|phonecost|pageprof|heavy\.mjs|stage/card\.py|relbuild|ship\.py|mac\.py (?!--last)|poddist|gitsave\.sh'
def main():
    d = json.load(sys.stdin); i = d.get('tool_input') or {}; c = i.get('command') or ''
    if d.get('tool_name') != 'Bash' or i.get('run_in_background') or 'tools/rec.py' in c: return
    bare = re.sub(r"<<\s*'?\"?(\w+)'?\"?.*?^\1$", ' ', c, flags=re.S | re.M)      # (what is only being written into a file is not run)
    bare = re.sub(r"\((?:[^()]|\([^()]*\))*&\s*\)", ' ', bare)                     # (what is already sent behind with `( .. & )`)
    why = None; t = i.get('timeout') or 0
    if t > MOST: why = f'it is given {t // 1000} seconds'
    elif re.search(r'\bsleep\s+([2-9]\d|\d{3,})', bare): why = 'it sleeps'
    elif re.search(r'\b(for|while|until)\b.*\bsleep\s+\d', bare, re.S): why = 'it stands in a loop and waits'
    elif re.search(SLOW, bare) and not re.search(r'--check\b|node --check', bare): why = 'it builds, photographs, tests or sends'
    if why: print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny', 'permissionDecisionReason': f'NOT WAITED FOR (R411, R412): {why}. Run it behind (run_in_background: true); its end is told by itself. Begin the next piece of BUILDING in the same step.'}}))
try: main()
except Exception as e: print('nowait.py could not read this step:', e, file=sys.stderr)
