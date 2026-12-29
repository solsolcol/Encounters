"""home.py <set.py> [models]: WHAT A STAGE IS MADE FROM, laid out on a machine that has none of it (a new container, one of the free machines): the pictures kept in masters/stage, the surfaces its script names (Poly Haven, CC0), and with `models` the borrowed things too (masters/stage/obja). Run by the Python that has Blender in it:
     uv venv -q --python 3.13 /home/user/bpyenv && uv pip install -q --python /home/user/bpyenv/bin/python bpy==5.2.3 numpy pillow scipy oidn"""
import sys, os, re, shutil, glob, json, subprocess, pathlib; from concurrent.futures import ThreadPoolExecutor; from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]; M = R / 'masters/stage'; H = pathlib.Path('/home/user'); [(H / p).mkdir(parents=True, exist_ok=True) for p in ('gm/bake', 'gm/out', 'gm/look', 'gm/tk', 'gm/fonts', 'gm/rooms', 'tx', 'obja/glb')]
def lay(src, dst): None if dst.exists() else (Image.open(src).save(dst, **({'quality': 95} if dst.suffix == '.jpg' else {})) if src.suffix == '.webp' and dst.suffix != '.webp' else shutil.copy(src, dst))
for f in (M / 'gm').iterdir(): n = f.stem; lay(f, H / 'tx' / (n + '.jpg') if n.startswith('tile30') else H / 'gm/tk' / (n + ('.png' if f.suffix == '.webp' else f.suffix)) if n.startswith('tk') else H / 'gm' / (n + ('.png' if f.suffix == '.webp' else f.suffix)))
[lay(f, H / 'gm/fonts' / f.name) for f in (M / 'fonts').iterdir()]; [lay(f, H / 'gm/rooms' / (f.stem + '.png')) for f in (M / 'rooms').iterdir()]
T = '\n'.join(f.read_text(encoding='utf-8') for f in sorted(pathlib.Path(sys.argv[1]).parent.glob('*.py')));      # (its script, and those beside it that it borrows from)
W = {*re.findall(r"tx\('(\w+)'", T), *re.findall(r"TX \+ '(\w+?)_(?:diff|nor_gl)\.jpg'", T)} - {'tile30'}
def get(q): i, k = q; f = H / 'tx' / f'{i}_{k}.jpg'; return True if f.exists() else subprocess.run(['curl', '-sSf', '-m', '90', '--retry', '3', f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{i}/{i}_{k}_1k.jpg', '-o', str(f)]).returncode == 0
bad = [q for q, ok in zip([(i, k) for i in sorted(W) for k in ('diff', 'nor_gl')], ThreadPoolExecutor(8).map(get, [(i, k) for i in sorted(W) for k in ('diff', 'nor_gl')])) if not ok]
if 'models' in sys.argv:
    [lay(f, H / 'obja' / f.name) for f in (M / 'obja').iterdir()]; PA = json.load(open(M / 'obja/paths.json')); S = open(sys.argv[1], encoding='utf-8').read(); w = [k for k in PA if k in S]      # (the borrowed things its own script stands in the set)
    def glb(k): f = H / 'obja/glb' / (k + '.glb'); return True if f.exists() else subprocess.run(['curl', '-sSfL', '-m', '200', '--retry', '3', 'https://huggingface.co/datasets/allenai/objaverse/resolve/main/' + PA[k], '-o', str(f)]).returncode == 0
    bad += [k for k, ok in zip(w, ThreadPoolExecutor(6).map(glb, w)) if not ok]
print('laid out:', len(W), 'surfaces', 'MISSING ' + str(bad) if bad else ''); sys.exit(1 if bad else 0)
