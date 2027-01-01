# For the scripts that take pictures: . tools/shot-iphone.sh, with $PHONE, $ID and $OUT
SERVER_JS=$(cat test/phone/server.js)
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
