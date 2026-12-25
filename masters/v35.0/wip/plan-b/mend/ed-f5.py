import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
assert s.count("at: A_TWO, fp: 5")==2
s=s.replace("eye: A_SIDE, at: A_TWO, fp: 52, fd: 46 }","eye: A_SIDE, at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 52, fd: 47 }")
s=s.replace("eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: A_TWO, fp: 51, fd: 45 }","eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 51, fd: 46 }")
s=s.replace("has them face to face with a hand between, and is","has them face to face with a hand between (on a desktop the empty chair beside them and his teacher beyond it, whole), and is")
s=s.replace("A_TWO = [-0.18, 1.16, 4.27];","A_TWO = [-0.18, 1.16, 4.27], A_CHAIR = [-0.18, 1.17, 3.98];")
assert s.count("A_CHAIR")==3
open(p,'w',encoding='utf-8').write(s); print('edited')
