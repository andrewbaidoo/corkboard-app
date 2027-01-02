# Starts a pretend iPhone for the other scripts: . tools/start-iphone.sh, and it's $PHONE. WANT=<name, or a pattern> for another than the newest Pro,
# IOS=18 for an older iOS than the newest
PHONE=$(xcrun simctl list devices available -j | WANT="${WANT:-}" IOS="${IOS:-}" python3 -c "
import json, os, re, sys
want, ios = os.environ['WANT'], os.environ['IOS']; num = lambda k: [int(x) for x in re.findall(r'\d+', k.split('iOS')[-1])[:2]]
all = [(num(k), d) for k, v in json.load(sys.stdin)['devices'].items() if 'iOS' in k and (not ios or num(k)[0] == int(ios)) for d in v if re.fullmatch(want or r'iPhone \d+ Pro', d['name'])]
all.sort(key=lambda x: (x[0], x[1]['name']))
print(all[-1][1]['udid'] if all else '')")
[ -n "$PHONE" ] || return 1
# The server is out of reach from here, so that a test never counts as a player. It also shows what the app does without a connection
SERVER=$(grep -rohE '[a-z0-9]+\.supabase\.co' "$APP/www" | sort -u | head -1)
[ -n "$SERVER" ]; printf '127.0.0.1 %s\n::1 %s\n' "$SERVER" "$SERVER" | sudo tee -a /etc/hosts > /dev/null
# The phone's own keyboard, and not the Mac's, which would leave it off the screen
for d in com.apple.iphonesimulator com.apple.dt.Devices com.apple.dt.DeviceHub; do defaults write $d ConnectHardwareKeyboard -bool false || true; done
xcrun simctl boot "$PHONE" || true
xcrun simctl bootstatus "$PHONE" -b > /dev/null
