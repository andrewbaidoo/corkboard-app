# For the scripts that take pictures: . tools/shot-iphone.sh, with $PHONE, $ID and $OUT
SERVER_JS=$(cat test/phone/server.js)
# launch <arguments>: starts the app, and waits until its first page is there (Tabs.swift leaves a note)
launch() {
  local note begun=$SECONDS gone up; note="$(xcrun simctl get_app_container "$PHONE" $ID data)/tmp/ready"
  xcrun simctl terminate "$PHONE" $ID 2> /dev/null || true; rm -f "$note"; gone=$((SECONDS - begun))
  xcrun simctl launch "$PHONE" $ID "$@" > /dev/null
  up=$((SECONDS - begun))
  for i in $(seq 1 ${WAIT:-300}); do
    if [ -e "$note" ]; then
      [ $((SECONDS - begun)) -lt 25 ] || { echo "a slow start: gone after $gone s, started after $up s, there after $((SECONDS - begun)) s"; why; }
      return
    fi
    sleep 0.5
  done
  echo "the first page never came"; why
}
# What's on the screen. A phone that folds has two, and this is the one on the outside. INSIDE=1 for the other
picture() {
  if [ -n "${INSIDE:-}" ]; then xcrun simctl io "$PHONE" screenshot --display=primary-1 "$1" 2> /dev/null; return; fi
  xcrun simctl io "$PHONE" screenshot "$1" 2> /dev/null || xcrun simctl io "$PHONE" screenshot --display=primary "$1" 2> /dev/null
}
# What the phone and the Mac have to say about that
why() {
  local out="$OUT/why-$(date +%H%M%S).txt"
  { xcrun simctl spawn "$PHONE" launchctl list | grep "$ID" || echo "the app isn't running"
    xcrun simctl spawn "$PHONE" log show --last 4m --style compact --predicate "process == 'Corkboard' OR (process == 'SpringBoard' AND eventMessage CONTAINS '$ID')" | tail -3000; } > "$out" 2>&1 || true
  cp ~/Library/Logs/DiagnosticReports/Corkboard*.ips "$OUT/" 2> /dev/null || true
}
# shot <name> <page> [a script for the page, once it's there] [how long to wait]. SLOW=3 for a Mac that needs three times as long
# PRE="window.DONE = 1;" shot … for something the made-up server should know. ONLY=dark (a pattern) for some of the pictures
SLOW=${SLOW:-1}
shot() {
  [[ "$1" =~ ${ONLY:-.} ]] || return 0
  local js="${PRE:-} $SERVER_JS" then="${3:-}"
  if [ -n "$then" ]; then js="$js
(() => { const want = '$2', wait = ms => new Promise(r => setTimeout(r, ms * $SLOW)), tap = (...w) => w.forEach(x => { const b = [...document.querySelectorAll('button, a')].find(y => (y.dataset.w || y.dataset.act || y.textContent.trim()) === x); if (b) b.click(); else console.log('no', x); });
  const go = async () => { await wait(1000); $then }, up = () => { const k = document.documentElement.dataset.kind; if (k && (!want || !['today', 'list'].includes(k))) go(); else setTimeout(up, 150); }; setTimeout(up, 300); })();"; fi
  launch ${2:+-page "$2"} -early "$js"
  sleep $(( ${4:-4} * SLOW )); picture "$OUT/$1.png"; echo "$1 $(date +%T)"
}
