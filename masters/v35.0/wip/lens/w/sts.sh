#!/bin/bash
cp farm-with/stest.mjs tools/films/zz-stest.mjs; node tools/films/zz-stest.mjs 2>&1 | cut -c1-9000; PHONE=1 node tools/films/zz-stest.mjs 2>&1 | cut -c1-9000
