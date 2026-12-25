cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b; export HF_HUB_OFFLINE=1 OMP_NUM_THREADS=3; V=masters/v33.0/voices
python3 -I partb.py line2 old:$V/picks.json old:$V/prompts.json old:$V/sessions-v2.json old:$V/heard.json old:$V/CHAIN.txt old:$V/chain.py old:$V/cuts.json old:masters/v34.0/faces/cutlines.py old:masters/v34.0/faces/chapter.sh old:masters/v34.0/faces/README.md old:masters/v34.0/faces/notes/e5c5.txt old:masters/v34.0/faces/act/make.sh bin:assets/audio/ch55c4.mp3 bin:assets/audio-opus/ch55c4.ogg bin:assets/faces-e5c5.json py:$PWD/line/line2.py "$@"
echo GO_EXIT $?
