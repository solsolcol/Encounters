import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a=s.index("# A: a step further from her son's own head"); b=s.index("# D: she turns to her son as he speaks to her")
new='''# A: a step further from her son's own head, which filled a third of a desktop's picture while she looked for him; and for her daughter's words a step round, from where the two faces stand apart
(S, "          { t: E.rise + 3.5, name: 'her', eye: A_EYE[1], at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 52 },\\n          { t: E.ph - 0.6, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 52 },\\n",
"""          { t: E.rise + 1.9, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.28, CHAIR.z + 0.24], fp: 58, fd: 53 },
          /* (v35.0: her daughter leans to her as she says it, and from where he had stood the two faces were laid one on the other. He steps round as she begins, has them face to face with a hand between, and is behind her brother again as their mother looks round for him) */
          { t: E.Rm + 0.6, name: 'two', eye: A_SIDE, at: A_TWO, fp: 52, fd: 46 },
          { t: E.call - 0.95, name: 'two', eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: A_TWO, fp: 51, fd: 45 },
          { t: E.call + 0.95, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 50 },
          { t: E.ph - 0.6, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 50 },
"""),
'''
s=s[:a]+new+s[b:]
o="A_BACK = [1.72, 1.62, 3.15];"; assert s.count(o)==1; s=s.replace(o,"A_BACK = [1.72, 1.62, 3.15], A_SIDE = [1.52, 1.61, 4.0], A_TWO = [-0.18, 1.16, 4.27];")
s=s.replace("P.group.position.x = MALA_T.x + 0.11 * w; P.group.position.z = MALA_T.z + 0.05 * w; }","P.group.position.x = MALA_T.x + 0.07 * w; P.group.position.z = MALA_T.z + 0.15 * w; }")
assert "0.07 * w" in s
open(p,'w',encoding='utf-8').write(s); print('edited')
