# two more checks that read a slow machine's page by the clock: every change of what they watch is kept now, so nothing can fall between two looks (GitHub, 25 Dec 2026: green on every other machine)
import sys
p=sys.argv[1]+'fixturetest.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""  window.__objTick = setInterval(() => {
    if (!box.classList.contains('done')) return;
    window.__sawDone = true;
    if (txt.textContent.toUpperCase().includes('COMPLETE')) window.__sawBanner = true;
  }, 40);
});
const stopObj = () => p.evaluate(() => clearInterval(window.__objTick));
""","""  const look = () => {
    if (!box.classList.contains('done')) return;
    window.__sawDone = true;
    if (txt.textContent.toUpperCase().includes('COMPLETE')) window.__sawBanner = true;
  };
  window.__objTick = setInterval(look, 40);
  /* (25 Dec 2026, DESK B: missed once at GitHub, where a picture takes longer than the beat: the words' own timer and the next paint, which takes the class away, stood side by side with no tick between them. An observer looks too now, the moment the words are written; either has
     only to have seen what stood there) */
  if (window.__objOb) window.__objOb.disconnect(); (window.__objOb = new MutationObserver(look)).observe(box, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true, characterData: true });
});
const stopObj = () => p.evaluate(() => { clearInterval(window.__objTick); if (window.__objOb) window.__objOb.disconnect(); });
""")
rep("""  let told = 0;
  /* (auto 6 s, not 1.2: on a box drawing a frame a second, the three frames waited for before the look is read outlast a
""","""  let told = 0;
  /* (25 Dec 2026, DESK B: the look is read as the showing opens and at every change of it after, never only after three frames, which on a machine without a graphics card may take longer than the showing) */
  const lookNow = () => E.getState() === 'unlock' && el.classList.contains('gold') && el.querySelector('.unLabel').textContent === 'L1'
    && document.getElementById('unName').textContent === 'N1' && el.querySelector('.unSub').textContent === 'S1'
    && getComputedStyle(document.getElementById('unClose')).visibility === 'hidden';
  let look = false; const ob = new MutationObserver(() => { look = look || lookNow(); }); ob.observe(el, { attributes: true, subtree: true, childList: true, characterData: true });
  /* (auto 6 s, not 1.2: on a box drawing a frame a second, the three frames waited for before the look is read outlast a
""")
rep("""  const shown = E.kit.unlock('amulet', { gold: true, auto: 20, label: 'L1', name: 'N1', sub: 'S1', sound: 'itemunlock', onClose: () => { told++; } });
  await frames(3);
  const look = E.getState() === 'unlock' && el.classList.contains('gold') && el.querySelector('.unLabel').textContent === 'L1'
    && document.getElementById('unName').textContent === 'N1' && el.querySelector('.unSub').textContent === 'S1'
    && getComputedStyle(document.getElementById('unClose')).visibility === 'hidden';
  const t0 = performance.now();
  const gone = await until(() => E.getState() === 'play', 60000) && told === 1 && performance.now() - t0 > 600 && E.unlockState().id === null;
""","""  const t0 = performance.now(), shown = E.kit.unlock('amulet', { gold: true, auto: 20, label: 'L1', name: 'N1', sub: 'S1', sound: 'itemunlock', onClose: () => { told++; } });
  look = look || lookNow(); for (let k = 0; k < 3 && E.getState() === 'unlock'; k++) { await frames(1); look = look || lookNow(); } ob.disconnect();
  const gone = await until(() => E.getState() === 'play', 60000) && told === 1 && performance.now() - t0 > 600 && E.unlockState().id === null;
""")
rep("""  console.log('stakesShowcase', JSON.stringify({ shown, look, gone, told, plain, back, closed, label0 }));
  return shown && look && gone && plain && back && closed;
}).catch(e => { console.log('stakesShowcase threw', e.message); return false; });
""","""  return { shown, look, gone, told, plain, back, closed, label0 };
}).then(R => { const ok = !!(R.shown && R.look && R.gone && R.plain && R.back && R.closed); if (!ok) console.log('stakesShowcase parts:', JSON.stringify(R)); return ok; }, e => { console.log('stakesShowcase threw', e.message); return false; });
""")
open(p,'w',encoding='utf-8').write(s); print('two more checks see every change')
