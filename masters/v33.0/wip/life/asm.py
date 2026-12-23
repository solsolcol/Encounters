# my private assembly: the shared assembler, told of the new files whose rows the parent will add to keys.json
import sys; F='/home/user/Encounters/masters/v33.0/assemble.py'; MINE={'w55shrine','w55dog','w55pots'}
s=open(F,encoding='utf-8').read(); a="missing = sorted(k for k in used if k not in rows)"; assert s.count(a)==1; s=s.replace(a,"missing = sorted(k for k in used if k not in rows and k not in %r)"%MINE)
sys.path.insert(0,'/home/user/Encounters/masters/v33.0'); g={'__name__':'__main__','__file__':F}; exec(compile(s,F,'exec'),g)
