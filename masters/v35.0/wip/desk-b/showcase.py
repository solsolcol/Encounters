# the engine's test: the showcase's flare and its second way of gathering read from every change of its layer, not from the frames a slow machine happens to draw; and what failed is said with its times
import sys
p=sys.argv[1]+'fixturetest.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""  let told = 0;
  /* (auto 6 s, as the splash's check above: three frames on a slow box outlasted 1.6 s) */
  const shown = E.kit.unlock('amulet', { showcase: true, auto: 6,""","""  let told = 0;
  /* (25 Dec 2026, DESK B: red once at GitHub, green everywhere else: the flare is 1.2 s long, its timer and the end's are the wall's, and what was asked is what the page looked like in the frames that machine drew. Every change of the layer's classes is kept now, with its millisecond) */
  const trace = [], T0 = performance.now(), ob = new MutationObserver(() => trace.push([Math.round(performance.now() - T0), sc.className, E.getState()])); ob.observe(sc, { attributes: true, attributeFilter: ['class'] });
  const had = (c, from = 0) => trace.slice(from).some(q => q[1].split(' ').includes(c));
  /* (auto 6 s, as the splash's check above: three frames on a slow box outlasted 1.6 s) */
  const shown = E.kit.unlock('amulet', { showcase: true, auto: 6,""")
rep("""  const flared = await until(() => sc.classList.contains('flare') || E.getState() === 'play', 20000) && sc.classList.contains('flare');
""","""  const flared = await until(() => had('flare') || E.getState() === 'play', 20000) && had('flare');
""")
rep("""  let told2 = 0;
  const swirl = E.kit.unlock('amulet', { showcase: true, gather: 'swirl', auto: 7, sound: 'itemunlock', onClose: () => { told2++; } });
  await frames(3);
  const swLook = E.getState() === 'unlock' && sc.classList.contains('sw') && getComputedStyle(sc.querySelector('.scShaft')).display === 'none';
  const swFlared = await until(() => sc.classList.contains('flare') || E.getState() === 'play', 30000) && sc.classList.contains('flare');
""","""  let told2 = 0; const at = trace.length;
  const swirl = E.kit.unlock('amulet', { showcase: true, gather: 'swirl', auto: 7, sound: 'itemunlock', onClose: () => { told2++; } }), opened = E.getState();
  await frames(3);
  const swLook = opened === 'unlock' && had('sw', at) && getComputedStyle(sc.querySelector('.scShaft')).display === 'none';
  const swFlared = await until(() => had('flare', at) || E.getState() === 'play', 30000) && had('flare', at);
""")
rep("""  return { shown, look, flared, gone, told: told === 1, hidden, swirl, swLook, swFlared, swGone };
}).then(R => { const ok = Object.values(R).every(v => v === true); if (!ok) console.log('stakesShowcaseOwn parts:', JSON.stringify(R)); return ok; },""","""  ob.disconnect(); return [{ shown, look, flared, gone, told: told === 1, hidden, swirl, swLook, swFlared, swGone }, trace];
}).then(([R, trace]) => { const ok = Object.values(R).every(v => v === true); if (!ok) console.log('stakesShowcaseOwn parts:', JSON.stringify(R), 'the layer, ms and state:', JSON.stringify(trace)); return ok; },""")
open(p,'w',encoding='utf-8').write(s); print('the showcase read from every change of its layer')
