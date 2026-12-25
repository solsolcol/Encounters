#!/bin/bash
# pack.sh [all] · THE READY MACHINE PUT AWAY WHOLE, FOR THE NEXT ONE (24 Dec 2026: a second machine took 948 seconds to be ready, 26 credits spent before its first job: 324 s of apt and of downloads, 202 s of git fetching 8,843 files one checkout's worth at a time, and five minutes of copying 900 small files off the network disk).
# all.sh runs it behind everything else once a build and its films have gone home, and it does its work once an hour (nice 19: a minute of one core, and the cores are the narrow place: what is newer than the archive costs the next machine a few seconds); up.sh unpacks what it wrote. In /workspace/up (it outlives every machine):
#   sys-*.tgz   every system file laid since this machine began (apt's, 20,000 of them), the machine it was laid on known by its own list of packages (`base`): it is unpacked only on the same one
#   kit-*.tgz   node, the browser, python with opencv     nv-*.tar   the card driver's store of compiled programs (a page opens in half the processor with it)
#   tree-*.tgz  the project: its files, its packages, its history but for the one great pack of it, and links.tsv: which of its files are the live build's own bytes (1,700 MB of 2,750), left out here because the site gives them sixty times quicker than this disk. Written again once an hour; the others only when they are missing, have changed or are a day old (`all`: every one, now)
#   git-*.tar   the great pack (3.5 GB: every version of every file this machine ever had), brought in behind the work once the lanes run: until it stands, git asks GitHub for what it lacks
# (THE NETWORK DISK READS A FILE FOR THE FIRST TIME AT 50 TO 120 MB A SECOND, however many read at once; the live site gave 1,727 MB in 8 seconds. So as little as can be is kept here, and what presses together is pressed)
#   ready.txt   written last, moved into its place: which file of each, how many bytes, the project's commit. A file is never written over: the ones it names stay whole while somebody reads them, and go when the next ones stand
U=${UPDIR:-/workspace/up}; mkdir -p "$U"; exec 9> /root/pack.lock; flock -n 9 || { echo "another is packing"; exit 0; }; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }; S=$(date -u +%m%d%H%M%S); [ -f /root/env.sh ] && . /root/env.sh
was() { sed -n "s/^$1 //p" "$U/ready.txt" 2>/dev/null; }; bytes() { stat -c %s "$1" 2>/dev/null || echo 0; }; whole() { set -- $(was "$1"); [ -n "$1" ] && [ "$(bytes "$U/$1")" = "$2" ]; }; old() { set -- $(was "$1"); [ -n "$(find "$U/$1" -mmin +1440 2>/dev/null)" ]; }
[ "$1" = all ] || ! whole tree || [ -n "$(find "$U/$(was tree | cut -d' ' -f1)" -mmin +60 2>/dev/null)" ] || { echo "packed less than an hour ago: enough"; exit 0; }
# what stood here before anything was laid: up.sh keeps the list; a machine set up before it did is read back from apt's own log
[ -s /root/base.txt ] || python3 -I - > /root/base.txt <<'P'
import subprocess,time,os
boot=time.strftime('%Y-%m-%d %H:%M:%S',time.gmtime(time.time()-float(open('/proc/uptime').read().split()[0])))
now=dict(l.rsplit('=',1) for l in subprocess.run(['dpkg-query','-W','-f','${Package}:${Architecture}=${Version}\n'],capture_output=True,text=True).stdout.split('\n') if l)
for l in reversed([l.split() for l in open('/var/log/dpkg.log') if l[:19]>=boot]):
    if l[2]=='install': now.pop(l[3],None)
    elif l[2]=='upgrade': now[l[3]]=l[4]
print('\n'.join(sorted(k+'='+v for k,v in now.items())))
P
BASE=$(sort /root/base.txt | sha1sum | cut -c1-12); H=$(git -C /root/enc log -1 --format=%h); out() { echo "$1 $(basename "$2") $(bytes "$2")" >> "$U/new.txt"; }; keep() { echo "$1 $(was "$1")" >> "$U/new.txt"; }
echo "base $BASE" > "$U/new.txt"; echo "head $H" >> "$U/new.txt"; echo "build $(sed -n 's/^BUILD = "\([0-9]*\)".*/\1/p' /root/enc/build.py)" >> "$U/new.txt"; echo "lock $(sha1sum < /root/enc/package-lock.json | cut -c1-12)" >> "$U/new.txt"; echo "made $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$U/new.txt"
# the system: whatever has changed since the machine began, but its own names, its card's driver, its logs and what is packed below
N=$(grep -c " install \| upgrade " /var/log/dpkg.log); if [ "$1" = all ] || ! whole sys || [ "$(was packages)" != "$N" ] || [ "$(was base)" != "$BASE" ]; then
  find / -xdev \( -path /root -o -path /proc -o -path /sys -o -path /dev -o -path /tmp -o -path /run -o -path /var/log -o -path /var/cache -o -path /var/tmp -o -path /__modal -o -path /workspace -o -path /home -o -path /mnt -o -path /opt/venv -o -path /var/lib/apt/lists \) -prune -o -newerct "$(uptime -s)" \( -type f -o -type l \) -print 2>/dev/null | grep -v -i "nvidia\|libcuda\|libnv\|^/etc/hostname$\|^/etc/hosts$\|^/etc/resolv.conf$\|^/etc/mtab$\|^/etc/machine-id$\|^/etc/ld.so.cache$" | sed 's#^/##' > /root/sys.lst
  tar cf - -C / -T /root/sys.lst 2>/dev/null | gzip -1 > "$U/sys-$S.tgz"; out sys "$U/sys-$S.tgz"; say "the system: $(wc -l < /root/sys.lst) files"; else keep sys; fi; echo "packages $N" >> "$U/new.txt"
