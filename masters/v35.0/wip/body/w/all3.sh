#!/bin/bash
# all three rows side by side
W=/tmp/claude-0/s/917798009212/scratchpad/ag/body/w
$W/all.sh p53lilyh p53desmondh p53pimh p54ryanh p54lily:p53lilyh p54desmond:p53desmondh &
$W/all.sh p54jasonh p54bennyh p54roseh p54meilingh p54ryan:p54ryanh p54jason:p54jasonh &
$W/all.sh p53lily:p53lilyh p53desmond:p53desmondh p53pim:p53pimh p54benny:p54bennyh p54rose:p54roseh p54meiling:p54meilingh &
wait; echo ALL DONE
