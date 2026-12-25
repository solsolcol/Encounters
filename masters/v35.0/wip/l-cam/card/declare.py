# declare.py <dist> <life.json>: lays each chapter's filmLife at the end of its file (the link broken first, never the shared bytes)
import sys,json,glob,os
D,L=sys.argv[1],json.load(open(sys.argv[2]))
for ch,v in L.items():
    f=glob.glob('%s/assets/%s.*.js'%(D,ch))[0]; s=open(f,encoding='utf-8').read(); os.remove(f)
    # (the stage's two words for an added picture, as its desk would write them in d_play.js)
    if s.count('films: FILMSAPI,')==1: s=s.replace('films: FILMSAPI,',"films: FILMSAPI, filmHead: (n) => cast[n] && cast[n].group, filmCut: (n, how) => { if (how === 'draw') { lodTick(); peopleLevels(); } },")
    s+='\n;(function(){var c=(window.__CHAPTERS__||{})[%s]; if(c) c.filmLife=%s;})();\n'%(json.dumps(ch),json.dumps(v)); open(f,'w',encoding='utf-8').write(s); print('declared',ch,list(v))
