import re,sys
s=open('/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/src/voicelines.js',encoding='utf-8').read()
pat=sys.argv[1] if len(sys.argv)>1 else r'..54[oft]'
for m in re.finditer(r"['\"]?((?:bn|rs|ly|ry|zv|js|ds|ml)54[a-zA-Z]+\d+[a-z]?)['\"]?\s*[,:]\s*(.{0,420})",s):
    if re.match(pat,m[1]): print(m[1],'|',m[2][:260].replace('\n',' '))
