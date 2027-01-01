#!/bin/bash
# Puts fingers on the app on a pretend iPhone (test/phone/Touch.swift), and keeps the pictures. tools/touch-iphone.sh <App.app> <folder>
set -euo pipefail
APP=$1; mkdir -p "$2"; OUT=$(cd "$2" && pwd)
ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
# The app can't reach our server from this Mac, so that a test never counts as a player. It also shows what the app does without a connection
SERVER=$(grep -rohE '[a-z0-9]+\.supabase\.co' "$APP/public" | sort -u | head -1)
[ -n "$SERVER" ]; printf '127.0.0.1 %s\n::1 %s\n' "$SERVER" "$SERVER" | sudo tee -a /etc/hosts
. tools/start-iphone.sh
xcrun simctl spawn "$PHONE" defaults write com.apple.keyboard.preferences DidShowContinuousPathIntroduction -bool true || true   # a tip that would cover the keyboard
xcrun simctl install "$PHONE" "$APP"
# GitHub's Mac is slow: a tap can turn into a long press, and the phone may throw the page out of its memory while the app isn't in front.
# So a test that fails gets two more tries, and the log shows all of them
TEST_RUNNER_APP_ID=$ID TEST_RUNNER_PICTURES=$OUT xcodebuild test -project test/phone/Touch.xcodeproj -scheme Touch -destination "id=$PHONE" \
  -derivedDataPath build/touch -parallel-testing-enabled NO -retry-tests-on-failure -test-iterations 3 2>&1 | tee "$OUT/touch-log.txt" | grep -E "Test Case.*(passed|failed)|error:|Executed|\*\*"
