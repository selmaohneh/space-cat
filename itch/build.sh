#!/usr/bin/env bash
# Packs the game into itch/space-cat.zip, ready to upload to itch.io as an HTML game.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f itch/space-cat.zip
zip -q -9 itch/space-cat.zip index.html manifest.webmanifest icon.svg icon-192.png icon-512.png
echo "built itch/space-cat.zip ($(du -h itch/space-cat.zip | cut -f1))"
