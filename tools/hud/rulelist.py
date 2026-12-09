# rulelist — THE STYLESHEET'S RULES, LISTED FOR READING (docs/HUD-LAYOUT-PLAN.md section 9 piece B; docs/HUD-CODEREVIEW.md
# sections 3b and 3c; v30.0). The list is taken from the source by a script, never written from memory: every rule of
# shell.html that places or sizes a thing with a number, sorted into the group it belongs to by the first thing its
# selector names, and written out with only its placing and sizing declarations, one group after another, to be read
# one by one for one question: WHAT OTHER THING'S SIZE OR PLACE DOES THIS NUMBER STAND FOR, and does anything keep the
# two together?
#
#   python3 -I tools/hudscan.py shell.html <rules.json>          (the parser: every rule with its @media context)
#   python3 -I tools/hud/rulelist.py <rules.json> src/hudlayout.json <out.txt> [--hud | --rest]
#
# --hud   only the rules that name one of the play HUD's roots (the registry's `roots`): section 3b's list
# --rest  only the others (the windows, the minigames' panels and dials, the cards, the menus, the bag, the gallery):
#         section 3c's list. Default: both, the play HUD's first.
import json, re, sys, collections
rules = json.load(open(sys.argv[1], encoding='utf-8'))
reg = json.load(open(sys.argv[2], encoding='utf-8'))
out = sys.argv[3]
mode = sys.argv[4] if len(sys.argv) > 4 else ''
PLACE = re.compile(r'^(position|top|right|bottom|left|inset|inset-[a-z-]+|width|height|min-width|max-width|min-height|max-height|'
                   r'font-size|line-height|padding|padding-[a-z]+|margin|margin-[a-z]+|transform|translate|scale|gap|row-gap|column-gap|'
                   r'z-index|flex|flex-basis|grid-template-[a-z]+|aspect-ratio|overflow|overflow-[xy]|clip-path|border-width|letter-spacing)$')
NUM = re.compile(r'\d')
# the play HUD's roots, as the simple names a selector would carry
roots = []
for r in reg['roots']:
    m = re.match(r'[#.][A-Za-z_][\w-]*', r)
    if m: roots.append(m.group(0))
# things of the play HUD that are pieces of a root, named by their own id or class in rules that do not name the root
HUD_PIECES = ['#stats', '.stat', '#ticks', '#vArm', '#vSan', '#vAwr', '#vWis', '#ecg', '.invBtn', '.menuBtn', '.visionBtn', '.torchBtn', '.kitBtn',
              '.tpRow', '.tpTile', '.tpFace', '.tpText', '.tpGlow', '.tpAsk', '.tagBtn', '.tagAct', '#tagSw', '#tagA', '.wpn', '#fireBtn', '#reloadBtn',
              '#ammo', '.obox', '#objTimer', '.rdot', '.hotmark', '.chg', '.pop', '#interact', '.keycap', '.wpnKey']
def is_hud(sel):
    for part in sel.split(','):
        names = re.findall(r'[#.][A-Za-z_][\w-]*', part)
        if any(n in roots for n in names) or any(any(n.startswith(p) for p in HUD_PIECES) for n in names):
            return True
    return False
def group_of(sel):
    # the first id the selector names that is not a state on the body; else its first class
    first = sel.split(',')[0]
    names = re.findall(r'(?<![\w-])([#.][A-Za-z_][\w-]*)', first)
    names = [n for n in names if not re.match(r'\.(inplay|cine|evopen|evbrief|menuopen|invopen|cardup|tagOn|tagParty|finePtr|weaponUp|capsOn|hudSmall|wpnBlocked|retryopen|cutin|dark|low|touch|phone)$', n)]
    ids = [n for n in names if n[0] == '#']
    return (ids[0] if ids else (names[0] if names else first.strip()[:30]))
groups = collections.OrderedDict()
n_all = n_keep = 0
for r in rules:
    if r['kind'] != 'rule': continue
    n_all += 1
    decls = []
    for d in re.split(r';(?![^()]*\))', r['body']):
        if ':' not in d: continue
        p, v = d.split(':', 1); p = p.strip(); v = ' '.join(v.split())
        if PLACE.match(p) and (NUM.search(v) or p in ('position', 'overflow', 'overflow-x', 'overflow-y')): decls.append((p, v))
    if not decls: continue
    hud = is_hud(r['sel'])
    if mode == '--hud' and not hud: continue
    if mode == '--rest' and hud: continue
    n_keep += 1
    g = ('HUD ' if hud else '') + group_of(r['sel'])
    groups.setdefault(g, []).append((r['media'], ' '.join(r['sel'].split()), decls))
with open(out, 'w', encoding='utf-8') as f:
    k = 0
    for g, rs in groups.items():
        f.write('\n=== %s (%d) ===\n' % (g, len(rs)))
        for media, sel, decls in rs:
            k += 1
            f.write('%d. %s%s\n' % (k, ''.join('[%s] ' % m for m in media), sel))
            for p, v in decls: f.write('      %s: %s\n' % (p, v))
print('rules', n_all, 'listed', n_keep, 'groups', len(groups))
for g, rs in sorted(groups.items(), key=lambda kv: -len(kv[1]))[:60]: print('  %4d  %s' % (len(rs), g))
