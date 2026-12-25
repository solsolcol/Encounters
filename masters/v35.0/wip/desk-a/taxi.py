# taxi.py <folder that holds parts/> : HIS SAME PICTURE THREE TIMES IN THE TAXI (DESK A's last look, MAIN's word, 25 Dec 2026): two of the three find what the words are about
import sys
p = sys.argv[1] + '/parts/c_yfilm.js'; s = open(p, encoding='utf-8').read()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
r("heldF(tr1, T.porch, 'his', CW([-0.17, 1.255, 0.285]), CWF('zavier', [0.453, 1.258, 0.767]), [64, 34]),",
  """/* (25 Dec 2026, the last look at the whole film: he had one same picture three times in the taxi) "The hotel is right next to it.": down from the train to the road beside the car, and through HIS wet window: he looks ahead for it, and she, at her own window
           beyond him, looks for it too; the street's lights slide over the glass and over them (the opening's first look at her, from the other side of the car) */
        SH(tr1, T.porch, 'window', CW([1.62, 1.25, 0.42]), CW([-0.02, 1.235, 0.83]), [46, 28], CW([1.44, 1.25, 0.50]), CW([0.0, 1.235, 0.85]), [44.5, 27], { eyes: ['zavier'], lift: 0.6, p: [null, CW([0.36, 1.235, 0.87]), null, CW([0.36, 1.235, 0.88])], focus: false }),""")
r("heldF(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.20, 1.26, 0.20]), CWF('zavier', [0.44, 1.255, 0.78]), [64, 37]),",
  """/* "Thank you. Have a good night.": the man he says it to, from the back seat, his garland and the hotel's lights in the rain on the windscreen; "You have arrived" on his map */
        SH(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.32, 1.32, 0.34]), CW([0.36, 1.20, -0.49]), [60, 35.5], CW([-0.305, 1.32, 0.31]), CW([0.36, 1.20, -0.49]), [58.5, 35], { focus: false, p: [CW([-0.30, 1.34, 0.54]), CW([0.40, 1.14, -0.185]), CW([-0.285, 1.34, 0.505]), CW([0.40, 1.14, -0.185])] }),""")
q = "filmLightSet(CABDARK); cabPeople({ cheryl: 'her', zavier: 'him', driver: 'drv' });"
r(q, q + "\n          if (CAB.bag) CAB.bag.visible = !(t >= tr1 && t < T.porch);      // (his bag on the seat between them: from outside his window its strap alone was seen, a black hoop before her arm)")
r("hideF(cast.driver); hideF(cast.clerk); });", "hideF(cast.driver); hideF(cast.clerk); if (CAB.bag) CAB.bag.visible = true; });")
open(p, 'w', encoding='utf-8').write(s); print('laid: the taxi, two other pictures')
