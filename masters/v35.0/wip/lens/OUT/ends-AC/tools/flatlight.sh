#!/bin/bash
# the flat's light on a machine of GitHub's: the tip with my parts laid on it (--patch), built there; the flat out of it, traced
O=${FARM_OUT:-/tmp}/light; mkdir -p $O; nproc; time sh masters/v32.0/light/make.sh $O ${1:-1500}; rm -f $O/bake; gzip -9 -k $O/flat.bin; rm -f $O/flat.bin; ls -la $O | awk '{print $5,$9}'
