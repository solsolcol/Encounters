#!/usr/bin/env python3
"""tools/filmcheck/gate.py · WHOSE FILMS MUST HAVE BEEN STEPPED BEFORE A BUILD GOES OUT, AND DID THEY PASS? (v35.0, 24 Dec 2026, MAIN's ask: the older chapters go live one after another from now on.) Asked by tools/netlifydeploy.py and tools/ship.py; by hand:
    python3 -I tools/filmcheck/gate.py <a build> [--ref=<its commit>]        exit 3 and the reason where something is missing
THE RULE. The finale, always; and every other chapter whose own built file is another than the live site's (tools/gpu/list.txt has the live build's names, and every name carries its file's hash). Each on TWO frames, a desktop's and an upright phone's: pass.json and pass-phone.json (the finale's in this folder, another chapter's in <key>/), written by filmcheck.mjs
when it passed on THIS build: the sha1 of the chapter's own file, and one of every name beside it, so that a pass of yesterday's engine is none. What a chapter's known list holds is not new and stops nothing; it may only shrink.
A CHAPTER THAT HAS NO TABLE YET (films/<key>.js) CANNOT PASS. A build that changes one all the same says so in a line of its commit, `Unstepped: e3c4, e2c1 (why)`; it is let through and said aloud. Read in every commit since the live build's (tools/live.json)."""
import glob, hashlib, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); KEY = r'ch[1-5]|e\d+c\d+'; FINALE = 'e5c5'

def chapters(dist): return {m[1]: f for f in os.listdir(os.path.join(dist, 'assets')) for m in [re.fullmatch('(' + KEY + r')\.[0-9a-f]{10}\.js', f)] if m}
def changed(dist, live=None):      # the chapters, the finale aside, whose file the live build has not
    had = {os.path.basename(l.strip()) for l in open(live or os.path.join(ROOT, 'tools/gpu/list.txt'), encoding='utf-8')}; return sorted(k for k, f in chapters(dist).items() if k != FINALE and f not in had)
def unstepped(ref='HEAD'):         # let through by a word of their commit
    try: since = json.load(open(os.path.join(ROOT, 'tools/live.json')))['ref']
    except Exception: since = ''
    say = lambda *a: subprocess.run(['git', '-C', ROOT, 'log', '--format=%B', *a], capture_output=True, text=True); r = say(f'{since}..{ref}') if since else None; t = r.stdout if r and r.returncode == 0 else say('-n', '1', ref or 'HEAD').stdout
    return {k for l in re.findall(r'(?mi)^unstepped: *(.+)$', t) for k in re.findall(r'\b(?:' + KEY + r')\b', l)}

def judge(dist, ref='HEAD', live=None, lists=HERE):
    """-> (what stops it, what is said)"""
    C = chapters(dist); bad, said = [], []; names = hashlib.sha1('\n'.join(sorted(os.listdir(os.path.join(dist, 'assets')))).encode()).hexdigest(); free = unstepped(ref)
    if FINALE not in C: return ['no ' + FINALE + ' chapter in ' + dist], said
    for k in [FINALE] + changed(dist, live):
        h = hashlib.sha1(open(os.path.join(dist, 'assets', C[k]), 'rb').read()).hexdigest()
        for frame, f in (("a desktop's frame", 'pass.json'), ("a phone's frame", 'pass-phone.json')):
            try: P = json.load(open(os.path.join(lists, '' if k == FINALE else k, f)))
            except Exception: P = {}
            if P.get('sha1') == h and P.get('build') == names: said.append('%s on %s: passed for %s at %s (%s films, %s known, %s meant)' % (k, frame, h[:12], P.get('at'), P.get('films'), P.get('known'), P.get('meant'))); continue
            if k in free: said.append('%s on %s: NOT STEPPED, let through by its commit (Unstepped: %s)' % (k, frame, k)); continue
            how = 'CH=%s %sQUICK=1 ENC_DIST=%s sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs' % (k, 'FRAME=phone ' if 'phone' in f else '', dist)
            if k != FINALE and not os.path.exists(os.path.join(HERE, 'films', k + '.js')): bad.append('%s (%s) is changed and has no table for the motion check: write tools/filmcheck/films/%s.js (README.md there), or say why not in the commit: Unstepped: %s (why)' % (k, C[k], k, k)); break
            bad.append('the films of %s (%s, %s) have not passed the motion check on %s%s: run  %s' % (k, C[k], h[:12], frame, ' (the pass is for another build of it: the engine or a file beside it differs)' if P.get('sha1') == h else '', how))
    return bad, said

if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')]; B, S = judge(A[0], next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--ref=')), 'HEAD')); print('\n'.join(S + ['MISSING: ' + b for b in B])); sys.exit(3 if B else 0)
