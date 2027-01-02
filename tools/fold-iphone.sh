#!/bin/bash
set -uo pipefail
APP=$1; mkdir -p "$2"; OUT=$(cd "$2" && pwd); ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
exec > >(tee "$OUT/fold.txt") 2>&1
xcrun simctl help | grep -iE "fold|postur|hinge|angle|display|rotate|orient" ; xcrun simctl help io; xcrun simctl help ui
WANT="iPhone (Duo|Fold).*"; . tools/start-iphone.sh; . tools/shot-iphone.sh
xcrun simctl io "$PHONE" enumerate | head -80
xcrun simctl install "$PHONE" "$APP"
launch
xcrun simctl io "$PHONE" screenshot "$OUT/plain.png"; echo "gave $?"
for d in $(xcrun simctl io "$PHONE" enumerate | grep -oE "[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}" | sort -u) internal external 1 2 3; do xcrun simctl io "$PHONE" screenshot --display="$d" "$OUT/on-$d.png"; echo "$d gave $?"; done
ls "$(xcode-select -p)/../SharedFrameworks" | grep -iE "fold|simul" ; ls ~/Library/Developer/CoreSimulator/Devices/$PHONE; cat ~/Library/Developer/CoreSimulator/Devices/$PHONE/device.plist | head -60
plutil -p "$(xcrun simctl list devicetypes -j | python3 -c "import json,sys; print([d['bundlePath'] for d in json.load(sys.stdin)['devicetypes'] if 'Duo' in d['name'] or 'Fold' in d['name']][0])")/Contents/Resources/profile.plist" | head -150
xcrun devicectl --help 2>/dev/null | head -5; xcrun simctl spawn "$PHONE" notifyutil -h 2>&1 | head -3
