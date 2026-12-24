#!/bin/bash
# lean.sh · LIGHTPANDA, THE ONE LEAN BROWSER THAT DOES ANY OF OUR WORK (24 Dec 2026; docs/research/V34.0-GPU-TOOLS.md): it draws nothing, and the motion check draws nothing. Fetched once, from its makers' own image on Docker Hub, into /workspace/lp (it outlives the machine); a tool, never part of the game (AGPL-3.0, unchanged).
#   source /root/env.sh; bash tools/gpu/lean.sh; LEAN=/workspace/lp/lightpanda QUICK=1 PAGES=8 node tools/filmcheck/filmcheck.mjs
# Measured five times turn about with Chrome, 26 films of 26 the same to the last digit every time: 23 s against 23 with the machine quiet, 24 to 38 against 35 to 55 with it full; half the memory. Another version than the one measured: both once, and the two last.json laid side by side.
W=${1:-/workspace/lp}; [ -x $W/lightpanda ] || { mkdir -p $W; python3 - "$W" <<'E'
import json,sys,urllib.request as u,tarfile,io,os
R='lightpanda/browser'; W=sys.argv[1]; g=lambda a,h={}: u.urlopen(u.Request(a,headers=h),timeout=90).read(); t=json.loads(g(f'https://auth.docker.io/token?service=registry.docker.io&scope=repository:{R}:pull'))['token']
H={'Authorization':'Bearer '+t,'Accept':'application/vnd.oci.image.index.v1+json,application/vnd.docker.distribution.manifest.list.v2+json,application/vnd.oci.image.manifest.v1+json,application/vnd.docker.distribution.manifest.v2+json'}; m=json.loads(g(f'https://registry-1.docker.io/v2/{R}/manifests/latest',H))
if 'manifests' in m: m=json.loads(g(f"https://registry-1.docker.io/v2/{R}/manifests/{[x for x in m['manifests'] if x['platform']['architecture']=='amd64'][0]['digest']}",H))
for l in m['layers']:
    for x in (f:=tarfile.open(fileobj=io.BytesIO(g(f"https://registry-1.docker.io/v2/{R}/blobs/{l['digest']}",{'Authorization':'Bearer '+t})))).getmembers():
        if x.isfile() and x.name.endswith('bin/lightpanda'): open(W+'/new','wb').write(f.extractfile(x).read()); os.chmod(W+'/new',0o755); os.replace(W+'/new',W+'/lightpanda')
E
}; echo "$($W/lightpanda version 2>&1 | head -1), $(sha256sum $W/lightpanda | cut -c1-16) (measured: 1.0.11-rc1.13617, d3e5a981825aee8e)"
