# unitize — the stylesheet's lengths made to follow ONE SCALE (docs/HUD-LAYOUT-PLAN.md §4.1 and §7; v30.0, 7 Dec 2026, his
# R82 and R83: "completely and fully dynamic and responsive"; "if we were to resize just based on this samsung example,
# it would have screwed up other phone sizes ... But if it were truly dynamic in a perfect way, this wouldn't have been
# an issue").
#
# The page's stylesheet is written in plain px and rem, as it always was: THE DESIGN AT FULL SIZE. At build time every
# length in it is rewritten to follow two custom properties:
#     46px     ->  calc(46 * var(--u))        --u is 1px at full size
#     1.02rem  ->  calc(1.02rem * var(--k))   --k is 1 at full size
# :root sets --u:1px and --k:1, so EVERYWHERE the page is exactly as written (calc(46 * 1px) is 46px: every computed
# value the same, proved by tools/hud/sameStyle.mjs). The HUD's own roots (HUD_ROOTS below) take --u and --k from the
# scale main.js works out from the page as it really is (--hudK; --hudKb for things a finger presses, which never go
# under 40 px), so on a squeezed page the stats, the objective, the buttons and the subtitle become smaller TOGETHER and
# every number that leans on another (the objective "166 px" under the stats) shrinks with it. Nobody writes a rule for
# a phone. A rule added tomorrow in plain px follows the scale without anyone remembering to.
#
# NOT rewritten: lengths of 1.5px and under (hairlines), borders, outlines, shadows, filters, letter-spacing, gradients
# and pictures (background, background-image, mask), @keyframes, @font-face, strings and url(...); %, vw, vh, em (they
# already follow what they should). A declaration carrying the comment /*fixed*/ is left alone.
#
#   python3 -I tools/hud/unitize.py shell.html --report          what would change, by property
#   python3 -I tools/hud/unitize.py shell.html --out FILE        the rewritten page
# build.py calls unitize_shell(text).
import re, sys, collections

HUD_ROOTS = ['#hud', '#objective', '#haunt', '#caption', '#hint', '#interact', '#prompt', '#nofire', '#tagCount',
             '#tagMarks', '#tagMate', '#tagArrow', '#popLayer', '#waypoint', '#hotmarks', '#chgMarks', '#ledHint',
             '#worldLoad', '#reticle', '#aimDot', '#wardBreak']
# things a finger presses: their own scale, floored so none goes under 40 px
PRESS_ROOTS = ['.soundBtn', '#volWrap', '#weaponHud', '#tagHud', '#tagParty', '#tagPartyFx', '#stick']

SKIP_PROPS = re.compile(r'^(border(-(top|right|bottom|left))?(-width)?|border-image.*|outline.*|box-shadow|text-shadow|filter|'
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
        return 'calc(%srem * var(--k))' % m.group(1)
    v = PX.sub(px, v); v = REM.sub(rem, v)
    return _restore(v, keep)

def unit_block(body, stats=None):
    """one rule's declarations"""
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
        out.append(m.group(1) + m.group(2) + m.group(3) + unit_value(m.group(2).lower(), m.group(4), stats))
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
            if h.startswith('@keyframes') or h.startswith('@-webkit-keyframes') or h.startswith('@font-face') or h.startswith('@property'):
                out.append(css[i:e])
            elif h.startswith('@'):                 # @media, @supports: the rules inside
                out.append(head + '{'); walk(j + 1, e - 1); out.append('}')
            else:
                out.append(head + '{' + unit_block(css[j + 1:e - 1], stats) + '}')
            i = e
    walk(0, n)
    return ''.join(out)

ROOT_RULE = (':root{--u:1px;--k:1}\n'
             + ','.join(HUD_ROOTS) + '{--u:calc(1px * var(--hudK,1));--k:var(--hudK,1)}\n'
             + ','.join(PRESS_ROOTS) + '{--u:calc(1px * var(--hudKb,1));--k:var(--hudKb,1)}\n')

def unitize_shell(text, stats=None):
    a = text.index('<style>') + len('<style>'); b = text.index('</style>', a)
    assert text.count('<style>') == 1, 'unitize: shell.html should hold exactly one <style>'
    css = unit_css(text[a:b], stats)
    return text[:a] + '\n/* (tools/hud/unitize.py: lengths follow the one scale; at full size every value is as written) */\n' + ROOT_RULE + css + text[b:]

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf-8').read()
    st = collections.Counter()
    out = unitize_shell(src, st)
    if '--out' in sys.argv: open(sys.argv[sys.argv.index('--out') + 1], 'w', encoding='utf-8').write(out)
    print('lengths rewritten:', sum(st.values()), 'in', len(st), 'properties')
    for k, v in st.most_common(40): print('  %5d  %s' % (v, k))
    print('bytes: %d -> %d' % (len(src), len(out)))
