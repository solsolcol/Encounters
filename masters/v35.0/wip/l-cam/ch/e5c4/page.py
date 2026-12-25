import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
a = "At the balcony on a phone the town's picture ends in mid sky with a straight edge (ending C 80.6 s): a small step of the lens to the left hides it."; assert s.count(a) == 1
s = s.replace(a, "(At the balcony the town's picture ended in mid sky with a straight edge, ending C 80.6 s: mended with the camera, the picture's wall turned along the way they look.)" + """
- [ ] FROM THE BLIND JUDGE OF ITS CAMERA (25 Dec 2026, 06:14: the new one in all six pairs that differ, both controls called the same), seen in BOTH versions: "his pale peach eyelids: the worst fault of the whole set" (Ryan, near, when he looks down: F-CAST's nine heads); "orange cut blocks under the grass" (the tufts along the path at the old tree: the place's lane); "flat lighting, nobody throws a shadow" (the hawker centre and his flat: H-LIGHT's piece).""")
open(p, 'w', encoding='utf-8').write(s)
