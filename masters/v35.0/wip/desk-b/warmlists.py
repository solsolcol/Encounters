# what a phase asks for once and nobody had made ready (H-OWED's exam: heard silent in real plays, 24 and 25 Dec 2026)
import sys
R=sys.argv[1]
def rep(p,a,b):
    s=open(R+p,encoding='utf-8').read(); assert s.count(a)==1,(p,s.count(a),a[:100]); open(R+p,'w',encoding='utf-8').write(s.replace(a,b)); print(p)
rep('masters/v31.0/parts/c_play.js',"retreat: /^(ds53b[1-4]|zv53e1)$/","retreat: /^(ds53b[1-4]|zv53e1|zv53g[1-4])$/")
rep('masters/v32.0/parts/c_play.js',"back: /^(zv|ry|js|ly|ds|bn|rs|ml)54b\\d+$/, tree: /^(zv|ry|ly)54t\\d+$/","back: /^((zv|ry|js|ly|ds|bn|rs|ml)54b|zv54u)\\d+$/, tree: /^((zv|ry|ly)54t|zv54u)\\d+$/")
rep('masters/v28.0/parts/c_psound.js',"'u5m15endA', 'u5m16endB', 'u5m17endC', 'u5m18endD'] };","'u5m15endA', 'u5m16endB', 'u5m17endC', 'u5m18endD',\n                            'co5t7'] };      // (his \"Take your time.\", thirty seconds into the question: asked for once, and silent the first time)")
rep('masters/v29.0/parts/c_play.js',"                 'u51brass'],                                                // (R110: the seesaw's good taps)","                 'u51brass',                                                 // (R110: the seesaw's good taps)\n                 'u51wave'],                                                 // (the night's first wave, asked for in the frame that phase begins: made ready in this one)")
# (episode 5 chapter 2 is held as it is live, its parts ahead of it: the same words in the file and in the part, and its page told the file's new sum)
import hashlib,json
T=("'u52vison', 'u52visoff', 'u52stlook', 'u52phi5', 'u52heart'],\n      safe: ['u52scrape',","'u52vison', 'u52visoff', 'u52stlook', 'u52phi5', 'u52heart',\n              'u52mrtin', 'u52mrtout'],                                      // (the night's trains, fourteen seconds each: the first of them went by without a sound)\n      safe: ['u52mrtin', 'u52mrtout', 'u52scrape',")
for p in ('masters/v30.0/parts/c_play.js','src/chapters/e5/e5c2.js'): rep(p,*T)
p='masters/v30.0/chapter.json'; t=open(R+p,encoding='utf-8').read(); was=json.loads(t)['ahead']['file']; now=hashlib.sha1(open(R+'src/chapters/e5/e5c2.js','rb').read()).hexdigest(); assert t.count(was)==1; open(R+p,'w',encoding='utf-8').write(t.replace(was,now)); print('held at',now[:12],'was',was[:12])
rep('masters/v25.0/parts/b_build3.js',"'x2fridge', 'x2wallet'];\n","'x2fridge', 'x2wallet', 'x2shutter'];      // (x2shutter: in the black at the shop's end, asked for once)\n")
