# hudscan — every thing the page places or sizes, taken from the SOURCE (docs/HUD-LAYOUT-PLAN.md §3 A; v30.0, 7 Dec 2026,
# R81 and R86: "on a code level ... examine this comprehensively", "figuring out by reading code too").
#
#   python3 -I tools/hudscan.py shell.html <out.json>
#
# First cut (the count that went into the plan's §1): every CSS rule of shell.html's stylesheet with its @media context,
# which of them pin a thing to the screen, the screen-size cases written by hand, the offsets written as plain numbers.
# The list of what the HUD's checks cover is made from THIS, never written from memory. To come (stage 1): main.js's own
# writes of place and size, the states (body classes) each rule tests, the variables each reads, one row a thing.
import re, sys, json, collections
src = open(sys.argv[1], encoding='utf-8').read()
styles = re.findall(r'<style[^>]*>(.*?)</style>', src, re.S)
css = '\n'.join(styles)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
# a tiny brace parser: yields (media_stack, selector, body)
rules = []
def parse(text, ctx):
    i = 0; n = len(text)
    while i < n:
        j = text.find('{', i)
        if j < 0: break
        head = text[i:j].strip()
        # find the matching brace
        d = 1; k = j + 1
        while k < n and d:
            if text[k] == '{': d += 1
            elif text[k] == '}': d -= 1
            k += 1
        body = text[j+1:k-1]
        if head.startswith('@media') or head.startswith('@supports') or head.startswith('@container'):
            parse(body, ctx + [head])
        elif head.startswith('@keyframes') or head.startswith('@font-face') or head.startswith('@property'):
            rules.append((ctx, head, body, 'at'))
        else:
            rules.append((ctx, head, body, 'rule'))
        i = k
parse(css, [])
print('style blocks', len(styles), 'css chars', len(css), 'rules', sum(1 for r in rules if r[3]=='rule'), 'keyframes/at', sum(1 for r in rules if r[3]=='at'))
place = re.compile(r'(?:^|;|\s)(position|top|right|bottom|left|inset|width|height|min-width|max-width|min-height|max-height|font-size|padding|padding-[a-z]+|margin|margin-[a-z]+|transform|gap|z-index|line-height)\s*:\s*([^;]+)')
pos_rules = [r for r in rules if r[3]=='rule' and re.search(r'position\s*:\s*(fixed|absolute|sticky)', r[2])]
fixed = [r for r in rules if r[3]=='rule' and re.search(r'position\s*:\s*fixed', r[2])]
print('rules with position fixed', len(fixed), 'absolute/sticky', len(pos_rules)-len(fixed))
medias = collections.Counter(' && '.join(r[0]) for r in rules if r[0])
print('distinct media contexts', len(medias))
for m, c in medias.most_common(40): print('  %4d  %s' % (c, m[:150]))
# every literal px/rem/vh/vw number used in an offset or size, by property
num = collections.Counter()
for ctx, sel, body, kind in rules:
    if kind != 'rule': continue
    for prop, val in place.findall(body):
        if re.search(r'\d(px|rem|em|vh|vw|vmin|vmax|%)', val) and prop in ('top','right','bottom','left','inset'):
            num[prop] += 1
print('offset declarations with literal numbers:', dict(num))
ids = collections.Counter()
for ctx, sel, body, kind in fixed:
    for s in sel.split(','):
        m = re.findall(r'[#.][A-Za-z_][\w-]*', s)
        if m: ids[m[-1]] += 1
print('distinct fixed-position targets (last simple selector):', len(ids))
print(', '.join(k for k, _ in ids.most_common(200)))
json.dump([{'media': r[0], 'sel': r[1], 'body': r[2].strip(), 'kind': r[3]} for r in rules], open(sys.argv[2], 'w'), ensure_ascii=False)
