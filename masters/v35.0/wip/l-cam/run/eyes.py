# eyes.py <walk.json> ... : where the eyes of whoever is looked at stand in the picture (from the top of what the bars leave; aside of its middle, a share of its width), as the film has it and as drawn, for faces of 9 hundredths and more
import json,math,sys,statistics as st
for fn in sys.argv[1:]:
  D=json.load(open(fn)); asp=D.get('asp',390/844)
  for f,X in D['films'].items():
    A={'small (9-16)':[], 'middle (16-32)':[], 'large (32+)':[]}; step=[]; last=None
    for r in X['rows']:
      L=r[5]
      if not L or not r[3]: continue
      th=math.tan(math.radians(r[1])/2); pl=L[8] or [0,0]
      if last and last[0]==L[0]: step.append(max(abs(pl[0]-last[1][0]),abs(pl[1]-last[1][1]))*57.3)
      last=(L[0],pl)
      if not L[7] or L[9]: continue
      x,y,z,s=L[7]
      if s<.09: continue
      y2=math.tan(math.atan(y*th)-pl[1])/th; x2=math.tan(math.atan(x*th*asp)-pl[0])/(th*asp); k='small (9-16)' if s<.16 else 'middle (16-32)' if s<.32 else 'large (32+)'
      A[k].append((((1-y)/2-.11)/.78,((1-y2)/2-.11)/.78,x/2,x2/2))
    print('==',D['ch'],f,'biggest turn from one frame to the next %.2f deg'%(max(step) if step else 0))
    for k,v in A.items():
      if v: m=lambda i:st.median([q[i] for q in v]); print('   %-15s %4d frames  eyes down %.0f%% -> %.0f%%   aside %+.0f%% -> %+.0f%% (|aside| %.0f%% -> %.0f%%)'%(k,len(v),100*m(0),100*m(1),100*m(2),100*m(3),100*st.median([abs(q[2]) for q in v]),100*st.median([abs(q[3]) for q in v])))
