# Starts a pretend iPhone for the other scripts: . tools/start-iphone.sh, and it's $PHONE
PHONE=$(xcrun simctl list devices available -j | python3 -c "
import json, sys
all = [(k, d) for k, v in json.load(sys.stdin)['devices'].items() if 'iOS' in k for d in v if d['name'].startswith('iPhone')]
all.sort(key=lambda x: (x[0], 'Pro Max' not in x[1]['name'], 'Pro' in x[1]['name']))
print(all[-1][1]['udid'])")
# The phone's own keyboard, and not the Mac's, which would leave it off the screen
defaults write com.apple.iphonesimulator ConnectHardwareKeyboard -bool false
xcrun simctl boot "$PHONE" || true
xcrun simctl bootstatus "$PHONE" -b
