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
shot() { sleep "${2:-3}"; xcrun simctl io "$PHONE" screenshot "$OUT/$1.png"; }
# A link would make the phone ask first whether to open it, so the app starts again on each page
visit() { xcrun simctl terminate "$PHONE" $ID || true; xcrun simctl launch "$PHONE" $ID -page "$1"; }
xcrun simctl install "$PHONE" "$APP"
xcrun simctl launch "$PHONE" $ID
shot 0-opening 0
shot 1-today 6
visit "knot-1"; shot 2-knot 6
visit "hoodwink-1"; shot 3-hoodwink 6
visit "multiplayer/"; shot 4-multiplayer 7
visit "multiplayer/hanging-by-a-thread-solo"; shot 5-hanging 7
visit "account"; shot 6-account 6
xcrun simctl ui "$PHONE" appearance dark; visit "daily"; shot 7-daily-dark 6
xcrun simctl terminate "$PHONE" $ID; xcrun simctl launch "$PHONE" $ID; shot 8-today-dark 6
xcrun simctl spawn "$PHONE" launchctl list | grep -q "$ID" && echo "Still running at the end"
