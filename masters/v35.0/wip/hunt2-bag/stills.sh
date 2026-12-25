#!/bin/sh
# stills.sh <folder> <every nth picture>: the films of a folder as stills, and the films let go
for f in "$1"/*.mp4; do ffmpeg -loglevel error -i "$f" -vf "select=not(mod(n\,$2))" -vsync 0 -q:v 3 "${f%.mp4}-%02d.jpg"; done
