# the gold edge along the front of the porch's roof shared its plane with the board above it (their fronts both 9 cm out, 7 mm of one over the other): who was drawn last was seen, a ragged line at 43.5 s of the opening today and at 42.5 s with the near drawn first. It stands 5 mm proud now, as its two sides always did
import sys
p=sys.argv[1]+'masters/v33.0/parts/b_worldh_hotel.js'; s=open(p,encoding='utf-8').read()
a="boxW(mBrass, X, 3.8, z1 + 0.035, 14.16, 0.035, 0.11, 63 & ~2);"
assert s.count(a)==1,s.count(a)
s=s.replace(a,"boxW(mBrass, X, 3.8, z1 + 0.0375, 14.16, 0.035, 0.115, 63 & ~2);")
b="      { const z0 = ST.drive[0], z1 = ST.drive[1], zm = (z0 + z1) / 2, X = LOB.x;\n"
assert s.count(b)==1
s=s.replace(b,b+"        /* (25 Dec 2026, DESK B: the bronze line along the front stands 5 mm out from the band over it, as along the two sides. Both fronts were 9 cm out, 7 mm of the one over the other, and whichever was drawn last was seen: a ragged edge across the whole page at 43.5 s of the opening) */\n")
open(p,'w',encoding='utf-8').write(s); print('the porch edge has a plane of its own')
