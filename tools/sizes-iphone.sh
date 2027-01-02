#!/bin/bash
# The app on a small phone, a big one, one that folds and an iPad, or on those in KINDS (patterns, with a comma between them).
# tools/sizes-iphone.sh <Corkboard.app> <folder>
set -euo pipefail
APP=$1; OUT=$2; mkdir -p "$OUT"; ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
exec > >(tee "$OUT/sizes.txt") 2>&1
xcrun simctl list devices available | grep -E "iPhone|iPad"
n=0
IFS=, read -ra ALL <<< "${KINDS:-iPhone \d+e,iPhone \d+ Pro Max,iPhone (Duo|Fold|Ultra).*,iPad Pro 1[13].*}"
for WANT in "${ALL[@]}"; do
  n=$((n + 1)); PHONE=
  . tools/start-iphone.sh || { echo "no $WANT"; continue; }
  xcrun simctl list devices | grep "$PHONE"
  xcrun simctl status_bar "$PHONE" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 || true
  xcrun simctl install "$PHONE" "$APP"
  . tools/shot-iphone.sh
  launch; cat "$(xcrun simctl get_app_container "$PHONE" $ID data)/tmp/ready"; echo
  shot 6-$n-today ""
  shot 6-$n-hoodwink hoodwink-1 "tap('SNOW', 'HAIL', 'RAIN', 'SLEET')"
  shot 6-$n-puzzles hoodwink-1 "tap('files')" 5
  shot 6-$n-leaderboard leaderboard
  shot 6-$n-account account
  shot 6-$n-multiplayer multiplayer/
  shot 6-$n-trap multiplayer/trap-solo
  xcrun simctl io "$PHONE" screenConfig --display=primary-1; xcrun simctl io "$PHONE" screenConfig --display=primary-1 power on; echo "on $?"; xcrun simctl io "$PHONE" screenConfig --display=primary power off; echo "off $?"; sleep 8
  for k in "" 1; do INSIDE=$k; export INSIDE; picture "$OUT/6-$n-unfolded$k.png"; echo "picture $?"; done; INSIDE=1
  shot 6-$n-in-today ""; cat "$(xcrun simctl get_app_container "$PHONE" $ID data)/tmp/ready"; echo; shot 6-$n-in-hoodwink hoodwink-1; shot 6-$n-in-multiplayer multiplayer/; INSIDE=
  xcrun simctl shutdown "$PHONE"
done
