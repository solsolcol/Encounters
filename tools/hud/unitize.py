# unitize — the stylesheet's lengths made to follow ONE SCALE (docs/HUD-LAYOUT-PLAN.md §4.1 and §7; v30.0, 7 Dec 2026, his
# R82 and R83: "completely and fully dynamic and responsive"; "if we were to resize just based on this samsung example,
# it would have screwed up other phone sizes ... But if it were truly dynamic in a perfect way, this wouldn't have been
# an issue").
#
# The page's stylesheet is written in plain px and rem, as it always was: THE DESIGN AT FULL SIZE. At build time every
# length in it is rewritten to follow two custom properties:
#     46px     ->  calc(46 * var(--u))        --u is 1px at full size
#     1.02rem  ->  calc(1.02rem * var(--uk))  --uk is 1 at full size
# :root sets --u:1px and --uk:1, so EVERYWHERE the page is exactly as written (calc(46 * 1px) is 46px: every computed
# value the same, proved by tools/hud/samestyle.mjs). The HUD's own roots (HUD_ROOTS below) take --u and --uk from the
# ONE scale main.js works out from the page as it really is (--hudK, set on <html>), so on a squeezed page the stats,
# the objective, the buttons and the subtitle become smaller TOGETHER and every number that leans on another (the
# objective "166 px" under the stats, the box "148 px" clear of the buttons) shrinks with it. One scale, not two: a
# number that mirrors another thing's size stays true only while both follow the same scale. Nobody writes a rule
# for a phone. A rule added tomorrow in plain px follows the scale without anyone remembering to.
# (--k was the first name for the number: the focus minigame already owns --k, so it is --uk; the build fails if the
# page's own source ever uses --u, --uk or --hudK itself.)
#
# NOT rewritten: lengths of 1.5px and under (hairlines); outlines, shadows, filters, letter-spacing, gradients and
# pictures (background, background-image, mask): a glow stays as soft as it was; @font-face, strings and url(...); %, vw,
# vh, em (they already follow what they should). A declaration carrying the comment /*fixed*/ is left alone.
# A BORDER over 1.5px is rewritten (tools/hud/scalecheck found the party tile's little arrows, drawn with borders 7 to
# 13 px wide, standing at full size beside tiles that had shrunk). In @keyframes only what LAYS A THING OUT is rewritten
# (a width, a height, a place, a margin: KEYFRAME_PROPS; the calling tile's width was animated in plain px and would
# have swelled back to full size while it called); a move (transform) and a glow in an animation stay as written, so
# no animation the phone's compositor runs is touched.
#
#   python3 -I tools/hud/unitize.py shell.html --report          what would change, by property
#   python3 -I tools/hud/unitize.py shell.html --out FILE        the rewritten page
#   python3 -I tools/hud/unitize.py shell.html --decls FILE      every changed declaration, for tools/hud/samedecl.mjs
# build.py calls unitize_shell(text).
import re, sys, collections

# THE PLAY HUD: everything on screen while he plays (the layout's first group, docs/HUD-LAYOUT-PLAN.md §7), read from the
# HUD's one registry (src/hudlayout.json), so the list is written once. A window (a briefing, a card, the bag, a menu)
# is not in it yet: each joins when its own states are in the sweep.
import json as _json, os as _os
_LAYOUT = _json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '..', '..', 'src', 'hudlayout.json'), encoding='utf-8'))
HUD_ROOTS = _LAYOUT['roots']
# (a thing INSIDE a root that keeps its full size: the briefing's looping picture, whose moves are written in fixed pixels
#  inside its animations, which this rewrite leaves alone; drawn smaller its parts would no longer meet their own moves)
HUD_UNSCALED = _LAYOUT.get('unscaled', [])
# (a WINDOW over the page: never scaled with the HUD. Its lengths follow its own number, --winK, which main.js sets from
#  the window's measured height only where the window is taller than its page; unset, the window is exactly as written)
HUD_WINDOWS = _LAYOUT.get('windows', [])
KEYFRAME_PROPS = re.compile(r'^(width|height|top|left|right|bottom|inset.*|margin.*|padding.*|font-size|line-height|gap|row-gap|'
                            r'column-gap|(min|max)-(width|height)|flex-basis|border(-(top|right|bottom|left))?(-width)?|border-radius)$')
