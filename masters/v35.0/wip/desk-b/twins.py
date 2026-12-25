# THE SEAMS' TWINS FOUND ONCE, IN THE SEVEN OLDER CHAPTERS THAT SEARCH FOR THEM AT EVERY LOADING (H-LOAD's measure of 25 Dec 2026: the largest single thing in episode 5 chapter 4's wait): the finale's own four edits and its table (masters/v33.0/assemble.py, parts/a_twins.js),
# nothing else. python3 -I twins.py <tree with / at its end> ; FULL=1 partb.py runs it, puts the chapters together (each writes its own rows) and makes the diff
import sys, re, ast
R = sys.argv[1]
src = open(R + 'masters/v33.0/assemble.py', encoding='utf-8').read()
i = src.index('    # (24 Dec 2026, R222 and R223) THE SEAMS\' TWINS FOUND ONCE'); j = src.index('    # (R170, 24 Dec 2026) a fuller body\'s pieces are bound afresh'); block = src[i:j]
pairs = ast.literal_eval('[' + block + ']'); assert len(pairs) == 4 and sum('TWINS55' in b for a, b in pairs) == 1, 'the finale\'s own four edits'
HEAD = """    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1:  */
    const TWINS%s = {

    };

"""
for v, n in (('v26.0', '43'), ('v27.0', '44'), ('v28.0', '45'), ('v29.0', '51'), ('v30.0', '52'), ('v31.0', '53'), ('v32.0', '54')):
    open(R + 'masters/%s/parts/a_twins.js' % v, 'x', encoding='utf-8').write(HEAD % n)
    p = R + 'masters/%s/assemble.py' % v; s = open(p, encoding='utf-8').read(); assert s.count('\nEDITS = [\n') == 1, v
    s = s.replace('\nEDITS = [\n', '\nEDITS = [\n' + block.replace('TWINS55', 'TWINS' + n).replace('(24 Dec 2026, R222 and R223) THE SEAMS\' TWINS', '(25 Dec 2026, the finale\'s own four edits) THE SEAMS\' TWINS')); open(p, 'w', encoding='utf-8').write(s); print(p[len(R):])

# the held chapter's own table goes into its part too (tools/assemble.py: a held chapter's file got its rows, its part did not, and the next putting together would have refused it)
p = R + 'tools/assemble.py'; s = open(p, encoding='utf-8').read(); a = "        held(C, H, text, parts); return\n"; assert s.count(a) == 1
b = "        held(C, H, text, parts)\n        if table is not None: open(mine[0] + '.tmp', 'w', encoding='utf-8').write(table); os.replace(mine[0] + '.tmp', mine[0])      # (its rows go into its part as they do in every other chapter: 25 Dec 2026, the first held chapter with a table)\n        return\n"
open(p, 'w', encoding='utf-8').write(s.replace(a, b)); print('tools/assemble.py')
# the chapter says itself which bodies it loads (25 Dec 2026): the written list alone was read, and what a chapter adds to it further down had no row: 24 of the 27 bodies of episode 5 chapter 2, one of chapter 1's, four of chapter 4's (a page searched them still: tools/twins.mjs --page said so)
def rep(p, a, b):
    s = open(R + p, encoding='utf-8').read(); assert s.count(a) == 1, (p, s.count(a), a[:120]); open(R + p, 'w', encoding='utf-8').write(s.replace(a, b)); print(p)
rep('tools/twins.mjs', "list = ((/\\n\\s*assets:\\s*\\[([\\s\\S]*?)\\]/.exec(chapter) || [])[1] || '').match(/'[a-z0-9_]+'/g) || [], every = [...new Set([...Object.keys(table), ...list.map(x => x.slice(1, -1)).filter(k => fs.existsSync(glb(k)) && bones(k))])].filter(k => fs.existsSync(glb(k)));",
    "list = loads(chapter), every = [...new Set([...Object.keys(table), ...list.filter(k => fs.existsSync(glb(k)) && bones(k))])].filter(k => fs.existsSync(glb(k)));")
rep('tools/twins.mjs', "\nif (has('--page')) {\n", "\n/* (the chapter says itself which files it loads, as chaptertest.mjs asks it: what it adds to its written list further down, 24 of the 27 bodies of episode 5 chapter 2, had no row while only that list was read) */\nconst loads = (src) => { const window = {}; new Function('window', src)(window); return window.__CHAPTERS__[CH].assets; };\n\nif (has('--page')) {\n")
rep('chaptertest.mjs', "return b.toString('utf8', 20, 20 + b.readUInt32LE(12)).includes('\"skins\":['); }, list = (/\\n\\s*assets:\\s*\\[([\\s\\S]*?)\\]/.exec(readFileSync(join(DIR, H.out), 'utf8')) || [])[1] || '', was = errs.length; let n = 0;\n    for (const m of list.matchAll(/'([a-z0-9_]+)'/g)) if (existsSync(file(m[1])) && bones(file(m[1])) && !T[m[1]]) errs.push(`twins: assets/${m[1]}.glb has bones",
    "return b.toString('utf8', 20, 20 + b.readUInt32LE(12)).includes('\"skins\":['); }, was = errs.length; let n = 0;\n    for (const k of new Set(chapters[H.key].assets)) if (existsSync(file(k)) && bones(file(k)) && !T[k]) errs.push(`twins: assets/${k}.glb has bones")
