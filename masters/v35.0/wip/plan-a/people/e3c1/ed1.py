import os,sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
ed("""    /* WHEN HE SPEAKS TO YOU he sits up: the same rig's other sitting take,""","""    /* v35.0 (R238 to R242): AT REST HE SITS UP, as the line below has always said he does when he speaks to you. His rest
       take, Chair_Sit_Idle_M, is no rest: from its 1.2 s to its 8.8 it folds him down over his own lap (measured: his head 41 cm
       before his hips and 25 cm lower), up for three seconds and down again, all through the four endings, whose pictures are laid
       for his face in the middle (on a phone half of it was off the left side). The take is gone about in its upright stretch alone,
       from 9.55 s over its own seam to 0.55 s and back, slowest at both ends: every bone is the take's own, breath and all */
    const AJ_UP = { mid: 10.4, way: 0.85, secs: 7 };
    let ajUp = 0;
    function ajarnUp(dt) {
      const a = ajarn.acts && ajarn.acts[AJ_REST]; if (!a) return;
      const T = a.getClip().duration; ajUp = (ajUp + dt) % AJ_UP.secs;
      a.timeScale = 0; a.time = (AJ_UP.mid + AJ_UP.way * Math.sin(ajUp / AJ_UP.secs * Math.PI * 2) + T) % T;
    }
    /* WHEN HE SPEAKS TO YOU he sits up: the same rig's other sitting take,""")
ed("""        headPre(r); if (r === monk) monkArmPre();
""","""        headPre(r); if (r === monk) monkArmPre();
        if (r === ajarn) ajarnUp(dt);
""")
ed("""      ajBlessUntil = 0; ajWas = !!workOn;
      if (ajarn.acts) ajarn.play(workOn ? AJ_WORK : AJ_REST, 1, 0);""","""      ajBlessUntil = 0; ajWas = !!workOn; ajUp = 0;
      if (ajarn.acts) ajarn.play(workOn ? AJ_WORK : AJ_REST, 1, 0);""")
open(f,'w',encoding='utf-8').write(s); print('e3c1: he sits up')
