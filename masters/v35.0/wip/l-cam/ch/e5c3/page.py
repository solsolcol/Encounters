import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
a = "- [ ] The hotel's name can never be read whole (ending D 62 s)."; assert s.count(a) == 1
s = s.replace(a, a + """
- [ ] FROM THE BLIND JUDGE OF ITS CAMERA (25 Dec 2026, 06:00: the new one six of six, both controls called the same), seen in BOTH versions: white dashes in Desmond's hair; a ragged pale edge round his collar; pale beads in Pim's nostrils (his and her heads: F-CAST). The same few smudges repeated over the lift's metal; the altar's shelf one flat blood red, the first thing the eye goes to in the lobby; the key tags hanging off the edge of their board; the desk lamp's light a flat disc (PLAN-B). In the lift his face is darker than the wall beside him: the lift's own light, which falls on the tops of heads (the camera's look takes three points of it in a hundred, no more).
- [x] Mended with the camera: the television no longer stands behind the receptionist's hair in ending B (30.7 to 33.9 s; ending C 24 s still); the pillar down the middle of the first look through the glass; a leaf across that picture's foot and her hidden behind the counter's ledge; two gold buttons between his arm and his side in the lift.""")
open(p, 'w', encoding='utf-8').write(s)
