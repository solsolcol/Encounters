#!/usr/bin/env python3
"""winlist — EVERY WINDOW THE GAME CAN OPEN, LISTED FROM THE SOURCE (docs/HUD-LAYOUT-PLAN.md section 8c; v30.0, 8 Dec
2026, R94: "It's your job to figure out these things that i may have missed"). Never from memory: read from shell.html
(every top-level thing of the page, and which of them the stylesheet lays over the whole page), from main.js (every
screen state the engine has, every verb of the play kit that opens a thing over play) and from the chapters (which
chapter calls which).

    python3 -I tools/hud/winlist.py            the list
    python3 -I tools/hud/winlist.py --json     the same, for a probe to read

A WINDOW here: a thing laid over the page that the player reads or answers, as against the HUD (drawn over play) and
the 3D picture. What decides: it is a top-level thing of the page AND (the stylesheet gives it the page's whole box:
`.layer`, or `position:fixed` with `inset:0`) AND it is not on the registry's HUD lists (src/hudlayout.json roots,
fixed, fit, world)."""
import re, sys, json, os, glob
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
shell = open(os.path.join(ROOT, 'shell.html'), encoding='utf8').read()
main = open(os.path.join(ROOT, 'src', 'main.js'), encoding='utf8').read()
layout = json.load(open(os.path.join(ROOT, 'src', 'hudlayout.json'), encoding='utf8'))
css = shell[shell.index('<style>'):shell.index('</style>')]
mark = shell[shell.index('</style>'):]
# ---- every top-level thing of the page's markup (parsed, never matched by pattern: an SVG's own closing habits fooled one) --
from html.parser import HTMLParser
VOID = {'meta', 'link', 'br', 'img', 'input', 'hr', 'source', 'wbr', 'col', 'area', 'base', 'embed', 'track', 'param'}
class Tops(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.stack = []; self.tops = []; self.kids = {}
    def handle_starttag(self, name, attrs):
        a = dict(attrs)
        if name not in ('style', 'script'):
            t = {'tag': name, 'id': a.get('id') or '', 'cls': (a.get('class') or '').split(), 'dialog': a.get('role') == 'dialog'}
            if not self.stack: self.tops.append(t)
            elif len(self.stack) == 1 and self.stack[0].get('id'): self.kids.setdefault(self.stack[0]['id'], []).append(t)
        if name not in VOID: self.stack.append({'tag': name, 'id': a.get('id') or ''})
    def handle_startendtag(self, name, attrs):
        self.handle_starttag(name, attrs)
        if name not in VOID: self.stack.pop()
    def handle_endtag(self, name):
        for k in range(len(self.stack) - 1, -1, -1):
            if self.stack[k]['tag'] == name: del self.stack[k:]; break
P = Tops(); P.feed(mark); tops, kids = P.tops, P.kids
# ---- which of them the registry already has as HUD ----------------------------------------------------------------------
hud = set()
for key in ('roots', 'fixed', 'world', 'unscaled', 'windows'):
    for sel in layout.get(key, []):
        m = re.match(r'#([A-Za-z0-9_-]+)', sel)
        if m: hud.add(m.group(1))
for row in layout.get('fit', []):
    m = re.match(r'#([A-Za-z0-9_-]+)', row.get('host') or '')      # (the round buttons' row is a flow of `items`, with no host, since build 37: this list stopped there for two weeks)
    if m: hud.add(m.group(1))
# ---- the engine's screen states, and the kit's verbs that open a thing over play ----------------------------------------
states = sorted(set(re.findall(r"\bstate\s*(?:===|!==|=)\s*'([a-z][A-Za-z]*)'", main)))
setstate = sorted(set(re.findall(r"setState\(\s*'([a-z][A-Za-z]*)'", main)))
kitverbs = {}
for verb, st in (('gallery', 'gallery'), ('choose', 'choose'), ('unlock', 'unlock'), ('picture', 'picture'), ('retry', 'retry'), ('lose', 'over'), ('ledger', 'ledger'), ('event', 'event')):
    callers = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'chapters', '**', '*.js'), recursive=True)):
        n = len(re.findall(r'\bkit\.' + verb + r'\s*\(', open(f, encoding='utf8').read()))
        if n: callers.append((os.path.splitext(os.path.basename(f))[0], n))
    kitverbs[verb] = callers
# ---- the list -----------------------------------------------------------------------------------------------------------
def whole(t):
    """is it laid over the whole page? a .layer, or its own rule says fixed and inset 0"""
    if 'layer' in t['cls']: return 'layer'
    if not t['id']: return ''
    for m in re.finditer(r'(?:^|[},\n])\s*#' + re.escape(t['id']) + r'\s*\{([^}]*)\}', css):
        d = m.group(1)
        if 'position:fixed' in d and re.search(r'inset:0|top:0[^;]*;[^}]*left:0|left:0[^;]*;[^}]*top:0', d) and re.search(r'inset:0|width:100|right:0', d): return 'fixed, whole page'
    return ''
wins, rest = [], []
for t in tops:
    w = whole(t)
    (wins if (w and t['id'] not in hud) else rest).append(dict(t, whole=w, hud=t['id'] in hud))
if '--json' in sys.argv:
    print(json.dumps({'windows': wins, 'others': rest, 'states': states, 'kit': kitverbs}, indent=1)); sys.exit(0)
print('%d top-level things in the page; %d of them laid over the whole page and not on the HUD\'s lists:' % (len(tops), len(wins)))
for t in wins: print('  #%-12s %-18s %s' % (t['id'], t['whole'], 'a dialog' if t['dialog'] else ''))
print('\nthe other %d (the HUD, the 3D picture, and things drawn over a film):' % len(rest))
print('  ' + '  '.join('#' + t['id'] if t['id'] else '<' + t['tag'] + '.' + '.'.join(t['cls']) + '>' for t in rest))
print('\nthe engine\'s screen states (%d): %s' % (len(states), ', '.join(states)))
print('\nwindows a chapter opens through the play kit:')
for v, cs in kitverbs.items(): print('  kit.%-8s %s' % (v, ', '.join('%s x%d' % c for c in cs) or '(no chapter)'))
