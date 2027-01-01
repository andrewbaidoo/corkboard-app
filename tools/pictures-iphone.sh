#!/bin/bash
# Opens the app on a pretend iPhone and takes a picture of a few pages. tools/pictures-iphone.sh <App.app> <folder>
# Only pages that need nothing from the server, so that a test never counts as a player.
set -eu
APP=$1; OUT=$2; mkdir -p "$OUT"
ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
exec > >(tee "$OUT/steps.txt") 2>&1; set -x
PHONE=$(xcrun simctl list devices available -j | python3 -c "
import json, sys
all = [(k, d) for k, v in json.load(sys.stdin)['devices'].items() if 'iOS' in k for d in v if d['name'].startswith('iPhone')]
all.sort(key=lambda x: (x[0], 'Pro Max' not in x[1]['name'], 'Pro' in x[1]['name']))
print(all[-1][1]['udid'])")
xcrun simctl boot "$PHONE" || true
xcrun simctl bootstatus "$PHONE" -b
xcrun simctl status_bar "$PHONE" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 || true
# Some of GitHub's Macs are slow, so this waits for the page to be there
shot() {
  local n NOW="${TMPDIR:-/tmp}/now.bmp"
  for n in $(seq 1 20); do
    sleep 3; xcrun simctl io "$PHONE" screenshot --type=bmp "$NOW" 2> /dev/null || continue
    python3 tools/there.py "$NOW" && break
  done
  sleep "${2:-3}"; xcrun simctl io "$PHONE" screenshot "$OUT/$1.png" 2> /dev/null
}
# A link would make the phone ask first whether to open it, so the app starts again on each page
visit() { xcrun simctl terminate "$PHONE" $ID || true; xcrun simctl launch "$PHONE" $ID -page "$1" ${2:+-js "$2"}; }
xcrun simctl install "$PHONE" "$APP"
xcrun simctl launch "$PHONE" $ID
shot 1-today
visit "knot-1"; shot 2-knot
visit "hoodwink-1"; shot 3-hoodwink
visit "multiplayer/"; shot 4-multiplayer
visit "multiplayer/hanging-by-a-thread-solo"; shot 5-hanging
visit "account"; shot 6-account
xcrun simctl ui "$PHONE" appearance dark; visit "daily"; shot 7-daily-dark
xcrun simctl terminate "$PHONE" $ID; xcrun simctl launch "$PHONE" $ID; shot 8-today-dark
# Scrolled, with the light look on a dark phone: nothing of the phone's own may show behind the clock, and the keyboard has to be light too
visit "daily" "document.documentElement.dataset.theme = 'light'; scrollTo(0, 300)"; shot 9-scrolled 15
visit "account" "document.documentElement.dataset.theme = 'light'; document.querySelector('#acEmail').focus()"; shot 9-keyboard 15
# A film of six words in a row against Corkboard: the keyboard has to stay where it is all the time
visit "multiplayer/hanging-by-a-thread-solo" "$(cat tools/words.js)"
xcrun simctl io "$PHONE" recordVideo --codec h264 --force "$OUT/words.mp4" & FILM=$!
sleep 45; xcrun simctl io "$PHONE" screenshot "$OUT/9-words.png"; kill -INT $FILM; wait $FILM || true
xcrun simctl spawn "$PHONE" launchctl list | grep "$ID" && echo "Still running at the end"
