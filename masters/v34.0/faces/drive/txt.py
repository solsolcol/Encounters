import re,html,sys
s=open(sys.argv[1],encoding='utf8',errors='ignore').read()
s=re.sub(r'<(script|style|svg|noscript)[^>]*>.*?</\1>','',s,flags=re.S); s=re.sub(r'<(br|/p|/li|/h\d|/tr|/div)[^>]*>','\n',s); s=re.sub(r'<[^>]+>',' ',s); s=html.unescape(s); s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s); print(s)
