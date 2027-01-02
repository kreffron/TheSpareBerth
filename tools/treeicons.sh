#!/bin/bash
# Turns the tree symbols (unreal/Icons/trees/*.svg, written by tools/export.mjs) into 256-pixel white PNGs for Unreal. Needs rsvg-convert.
cd "$(dirname "$0")/../unreal/Icons/trees" || exit 1
for f in *.svg; do rsvg-convert -w 256 -h 256 "$f" -o "${f%.svg}.png"; done
ls *.png | wc -l
