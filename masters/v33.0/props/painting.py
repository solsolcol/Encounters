#!/usr/bin/env python3
"""v33.0 · THE LOBBY'S THAI PAINTING (the tracker's CP4.3, build 17): props/PROMPTS.txt 13, read full size (a canal at
dawn in old Siam, its houses on stilts, its boats of fruit and flowers; no temple, no sacred image, no word), written for
the game at 1536 wide, whole at its own aspect (3:2), for its gilt frame over the lobby's sofas (b_world.js).
    python3 -I masters/v33.0/props/painting.py"""
import os
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
im = Image.open(os.path.join(ROOT, 'masters/v33.0/src/props/refs/painting-a1.png')).convert('RGB')
out = im.resize((1536, round(1536 * im.size[1] / im.size[0])), Image.LANCZOS)
dst = os.path.join(ROOT, 'assets', 'w55painting.webp')
tmp = dst + '.new'                                   # (a new file renamed over the old: LEARNINGS, the hard-linked copies)
out.save(tmp, 'WEBP', quality=90, method=6)
os.replace(tmp, dst)
print('w55painting.webp', out.size, '%d KB' % (os.path.getsize(dst) // 1024), 'aspect %.4f' % (out.size[0] / out.size[1]))