SKIP_PROPS = re.compile(r'^(border-image.*|outline.*|box-shadow|text-shadow|filter|'
                        r'backdrop-filter|-webkit-backdrop-filter|letter-spacing|background|background-image|mask.*|-webkit-mask.*|'
                        r'transition.*|animation.*|content|font-family|src|will-change|stroke.*|text-decoration.*|'
                        r'-webkit-text-stroke.*|text-underline-offset)$')
NUM = r'(?<![\w.#-])(-?(?:\d+\.\d+|\d+|\.\d+))'
PX = re.compile(NUM + r'px\b')
REM = re.compile(NUM + r'rem\b')

def _protect(v):
    """strings and url(...) taken out, so nothing inside them is read as a length"""
    keep = []
    def take(m): keep.append(m.group(0)); return '\x00%d\x00' % (len(keep) - 1)
    v = re.sub(r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|url\([^)]*\)', take, v)
    return v, keep
def _restore(v, keep): return re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m.group(1))], v)

def unit_value(prop, val, stats=None):
    if SKIP_PROPS.match(prop) or '/*fixed*/' in val: return val
    v, keep = _protect(val)
    def px(m):
        n = m.group(1)
        if abs(float(n)) <= 1.5: return m.group(0)
        if stats is not None: stats[prop] += 1
        return 'calc(%s * var(--u))' % n
    def rem(m):
        if stats is not None: stats[prop] += 1
        return 'calc(%srem * var(--uk))' % m.group(1)
    v = PX.sub(px, v); v = REM.sub(rem, v)
    return _restore(v, keep)

# every declaration the rewrite changed, as (selector, property, value as written, value as rewritten): filled only when
# a caller sets LOG to a list (samedecl's proof that each computes the same in a real browser)
LOG = None

def unit_block(body, stats=None, head='', only=None):
    """one rule's declarations (`only`: a pattern of the properties to touch, for a keyframe's block)"""
    out = []; i = 0; n = len(body); depth = 0; start = 0; q = None
    parts = []
    while i < n:                                   # split on ; outside parentheses, strings and comments
        c = body[i]
        if not q and body.startswith('/*', i):
            j = body.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if q:
            if c == '\\': i += 1
            elif c == q: q = None
        elif c in '"\'': q = c
        elif c == '(': depth += 1
        elif c == ')': depth -= 1
        elif c == ';' and depth == 0: parts.append(body[start:i]); start = i + 1
        i += 1
    parts.append(body[start:])
    for d in parts:
        m = re.match(r'^(\s*(?:/\*.*?\*/\s*)*)([-\w]+)(\s*:\s*)(.*)$', d, re.S)
        if not m: out.append(d); continue
        nv = m.group(4) if (only is not None and not only.match(m.group(2).lower())) else unit_value(m.group(2).lower(), m.group(4), stats)
        if LOG is not None and nv != m.group(4): LOG.append((' '.join(head.split()), m.group(2), re.sub(r'/\*.*?\*/', '', m.group(4), flags=re.S).strip(), re.sub(r'/\*.*?\*/', '', nv, flags=re.S).strip()))
        out.append(m.group(1) + m.group(2) + m.group(3) + nv)
    return ';'.join(out)

def unit_css(css, stats=None):
    """every rule's block rewritten; comments, @media conditions, selectors, @keyframes and @font-face left exactly"""
    out = []; i = 0; n = len(css)
    def skip_comment(i):
        j = css.find('*/', i + 2); return n if j < 0 else j + 2
    def block_end(i):                               # i at '{': the index after its matching '}'
        d = 0; q = None
        while i < n:
            c = css[i]
            if q:
                if c == '\\': i += 1
                elif c == q: q = None
            elif c == '/' and css.startswith('/*', i): i = skip_comment(i); continue
            elif c in '"\'': q = c
            elif c == '{': d += 1
            elif c == '}':
                d -= 1
                if d == 0: return i + 1
            i += 1
        return n
    def walk(lo, hi):
        i = lo
        while i < hi:
            if css.startswith('/*', i): j = skip_comment(i); out.append(css[i:j]); i = j; continue
            j = i; q = None
            while j < hi:                           # the prelude, up to its '{' (or ';' for a bare at-rule)
                c = css[j]
                if q:
                    if c == '\\': j += 1
                    elif c == q: q = None
                elif c in '"\'': q = c
                elif css.startswith('/*', j): j = skip_comment(j); continue
                elif c in '{;}': break
                j += 1
            if j >= hi or css[j] != '{': out.append(css[i:min(j + 1, hi)]); i = j + 1; continue
            head = css[i:j]; e = block_end(j)
            h = re.sub(r'^(?:\s*/\*.*?\*/)*\s*', '', head, flags=re.S)        # (a comment before an at-rule is not its name)
            if h.startswith('@keyframes') or h.startswith('@-webkit-keyframes'):
                out.append(head + '{'); walk_frames(j + 1, e - 1, ' '.join(h.split())); out.append('}')
            elif h.startswith('@font-face') or h.startswith('@property'):
                out.append(css[i:e])
            elif h.startswith('@'):                 # @media, @supports: the rules inside
                out.append(head + '{'); walk(j + 1, e - 1); out.append('}')
            else:
                out.append(head + '{' + unit_block(css[j + 1:e - 1], stats, head) + '}')
            i = e
    def walk_frames(lo, hi, name):                  # a @keyframes block: each step's layout declarations only
        i = lo
        while i < hi:
            if css.startswith('/*', i): j = skip_comment(i); out.append(css[i:j]); i = j; continue
            j = css.find('{', i, hi)
            if j < 0: out.append(css[i:hi]); return
            e = block_end(j)
            out.append(css[i:j] + '{' + unit_block(css[j + 1:e - 1], stats, name + ' ' + css[i:j].strip(), KEYFRAME_PROPS) + '}')
            i = e
    walk(0, n)
    return ''.join(out)

