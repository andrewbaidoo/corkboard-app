#!/bin/bash
# Moves the web view, the part of Android that draws the pages, from one pretend phone to another.
#   tools/web-view.sh save <folder>       with the phone that has the newer one connected
#   tools/web-view.sh install <folder>    with the other one connected. Does nothing if the folder isn't there
set -eu
W=com.google.android.webview; D=$2
[ "$1" = save ] || [ -d "$D" ] || exit 0
set -x
until adb shell pm path $W 2>/dev/null | grep -q package:; do sleep 3; done
if [ "$1" = save ]; then
  mkdir -p "$D"
  adb shell dumpsys package $W > "$D/about.txt"
  grep -m1 versionName "$D/about.txt"
  # Most of it is in a library that comes as an app of its own
  LIB=$(grep -oE '/[^ ,]*[Tt]richrome[^ ,]*\.apk' "$D/about.txt" | sort -u | head -1 || true)
  [ -z "$LIB" ] || adb pull "$LIB" "$D/library.apk"
  n=0; for f in $(adb shell pm path $W | tr -d '\r' | sed 's/^package://'); do adb pull "$f" "$D/view-$n.apk"; n=$((n+1)); done
  ls -la "$D"
else
  [ ! -f "$D/library.apk" ] || adb install -r "$D/library.apk"
  adb install-multiple -r "$D"/view-*.apk
  # The phone changes over a little later
  NEW=$(grep -m1 versionName "$D/about.txt" | sed 's/.*=//' | tr -d '\r')
  for n in $(seq 1 40); do adb shell dumpsys webviewupdate | grep -q "Current WebView package.*$NEW" && exit 0; sleep 3; done
  adb shell dumpsys webviewupdate | head -12; exit 1
fi
