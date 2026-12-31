#!/bin/bash
# Makes a folder with all that a Mac with Xcode needs to put the app on an iPhone, so Node isn't needed there.
#   tools/for-mac.sh <folder>       after "npm ci" and "npx cap sync ios"
set -eu
OUT=$1; rm -rf "$OUT"; mkdir -p "$OUT"
cp -RL ios "$OUT/ios"            # -L: a link here is a real folder there
rm -rf "$OUT"/ios/App/build "$OUT"/ios/DerivedData
find "$OUT" -name xcuserdata -prune -exec rm -rf {} +
for p in $(grep -oE 'node_modules/@capacitor/[a-z-]+' ios/App/CapApp-SPM/Package.swift | sort -u); do
  mkdir -p "$OUT/$p"
  for f in Package.swift LICENSE package.json ios; do cp -R "$p/$f" "$OUT/$p/"; done
done
# A name of its own, because a free Apple ID that has once used the app's real one keeps it from the store
F="$OUT/ios/App/App.xcodeproj/project.pbxproj"
sed 's/PRODUCT_BUNDLE_IDENTIFIER = games\.corkboard\.app;/PRODUCT_BUNDLE_IDENTIFIER = games.corkboard.trial;/' "$F" > "$F.new" && mv "$F.new" "$F"
[ "$(grep -c 'games\.corkboard\.trial;' "$F")" = 2 ]
cp tools/for-mac.txt "$OUT/Read me first.txt"
