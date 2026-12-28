# which chapters' files differ between live257 and a build
for f in $(cd $2/assets && ls *.js); do [ -e $1/assets/$f ] || echo "new or changed: $f"; done
