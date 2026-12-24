# the expressions of the proof, by the muscles that make them (FACS), in the new set's own names
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from shapes import *
EXPR={
 'fear':       mix(B('browInnerUp',0.85),B('browOuterUp',0.45),B('browDown',0.30),B('eyeWide',1.0),B('mouthStretch',0.50),B('nostrilWide',0.8),{'jawOpen':0.20}),
 'griefheld':  mix(B('browInnerUp',0.75),B('browDown',0.22),B('eyeSquint',0.45),B('mouthFrown',0.45),B('mouthPress',0.45),{'mouthShrugLower':0.42,'mouthShrugUpper':0.34}),
 'relief':     mix(B('browInnerUp',0.30),B('mouthSmile',0.35),B('cheekSquint',0.30),{'jawOpen':0.13,'blink':0.40}),
 'politesmile':mix({'mouthSmile_L':0.48,'mouthSmile_R':0.42},B('cheekSquint',0.12),B('mouthDimple',0.18)),
 'realsmile':  mix({'mouthSmile_L':0.80,'mouthSmile_R':0.74},B('cheekSquint',0.65),B('mouthUpperUp',0.22),{'jawOpen':0.05}),
 'disgust':    mix(B('noseSneer',0.75),B('mouthUpperUp',0.30),B('browDown',0.45),B('eyeSquint',0.45),B('mouthFrown',0.25),{'mouthShrugLower':0.15}),
 'anger':      mix(B('browDown',0.95),B('eyeSquint',0.50),B('noseSneer',0.18),B('mouthPress',0.75),B('nostrilWide',0.9),{'jawForward':0.15}),
 'surprise':   mix(B('browInnerUp',0.85),B('browOuterUp',0.85),B('eyeWide',1.0),{'jawOpen':0.30})}
if __name__=='__main__':
    who=sys.argv[1]; names=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else list(EXPR); yaws=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '0,40').split(',')]; r=Full(who)
    for n in names:
        for y in yaws: save(r.shot(EXPR[n],y),F+'/pic/x-%s-%s-%d.png'%(who,n,y))
    print(who,names,'done')
