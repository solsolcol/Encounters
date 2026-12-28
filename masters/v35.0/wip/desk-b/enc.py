import sys,subprocess
R=sys.argv[1]; subprocess.run([sys.executable,'-I','/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-base/desk-b/recenc.py',R+'tools/gpu/rec.mjs'],check=True)
p=R+'tools/gpu/changed.py'; s=open(p,encoding='utf-8').read(); a="[a2][b2]blend=all_mode=difference,"; assert s.count(a)==1; s=s.replace(a,"[a2]format=gbrp[a3];[b2]format=gbrp[b3];[a3][b3]blend=all_mode=difference,"); open(p,'w',encoding='utf-8').write(s); print('the difference drawn in its own colours')
