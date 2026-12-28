"""named.py · A PAINT MADE IN A CHAPTER'S CODE IS CALLED BY ITS OWN NAME (28 Dec 2026, src/place: a wall's paint is told from a table's by what the chapter calls it). `const matWall = new THREE.MeshStandardMaterial({..})` goes into the build as `const matWall = window.__nm(new THREE.MeshStandardMaterial({..}), 'matWall')`: the same thing, with its name on it (main.js __nm: only a material that has none).
   The chapter's own file is never touched. python3 tools/named.py <file>: what it would name."""
import re, sys
HEAD = re.compile(r"(?<![\w.$'\"])(?:(?:const|let|var)\s+)?([A-Za-z_$][\w$]*)\s*[=:]\s*(?=((?:[A-Za-z_$][\w$]*\(\s*)?new THREE\.Mesh(?:Standard|Physical|Lambert|Phong|Toon)Material\(|[A-Za-z_$][\w$]*\(\s*\{[^{}\n]{0,400}?\b(?:roughness|color|map)\s*[:,]))")
def end(s, i):      # from an open bracket to past the one that closes it; words, templates and remarks passed over
    d, n = 0, len(s)
    while i < n:
        c = s[i]
        if c in '([{': d += 1
        elif c in ')]}':
            d -= 1
            if d == 0: return i + 1
        elif c in '\'"':
            j = i + 1
            while j < n and s[j] != c: j += 2 if s[j] == '\\' else 1
            i = j
        elif c == '`':
            j, k = i + 1, 0
            while j < n and not (s[j] == '`' and k == 0):
                if s[j] == '\\': j += 2; continue
                if s[j:j + 2] == '${': k += 1; j += 2; continue
                if s[j] == '}' and k: k -= 1
                j += 1
            i = j
        elif s[i:i + 2] == '//': i = s.find('\n', i); i = n if i < 0 else i
        elif s[i:i + 2] == '/*': i = s.find('*/', i) + 1
        i += 1
    return -1
def named(s, told=None):
    out, at = [], 0
    for m in HEAD.finditer(s):
        if m.start() < at: continue
        a = m.end(); b = s.index('(', a)
        if s.startswith('new ', a): b = s.index('(', a)
        z = end(s, b)
        if z < 0 or z - a > 4000: continue
        t = s[z:z + 1]
        if t in '.[(': continue      # (something is asked of it at once: `.clone()`)
        if len(m[1]) < 3 or m[1] in ('default', 'case', 'return', 'color', 'emissive', 'map', 'material', 'mat', 'lit', 'metal', 'tint', 'made', 'out', 'res', 'own', 'one', 'base', 'std', 'args', 'opts', 'opt', 'pic'): continue      # (a helper's own word for whatever it makes: who asked for it has the name)
        out += [s[at:a], 'window.__nm(', s[a:z], ", '%s')" % m[1]]; at = z
        if told is not None: told.append(m[1])
    out.append(s[at:]); return ''.join(out)
if __name__ == '__main__':
    for f in sys.argv[1:]: t = []; named(open(f, encoding='utf-8').read(), t); print(f, len(t), ' '.join(t))
