import re,html,sys
s=open(sys.argv[1],encoding='utf-8',errors='replace').read()
s=re.sub(r'(?is)<(script|style|svg|noscript)[^>]*>.*?</\1>',' ',s); s=re.sub(r'(?i)<(br|/p|/div|/li|/h\d|/tr|/pre)[^>]*>','\n',s); s=re.sub(r'<[^>]+>',' ',s); s=html.unescape(s); s=re.sub(r'[ \t\u00a0]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s); print(s)
