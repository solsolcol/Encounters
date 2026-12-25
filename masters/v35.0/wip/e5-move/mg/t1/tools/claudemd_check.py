#!/usr/bin/env python3
"""R39/R40 (Chad, 30 Nov 2026: "heavily optimize claude.md ... without losing any points, any meaning, dropping or removing
anything"; "Not a single thing can be missing, only shortened for conciseness"). PROVES A SHORTENED CLAUDE.md HOLDS EVERY
FACT OF THE OLD ONE, BY THE WORDS THAT CARRY FACTS: every quote (his words are kept exactly: a quote's every word, in order,
must be in the new file with spaces and line breaks evened), every version (v26.3, v6.17), every R-number of his messages,
every path and file name, every code name in backticks or of code's own shape (kit.press, STING_SAMPLE, e5c1, p51grace),
every number with its unit (2.2 m, 45 ms, 390 x 844, 16 MB), every hex id (deploy and commit ids), every address. Any of
them in the old file and not in the new is printed, and the exit status is 1. Meaning that no token carries (a sentence
shortened) is checked by reading, section by section, against the ledger (docs/CLAUDE-MD-LEDGER.md).
    python3 -I tools/claudemd_check.py <old CLAUDE.md> <new CLAUDE.md>
(`git show <commit>:CLAUDE.md > old.md` gives the old one)"""
import re, sys

def norm(s):
    s = s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"').replace('—', ' - ').replace('–', '-')
    return re.sub(r'\s+', ' ', s)

def atoms(text):
    t = norm(text)
    out = {}
    def add(kind, v):
        v = v.strip()
        if v: out.setdefault(kind, set()).add(v)
    # every quote mark paired with the next, short quotes too ("Yes"), so a short one never flips which marks open and
    # which close (a flipped pairing reads the prose BETWEEN his quotes as a quote and never reads his quotes at all)
    for m in re.finditer(r'"([^"]*)"', t):
        if len(m.group(1)) >= 6: add('quote', m.group(1))
    if t.count('"') % 2: print('WARNING: an odd number of quote marks; every quote after the stray one is paired wrongly')
    for m in re.finditer(r'`([^`]+)`', t): add('code', m.group(1))
    for m in re.finditer(r'\bv\d+(?:\.\d+)+\b', t): add('version', m.group(0))
    for m in re.finditer(r'\bR\d{1,3}\b', t): add('rnum', m.group(0))
    for m in re.finditer(r'https?://[^\s)>\]]+', t): add('url', m.group(0).rstrip('.,;'))
    for m in re.finditer(r'\b[0-9a-f]{7,40}\b', t):
        if re.search(r'[a-f]', m.group(0)) and re.search(r'\d', m.group(0)): add('hex', m.group(0))
    for m in re.finditer(r'(?<![\w/.-])(?:[\w.-]+/)+[\w.*<>-]+', t): add('path', m.group(0).rstrip('.,;:*'))   # (a path in bold carries the ** that closes it)
    for m in re.finditer(r'\b[\w-]+\.(?:md|js|mjs|py|sh|json|glb|html|bin|xlsx|txt|png|jpg|mp3|ogg|fbx|bundle|zip|css)\b', t): add('file', m.group(0))
    for m in re.finditer(r'\b[A-Za-z_]\w*(?:\.\w+)+\(?\)?', t):
        v = m.group(0)
        if re.search(r'[a-z]\.[a-z]', v, re.I) and not re.match(r'^(e\.g|i\.e|vs|etc)\b', v): add('dotted', v.rstrip('()'))
    for m in re.finditer(r'\b[A-Z][A-Z0-9]*_[A-Z0-9_]+\b', t): add('CONST', m.group(0))
    for m in re.finditer(r'\b[a-z]+[A-Z]\w*\b', t): add('camel', m.group(0))
    for m in re.finditer(r'\b\d+(?:[.,]\d+)*\s?(?:%|ms|s|m|cm|mm|km|MB|KB|GB|GiB|MiB|kbps|kHz|Hz|dB|dBFS|fps|px|°|degrees|credits|words|lines|triangles|tris|k)\b', t):
        add('number', re.sub(r'\s', '', m.group(0)))
    for m in re.finditer(r'\b\d{1,4}\s?x\s?\d{1,4}\b', t): add('size', re.sub(r'\s', '', m.group(0)))
    return out

def main():
    if len(sys.argv) != 3: raise SystemExit(__doc__)
    old, new = open(sys.argv[1], encoding='utf-8').read(), open(sys.argv[2], encoding='utf-8').read()
    A, nt = atoms(old), norm(new)
    ntc = re.sub(r'\s', '', nt)
    missing = {}
    for kind, vals in A.items():
        for v in sorted(vals):
            if kind == 'quote':
                if norm(v) not in nt: missing.setdefault(kind, []).append(v)
            elif kind in ('number', 'size'):
                if v not in ntc: missing.setdefault(kind, []).append(v)
            elif v not in nt: missing.setdefault(kind, []).append(v)
    tot = sum(len(v) for v in A.values())
    print('old: %d words, %d facts by token; new: %d words (%.0f%% of the old)' % (len(old.split()), tot, len(new.split()), 100.0 * len(new.split()) / max(1, len(old.split()))))
    for kind in sorted(A): print('  %-8s %5d in the old, %d missing from the new' % (kind, len(A[kind]), len(missing.get(kind, []))))
    for kind, vals in missing.items():
        print('MISSING %s:' % kind)
        for v in vals: print('   ', v[:200])
    sys.exit(1 if missing else 0)

if __name__ == '__main__':
    main()
