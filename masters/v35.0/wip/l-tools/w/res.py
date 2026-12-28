D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/'
s=open(D+'w/m.out',encoding='utf-8').read()
i=s.index('<<<<<<<'); j=s.index('>>>>>>>'); j=s.index('\n',j)+1
print(s[i:j][:3200])
