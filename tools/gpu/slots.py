#!/usr/bin/env python3
"""slots.py [--from N] [--links FILE] [--record FILE] <media id> [<media id> ...] · SIX UPLOAD ADDRESSES TO THE RENTED MACHINE FOR THE PRICE OF ONE LINE (24 Dec 2026). A signed address is 1,800 characters; pasted into a command it costs thousands of words each time.
Ask mcp__Higgsfield__media_upload for files r1.tar ... r6.tar in one call; give this the six ids it answered. It finds the addresses in this session's own record on this machine, sends all but the first, encrypted, through the first (each address takes ONE upload),
and prints the short command the machine is to run: the addresses then lie there as /root/u/r2 ... r6, ready for `all.sh "$(cat /root/u/r2)" ...`; what is sent comes home from the plain link printed beside each. --from 11 lays them as r11, r12 ...: use a number above what still lies there (the machine takes the lowest first). --links adds the plain links, in order, to the file tools/conveyor.py reads. Nothing is written into the project: signed addresses are secrets.
THE ANSWER ITSELF IS LONG: ten addresses are some 40,000 words' worth in the record of whoever asks. Let a small helper ask (the Agent tool, model haiku: "call mcp__Higgsfield__media_upload once with these ten files, answer with the ten media ids and nothing else")
and give its own record here: --record <the helper's output file>. The one who runs the work reads ten ids instead.
"""
import glob, os, re, secrets, string, subprocess, sys, tempfile
A = sys.argv[1:]; opt = lambda k, d: (lambda i: (A.pop(i), A.pop(i))[1])(A.index(k)) if k in A else d; N0 = int(opt('--from', '2')); LINKS = opt('--links', ''); REC = opt('--record', ''); ids = A; J = REC or max(glob.glob(os.path.expanduser('~/.claude/projects/*/*.jsonl')), key=os.path.getmtime); got = {}
with open(J, 'rb') as f:                                                       # (read as a stream: the record is larger than this machine's memory)
    f.seek(0, 2); n = f.tell(); f.seek(max(0, n - 60_000_000)); tail = b''
    pat = re.compile(rb'https://upload\.higgsfield\.ai/([A-Za-z0-9_]+)/([0-9a-f-]{36})\.tar\?[^"\' \\]*?X-Amz-Signature=[0-9a-f]{64}')
    while True:
        b = f.read(4_000_000)
        if not b: break
        for m in pat.finditer(tail + b):
            i = m[2].decode()
            if i in ids: got[i] = (m[0].decode(), m[1].decode())
        tail = (tail + b)[-6000:]
miss = [i for i in ids if i not in got]
if miss: sys.exit('no address in the record for: ' + ', '.join(miss))
key = ''.join(secrets.choice(string.ascii_letters + string.digits) for _ in range(24)); body = ''.join(f'{i} {got[i][0]}\n' for i in ids[1:])
with tempfile.TemporaryDirectory() as d:
    e = subprocess.run(['openssl', 'enc', '-aes-256-cbc', '-pbkdf2', '-salt', '-pass', 'pass:' + key, '-out', d + '/s'], input=body.encode()); assert e.returncode == 0
    c = subprocess.run(['curl', '-sS', '-X', 'PUT', '-H', 'Content-Type: application/octet-stream', '-H', 'If-None-Match: *', '-w', '%{http_code}', '--data-binary', '@' + d + '/s', got[ids[0]][0]], capture_output=True, text=True).stdout.strip()
home = f'https://d2ol7oe51mr4n9.cloudfront.net/{got[ids[0]][1]}'
print('sent', c); print(f"on the machine:\ncd /root/u; curl -sSf -o s {home}/{ids[0]}.tar; openssl enc -d -aes-256-cbc -pbkdf2 -pass pass:{key} -in s | (n={N0}; while read -r i u; do echo \"$u\" > r$n; n=$((n+1)); done); rm s; wc -c r*")
for n, i in enumerate(ids[1:], N0): print(f'r{n} comes home from {home}/{i}.tar')
if LINKS: open(LINKS, 'a').write(''.join(f'{home}/{i}.tar\n' for i in ids[1:])); print('links added to', LINKS)
