#!/bin/sh
# in the place of Blender (headdata.sh: $BP rface.py <plain> <png> front 1024 flat 0.30): front.py
exec ${FACE_PY:-/home/user/mpenv/bin/python} "$(dirname "$0")/front.py" "$2" "$3"