# the tools
C=$(cat /root/chrome.path 2>/dev/null || cat /workspace/chrome.path); C=$(echo "$C" | sed 's#.*/pw/##'); K="$(node -v) $C $(ls /root/mp/lib/python3*/site-packages 2>/dev/null | sha1sum | cut -c1-8)"; if [ "$1" = all ] || ! whole kit || [ "$(was tools)" != "$K" ]; then
  W=/workspace; [ -x /root/node/bin/node ] && W=/root; tar cf - -C $W node "pw/${C%%/*}" $(cd $W && ls -d pw/ffmpeg-* 2>/dev/null) -C /root mp | gzip -1 > "$U/kit-$S.tgz"; out kit "$U/kit-$S.tgz"; say "the tools: $K"; else keep kit; fi; echo "tools $K" >> "$U/new.txt"; echo "chrome $C" >> "$U/new.txt"
# the driver's store: its lists before what they list, so a list never names what the copy has not got (pages are writing into it)
V=${__GL_SHADER_DISK_CACHE_PATH:-$HOME/.cache/nvidia}; if [ -d "$V/GLCache" ] && { [ "$1" = all ] || ! whole nv || old nv; }; then (cd "$V" && find GLCache -type f | awk '{print (/\.toc$/ ? 0 : 1) " " $0}' | sort | cut -d' ' -f2-) > /root/nv.lst; tar cf "$U/nv-$S.tar" -C "$V" -T /root/nv.lst 2>/dev/null; out nv "$U/nv-$S.tar"; say "the compiled programs"; else keep nv; fi
# the project, from a copy of its own (hard links, a few seconds): a build that begins meanwhile pulls, builds and moves its own. Its history holds the finale's parts as well, whatever this machine had of them, and is told to know a file by its size and its second, so that nothing is read again after the unpacking; the list of its folders goes along in a small pack of its own (they lie in the great one: without them git asked GitHub for each folder by itself, 275 times)
P=/root/pk; rm -rf /root/pk; mkdir -p $P; cp -al /root/enc $P/enc; cp -al /root/dist $P/dist; rm -f $P/enc/.git/index.lock; cd $P/enc; git config core.checkStat minimal; git config core.trustctime false; git config gc.auto 0; rm -f .git/gc.log; git checkout -q -f HEAD -- . ; git sparse-checkout add src assets tools masters/v33.0 docs/inventory > /dev/null 2>&1; git clean -fdq; git status --short | grep -v '^??' | head -3; T=$(git rev-list --objects --filter=blob:none HEAD | cut -d' ' -f1 | git pack-objects -q .git/objects/pack/pack) && : > .git/objects/pack/pack-$T.promisor; H=$(git log -1 --format=%h); sed -i "s/^head .*/head $H/" "$U/new.txt"; say "the project's copy at $H"; cd /root
python3 -I - "$P" <<'P'
# what goes into the project's file: every file of it but the great pack, what only a build leaves behind, and what the live build holds byte for byte (the same file on this disk: a build is made of links): those are named, with their second
import os, sys
P = sys.argv[1]; D = P + '/dist'; ino = {}; out = []; link = []
for p, _, F in os.walk(D):
    for f in F: q = os.path.join(p, f); ino[os.lstat(q).st_ino] = os.path.relpath(q, D)
for p, d, F in os.walk(P + '/enc'):
    r = os.path.relpath(p, P); d[:] = [x for x in d if not (r == 'enc' and x == 'dist')]
    if not d and not F: out.append(r)
    for f in F:
        q = os.path.join(p, f); s = os.lstat(q); n = os.path.relpath(q, P)
        if n in ('enc/hellnote.html', 'enc/wrapped.html') or n.startswith('enc/') and n.count('/') == 1 and n.endswith(('.zip', '.tar')): continue
        if '/objects/pack/' in n and os.path.exists(q.rsplit('.', 1)[0] + '.pack') and os.path.getsize(q.rsplit('.', 1)[0] + '.pack') > 200 << 20: continue
        if s.st_ino in ino and s.st_size > 4096 and '.git/' not in n: link.append(f'{ino[s.st_ino]}\t{n}\t{s.st_mtime_ns}'); continue
        out.append(n)
open(P + '/links.tsv', 'w').write('\n'.join(link) + '\n'); open('/root/tree.lst', 'w').write('links.tsv\n' + '\n'.join(out) + '\n'); print(len(out), 'files;', len(link), 'more are the build\'s own')
P
tar cf - -C $P -T /root/tree.lst | gzip -1 > "$U/tree-$S.tgz"; out tree "$U/tree-$S.tgz"; say "the project"
B=$(cd $P/enc/.git/objects/pack && find . -name '*.pack' -size +200M | sed 's#^\./##;s/\.pack$//' | sort); if [ "$1" = all ] || ! whole git || [ "$(was great)" != "$(echo $B)" ]; then tar cf "$U/git-$S.tar" -C $P/enc/.git/objects/pack $(cd $P/enc/.git/objects/pack && for b in $B; do ls $b.*; done); out git "$U/git-$S.tar"; say "its great pack"; else keep git; fi; echo "great $(echo $B)" >> "$U/new.txt"; rm -rf /root/pk
sync; mv "$U/ready.txt" "$U/ready.was" 2>/dev/null; mv "$U/new.txt" "$U/ready.txt"; for f in "$U"/*.tar "$U"/*.tgz; do grep -q " $(basename "$f") " "$U/ready.txt" "$U/ready.was" 2>/dev/null || rm -f "$f"; done; say "PACKED $(du -sm "$U" | cut -f1) MB: $(tr '\n' ';' < "$U/ready.txt")"
