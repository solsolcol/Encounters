#!/bin/bash
echo "$(date +%s.%N | cut -c1-14) IN $1" >> $ENC_SEATS/said; sleep ${2:-2}; echo "$(date +%s.%N | cut -c1-14) OUT $1" >> $ENC_SEATS/said
