# the judge's folder of cut 11: the three pairs that were lost, one of them with its sides changed over so that no side is always the same version
import cv2, json, os, shutil, numpy as np
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/'; I=D+'in11/judge11/'; O=D+'judge-e5c4-11/'; os.makedirs(O,exist_ok=True); K=json.load(open(D+'in11/judge11.key.json'))
for n in (1,2,3):
    p='pair%02d'%n; swap=(n==2)
    for s in 'XY':
        src=I+p+(('Y' if s=='X' else 'X') if swap else s)+'.jpg'
        if not swap: shutil.copyfile(src,O+p+s+'.jpg'); continue
        im=cv2.imread(src); im[:56,:700]=30; cv2.putText(im,'pair %d   %s'%(n,s),(14,40),0,1.1,(255,255,255),2,cv2.LINE_AA); cv2.imwrite(O+p+s+'.jpg',im,[1,92])
    if swap: K[p]['X'],K[p]['Y']=K[p]['Y'],K[p]['X']
json.dump(K,open(D+'judge-e5c4-11.key.json','w'),indent=1); print(json.dumps(K))
open(O+'ASK.txt','w').write("""Three moments of one 3D story game, each in two versions, X and Y (pair01X.jpg beside pair01Y.jpg, and so on). You are not told which is which, nor what was changed.
Each picture is A MOVING STRIP: the same seconds of the same film in both versions, eight pictures for a phone (four across, then the next row) or six for a desktop (two across), a quarter to a third of a second apart. Read them as movement: 1, 2, 3 ...
The story, so that you know what you look at: a man takes nine people on foot, at night, along a road past a haunted hospital, and they end under a tree. You see through his own eyes: the picture turns as he turns his head, and moves as he walks.
Pair 1: the next morning, some of them come in at his door. Pair 2: under the tree a woman screams (just before the first picture) and they all run. Pair 3: another morning, five of them come in at his door (a desktop's wide picture).
In pair 2 the film cuts to another shot inside the strip, in both versions.

Open every picture at its full size, one at a time. For each pair, in this order:
  1. IS ANYTHING WRONG as people or as a film, in X or in Y: somebody standing, walking, running or turning as no real person does; one body inside another, in a wall or in a door; somebody who jumps from one place or one pose to the next between two pictures; people who all move at one moment like machines; a picture that jumps where a head would turn; a thing or a light that comes or goes in one picture; a face cut by the edge of the picture while the picture is about that face? Say which version, which picture of the strip, and what.
  2. WHICH MOVES MORE LIKE REAL PEOPLE AND A REAL FILM: X, Y, or the same? How sure are you, 1 to 5? One sentence why.
  3. IS ANYBODY OR ANYTHING OF THE STORY SEEN in one version and lost in the other? Who or what.
Then one line a pair:  <number>: X or Y or =, sureness, the reason in a few words.
The faces, the clothes and the places are the same in both versions; judge how people MOVE and stand, and where.
""")
