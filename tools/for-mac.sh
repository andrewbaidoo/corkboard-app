#!/bin/bash
# Makes a folder with all that a Mac with Xcode needs to put the app on an iPhone: tools/for-mac.sh <folder>
set -eu
OUT=$1; rm -rf "$OUT"; mkdir -p "$OUT"
cp -R ios/Corkboard ios/Corkboard.xcodeproj "$OUT/"
find "$OUT" \( -name xcuserdata -o -name .DS_Store \) -prune -exec rm -rf {} +
# A name of its own, because a free Apple ID that has once used the app's real one keeps it from the store
F="$OUT/Corkboard.xcodeproj/project.pbxproj"
sed 's/PRODUCT_BUNDLE_IDENTIFIER = games\.corkboard\.app;/PRODUCT_BUNDLE_IDENTIFIER = games.corkboard.trial;/' "$F" > "$F.new" && mv "$F.new" "$F"
[ "$(grep -c 'games\.corkboard\.trial;' "$F")" = 2 ]
cp tools/for-mac.txt "$OUT/Read me first.txt"
