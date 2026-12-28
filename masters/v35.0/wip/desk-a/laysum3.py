import sys,subprocess,shutil,os,hashlib
T=sys.argv[1]
subprocess.check_call(["tar","xzf","/root/da/k2/sum3.tgz","-C",T,"--exclude=laysum3.py"])
for f in ("p55zav.glb","p55cheryl.glb"):
    a=T+"/assets/"+f; shutil.copyfile(a,a+".own"); os.replace(a+".own",a)      # (a copy of our own: the tree is hard links, and the tools write in place)
subprocess.check_call(["sh","masters/v33.0/people/calm.sh"],cwd=T,stdout=open("/root/da/calm.txt","w"),stderr=subprocess.STDOUT)
print("the sum laid", [hashlib.sha1(open(T+"/assets/"+f,"rb").read()).hexdigest()[:12] for f in ("p55zav.glb","p55cheryl.glb","w55worn.glb")])
