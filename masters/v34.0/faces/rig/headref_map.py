# the engine's fifty-seven (mix.mjs NAMES) said in the rig's own names
def tokit(o, I):
    short = lambda k: k.replace('Left', '_L') if k.endswith('Left') and k not in ('mouthLeft', 'jawLeft') else k.replace('Right', '_R') if k.endswith('Right') and k not in ('mouthRight', 'jawRight') else k
    k = {}
    for a, i in I.items():
        if a.startswith(('eyeBlink', 'eyeLook')) or a in ('browInnerUp', 'tongueOut', 'jawClench'): continue
        if a == 'cheekPuff': k['cheekPuff_L'] = k['cheekPuff_R'] = o[i]; continue
        k[short(a)] = o[i]
    m = lambda a, b: 0.5 * (o[I[a]] + o[I[b]]); k['blink'] = m('eyeBlinkLeft', 'eyeBlinkRight'); k['lookX'] = m('eyeLookOutLeft', 'eyeLookInRight') - m('eyeLookInLeft', 'eyeLookOutRight'); k['lookY'] = m('eyeLookUpLeft', 'eyeLookUpRight') - m('eyeLookDownLeft', 'eyeLookDownRight')
    return {a: b for a, b in k.items() if abs(b) > 1e-6}
