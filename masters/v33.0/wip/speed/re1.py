p='/home/user/Encounters/tools/probes/e5c5price.mjs'; s=open(p,encoding='utf-8').read()
a="C.at = async (t) => { E.cine.seek(t); await fr(); await fr();"; assert s.count(a)==1
s=s.replace(a,"C.at = async (t) => { E.cine.seek(t); await fr(); await new Promise(r => setTimeout(r, 300)); await fr(); await fr();   /* (a page that draws nothing runs sixty frames a second: what picks its level a few times a second is given the time) */")
open(p,'w',encoding='utf-8').write(s)
p='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/speed/chain.sh'; s=open(p).read()
s=s.replace("go 1700 pmine ","go 1700 pmine2 ").replace("go 1700 pbase ","go 1700 pbase2 ").replace("esac; done;","""  live) go 1700 p167n "held at the end" T=0,112,1 timeout 2400 sh tools/bslot.sh node tools/probes/e5c5price.mjs;;
esac; done;""").replace("go() { need","L=$A/chain-$$.log\ngo() { need").replace(">> $A/chain.log",">> $L")
open(p,'w').write(s); print('patched')
