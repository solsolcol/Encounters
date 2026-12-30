# ao.sh <chapter>: its models' own ambient occlusion on a free machine: FARM_OUT/ao_<chapter>.bin goes to assets/ (tools/place/ao.mjs)
set -e; g++ -O3 -march=native -fopenmp tools/place/ao.cpp -o /tmp/ao; AO=/tmp/ao ENC_DIST=${ENC_DIST:-dist} node tools/place/ao.mjs $1 "$FARM_OUT/ao_$1.bin" 2>&1 | grep -v "not asked" | tail -n 3 | cut -c1-300
