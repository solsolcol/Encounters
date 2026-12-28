# cutV.py <tree> : THE SEAMS' TABLE WRITES ITSELF: the tool that runs the game's own search without a browser, the assembling that calls it, the rows made by it, and the test that holds them to the files that ship
from cutlib import *
import shutil, subprocess
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-load/'
os.makedirs(R+'tools',exist_ok=True); shutil.copyfile(W+'tw/tools/twins.mjs',R+'tools/twins.mjs')
F=[p for p in ('masters/v33.0/parts/a_twins.js','src/chapters/e5/e5c5.js') if os.path.exists(R+p)]
for p in F:
    s=get(p)
    s=rep(s,"       MADE AGAIN whenever a body's file is: node tools/twins.mjs --write */","       MADE AGAIN whenever a body's file is, by the assembling itself (tools/assemble.py and masters/v33.0/assemble.py run tools/twins.mjs, which runs this chapter's own search over the file): from build 199 to 207 three bodies had been made again and one was new, and every phone searched them, a second and more of its loading, without a word. chaptertest.mjs holds the line below to the files that ship\n       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1:  */")
    put(p,s)
# (every row made again by the tool, in both)
r=subprocess.run(['node',W+'tw/t/tools/twins.mjs','e5c5','--write','--from',os.path.abspath(R+F[-1])]+[os.path.abspath(R+p) for p in F],capture_output=True,text=True); assert r.returncode==0,r.stdout+r.stderr
if os.path.exists(R+'masters/v33.0/assemble.py'):
    s=get('masters/v33.0/assemble.py')
    s=rep(s,"def main():\n    args = sys.argv[1:]\n",'''def seams(text, mine):
    """THE TABLE OF SEAMS WRITES ITSELF (24 Dec 2026). a_twins.js holds what the search for a seam's twins found in each body's file, so that no phone searches again; a body made again needs its row made again, and from build 199 to 207 nobody remembered.
    So it is done here, before anything is written: tools/twins.mjs holds each file's sha1 against the one its row was made from (a tenth of a second where nothing has changed) and makes the rows of those that differ, with the chapter's own search taken from this very text:
    in the text, and, when the chapter is put together in its own place, in the part as well (commit both). tools/assemble.py does the same for any chapter with such a table"""
    if 'THE FILES IT WAS MADE FROM' not in text: return text
    with tempfile.TemporaryDirectory(prefix=KEY + '-') as d:
        tmp = os.path.join(d, KEY + '.js'); open(tmp, 'w', encoding='utf-8').write(text)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), KEY, '--write', '--from', tmp, tmp] + ([os.path.join(PARTS_DIR, 'a_twins.js')] if mine else []), capture_output=True, text=True, cwd=ROOT)
        if r.returncode: die('the table of seams could not be made again, and nothing is written (tools/twins.mjs):\\n' + (r.stdout + r.stderr)[-3000:])
        new = open(tmp, encoding='utf-8').read()
    if new != text: print(r.stdout.strip() + (', in the part too' if mine else ' (in the text alone)'))
    return new


def main():
    args = sys.argv[1:]
''')
    s=rep(s,"    text, parts, rows = assemble(skip)\n    node_check(text)\n","    text, parts, rows = assemble(skip)\n    text = seams(text, out == OUT and '--check' not in args)\n    node_check(text)\n")
    put('masters/v33.0/assemble.py',s)
if os.path.exists(R+'tools/assemble.py'):
    s=get('tools/assemble.py')
    s=rep(s,"def write(C, folder=None, skip=(), out=None, check=False):\n    text, parts, rows = assemble(C, folder, skip)\n",'''def seams(C, text, part):
    """A CHAPTER'S TABLE OF SEAMS WRITES ITSELF (24 Dec 2026): its a_twins.js holds what the search for a seam's twins found in each body's file, so that no phone searches again at every loading; a body made again needs its row made again. Before anything is written tools/twins.mjs
    holds each file's sha1 against the one its row was made from, and makes the rows of those that differ with the chapter's own search: in the text, and in the part where the chapter is put together in its own place (commit both)"""
    if 'THE FILES IT WAS MADE FROM' not in text: return text
    with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
        tmp = os.path.join(d, C['key'] + '.js'); open(tmp, 'w', encoding='utf-8').write(text)
        r = subprocess.run(['node', os.path.join(ROOT, 'tools/twins.mjs'), C['key'], '--write', '--from', tmp, tmp] + ([part] if part else []), capture_output=True, text=True, cwd=ROOT)
        if r.returncode: die('the table of seams could not be made again, and nothing is written (tools/twins.mjs):\\n' + (r.stdout + r.stderr)[-3000:])
        new = open(tmp, encoding='utf-8').read()
    if new != text: print(r.stdout.strip() + (', in the part too' if part else ' (in the text alone)'))
    return new


def write(C, folder=None, skip=(), out=None, check=False):
    text, parts, rows = assemble(C, folder, skip); mine = [p for p in parts if os.path.basename(p) == 'a_twins.js'] if out is None and not check else []
    text = seams(C, text, mine[0] if mine else None)
''')
    put('tools/assemble.py',s)
