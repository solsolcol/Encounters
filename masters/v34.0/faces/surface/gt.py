# gt.py <url> <name>: fetch a page, keep it, print its text (tags dropped)
import sys, subprocess, re, html, os
W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/web/'
u, n = sys.argv[1], sys.argv[2]; f = W + n + '.html'
r = subprocess.run(['curl','-sS','-L','-m','50','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36','-o',f,'-w','%{http_code} %{size_download} %{content_type}',u],capture_output=True,text=True)
s = open(f, encoding='utf-8', errors='replace').read() if os.path.exists(f) else ''
s = re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>', ' ', s); s = re.sub(r'(?i)<(br|/p|/div|/li|/h\d|/tr|/td|/th)[^>]*>', '\n', s); s = re.sub(r'(?s)<[^>]+>', ' ', s); s = html.unescape(s); s = re.sub(r'[ \t\xa0]+', ' ', s); s = re.sub(r'\n\s*\n+', '\n', s)
open(W + n + '.txt', 'w').write(s); print(n, r.stdout, r.stderr[:120], len(s))
