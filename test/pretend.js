/* Stands in for the iPhone app (ios/Corkboard) in a browser on a computer: it answers src/iphone.js, keeps the pages it would have on top of
   each other, and with PRETEND.draw it draws something like the phone's bars, for looking at a page. */
(() => {
const P = window.PRETEND = Object.assign({said: [], stack: [], kept: null, draw: false, tab: 'Today', phone: {clock: 62, tabs: 83, deck: 86}}, window.PRETEND);
const call = (name, x) => Corkboard.app.call(name, x);
P.bars = deep => ({clock: P.phone.clock, top: P.phone.clock + (P.phone.bar ?? 54), low: deep === 2 ? P.phone.deck : P.phone.tabs, left: 0, right: P.phone.right || 0});   // what they cover (Room in Web.swift)
P.calls = what => P.said.filter(m => m.what === what);
P.last = what => P.calls(what).pop();
P.back = async (to = P.stack.length - 2) => { P.stack.length = to + 1; await call('room', P.bars(P.stack[to].deep)); await call('show', {at: P.stack[to].at, y: P.stack[to].y || 0}); paint(); };
function answer(m) {
  const top = P.stack[P.stack.length - 1];
  switch (m.what) {
    case 'go': {
      const i = P.stack.findIndex(p => p.id === m.place.id);
      if (i > -1) { setTimeout(() => P.back(i), 30); return {how: 'back'}; }
      if (top) top.y = scrollY;
      return {how: m.place.deep > top.deep ? 'push' : 'stay', ...P.bars(m.place.deep)};
    }
    case 'here': if (m.how === 'push' || m.how === 'first') P.stack.push({...m.place}); else Object.assign(top, m.place); setTimeout(paint); return null;
    case 'room': return P.bars(top ? top.deep : 0);
    case 'kept': return P.kept;
    case 'keep': P.kept = m.value; return null;
    case 'share': return true;
    case 'named': P.named = m.on; setTimeout(paint); return null;
    case 'buttons': P.row = m.row; setTimeout(paint); return null;
    case 'say': P.say = m.text; setTimeout(paint); return null;
    case 'sky': P.sky = m; return null;
  }
  return null;
}
window.webkit = {messageHandlers: {app: {postMessage(m) { P.said.push(JSON.parse(JSON.stringify(m))); return Promise.resolve(answer(m)); }}}};
const SYMBOL = {shuffle: '⤨', again: '↺', unpick: '↩', leaderboard: '🏆', daily: '▦'};
function paint() {
  if (!P.draw || !document.body) return;
  let b = document.querySelector('#pretend');
  if (!b) { b = document.createElement('div'); b.id = 'pretend'; document.body.append(b); b.attachShadow({mode: 'open'}); }
  const p = P.stack[P.stack.length - 1] || {}, dark = matchMedia('(prefers-color-scheme: dark)').matches, deep = p.deep === 2;
  b.shadowRoot.innerHTML = `<style>
    :host{position:fixed;inset:0;z-index:99;pointer-events:none;font:600 17px -apple-system,Inter,"Helvetica Neue",Arial;color:${dark ? '#fff' : '#000'}}
    .up{top:calc(var(--top) - 54px)}.g{position:absolute;display:grid;place-items:center;height:44px;min-width:44px;border-radius:30px;background:${dark ? 'rgb(40 40 40/.55)' : 'rgb(255 255 255/.52)'};backdrop-filter:blur(9px) saturate(1.7);box-shadow:inset 0 0 0 .7px rgb(255 255 255/.75),0 5px 22px rgb(0 0 0/.13);box-sizing:border-box}
    .clock{position:absolute;top:calc(var(--top)/2 - 37px);left:52px;font-size:17px;color:${P.sky && P.sky.dark ? '#fff' : '#000'}}
    .t{position:absolute;top:calc(var(--top) - 50px);left:0;right:0;text-align:center}.t small{display:block;font-size:12px;font-weight:500;opacity:.65}
    .tabs{left:21px;right:21px;bottom:21px;height:62px;display:flex;justify-content:space-around;font-size:10.5px}
    .tabs span{display:grid;place-items:center;gap:1px;padding:5px 14px;border-radius:26px}.tabs i{font:400 21px/1 Arial}.tabs .on{background:rgb(0 0 0/.09)}
    .deck{position:absolute;left:18px;right:18px;bottom:30px;display:flex;gap:9px}.deck .g{position:relative;height:52px;padding:0 19px}.deck .go{flex:1;background:${dark ? '#fff' : '#000'};color:${dark ? '#000' : '#fff'}}.deck .wait{flex:1}.deck .off{color:rgb(${dark ? '255 255 255' : '0 0 0'}/.35)}.deck .icon{width:52px;padding:0}
    ${P.phone.bar > 54 ? '.up{top:calc(var(--clock) + 2px)}.tabs{left:50%;right:auto;bottom:auto;top:calc(var(--clock) + 2px);translate:-50%;width:436px;height:46px}.tabs i{display:none}.tabs span{font-size:15px;padding:9px 18px}' : ''}
    ${P.phone.right ? '.tabs{left:auto;right:16px;bottom:16px;width:52px;height:210px;flex-direction:column;font-size:0}.up{top:180px}.clock{left:auto;right:20px;top:84px}.t{display:none}.deck{right:84px}' : ''}
    .say{top:calc(var(--top) + 2px);left:50%;transform:translateX(-50%);padding:0 20px;white-space:nowrap}
    </style><b class="clock">9:41</b>
    ${P.stack.length > 1 ? '<div class="g up" style="left:16px">‹</div>' : ''}
    ${p.kind === 'today' ? '<div class="g up" style="right:16px">▦</div>' : p.kind === 'game' ? '<div class="g up" style="right:16px">?</div>' : ''}
    ${p.picker ? `<div class="g up" style="left:50%;translate:-50%;padding:0 17px">${p.title} ⌄</div>` : P.named ? `<div class="t">${p.title}<small>${p.sub || ''}</small></div>` : ''}
    ${P.say ? `<div class="g say">${P.say}</div>` : ''}
    ${deep ? `<div class="deck">${(P.row || []).map(k => `<div class="g ${k.go ? (k.on ? 'go' : 'wait off') : k.on ? '' : 'off'} ${SYMBOL[k.id] ? 'icon' : ''}">${SYMBOL[k.id] || k.label}</div>`).join('')}</div>`
      : `<div class="g tabs">${[['▦', 'Today'], ['⚭', 'Multiplayer'], ['♛', 'Leaderboard'], ['☺', 'Account']].map(([i, t]) => `<span class="${t === P.tab ? 'on' : ''}"><i>${i}</i>${t}</span>`).join('')}</div>`}`;
}
P.paint = paint;
})();
