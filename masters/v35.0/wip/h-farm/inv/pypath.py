import pathlib
p=pathlib.Path('/home/user/Encounters/tools/farm/card.py'); s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""        env = dict(os.environ, FARM_OUT=str(o),""", """        env = dict(os.environ, PATH=('/root/mp/bin:' if os.path.isdir('/root/mp/bin') else '') + os.environ['PATH'], FARM_OUT=str(o),""")
rep("""FARM_NAME=j['name'], **({'LEAN': LEAN}""", """FARM_NAME=j['name'],      # (its python3 is the one that reads pictures: cv2, numpy)
                   **({'LEAN': LEAN}""")
import ast; ast.parse(s); q=p.with_name('card.py.new'); q.write_text(s,encoding='utf-8'); q.replace(p); print('laid')
