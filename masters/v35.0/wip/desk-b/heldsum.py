# what the held chapter's parts make today, written beside the sum its file is held at
import sys,json,importlib.util
R=sys.argv[1]; p=importlib.util.spec_from_file_location('a',R+'tools/assemble.py'); A=importlib.util.module_from_spec(p); sys.dont_write_bytecode=True; p.loader.exec_module(A)
for k,f in sorted(A.configs().items()):
    C=A.config(k)
    if C.get('ahead'): b=A.assemble(C,tests=False)[0]; assert A.sha(open(R+C['out'],'rb').read())==C['ahead']['file']; A.hold(C,made=A.sha(b)); print(k,'held at',C['ahead']['file'][:12],'its parts make',A.sha(b)[:12])
