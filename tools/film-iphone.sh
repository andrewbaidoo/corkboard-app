#!/bin/bash
# Films a walk through the app on a pretend iPhone (testFilm in test/phone/Touch.swift). tools/film-iphone.sh <Corkboard.app> <folder>
set -euo pipefail
APP=$1; mkdir -p "$2"; OUT=$(cd "$2" && pwd)
ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
. tools/start-iphone.sh
xcrun simctl status_bar "$PHONE" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 || true
xcrun simctl install "$PHONE" "$APP"
xcodebuild build-for-testing -project test/phone/Touch.xcodeproj -scheme Touch -destination "id=$PHONE" -derivedDataPath build/touch > "$OUT/film-log.txt" 2>&1
film() { xcrun simctl io "$PHONE" recordVideo --codec h264 --force "$OUT/$1.mp4" & REC=$!; sleep 4; }
halt() { kill -INT $REC; wait $REC || true; }
# Opening it: the first time after installing, and once more
film opening
for n in 1 2; do xcrun simctl launch "$PHONE" $ID > /dev/null; sleep $(( 8 * ${SLOW:-1} )); xcrun simctl terminate "$PHONE" $ID; sleep 2; done
halt
# What the phone says about the opening screen it's supposed to show itself (LaunchScreen.storyboard)
xcrun simctl spawn "$PHONE" log show --last 5m --style compact --predicate 'process == "splashboardd" OR subsystem CONTAINS[c] "splashboard" OR eventMessage CONTAINS[c] "LaunchScreen" OR eventMessage CONTAINS[c] "launch image"' 2> /dev/null | head -150 > "$OUT/splash.txt" || true
film walk
TEST_RUNNER_FILM=1 TEST_RUNNER_APP_ID=$ID TEST_RUNNER_PICTURES=$OUT TEST_RUNNER_SERVER=$PWD/test/phone/server.js xcodebuild test-without-building -project test/phone/Touch.xcodeproj -scheme Touch \
  -destination "id=$PHONE" -derivedDataPath build/touch -parallel-testing-enabled NO -only-testing:Touch/Touch/testFilm 2>&1 | tee -a "$OUT/film-log.txt" | grep -E "Test Case.*(passed|failed)|error:|\*\*" || true
halt
ls -la "$OUT"
