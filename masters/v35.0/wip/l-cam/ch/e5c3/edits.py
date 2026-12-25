KEY = 'e5c3'
# E5-MOVE's one row for the old assembler (its assemble.py)
E = [('@edits', "u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);", "u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : B.ease === 'turn' ? x0 * x0 * x0 * (10 - 15 * x0 + 6 * x0 * x0) : B.ease === 'drop' ? (x0 < 0.82 ? x0 * x0 / 0.82 : 1 - (1 - x0) * (1 - x0) / 0.18) : smo(x0);")]
