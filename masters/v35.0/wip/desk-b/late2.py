# H-OWED's late sound, joined to the four places that had an answer of their own for a sound that was not there, to the askers that try again by the clock, and to a film's own list of voices
import sys
p=sys.argv[1]+'src/main.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""  if (sndLate.size) sndLate.delete(name);
""","""  if (sndLate.size) { const q = sndLate.get(name); sndLate.delete(name); if (q && q.src && performance.now() - q.begun < 160) return q.src; }   // (one that asks again by the clock, every tenth of a second, is handed the one that has just begun: never a second. Asked later than that it is another blow, another step, and sounds)
""")
rep("""    sndLate.delete(name);
    if (q.n > 1 || state !== q.st || cine !== q.film || performance.now() - q.at > SND_LATE || !packBufs[name] || packBufs[name].duration > 3) return;
    const s = snd(name, ...q.a); if (q.world) worldSfxKeep(s);
  }));
}
""","""    sndLate.delete(name);
    if (q.n > 1 || state !== q.st || cine !== q.film || performance.now() - q.at > SND_LATE || !packBufs[name] || packBufs[name].duration > 3) return;
    if (isVoice(name) && liveVoices.size) return;      // (one voice at a time: somebody has begun to speak since)
    const s = snd(name, ...q.a); if (!s) return; if (q.world) worldSfxKeep(s); if (q.kind) { s.__kind = q.kind; if (cine) cineVoices.push(s); }      // (a film's cue is the film's: a skip or a fade ends it as it ends the others)
    q.src = s; q.begun = performance.now(); sndLate.set(name, q); setTimeout(() => { if (sndLate.get(name) === q) sndLate.delete(name); }, 200);
  }));
}
/* (whoever had another answer for a sound that was not there, a synthetic one or a plainer one, has given it: the late one is let go, or both would be heard) */
const sndLateDrop = (name) => { sndLate.delete(name); };
""")
rep("""    rec.how = packBufs[smp[0]] ? 'ctx-' + (actx ? actx.state : 'none') : (packJson && packJson[smp[0]] ? 'decoding' : 'no-pack');
""","""    rec.how = packBufs[smp[0]] ? 'ctx-' + (actx ? actx.state : 'none') : (packJson && packJson[smp[0]] ? 'decoding' : 'no-pack');
    if (STING_SYNTH.has(kind)) sndLateDrop(smp[0]); else if (sndLate.has(smp[0])) sndLate.get(smp[0]).kind = kind;
""")
rep("""  if (!played) snd('uiconfirm', 0.7);
  haptic([30, 50, 90, 40, 140]);
""","""  if (!played) { for (const [name] of (cho.sound || [])) sndLateDrop(name); snd('uiconfirm', 0.7); }
  haptic([30, 50, 90, 40, 140]);
""")
rep("""  if (fb) snd(fb[0], fb[1] * volK, rate, pan);
""","""  if (fb) { if (Array.isArray(s) && s[0]) sndLateDrop(s[0]); snd(fb[0], fb[1] * volK, rate, pan); }
""")
rep("""if (!(sn && snd(sn, 0.7))) snd('uiclick', 0.5);""","""if (!(sn && snd(sn, 0.7))) { if (sn) sndLateDrop(sn); snd('uiclick', 0.5); }""")
rep("""if (!(sn && snd(sn, 0.8))) snd('uiconfirm', 0.55);""","""if (!(sn && snd(sn, 0.8))) { if (sn) sndLateDrop(sn); snd('uiconfirm', 0.55); }""")
open(p,'w',encoding='utf-8').write(s); print('the late sound joined')
