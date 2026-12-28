#!/usr/bin/env python3
"""lighttree.py <folder> [commit] · A COPY OF THE PROJECT FOR ONE HELPER, IN SECONDS AND FOR A TWENTIETH OF THE DISK (28 Dec 2026: five full copies took 28 GB of a 52 GB machine). A git worktree of its own at the tip (or at a commit): text is COPIED, so it may be edited in place;
everything heavy (models, pictures, sounds, sheets) is a HARD LINK to the main copy's file. SO NEVER WRITE INTO SUCH A FILE IN PLACE (`cp new.glb assets/x.glb` would change it for everybody): lay a new one beside it and `mv` it over, or give it a new name. node_modules is a link.
Where the main copy's file is not the commit's (it is being worked on), git's own is written out."""
import os, shutil, subprocess, sys
R = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip() or os.getcwd()
D = os.path.abspath(sys.argv[1]); C = sys.argv[2] if len(sys.argv) > 2 else 'HEAD'
HEAVY = {'.glb', '.webp', '.png', '.jpg', '.jpeg', '.mp3', '.opus', '.ogg', '.wav', '.xlsx', '.zip', '.gz', '.npz', '.npy', '.woff2', '.mp4', '.webm', '.blend', '.fbx', '.osm', '.bin', '.tar', '.ktx2', '.hdr', '.exr', '.csv'}
def git(*a, cwd=R, **k): return subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, **k)
if os.path.exists(D): sys.exit(D + ' is there already')
r = git('worktree', 'add', '--detach', '--no-checkout', D, C); assert r.returncode == 0, r.stderr
git('read-tree', C, cwd=D); same = git('diff', '--name-only', '-z', C).stdout.split('\0'); other = set(filter(None, same)); n = [0, 0, 0]; own = []
for f in filter(None, git('ls-files', '-z', cwd=D).stdout.split('\0')):
    a, b = os.path.join(R, f), os.path.join(D, f)
    if f in other or not os.path.isfile(a) or os.path.islink(a): own.append(f); continue
    os.makedirs(os.path.dirname(b), exist_ok=True); h = os.path.splitext(f)[1].lower() in HEAVY
    if h: os.link(a, b); n[0] += 1
    else: shutil.copy2(a, b); n[1] += 1
for i in range(0, len(own), 200): git('checkout-index', '-f', '--', *own[i:i + 200], cwd=D); n[2] += len(own[i:i + 200])
git('update-index', '-q', '--refresh', cwd=D)
if not os.path.exists(D + '/node_modules') and os.path.isdir(R + '/node_modules'): os.symlink(R + '/node_modules', D + '/node_modules')
left = git('status', '--porcelain', cwd=D).stdout.strip().split('\n')[:5]
print(f'{D}: {n[0]} heavy files linked, {n[1]} copied, {n[2]} written out by git; at {git("log", "-1", "--format=%h %s", cwd=D).stdout.strip()[:90]}; git sees: {left if left != [""] else "nothing changed"}')
