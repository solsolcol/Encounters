"""edit50.py: ending A's walk set right: Desmond on the grass side of the two, Jason on the road side, half a step before them, his face back to him as he asks; the six ahead; they turn at Desmond's first word"""
import os
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("+ (way.on ? (way.on[1] - way.v) * rampBy(t - way.on[0], way.on[2]) : 0));","+ (way.on || []).reduce((g, [tq, vq, sq], i, L) => g + (vq - (i ? L[i - 1][1] : way.v)) * rampBy(t - tq, sq), 0));",'on list')
i=Y.s.index("          /* (Jason goes with them; before he asks he has stopped"); j=Y.s.index("      LWAYS.set(T, J); return J;",i)
Y.s=Y.s[:i]+"""          /* (Jason lets the two come up beside him, and goes on half a step before them, on the road's side; Desmond on the grass side of them) */
          const js = n === 'jason'; return journey(n, o(first.concat([{ t: t0 + H.out, go: pts, v: js ? 0.6 : slow, up: 0.7, on: (js ? [[T.js54A1 - 0.8, 0.9, 0.8]] : []).concat([[tq, H.v, 1.2]]) }]))); }), 0.6, T.village, 'ending A, going home');
"""+Y.s[j:]
Y.rep("jason: 1 }[n] || 1, acts });","jason: 1 }[n] || 1, quick: 165, acts });",'quick')
i=Y.s.index("      rose: { go: 0.0, v: 1.30, to: [[3, -0.5]] }"); j=Y.s.index("    const HOME_ORDER = ",i); print(Y.s[i-300:j][:1500])
Y.s=Y.s[:i]+"""      rose: { out: 0.05, go: 0.0, v: 1.30, to: [[3, -0.5]] }, lily: { out: 0.15, go: 0.25, v: 1.30, to: [[3, 0.38]] }, mala: { out: 0.3, go: 0.35, v: 1.35, to: [[4, -0.36]] }, meiling: { out: 0.4, go: 0.5, v: 1.36, to: [[4, 0.52]] },
      ravi: { out: 0.55, go: 0.62, v: 1.43, to: [[4, -0.3]] }, benny: { out: 0.7, go: 0.8, v: 1.395, to: [[4, 0.6]] }, desmond: { out: 0.0, go: 0.5, v: 1.47, to: [[1.1, -1.9], [9, -1.75], [16, -1.3]] }, jason: { out: 0.35, go: 1.0, v: 1.43, to: [[1.6, 1.0], [10, 0.95], [17, 0.35]] } };      // (`out`: after Desmond's first word they turn; `go`: after "Walk first." they pick it up)
"""+Y.s[j:]
Y.done()
