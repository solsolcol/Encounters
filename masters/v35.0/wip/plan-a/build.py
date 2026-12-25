import os,sys,glob,re
P=os.path.dirname(os.path.abspath(__file__)); out=[]; n=0; counts=[]; tally={}; kinds={}
TAG={'1':'TTTSSTTSSDTTSSSSSPS','2':'SSTPPPPPPPPPTDTPPTDPPP','3':'PPPPDPPPDPTPEPPPPPDPPED','4':'PPPPPPPPPPPEP','5':'EEPEETPPDPDTD','6':'PPDPEEPPPETD','7':'EPPEEDDDPPDPEE','8':'DDDDDDD','9':'EEEEPEE','10':'PPPPTEPEETEE','11':'TTTTTTTTTTTETTE'}
g={}; exec(open(P+'/extra1.py',encoding='utf-8').read(),g); exec(open(P+'/extra2.py',encoding='utf-8').read(),g); D,X=g['D'],{**g['X'],**g['X2']}; used=set()
H='| # | is | kind | the thing | what a player sees or hears | his word or the reason | where it lives now | an older chapter today | what must move | cost to a phone | the measure of it | his picks at stake, and how they are kept | shown better by | could break -> proven by | switched per | machine: core min / card min a middle chapter |\n'+'|'+'---|'*16
for f in sorted(glob.glob(P+'/rows/[0-9]*.py'),key=lambda q:int(os.path.basename(q).split('_')[0])):
    d={}; exec(open(f,encoding='utf-8').read(),d); t,note=d['G']; k=os.path.basename(f).split('_')[0]; out.append('### '+t+'\n')
    if note: out.append(note+'\n')
    out.append(H); T=TAG[k]; assert len(T)==len(d['R']),(f,len(T),len(d['R']))
    for j,r in enumerate(d['R']):
        n+=1; c='%s.%d'%(k,j+1); e=X.get(c,['']*6); used.add(c) if c in X else None; b=[e[i] or D[k][i] for i in range(6)]
        if not e[1] and not D[k][1]: b[1]='none of his found: read the chapter\'s own plan first'
        if b[0]=='-': b=['NOT FOR THEM',e[1] or 'the finale\'s alone','-','-','-','0 / 0']
        name={'A':'ADDS','C':'CHANGES HOW IT LOOKS OR SOUNDS','N':'NOBODY SEES IT','H':'THEIRS ALREADY'}.get(b[0],b[0]); kinds[name]=kinds.get(name,0)+1; tally[T[j]]=tally.get(T[j],0)+1; assert len(r)==8,(f,r[0],len(r))
        out.append('| %d | %s | %s | %s |'%(n,T[j],name,' | '.join(x.replace('|','/') for x in [*r,*b[1:]])))
    counts.append((t,len(d['R']))); out.append('')
lost=set(X)-used; assert not lost,lost
inv='\n'.join(out); rd=lambda q: open(P+'/'+q,encoding='utf-8').read() if os.path.exists(P+'/'+q) else ''
head=rd('s0.md').replace('@@N@@',str(n)).replace('@@TALLY@@','; '.join('%s %d'%(k,tally.get(k,0)) for k in 'ESPTD')).replace('@@KINDS@@','; '.join('%s %d'%x for x in kinds.items())); a,b=head.split('@@SPINE@@'); s=a+rd('s1.md')+b+'\n'+inv+'\n'+''.join(rd(q)+'\n' for q in ('s2.md','s3.md','s4.md'))
tmp=P+'/STANDARD.md.new'; open(tmp,'w',encoding='utf-8').write(s); os.replace(tmp,P+'/STANDARD.md'); print(n,tally,kinds,counts,len(s.split()),'words')
