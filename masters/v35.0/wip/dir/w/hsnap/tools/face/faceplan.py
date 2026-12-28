# tools/face/faceplan.py · WHAT A FACE NEEDS, WORKED OUT FROM WHAT IT HAS (R166): <measure.json> <brow log> <man|woman> <standard.json> <out settings.sh>
# Each step's number is the difference between the face as measured and the standard's target, and never more than its cap: a face already there is not touched, and nobody becomes somebody else.
import sys, json, re, numpy as np
R = json.load(open(sys.argv[1])); brow = open(sys.argv[2]).read() if sys.argv[2] != '-' else ''; sex = sys.argv[3]; S = json.load(open(sys.argv[4])); T = S['target'][sex]; H = S['shared']; C = S['caps']; E = R['eyes']; ok = [e for e in E if e['read']]; say = []; V = {}
mean = lambda k: float(np.mean([e[k] for e in (ok or E)])); ramp = lambda v, a, b: float(np.clip((v - a) / (b - a), 0, 1)); clip = lambda v, a, b: float(np.clip(v, a, b))
ir = mean('iris'); say.append('the iris reads %.1f mm across: %s' % (ir, 'a real one is 11 to 13, so the body\'s height is right' if 10.8 <= ir <= 13.2 else 'NOT A REAL ONE\'S (11 to 13): the height the body was rigged at is wrong, every length here with it: rig it at the person\'s own height'))
# the shade of the photograph in the skin over the eyes, and that skin's slope to the light
q = H['over_eyes_light']; V['DEL'] = round(ramp(mean('over_light'), q['none_from'], q['whole_at']), 2); V['DEL'] = 0 if V['DEL'] < 0.15 else V['DEL']; say.append('skin over the eyes at %.2f of the cheek: shade taken out %.2f' % (mean('over_light'), V['DEL']))
q = H['over_eyes_slope']; V['FLAT'] = round(q['most'] * ramp(-mean('slope_over'), q['none_to'], q['whole_at']), 2); V['LOW'] = 0
if V['FLAT'] < 0.15: V['FLAT'], V['LOW'] = 0.75, 1
say.append('it faces %.0f degrees down: %s' % (-mean('slope_over'), 'the band lit softer, %.2f' % V['FLAT'] if not V['LOW'] else 'left; under the eyes alone the light evened'))
# the painted eye: its height and width, both eyes to one measure
V['TALL'] = ''; dh = abs(E[0]['high'] - E[1]['high'])
if len(ok) == 2:
    over = max(C['lift'], min(mean('drawn') - mean('high'), 2.0) + C['lift_over_drawn']) if all('drawn' in e for e in ok) else C['lift']; lift = clip(T['eye_high'] - mean('high'), 0, over)      # (never more than the cap, or a millimetre over the eye as its generator drew it, the painted lash line that was taken off counted)
    alike = dh > H['eyes_alike']['high']
    # (both eyes to one width too, R139's own rule: the narrower one's by its cap at the most, the wider one never made narrower; two eyes already as wide as asked and within a millimetre of each other are left alone)
    W_ = [e['wide'] for e in E]; to = max(max(W_), min(T['eye_wide'], min(W_) + 2 * C['widen_each_corner'])); each = [clip((to - w) / 2, 0, C['widen_each_corner']) for w in W_]; each = [0.0, 0.0] if to <= max(W_) and max(W_) - min(W_) <= H['eyes_alike']['wide'] else each; wide = max(each)
    if lift > 0.15 or wide > 0.15 or alike:
        V['TALL'] = round(lift, 2); k = clip(1 - T['lid_edge_light'] / max(mean('edge_light'), 0.05), 0, C['lid_shade']); a = H['almond']; V['TALLX'] = 'TALLLID=%.2f %s TALLWIDE=%.2f TALLWIDEIN=%.2f TALLALMOND=%s TALLALMPEAK=%s TALLALMQ=%s' % (k, ' '.join('%s=%s' % kv for kv in T['shade'].items()), wide, wide * 0.92, a['TALLALMOND'], a['TALLALMPEAK'], a['TALLALMQ']) + (' TALLWIDES=%.3f,%.3f' % tuple(q / wide for q in each) if wide > 0 and abs(each[0] - each[1]) > 0.05 else '')
        if over > C['lift'] and lift > C['lift']: say.append('drawn %.1f and %.1f high with its painted lash line on: the raise may go to %.2f' % (E[0]['drawn'], E[1]['drawn'], over))
        say.append('eyes %.1f and %.1f high, %.1f and %.1f wide: raised %.2f, widened %.2f and %.2f at each corner, the lid\'s edge shaded %.2f' % (E[0]['high'], E[1]['high'], E[0]['wide'], E[1]['wide'], lift, each[0], each[1], k))
    else: say.append('eyes %.1f and %.1f high, %.1f and %.1f wide: as they are' % (E[0]['high'], E[1]['high'], E[0]['wide'], E[1]['wide']))
