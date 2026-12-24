#!/bin/sh
# make.sh (v34.0) <a scratch folder> · THE BODIES' OWN SOFT SHADE, assets/p55sky.glb, made again from the shipped bodies. tools/light/shade.sh does it for every chapter now and says how (v35.0); this is the finale's word for it, masters/v33.0/light/light.json its table
exec sh "$(dirname "$0")/../../../tools/light/shade.sh" e5c5 "$@"
