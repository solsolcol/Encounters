#!/usr/bin/env python3
"""lighttree.py <folder> [commit] · A COPY OF THE PROJECT FOR ONE HELPER, IN SECONDS AND FOR A TWENTIETH OF THE DISK (28 Dec 2026: five full copies took 28 GB of a 52 GB machine). A git worktree of its own at the tip (or at a commit): text is COPIED, so it may be edited in place;
everything heavy (models, pictures, sounds, sheets) is a HARD LINK to the main copy's file. SO NEVER WRITE INTO SUCH A FILE IN PLACE (`cp new.glb assets/x.glb` would change it for everybody): lay a new one beside it and `mv` it over, or give it a new name. node_modules is a link.
Where the main copy's file is not the commit's (it is being worked on), git's own is written out.
EVERYBODY'S SAVED WORK (masters/v35.0/wip) IS NOT COPIED: it stood 100 to 250 MB large, in up to 118,000 files, in each of a dozen copies (28 Dec 2026, the disk at 1.5 GB); git is told to leave it out there and sees no change. `lighttree.py --shed <folder> ...` takes it out of copies made before."""
import os, shutil, subprocess, sys, time
R = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip() or os.getcwd()
SHED = 'masters/v35.0/wip/'
def leave(D):
    L = subprocess.run(['git', 'ls-files', '-z', '--', SHED], cwd=D, capture_output=True).stdout
    for k in range(5):          # (its owner may be asking git something at this very moment)
        r = subprocess.run(['git', 'update-index', '-z', '--skip-worktree', '--stdin'], cwd=D, input=L, capture_output=True) if L else None
        if not r or r.returncode == 0: return L.count(b'\0')
        time.sleep(3)
    return -1
if sys.argv[1] == '--shed':
    for D in map(os.path.abspath, sys.argv[2:]):          # (its own index alone is asked, and only of that folder)
        if not os.path.isfile(D + '/.git') or os.path.samefile(D, R): print(D + ': not a copy made here: left alone'); continue
        if subprocess.run(['git', 'diff', '--name-only', '--', SHED], cwd=D, capture_output=True, text=True).stdout.strip(): print(D + ': something of it is changed there: left alone'); continue
        n = leave(D)
        if n < 0: print(D + ': git is busy there: left alone'); continue
        shutil.rmtree(os.path.join(D, SHED), ignore_errors=True); print(f'{D}: {n} files of saved work left out')
    sys.exit(0)
D = os.path.abspath(sys.argv[1]); C = sys.argv[2] if len(sys.argv) > 2 else 'HEAD'
HEAVY = {'.glb', '.webp', '.png', '.jpg', '.jpeg', '.mp3', '.opus', '.ogg', '.wav', '.xlsx', '.zip', '.gz', '.npz', '.npy', '.woff2', '.mp4', '.webm', '.blend', '.fbx', '.osm', '.bin', '.tar', '.ktx2', '.hdr', '.exr', '.csv'}
def git(*a, cwd=R, **k): return subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, **k)
if os.path.exists(D): sys.exit(D + ' is there already')
r = git('worktree', 'add', '--detach', '--no-checkout', D, C); assert r.returncode == 0, r.stderr
git('read-tree', C, cwd=D); same = git('diff', '--name-only', '-z', C).stdout.split('\0'); other = set(filter(None, same)); n = [0, 0, 0]; own = []
for f in filter(None, git('ls-files', '-z', cwd=D).stdout.split('\0')):
    if f.startswith(SHED): continue
    a, b = os.path.join(R, f), os.path.join(D, f)
    if f in other or not os.path.isfile(a) or os.path.islink(a): own.append(f); continue
    os.makedirs(os.path.dirname(b), exist_ok=True); h = os.path.splitext(f)[1].lower() in HEAVY
    if h: os.link(a, b); n[0] += 1
    else: shutil.copy2(a, b); n[1] += 1
for i in range(0, len(own), 200): git('checkout-index', '-f', '--', *own[i:i + 200], cwd=D); n[2] += len(own[i:i + 200])
leave(D); git('update-index', '-q', '--refresh', cwd=D)
if not os.path.exists(D + '/node_modules') and os.path.isdir(R + '/node_modules'): os.symlink(R + '/node_modules', D + '/node_modules')
left = git('status', '--porcelain', cwd=D).stdout.strip().split('\n')[:5]
print(f'{D}: {n[0]} heavy files linked, {n[1]} copied, {n[2]} written out by git; at {git("log", "-1", "--format=%h %s", cwd=D).stdout.strip()[:90]}; git sees: {left if left != [""] else "nothing changed"}')