else: say.append('AN EYE COULD NOT BE READ in the paint (%s): height and width left as painted; look at it' % ', '.join('%.1f x %.1f' % (e['high'], e['wide']) for e in E))
# the brows' heads against the inner corners
gaps = [float(m) for m in re.findall(r'ends (-?[\d.]+) mm short', brow)]; most = H['brow_gap']['most']; ins = [round(clip(v - most + 1.5, 0, C['brow_in']), 2) if v > most else 0 for v in gaps] or [0, 0]; ins = [max(q, max(ins) - 2.0 if max(ins) else 0, 0) for q in ins] if len(gaps) == 2 and abs(gaps[0] - gaps[1]) < 3.5 else ins; V['BROWIN'] = ','.join('%.2f' % q for q in ins) if max(ins) >= 0.3 else 0; say.append('brows end %s mm short of the inner corners: %s' % (' and '.join('%.1f' % v for v in gaps), 'drawn in %s' % ' and '.join('%.1f' % q for q in ins) if V['BROWIN'] else 'left'))
ASIS = bool(int(__import__('os').environ.get('ASIS', '0')))
if ASIS:      # (AS DELIVERED, F-CAST, R200: "I didnt ask you to rebuild the characters". Nothing of the person at rest: no shade taken out, no eye raised or widened, no brow drawn in, no light evened, not a texel of the sheet)
    V['DEL'] = 0; V['FLAT'], V['LOW'] = 0, 0; V['TALL'] = ''; V['TALLX'] = ''; V['BROWIN'] = 0; each = [0.0, 0.0]; say.append('AS DELIVERED: none of that is done; the sheet stays to the last texel')
R_LEAST = S['limits']['depth']['least'] + 1.7
# the eye's shape: how far it must stand forward and the corner back, the brow and the nose kept before it
grown = float(np.mean(each)) * 0.7 if V['TALL'] != '' else 0; have = mean('corner_out') + grown; back0 = 1.0 if sex == 'man' else 1.4
fwd = clip(H['eye_depth']['aim'] - have - back0, 0.8, C['forward']); fwd = min(fwd, max(0.8, mean('brow') - C['keep_brow_before_eye']), max(0.8, mean('nose') - C['keep_nose_before_eye'])); backs = [clip(H['eye_depth']['aim'] - e['corner_out'] - grown - fwd, 0.6, C['corner_back']) for e in E]
# (24 Dec 2026, Auntie Lily: her brow lies 2 mm BEHIND her eyes, so the rule that keeps a brow before an eye held them back to 0.8, and one came out 5.8 mm deep against the 6.2 a face must have. The depth comes out about 1.4 mm under what is reckoned here; an eye that would fall short of the limit is brought forward by what it lacks, past that rule, never past the nose's or the cap)
lack = R_LEAST - min(e['corner_out'] + grown + fwd + b for e, b in zip(E, backs))
if lack > 0: fwd = max(fwd, min(fwd + lack, C['forward'], max(0.8, mean('nose') - C['keep_nose_before_eye']))); backs = [clip(H['eye_depth']['aim'] - e['corner_out'] - grown - fwd, 0.6, C['corner_back']) for e in E]
back = float(np.mean(backs))
if ASIS:      # (the eye stands as it was made; only what a lid needs to close over a ball: the least depth the check holds, its corners first (seen least), the ball forward for the rest)
    need = [R_LEAST - e['corner_out'] for e in E]; fwd = clip(max(need) - C['corner_back'], 0.4, C['forward']); backs = [clip(n - fwd, 0.6, C['corner_back']) for n in need]; back = float(np.mean(backs))
