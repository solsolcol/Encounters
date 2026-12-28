# p8: the lost film: the three green ones nearest the lens a hand and a half closer in to her: held to their spots they were under the picture's foot for most of the film
F='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/c_ufilm.js'
s=open(F,encoding='utf-8').read()
a="const LOST_RING = [[0.62, -0.02], [-0.64, 0.04], [0.30, 0.68], [-0.36, 0.62], [0.54, -0.44], [-0.40, -0.52], [0.02, 0.90]];      // (v35.0: the sixth 12 cm further from the wall: it crawled in bedroom 3's door)"
assert s.count(a)==1
s=s.replace(a,"const LOST_RING = [[0.36, -0.24], [-0.64, 0.04], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [-0.40, -0.52], [-0.20, 0.50]];      // (v35.0: the sixth 12 cm further from the wall: it crawled in bedroom 3's door; the first, third and seventh, between his eyes and her, closer in: they stay where they are now, and stood under the picture's foot)")
open(F,'w',encoding='utf-8').write(s); print('laid')
