# lidsC.py <game folder> : WHAT KEEPS A SHUT LID AS IT IS NOW: the check's limit, its planted fault, the code's row, the page, the seam's row
import os, sys, re
R = sys.argv[1].rstrip('/') + '/'
def ed(f, *pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('tools/face/facecheck.py',
 ("dots = dark = 0.0; lidc, rough, white, cov, cov45 = [], [], [], [], []", "dots = dark = 0.0; lidc, lidr, rough, white, cov, cov45 = [], [], [], [], [], []"),
 ("lidc.append(med(Lc[lidb]) / ck)\n", "lidc.append(med(Lc[lidb]) / ck)\n        sk_ = (np.abs(x_) < 6) & (y_ > 7.0) & (y_ < 9.5); q_ = [np.median(lin(V[(e, 1.0, 0)]['bare'].astype(np.float32))[k_], 0) for k_ in (lidb, sk_)]; lidr.append(float((q_[0][0] / q_[0][1]) / (q_[1][0] / q_[1][1])))      # (how much redder the shut lid's middle is than the skin right over it: its paint is drawn from the eye's own rim, which is redder than an eyelid)\n"),
 ("R['lid_rough'] = max(rough) * 100\n", "R['lid_rough'] = max(rough) * 100; R['lid_red'] = max(lidr); say['lid_red'] = ' and '.join('%.2f' % q for q in lidr)\n"))
ed('tools/face/faceprove.py',
 ("    elif name == 'a crumpled lid':\n", "    elif name == 'a shut lid pinker than the skin over it': k = (d8[((np.arange(320) + .5) / 320 * d8.shape[0]).astype(int)][:, ((np.arange(s8.shape[1]) + .5) / s8.shape[1] * d8.shape[1]).astype(int), 0] * 4 - 1) > 0; s8[:320, :, :3][k] *= np.array([1.02, 0.955, 0.93], np.float32)      # (the lid alone: the sheet paints the skin over it as well)\n    elif name == 'a crumpled lid':\n"),
 ("('a shut lid like a pale patch', 'lid_tone_high'), ", "('a shut lid like a pale patch', 'lid_tone_high'), ('a shut lid pinker than the skin over it', 'lid_red'), "))
ed('tools/face/facecode.py',
 ("row('a lash takes no light from behind (it stood blue)', '0.0 * uFlRC * fFl' in bare, 'yes' if '0.0 * uFlRC * fFl' in bare else 'no')", "row('a lash takes no light from behind (it stood blue)', '0.0 * uFlRC *' in bare, 'yes' if '0.0 * uFlRC *' in bare else 'no')"),
 ("def row(what, ok, got): rows.append(bool(ok)); print('%s %s: %s' % ('  ok ' if ok else ' BAD ', what, got))\n",
  "def row(what, ok, got): rows.append(bool(ok)); print('%s %s: %s' % ('  ok ' if ok else ' BAD ', what, got))\n# (25 Dec 2026) a chapter that lights its people by a shade traced a point (with the eyes open: the eye's points lie in the crevice under the lid) lays a lid's own shade where there is lid now: without it a dark line stood round every shut eye\nif 'vSky' in bare: row('a shade traced with the eyes open gives way to a lid', 'FC_LIDS' in bare and 'fcLidS' in bare and 'fcShut' in bare, 'yes' if 'fcLidS' in bare else 'the shade traced for the open eye is laid on the shut lid')\n"))
ed('tools/face/standard.json',
 ('"lid_rough": {', '"lid_red": {"what": "the shut lid redder than the skin right over it", "unit": "times", "most": 1.07, "from": "25 Dec 2026, a judge of her asleep: pale ovals laid on the eyes, pinker than the skin round them"},\n  "lid_rough": {') if '\n  "lid_rough": {' in open(R + 'tools/face/standard.json', encoding='utf-8').read() else ('"lid_rough":', '"lid_red": {"what": "the shut lid redder than the skin right over it", "unit": "times", "most": 1.07, "from": "25 Dec 2026, a judge of her asleep: pale ovals laid on the eyes, pinker than the skin round them"}, "lid_rough":'),
 ("down in 0.06, shut 0.06, half open again in 0.2 and the rest slowly by 0.52", "down in 0.06, shut 0.06, half open 0.08 later and then a slow last third; ours since 25 Dec 2026, held against them picture by picture: down in 0.075, shut a thirtieth, two thirds open again in 0.18, the rest by 0.40"))