ROOT_RULE = (':root{--u:1px;--uk:1}\n'
             + ((','.join(HUD_UNSCALED) + '{--u:1px;--uk:1}\n') if HUD_UNSCALED else '')
             + ((','.join(HUD_WINDOWS) + '{--u:calc(1px * var(--winK,1));--uk:var(--winK,1)}\n') if HUD_WINDOWS else '')
             + ','.join(HUD_ROOTS) + '{--u:calc(1px * var(--hudK,1));--uk:var(--hudK,1)}\n')
HEAD = '\n/* (tools/hud/unitize.py: lengths follow the one scale; at full size every value is as written) */\n'

def unitize_shell(text, stats=None):
    a = text.index('<style>') + len('<style>'); b = text.index('</style>', a)
    assert text.count('<style>') == 1, 'unitize: shell.html should hold exactly one <style>'
    # the page's own source may READ the scale (var(--uk,1): the round buttons' pressable area does), never SET it, and
    # never hold the rewrite's own two patterns (the undo below would take them for its own)
    for name in ('--u', '--uk', '--hudK', '--winK'):
        assert not re.search(re.escape(name) + r'\s*:', text), 'unitize: the page sets %s itself: only the build and main.js may' % name
    assert not re.search(r'calc\([^()]*\* var\(--u\)\)|rem \* var\(--uk\)\)', text), 'unitize: the page already holds a rewritten length'
    css = unit_css(text[a:b], stats)
    out = text[:a] + HEAD + ROOT_RULE + css + text[b:]
    # THE REWRITE TAKEN BACK IS THE PAGE AS WRITTEN, to the byte: nothing else was touched
    assert undo_shell(out) == text, 'unitize: undoing the rewrite does not give back the page as written'
    return out

def undo_shell(text):
    t = text.replace(HEAD + ROOT_RULE, '', 1)
    t = re.sub(r'calc\((-?(?:\d+\.\d+|\d+|\.\d+)) \* var\(--u\)\)', r'\1px', t)
    t = re.sub(r'calc\((-?(?:\d+\.\d+|\d+|\.\d+))rem \* var\(--uk\)\)', r'\1rem', t)
    return t

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf-8').read()
    st = collections.Counter()
    if '--decls' in sys.argv: LOG = []
    out = unitize_shell(src, st)
    if '--decls' in sys.argv:
        import json
        json.dump([{'sel': a, 'prop': b, 'plain': c, 'new': d} for a, b, c, d in LOG], open(sys.argv[sys.argv.index('--decls') + 1], 'w', encoding='utf-8'), ensure_ascii=False)
        print('declarations changed:', len(LOG), '(distinct property and value:', len(set((b, c) for a, b, c, d in LOG)), ')')
    if '--out' in sys.argv: open(sys.argv[sys.argv.index('--out') + 1], 'w', encoding='utf-8').write(out)
    print('lengths rewritten:', sum(st.values()), 'in', len(st), 'properties')
    for k, v in st.most_common(40): print('  %5d  %s' % (v, k))
    print('bytes: %d -> %d' % (len(src), len(out)))
