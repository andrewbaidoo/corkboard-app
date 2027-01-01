#!/bin/bash
# Opens the app on the Android phone or emulator that's connected and takes a picture of a few pages.
#   tools/pictures-android.sh <the app>.apk <folder>
# Only pages that need nothing from the server, so that a test never counts as a player.
set -eu
APK=$1; OUT=$2; APP=games.corkboard.app; mkdir -p "$OUT"
exec > >(tee "$OUT/steps.txt") 2>&1; set -x
shot() {
  sleep "${2:-3}"
  adb exec-out screencap -p > "$OUT/$1.png"
  [ "$(head -c 4 "$OUT/$1.png" | tail -c 3)" = PNG ] || { cat "$OUT/$1.png"; sleep 6; adb exec-out screencap -p > "$OUT/$1.png"; }
}
# The newest Android sometimes needs asking twice
visit() { adb shell am start -W -a android.intent.action.VIEW -d "'$1'" $APP || { sleep 6; adb shell am start -a android.intent.action.VIEW -d "'$1'" $APP || true; }; }
until adb shell service check package | grep -q "found" && ! adb shell service check package | grep -q "not found"; do sleep 2; done
for n in 1 2 3 4; do adb install -r "$APK" && break; sleep 10; done
adb shell dumpsys package com.google.android.webview | grep -m1 versionName || true
adb shell settings put system screen_off_timeout 600000 || true
adb shell uptime
adb logcat -c
adb shell am start -n $APP/.MainActivity
shot 0-opening 1
shot 1-today 8
visit "corkboard://open#knot-1"; shot 2-knot
visit "corkboard://open#hoodwink-1"; shot 3-hoodwink
visit "corkboard://multiplayer"; shot 4-multiplayer 7
visit "corkboard://multiplayer#hanging-by-a-thread-solo"; shot 5-hanging 7
adb shell input keyevent KEYCODE_BACK; sleep 1; adb shell input keyevent KEYCODE_BACK; shot 6-after-going-back 7
visit "corkboard://open#account"; shot 7-account 5
adb shell cmd uimode night yes; visit "corkboard://open#"; shot 8-today-dark 6
# With the keyboard open, everything you need has to be above it. The places to tap are for a screen of 1080 by 2400
adb shell cmd uimode night no; adb shell settings put secure show_ime_with_hard_keyboard 1
visit "corkboard://open#account"; sleep 5; adb shell input tap 540 860; shot 9-account-keyboard 5
adb shell input keyevent KEYCODE_BACK
visit "corkboard://multiplayer#hanging-by-a-thread-solo"; sleep 5; adb shell input tap 790 773; shot 9-hanging-keyboard 4
# The line to a pretend phone sometimes drops for a moment, most of all when it has a long log to send
for n in 1 2 3 4; do
  adb wait-for-device; adb logcat -d -t 4000 > "$OUT/all.txt" || true
  [ "$(wc -l < "$OUT/all.txt")" -gt 100 ] && break; adb devices; sleep 5
done
grep -iE "Capacitor|chromium|AndroidRuntime|FATAL" "$OUT/all.txt" | tail -200 > "$OUT/log.txt" || true; rm -f "$OUT/all.txt"
[ -s "$OUT/log.txt" ] || echo "The phone gave no log"
if grep -q "FATAL EXCEPTION" "$OUT/log.txt"; then echo "It stopped by itself"; exit 1; fi
for n in 1 2 3; do adb wait-for-device; adb shell pidof $APP > /dev/null && { echo "Still running at the end"; exit 0; }; sleep 5; done
echo "It was gone at the end"; exit 1