if os.path.exists(R+'chaptertest.mjs'):
    s=get('chaptertest.mjs')
    a="console.log('errors:', errs.length ? errs : 'none');\n"; assert s.count(a)==1
    s=s.replace(a,"""/* v34.0 (24 Dec 2026, the wait before the finale's opening): THE TABLE OF SEAMS IS THE VERY FILES' THAT SHIP, of every chapter that has one. The finale does not search its people's skins for the twins of a seam at every loading: what the search found is written once a file (its parts/a_twins.js, tools/twins.mjs).
   A body made again without the table is searched as it always was, right and slow, and nothing says so: Cheryl's two files and Zavier's new bag were, from build 199 on, a second and more of every phone's loading. The assembling makes a row again by itself; this says when a file was changed and
   nothing was put together after it: every body with bones that a chapter loads has its row, every row is whole, and each was made from the file that ships */
for (const H of Object.values(homes())) { const P = join(DIR, H.parts || H.dir, 'a_twins.js'), again = `python3 -I tools/assemble.py --chapter ${H.key} makes it by itself: commit the part and the chapter with the body`;
  if (existsSync(P)) {
    const TW = 'TWINS' + tag(H.key), t = readFileSync(P, 'utf8'), T = new Function(t.slice(t.indexOf(`const ${TW} = {`)) + `\\nreturn ${TW};`)(), of = Object.fromEntries(((/THE FILES IT WAS MADE FROM[^:\\n]*: ([^\\n]*?) \\*\\//.exec(t) || [])[1] || '').split(', ').map(x => x.split(' ')));
    const file = (k) => join(DIR, 'assets', k + '.glb'), bones = (f) => { const b = readFileSync(f); return b.toString('utf8', 20, 20 + b.readUInt32LE(12)).includes('"skins":['); }, list = (/\\n\\s*assets:\\s*\\[([\\s\\S]*?)\\]/.exec(readFileSync(join(DIR, H.out), 'utf8')) || [])[1] || '', was = errs.length; let n = 0;
    for (const m of list.matchAll(/'([a-z0-9_]+)'/g)) if (existsSync(file(m[1])) && bones(file(m[1])) && !T[m[1]]) errs.push(`twins: assets/${m[1]}.glb has bones and no row in ${H.key}'s table of seams, so every phone searches it at every loading: ${again}`);
    for (const k in T) { n++; if (!Object.values(T[k]).every(r => Number.isInteger(r[0]) && Array.isArray(r[1]) && r[1].length === 6 && r[1].every(Number.isFinite) && r.length % 2 === 0 && r.slice(2).every(x => Number.isInteger(x) && x >= 0))) errs.push(`twins: ${k}'s row in ${H.key}'s a_twins.js is not a row (a print, its box of six, then points two by two): node tools/twins.mjs ${H.key} --write --all, then ${again}`);
      if (existsSync(file(k)) && createHash('sha1').update(readFileSync(file(k))).digest('hex').slice(0, 12) !== of[k]) errs.push(`twins: assets/${k}.glb was made again after ${H.key}'s table of seams, so every phone searches it at every loading: ${again}`); }
    console.log(`${H.key}'s table of seams is its bodies' own: ${errs.length === was} (${n} bodies)`);
  } }

"""+a)
    s=rep(s,"import { DIR } from './testlib.mjs';\n","import { DIR } from './testlib.mjs';\nimport { homes, tag } from './tools/chapters.mjs';\n")
    put('chaptertest.mjs',s)
print('V laid')
