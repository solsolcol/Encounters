# merge.py <notes.txt> <new acting> : a line's acting written again (feelings, turns, what is done on a word, what stays, who listens), its header and its looks kept as they stand
import sys, re
N, A = sys.argv[1], sys.argv[2]; new, k = {}, None
for l in open(A, encoding='utf-8').read().split('\n'):
    if re.fullmatch(r'[a-z]{2}\d\d\w+', l): k = l; assert k not in new, k; new[k] = []; continue
    if l.strip(): new[k].append(l)
out, cur, used = [], None, set()
def flush(b):
    if not b: return
    m = re.match(r'# (\w+) \| ', b[0]); key = m[1] if m else None
    if key not in new: out.extend(b); return
    looks = [l for l in b if l.startswith('Looks')]; tail = [] if b[-1].strip() else ['']; body = new[key]; i = next((j for j, l in enumerate(body) if l.startswith(('On ', 'After', 'Listening', 'At '))), len(body)); used.add(key)
    out.extend([b[0]] + body[:i] + looks + body[i:] + tail)
for l in open(N, encoding='utf-8').read().split('\n'):
    if re.match(r'# \w+ \| \w+ \| ', l): flush(cur); cur = [l]
    elif l.startswith('#') and not re.match(r'# \w+ \| ', l) and cur is not None: flush(cur); cur = None; out.append(l)
    elif cur is not None: cur.append(l)
    else: out.append(l)
flush(cur); miss = set(new) - used; assert not miss, 'no such line: %s' % sorted(miss)
open(N, 'w', encoding='utf-8').write('\n'.join(out)); print(len(used), 'lines written again')
