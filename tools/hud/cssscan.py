#!/usr/bin/env python3
"""v33.0, build 127 (R30 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026). A STYLESHEET RULE CUT IN TWO.

On 14 Dec 2026 the rails' rules (seam 89) were laid in shell.html INSIDE another rule's selector list, between its two
lines. CSS has no line ends: the first half's selectors ran on into the next rule and took ITS declarations, so the six
states meant to hide a chapter's own button (a film, the menu, the bag, a card, a minigame, the unlock window) instead
drew it at the size of the page, a dark blurred oval over the picture (Chad's screenshot, the nine Prai chapter's film at
the gate). Nothing failed: every selector was valid, every harness green, for six days.

This scan reads every <style> block of the page and refuses:
  - a selector list that ends in a comma and then meets a comment before its braces (the house writes a comment over
    every new block, so a block laid inside a list announces itself this way: the instance above);
  - a selector list that ends in a comma at its braces (`a,{`), which a browser drops whole;
  - a selector list that runs into an at-rule (`a,\n@media ... {`), which a browser drops with everything inside.
The build runs it before anything else is done with the page (build.py) and stops on a finding.

  python3 -I tools/hud/cssscan.py [file]     scan (shell.html by default); exit 1 on a finding
  python3 -I tools/hud/cssscan.py --prove    plant each kind in a copy of the text: each must be caught, the real one clean
"""
import pathlib
import re
import sys


def _line(text, pos):
    return text.count('\n', 0, pos) + 1


def scan_css(css, base_text=None, base=0):
    """Findings in one stylesheet: (line, what, selector text before the cut, the rule's selector text)."""
    text = base_text if base_text is not None else css
    out = []
    i, n = 0, len(css)
    sel = []
    cuts = []                          # comments met while a selector list was being read: (pos, text before)
    while i < n:
        if css.startswith('/*', i):
            j = css.find('*/', i + 2)
            j = n if j < 0 else j + 2
            before = ''.join(sel).rstrip()
            if before.strip():
                cuts.append((base + i, before))
            i = j
            continue
        ch = css[i]
        if ch == '{':
            head = ''.join(sel).strip()
            flat = re.sub(r'\s+', ' ', head)
            if head.startswith('@'):
                if re.match(r'@(media|supports|container|layer|document)\b', head):
                    sel, cuts = [], []
                    i += 1
                    continue
                # @keyframes, @font-face, @page ...: skip the whole block
                d, i = 1, i + 1
                while i < n and d:
                    if css.startswith('/*', i):
                        j = css.find('*/', i + 2)
                        i = n if j < 0 else j + 2
                        continue
                    if css[i] == '{':
                        d += 1
                    elif css[i] == '}':
                        d -= 1
                    i += 1
                sel, cuts = [], []
                continue
            for pos, before in cuts:
                if before.endswith(','):
                    out.append((_line(text, pos), 'a selector list cut by a comment after its comma',
                                re.sub(r'\s+', ' ', before)[-110:], flat[-140:]))
            if head.endswith(','):
                out.append((_line(text, base + i), 'a selector list ending in a comma at its braces', flat[-110:], flat[-140:]))
            m = re.search(r',\s*@[a-z-]+', head)
            if m:
                out.append((_line(text, base + i), 'a selector list running into an at-rule', flat[-110:], flat[-140:]))
            # the declarations
            d, i = 1, i + 1
            while i < n and d:
                if css.startswith('/*', i):
                    j = css.find('*/', i + 2)
                    i = n if j < 0 else j + 2
                    continue
                if css[i] == '{':
                    d += 1
                elif css[i] == '}':
                    d -= 1
                i += 1
            sel, cuts = [], []
            continue
        if ch == '}':
            sel, cuts = [], []
            i += 1
            continue
        sel.append(ch)
        i += 1
    return out


def scan_html(html):
    out = []
    for m in re.finditer(r'<style[^>]*>(.*?)</style>', html, re.S):
        out += scan_css(m.group(1), html, m.start(1))
    return out


def check(html, where='shell.html'):
    """The build's gate: raises SystemExit with every finding."""
    found = scan_html(html)
    if found:
        lines = ['cssscan: %s has %d stylesheet rule(s) cut in two (tools/hud/cssscan.py):' % (where, len(found))]
        for ln, what, before, rule in found:
            lines.append('  line %d: %s\n    before the cut: ...%s\n    the rule it ran into: ...%s' % (ln, what, before, rule))
        raise SystemExit('\n'.join(lines))
    return 0


def prove(html):
    """Each kind planted in a copy of the page must be caught; the page itself must be clean."""
    ok = True
    real = scan_html(html)
    print('the page as it is:', 'clean' if not real else '%d finding(s)' % len(real))
    ok &= not real
    anchor = '\n.cBtn{display:none}\n'
    assert html.count(anchor) == 1, 'the anchor rule is not in the page once'
    plants = {
        'comment after a comma': anchor + 'body.cine .cBtn,\n/* a new block */\n#plantA{position:fixed;inset:0}\n',
        'comma at the braces': anchor + 'body.cine .cBtn,{display:none}\n',
        'running into an at-rule': anchor + 'body.cine .cBtn,\n@media (max-width:500px){#plantC{color:red}}\n',
    }
    for name, plant in plants.items():
        got = scan_html(html.replace(anchor, plant))
        caught = len(got) > len(real)
        print('  planted %-24s %s' % (name + ':', 'caught' if caught else 'MISSED'))
        ok &= caught
    print('prove:', 'all caught' if ok else 'FAILED')
    return ok


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    path = pathlib.Path(args[0]) if args else pathlib.Path(__file__).resolve().parents[2] / 'shell.html'
    html = path.read_text(encoding='utf-8')
    if '--prove' in sys.argv:
        sys.exit(0 if prove(html) else 1)
    found = scan_html(html)
    for ln, what, before, rule in found:
        print('line %d: %s\n  before the cut: ...%s\n  the rule it ran into: ...%s' % (ln, what, before, rule))
    print('cssscan: %d finding(s) in %s' % (len(found), path.name))
    sys.exit(1 if found else 0)
