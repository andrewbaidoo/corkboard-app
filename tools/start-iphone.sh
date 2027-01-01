# Starts a pretend iPhone for the other scripts: . tools/start-iphone.sh, and it's $PHONE. WANT=<name> for another than the newest Pro
PHONE=$(xcrun simctl list devices available -j | WANT="${WANT:-}" python3 -c "
import json, os, re, sys
want = os.environ['WANT']; num = lambda k: [int(x) for x in re.findall(r'\d+', k.split('iOS')[-1])[:2]]
all = [(num(k), d) for k, v in json.load(sys.stdin)['devices'].items() if 'iOS' in k for d in v if (d['name'] == want if want else re.fullmatch(r'iPhone \d+ Pro', d['name']))]
all.sort(key=lambda x: (x[0], x[1]['name']))
print(all[-1][1]['udid'])")
# The server is out of reach from here, so that a test never counts as a player. It also shows what the app does without a connection
SERVER=$(grep -rohE '[a-z0-9]+\.supabase\.co' "$APP/www" | sort -u | head -1)
[ -n "$SERVER" ]; printf '127.0.0.1 %s\n::1 %s\n' "$SERVER" "$SERVER" | sudo tee -a /etc/hosts > /dev/null
# The phone's own keyboard, and not the Mac's, which would leave it off the screen
for d in com.apple.iphonesimulator com.apple.dt.Devices com.apple.dt.DeviceHub; do defaults write $d ConnectHardwareKeyboard -bool false || true; done
xcrun simctl boot "$PHONE" || true
xcrun simctl bootstatus "$PHONE" -b > /dev/null
