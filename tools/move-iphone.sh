#!/bin/bash
# Checks that what you've played in the app's first version (commit e4e0407) is still there once this one is put over it. tools/move-iphone.sh <Corkboard.app> <folder>
set -euo pipefail
export WAIT=120
APP=$1; mkdir -p "$2"; OUT=$(cd "$2" && pwd)
ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$APP/Info.plist")
git fetch -q --depth 1 origin e4e0407643458b96f47e17446bb3d0b35ed6c7fd
OLD=$(mktemp -d); git archive FETCH_HEAD | tar -x -C "$OLD"
(cd "$OLD"; npm ci; npx cap sync ios; xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -destination 'generic/platform=iOS Simulator' -derivedDataPath build CODE_SIGNING_ALLOWED=NO build) > "$OUT/move-old-build.txt" 2>&1 || { tail -40 "$OUT/move-old-build.txt"; exit 1; }
. tools/start-iphone.sh
. tools/shot-iphone.sh
S=${SLOW:-1}
# What the pages have stored, and the app's second copy of it
stored() {
  xcrun simctl terminate "$PHONE" $ID || true; sleep 3
  python3 - "$(xcrun simctl get_app_container "$PHONE" $ID data)" > "$OUT/move-$1.json" <<'PY'
import glob, json, os, plistlib, sqlite3, sys
all = {}
for f in glob.glob(sys.argv[1] + '/Library/WebKit/**/localstorage.sqlite3', recursive=True):
    all[f.split('/WebsiteData/')[1]] = {k: (v if isinstance(v, str) else v.decode('utf-16-le')) for k, v in sqlite3.connect(f).execute('select key, value from ItemTable order by key')}
p = glob.glob(sys.argv[1] + '/Library/Preferences/*.plist'); copy = {}
for f in p:
    try: copy.update({k: v for k, v in plistlib.load(open(f, 'rb')).items() if 'copy' in k.lower() or k == 'look'})
    except Exception as e: copy[os.path.basename(f)] = str(e)
print(json.dumps({'pages': all, 'app': copy}, indent=1, ensure_ascii=False))
PY
}
picture() { xcrun simctl io "$PHONE" screenshot "$OUT/move-$1.png" 2> /dev/null; }
away() { xcrun simctl launch "$PHONE" com.apple.Preferences > /dev/null; sleep $((3 * S)); }   # another app in front of it, which is when it keeps its copy
xcrun simctl install "$PHONE" "$OLD/build/Build/Products/Debug-iphonesimulator/App.app"
PLAY="const tap = b => b && b.click(), cards = [...document.querySelectorAll('.kn-card')]; cards.slice(0, 4).forEach(tap); setTimeout(() => tap(document.querySelector('[data-act=submit]')), 400); localStorage.setItem('corkboard-theme', 'dark'); localStorage.setItem('corkboard-sound', '0'); localStorage.setItem('sb-jeyvkqwwvushwuhtwcqo-auth-token', JSON.stringify({access_token: 'made.up.x', refresh_token: 'y', expires_at: 4102444800, token_type: 'bearer', user: {id: 'z', email: 'sam@example.com', is_anonymous: false}}));"
xcrun simctl launch "$PHONE" $ID -page knot-1 -js "$PLAY" > /dev/null; sleep $((16 * S)); picture 1-old; away; stored 1-old
# Who looks after the window, as the phone remembers it (App.swift makes it forget that)
windows() { (cd "$(xcrun simctl get_app_container "$PHONE" $ID data)/Library"; find . -name "data.data" -path "*KnownSceneSessions*" -print -exec sh -c 'strings -a "$1" | grep -i "delegate"' _ {} \;) || true; }
echo "after the old app:"; windows
xcrun simctl install "$PHONE" "$APP"
launch -page knot-1; sleep $((4 * S)); picture 2-new; away; stored 2-new
echo "after the new one:"; windows
# The phone was short of space and cleared what the pages had stored
rm -rf "$(xcrun simctl get_app_container "$PHONE" $ID data)"/Library/WebKit
launch -page knot-1; sleep $((6 * S)); picture 3-cleared; away; stored 3-cleared
python3 - "$OUT" <<'PY'
import json, sys
read = lambda n: json.load(open(f'{sys.argv[1]}/move-{n}.json')); pages = lambda x: {k: v for d in x['pages'].values() for k, v in d.items()}
a, b, c = (read(n) for n in ('1-old', '2-new', '3-cleared')); A, B, C = map(pages, (a, b, c)); wrong = []
print('stored by the old app:', {k: len(v) for k, v in A.items()}); print('where:', list(a['pages']), list(b['pages']), list(c['pages'])); print('the look:', b['app'].get('look'), c['app'].get('look'))
for name, X in (('the new app', B), ('the new app after the phone cleared everything', C)):
    lost = [k for k in A if k != 'corkboard-theme' and X.get(k) != A[k]]
    print(f'{name}:', 'everything is there' if not lost else f'DIFFERENT: {lost}'); wrong += lost
if 'knot-v1' not in A: wrong.append('the old app stored nothing'); print('the old app stored nothing')
if b['app'].get('look') != 'dark': wrong.append('look'); print('the look didn’t move over')
sys.exit(1 if wrong else 0)
PY