fold = int(mean('fold_step') > 4 and mean('fold') > 1.5); hang = mean('hangs') - fwd if fold else 0; laid = hang > C['fold_hangs']; V['EYEOPT'] = ('fat=%.4f,' % (max(mean('fold') - (V['TALL'] or 0), 1.5) / 1000) if laid else '') + 'fwd=%.4f,back_out=%.4f,back_in=0.0010,bkr=%.4f,bkl=%.4f,tu=%.4f,tl=%.4f,fold=%d,lcap=0.0002,lslope=0.12,own=1' % (fwd / 1000, back / 1000, backs[0] / 1000, backs[1] / 1000, T['lid_thick'][0] / 1000, T['lid_thick'][1] / 1000, 2 if laid else fold)
say.append('the eyes stand %.1f and %.1f mm before their outer corners: forward %.1f, the corners back %.1f and %.1f (%.1f and %.1f in all); %s' % (E[0]['corner_out'], E[1]['corner_out'], fwd, backs[0], backs[1], E[0]['corner_out'] + grown + fwd + backs[0], E[1]['corner_out'] + grown + fwd + backs[1], ('the lid lies under a fold that hangs %.1f mm before it%s' % (hang, ': laid back on it' if laid else '')) if fold else 'no fold over the lid'))
# the paint
V['FIX'] = 'nostrils,corners,fan%s,under=%.2f:%.2f' % ('' if T['under_keep'] is None else '=%.2f' % T['under_keep'], H['under_eyes_light']['to'], H['under_eyes_light']['to'] - 0.04); say.append('skin under the eyes at %.2f of the cheek' % mean('under_light'))
if ASIS: V['FIX'] = 'none'
L = dict(T['lashes']);
if ASIS and float(__import__('os').environ.get('MOREFWD', '0') or 0): V['EYEOPT'] = re.sub(r'fwd=([0-9.]+)', lambda m: 'fwd=%.4f' % (float(m.group(1)) + float(__import__('os').environ['MOREFWD']) / 1000), V['EYEOPT'])      # (MOREFWD, mm: an eye the check still found too flat from the side)
if ASIS: V['EYEOPT'] += ',two=1,bul=0.0002' + (',fcap=0.0021' if laid else '')
if ASIS: L.update(LASH=round(L['LASH'] * (0.68 if sys.argv[3] == 'man' else 0.76), 3), LASHN=3.1 if sys.argv[3] == 'man' else 2.4, LASHW=1.25, LASHA=0.50, LASHLINE=0.9, LASHLA=0.45); say.append('its own painted lashes stay at rest; the ones that ride the lid as it closes are laid lightly over them'); L.update(LASHSPAN='0.04,0.96')
V['LASH'] = L['LASH']; V['LASHX'] = ' '.join('%s=%s' % (k, v) for k, v in L.items() if k != 'LASH'); V['SC'] = R['scale']
open(sys.argv[5], 'w').write(''.join('%s="%s"\n' % kv for kv in V.items()) + ''.join('# %s\n' % s for s in say)); print('\n'.join('  ' + s for s in say))
