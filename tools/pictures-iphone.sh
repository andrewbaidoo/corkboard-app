#!/bin/bash
# Opens the app on a pretend iPhone and takes pictures. tools/pictures-iphone.sh <Corkboard.app> <folder>
set -eu
APP=$1; OUT=$2; mkdir -p "$OUT"; ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist"); SERVER_JS=$(cat test/phone/server.js)
exec > >(tee "$OUT/steps.txt") 2>&1
. tools/start-iphone.sh
xcrun simctl list devices | grep "$PHONE"
xcrun simctl status_bar "$PHONE" override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4 || true
xcrun simctl install "$PHONE" "$APP"
# shot <name> <page> [a script for the page, once it's there] [how long to wait]. SLOW=3 for a Mac that needs three times as long
# PRE="window.DONE = 1;" shot … for something the made-up server should know
SLOW=${SLOW:-1}
shot() {
  local js="${PRE:-} $SERVER_JS" then="${3:-}"
  if [ -n "$then" ]; then js="$js
(() => { const want = '$2', wait = ms => new Promise(r => setTimeout(r, ms * $SLOW)), tap = (...w) => w.forEach(x => { const b = [...document.querySelectorAll('button, a')].find(y => (y.dataset.w || y.dataset.act || y.textContent.trim()) === x); if (b) b.click(); else console.log('no', x); });
  const go = async () => { await wait(1000); $then }, up = () => { const k = document.documentElement.dataset.kind; if (k && (!want || !['today', 'list'].includes(k))) go(); else setTimeout(up, 150); }; setTimeout(up, 300); })();"; fi
  xcrun simctl terminate "$PHONE" $ID 2> /dev/null || true
  xcrun simctl launch "$PHONE" $ID ${2:+-page "$2"} -early "$js" > /dev/null
  sleep $(( ${4:-6} * SLOW )); xcrun simctl io "$PHONE" screenshot "$OUT/$1.png" 2> /dev/null; echo "$1 $(date +%T)"
}
looks() {
  shot $1today ""
  shot $1hoodwink hoodwink-1 "tap('SNOW', 'HAIL', 'RAIN')"
  shot $1ready hoodwink-1 "tap('SNOW', 'HAIL', 'RAIN', 'SLEET')"
  shot $1leaderboard leaderboard
  shot $1account account
  shot $1multiplayer multiplayer/
}
xcrun simctl ui "$PHONE" appearance light; sleep 2
looks 1-
PRE="window.DONE = 1;" shot 1-done ""
FOUND="const play = async (...all) => { for (const g of all) { tap(...g.split(' ')); await wait(400); tap('submit'); await wait(2300); } };"
shot 2-away hoodwink-daily "document.querySelector('.rh-toast').classList.remove = () => {}; $FOUND play('ROBIN WREN FINCH PAN')" 9
shot 2-group hoodwink-daily "$FOUND play('ROBIN WREN FINCH CROW', 'PAN CHEESE FISH SPONGE')" 12
shot 2-rules knot-daily "tap('help')" 8
shot 2-puzzles hoodwink-1 "tap('files')" 8
shot 2-result hoodwink-daily "$FOUND play('ROBIN WREN FINCH PAN', 'ROBIN WREN FINCH CROW', 'PAN CHEESE FISH SPONGE', 'JUPITER MARS VENUS SATURN', 'OAK ELM ASH PINE')" 26
shot 2-days daily
shot 2-needle thread-the-needle-1
shot 2-stitch running-stitch-daily "tap('SECOND', 'MINUTE')"
shot 2-mode multiplayer/tongue-tied
shot 2-trap multiplayer/trap-solo
shot 2-hanging multiplayer/hanging-by-a-thread-solo "" 9
shot 2-scrolled "" "scrollTo(0, 420)"
xcrun simctl ui "$PHONE" appearance dark; sleep 2
looks 3-dark-
shot 3-dark-rules hoodwink-1 "tap('help')" 8
PRE="window.DONE = 1;" shot 3-dark-done ""
shot 3-dark-result hoodwink-daily "$FOUND play('ROBIN WREN FINCH CROW', 'PAN CHEESE FISH SPONGE', 'JUPITER MARS VENUS SATURN', 'OAK ELM ASH PINE')" 22
xcrun simctl terminate "$PHONE" $ID; sleep 2; xcrun simctl io "$PHONE" screenshot "$OUT/4-icon-dark.png"
xcrun simctl ui "$PHONE" appearance light; sleep 2; xcrun simctl io "$PHONE" screenshot "$OUT/4-icon.png"
# The icon by itself, in the ways a phone can show it
TOOL="$(xcode-select -p)/../Applications/Icon Composer.app/Contents/Executables/ictool"
"$TOOL" --help > "$OUT/ictool.txt" 2>&1 || true
for r in Default Dark TintedLight TintedDark ClearLight ClearDark; do "$TOOL" ios/Corkboard/AppIcon.icon --export-image --output-file "$OUT/5-icon-$r.png" --platform iOS --rendition $r --width 512 --height 512 --scale 1 >> "$OUT/ictool.txt" 2>&1 || true; done
ls "$OUT"
xcrun simctl spawn "$PHONE" log show --last 15m --style compact --predicate 'process == "Corkboard"' 2> /dev/null | grep -iE "error|fault|exception|constraint" | grep -v "nw_\|boringssl\|CFNetwork\|NSURLSession" | head -60 > "$OUT/log.txt" || true
