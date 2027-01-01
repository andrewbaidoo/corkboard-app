#!/bin/bash
# Puts fingers on the app on a pretend iPhone (test/phone/Touch.swift), and keeps the pictures. tools/touch-iphone.sh <App.app> <folder>
set -euo pipefail
APP=$1; mkdir -p "$2"; OUT=$(cd "$2" && pwd)
ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
. tools/start-iphone.sh
xcrun simctl spawn "$PHONE" defaults write com.apple.keyboard.preferences DidShowContinuousPathIntroduction -bool true || true   # a tip that would cover the keyboard
xcrun simctl install "$PHONE" "$APP"
# GitHub's Mac is slow: a tap can turn into a long press, and the phone may throw the page out of its memory while the app isn't in front.
# So a test that fails gets two more tries, and the log shows all of them
TEST_RUNNER_APP_ID=$ID TEST_RUNNER_PICTURES=$OUT TEST_RUNNER_SERVER=$PWD/test/phone/server.js xcodebuild test -project test/phone/Touch.xcodeproj -scheme Touch -destination "id=$PHONE" \
  -derivedDataPath build/touch -parallel-testing-enabled NO -retry-tests-on-failure -test-iterations 3 2>&1 | tee "$OUT/touch-log.txt" | grep -E "Test Case.*(passed|failed)|error:|Executed|\*\*"
