/* The site's pages inside the iPhone app. The app (ios/Corkboard) draws what's made of glass: the tabs, the bar at the top, the buttons
   under a board, the cards that come up and what the game says in passing. The Leaderboard and the Account are screens of its own. This
   tells it what the page would have shown there, and does on the page what somebody presses on the phone.
   The site's scripts look for window.Corkboard.native and leave those things to it. tools/site.mjs puts this ahead of them. */
const page = document.documentElement, site = window.Corkboard = window.Corkboard || {};
const FILE = (location.pathname.match(/(multiplayer|privacy)\.html$/) || [])[1] || 'home';
const phone = Math.min(screen.width, screen.height) < 600;
const tell = (what, x = {}) => webkit.messageHandlers.app.postMessage({what, ...x}).catch(() => null);   // resolves to the app's answer
const soon = fn => { let due = 0; return () => { if (!due) due = setTimeout(() => { due = 0; fn(); }, 0); }; };
// Two frames from now what has just been drawn is on the screen. A page that's out of sight gets no frames, so don't wait for ever
const painted = () => new Promise(ok => { const t = setTimeout(ok, 160); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); ok(); })); });
page.classList.add('app', 'ios');

// ---------- what the bars cover ----------
/* clock: the clock and the camera. top: those and the bar under them. low: the tabs, or the buttons under a board. left and right: a phone that
   folds has all of that at the side. The phone tells a page too (env(safe-area-inset-top)), but not before a screen has come in, and by then
   the page should look the way it's going to stay. */
const room = x => { for (const k of ['clock', 'top', 'low', 'left', 'right']) if (x && x[k] >= 0) page.style.setProperty('--' + k, x[k] + 'px'); };
const roomy = tell('room').then(room);

// ---------- light or dark ----------
// The app keeps that choice, and the phone passes it on to every page. What was chosen before the app did moves over to it.
try { const t = localStorage.getItem('corkboard-theme'); if (t) { localStorage.removeItem('corkboard-theme'); tell('look', {look: t}); } } catch (e) {}
delete page.dataset.theme;

// ---------- where you are ----------
const SLUGS = ['hoodwink', 'knot', 'thread-the-needle', 'running-stitch'], ONE = `(${SLUGS.join('|')})`;
const address = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) {} return h.toLowerCase().replace(/^(leaderboard-)?(red-herring|common-thread)(?=-|$)/, '$1hoodwink'); };
/* id: a page of its own, whatever happens on it. deep: 0 on a tab's own page, 1 under it, 2 in a game, where the tabs make room.
   screen: the app has its own screen for this, so the page stays where it is. */
function place() {
  const at = address();
  if (FILE === 'multiplayer') {
    const h = at.replace(/\.(me|[0-9a-f-]{36})$/, ''), md = ((window.mp && mp.modes) || []).slice().sort((a, b) => b.id.length - a.id.length).find(m => h === m.id || h.startsWith(m.id + '-'));
    if (!md) return /^(yes|stop)-/.test(h) ? {at, id: h, kind: 'mode', deep: 1} : {at: '', id: 'multiplayer', kind: 'list', deep: 0, title: 'Multiplayer'};
    return h === md.id ? {at: h, id: h, kind: 'mode', deep: 1, title: md.name} : {at: h, id: h, kind: 'match', deep: 2, title: md.name};
  }
  if (FILE === 'privacy') return {at, id: 'privacy', kind: 'text', deep: 1, title: 'Privacy'};
  const lb = at.match(new RegExp(`^leaderboard(?:-${ONE})?(?:-(\\d{4}-\\d\\d-\\d\\d))?$`));
  if (lb) return {at, screen: 'leaderboard', game: lb[1] || '', day: lb[2] || ''};
  if (at === 'account') return {at, screen: 'account'};
  if (at === 'daily') return {at, id: 'days', kind: 'days', deep: 1, title: 'Daily'};
  const g = at.match(new RegExp(`^${ONE}(?:-(?:(\\d{1,3})|(daily)(?:-(\\d{4}-\\d\\d-\\d\\d))?))?$`));
  if (!g) return {at: '', id: 'today', kind: 'today', deep: 0, title: 'Today'};
  const [, game, n, daily, day] = g;
  if (!daily) return {at, id: game, kind: 'game', deep: 2, game, title: n ? `No. ${n}` : '', picker: true};
  const {today, number, pretty} = site.cloud.dates, d = day || today();
  return {at, id: `${game} ${d}`, kind: 'game', deep: 2, game, title: `No. ${number(d, game === 'hoodwink' ? 'red-herring' : game)}`, sub: d === today() ? 'Today' : pretty(d)};
}

// ---------- from one page to the next ----------
/* The app slides or opens a new screen over the one you're on, and the page moves into it. So a change of address is held up here until the
   app has a picture of what's there now. Then the site draws the new page, and the app brings it in. */
let shown = null, letting = false, spot = null;
const draw = () => { letting = true; dispatchEvent(new HashChangeEvent('hashchange')); letting = false; };
const quietly = at => history.replaceState(history.state, '', at ? '#' + at : location.pathname);
addEventListener('hashchange', e => {
  if (letting || !shown) return;
  const to = place();
  if (to.id === shown.id) { settle(); return; }   // the next puzzle of a set
  e.stopImmediatePropagation();
  travel(to);
});
async function travel(to) {
  const from = spot && Date.now() - spot.when < 1500 ? spot.box : null;
  spot = null;
  if (to.screen) { quietly(shown.at); tell('screen', to); return; }
  const {how, ...bars} = await tell('go', {place: to, from}) || {};
  if (how === 'back') return;   // the app is on its way back to a page it still has, and asks for it with show()
  if (eye) eye.disconnect();
  room(bars);
  draw();
  recall();
  settle({how: how || 'stay'});
}
// The coloured blocks open from where they are
addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.block, .mp-block');
  if (!b) return;
  const r = b.getBoundingClientRect(), under = b.nextElementSibling && b.matches('.block') ? b.nextElementSibling.getBoundingClientRect().top : r.bottom;
  spot = {when: Date.now(), box: {x: r.x, y: r.y, w: r.width, h: Math.min(r.height, innerHeight - r.y, Math.max(40, under - r.y + 30)), r: parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0}};
}, true);
// What the site does itself when a block opens into a page
try { Object.defineProperty(document, 'startViewTransition', {value: undefined, configurable: true}); } catch (e) {}

/* Today starts the way it was last. The site draws it as if you hadn't played, and fills in how you did once it has asked. In an app that's
   a flash of colour every time you come back. */
const LAST = 'corkboard-app-today', dayNow = () => cloud().dates.today();
function recall() {
  if (FILE !== 'home' || place().kind !== 'today') return;
  let was = null;
  try { was = JSON.parse(localStorage.getItem(LAST)); } catch (e) {}
  if (!was || was.day !== dayNow()) return;
  document.querySelectorAll('.block').forEach(b => { const x = was.games[b.dataset.game]; if (x) { b.classList.toggle('done', x.done); b.querySelector('[data-st]').innerHTML = x.said; } });
}
const note = soon(() => {
  const all = [...document.querySelectorAll('.block')].map(b => [b.dataset.game, {done: b.classList.contains('done'), said: b.querySelector('[data-st]').innerHTML}]);
  if (all.some(([, x]) => x.done || /<\/b>./.test(x.said))) localStorage.setItem(LAST, JSON.stringify({day: dayNow(), games: Object.fromEntries(all)}));
});

// Tells the app about the page that's there now: its name, its colour, and what goes in the bars. how: it has come onto another screen, which
// knows nothing yet
let said = '';
function settle(more = {}) {
  const p = place();
  shown = {...p, ground: RGB(getComputedStyle(document.body).backgroundColor)};
  page.dataset.kind = p.kind;
  const now = JSON.stringify(shown);
  if (more.how) { clock = null; row = ''; }
  if (now !== said || more.how) { said = now; tell('here', {place: shown, ...more}); }
  heading();
  sky();
  buttons();
}

// ---------- the bar at the top ----------
// A page that starts with its name in big letters gets it in the bar once those have gone under it
let eye = null;
function heading() {
  if (eye) eye.disconnect();
  eye = null;
  const h = shown.kind !== 'game' && shown.kind !== 'match' && document.querySelector('main:not([hidden]) h1:not(.sr), article h1');
  if (!h) { tell('named', {on: shown.kind === 'game' || shown.kind === 'match'}); return; }
  const bar = parseFloat(getComputedStyle(page).getPropertyValue('--sat')) || parseFloat(getComputedStyle(document.body).paddingTop) || 100;
  eye = new IntersectionObserver(([x]) => tell('named', {on: !x.isIntersecting && x.boundingClientRect.top < 200}), {rootMargin: `-${Math.round(bar)}px 0px 0px 0px`});
  eye.observe(h);
}
// The clock has to stay readable on whatever is behind it. Today has the games' colours up there, and a finished one is black
const RGB = c => (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number), isDark = c => c[0] * .299 + c[1] * .587 + c[2] * .114 < 110;
let clock = null;
function sky() {
  if (!shown) return;
  let c = shown.ground;
  if (shown.kind === 'today') {
    const b = [...document.querySelectorAll('.block')].filter(x => { const r = x.getBoundingClientRect(); return !x.hidden && r.top < 28 && r.bottom > 40; }).pop();
    if (b) c = RGB(getComputedStyle(b).backgroundColor);
  }
  const dark = isDark(c);
  if (dark !== clock) { clock = dark; tell('sky', {dark}); }
}
const dim = soon(sky);
let due = 0;
addEventListener('scroll', () => { if (!due && shown && shown.kind === 'today') due = requestAnimationFrame(() => { due = 0; sky(); }); }, {passive: true});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (shown) setTimeout(() => settle(), 60); });

// ---------- the buttons under a board ----------
/* The row that goes with what's on the page moves into the glass at the bottom, where the one that matters is always on the right. One that
   wouldn't fit there stays on the page. */
const ROWS = ['.rh-ctrl[data-ref], .kn-ctrl[data-ref], .gk-ctrl[data-ref]', '.mp-sorter .rh-ctrl', '.mp-foot > .mp-row', '.mp-after > .mp-row'];
const main = /\b(go|rh-go|kn-go|gk-go)\b/, seen = b => getComputedStyle(b).display !== 'none', called = b => b.textContent.trim();
let keys = [], row = '', lifted = null;
const fits = (x, n) => { const all = [...x.children].filter(seen); return all.length > 0 && (!n || (all.length < 4 && all.every(b => b.matches('button, a')) && all.reduce((t, b) => t + (/^shuffle$/i.test(called(b)) ? 2 : called(b).length + 4), 0) < 42)); };
function buttons() {
  let on = null;
  if (shown.deep === 2) ROWS.some((q, n) => (on = [...document.querySelectorAll(q)].find(x => !x.closest('[hidden], dialog') && fits(x, n)) || null));
  if (lifted && lifted !== on) lifted.classList.remove('lifted');
  lifted = on;
  if (on && !on.classList.contains('lifted')) on.classList.add('lifted');
  keys = on ? [...on.children].filter(seen).sort((a, b) => main.test(a.className) - main.test(b.className)) : [];
  const now = keys.map(b => ({id: b.dataset.act || (b.getAttribute('href') || '').replace(/^#/, '').replace(/-.*/, '') || called(b).toLowerCase(), label: called(b), on: !b.disabled, go: main.test(b.className), busy: /-checking\b/.test(b.className)})), s = JSON.stringify(now);
  if (s !== row) { row = s; tell('buttons', {row: now}); }
}
const changed = soon(() => { if (shown) buttons(); });

// ---------- what the game says in passing ----------
let line = '';
const passing = soon(() => {
  const t = document.querySelector('.rh-show, .kn-show, .gk-show'), now = t ? t.textContent.trim() : '';
  if (now !== line) { line = now; tell('say', {text: now}); }
});

// ---------- cards ----------
/* The rules, the list of puzzles and the result come up as the phone's own cards. The app shows a copy of what's in the dialog, and a press on
   the copy is a press on the original. */
const CARD = '.rh-dialog, .kn-dialog, .gk-dialog', Dialog = HTMLDialogElement.prototype, {showModal, close} = Dialog;
let card = null, links = [], cardRow = [], cardSaid = '';
function copy() {
  if (!card) return;
  const sheet = card.querySelector('.rh-sheet, .kn-sheet, .gk-sheet'), twin = sheet.cloneNode(true);
  const press = 'button, a[href]', all = [...sheet.querySelectorAll(press)];
  links = all;
  [...twin.querySelectorAll(press)].forEach((b, i) => { b.dataset.k = i; });
  const foot = [...sheet.querySelectorAll('.rh-ctrl > *, .kn-ctrl > *, .gk-ctrl > *')], again = sheet.querySelector('.rh-again:not([hidden]) button, .kn-again:not([hidden]) button, .gk-again:not([hidden]) button');
  cardRow = [again, ...foot.slice().reverse()].filter(Boolean);
  twin.querySelectorAll('.rh-x, .kn-x, .gk-x, .rh-ctrl, .kn-ctrl, .gk-ctrl, .rh-again, .kn-again, .gk-again, textarea').forEach(x => x.remove());
  const x = {kind: card.dataset.ref || '', cls: card.className.slice(0, 2), game: page.dataset.game || '', title: (sheet.querySelector('h2') || {}).textContent || '', html: twin.innerHTML,
    row: cardRow.map(b => ({id: b.dataset.act || 'leaderboard', label: b.textContent.trim(), on: !b.disabled, go: /-go\b/.test(b.className), busy: false}))}, s = JSON.stringify(x);
  if (s !== cardSaid) { cardSaid = s; tell('card', x); }
}
const cardWatch = new MutationObserver(soon(copy));
Dialog.showModal = function () {
  if (!this.matches(CARD)) return showModal.call(this);
  cardWatch.disconnect();
  card = this;
  cardSaid = '';
  copy();
  cardWatch.observe(this, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'disabled']});
};
Dialog.close = function (...a) {
  if (this !== card) return close.apply(this, a);
  cardGone();
  tell('uncard');
};
function cardGone() { cardWatch.disconnect(); card = null; cardSaid = ''; }

// ---------- shouting across the table ----------
let shouts = '[]';
const mouth = soon(() => {
  const b = document.querySelector('.mp-mouth'), list = b && !b.hidden ? [...document.querySelectorAll('.mp-shouts .btn')].map(x => x.textContent) : [], s = JSON.stringify(list);
  if (s !== shouts) { shouts = s; tell('shouts', {list}); }
});
// How many games wait for you, for the number on the tab
const turns = soon(() => { const n = document.querySelectorAll('.mp-games .mp-turn').length; if (n !== turns.n && document.querySelector('.mp-h1')) { turns.n = n; tell('turns', {n}); } });

// ---------- the keyboard ----------
// An iPhone's has no key that closes it. A tap on the page does, beside anything you can press
{
  const PRESS = 'input, textarea, select, button, a, label, summary, [role="button"], [tabindex]';
  let from = null;
  addEventListener('touchstart', e => { const [t, second] = e.touches; from = second ? null : [t.clientX, t.clientY]; }, {passive: true});
  addEventListener('touchend', e => {
    const at = document.activeElement, t = e.changedTouches[0];
    if (from && at && at.matches('input, textarea') && Math.hypot(t.clientX - from[0], t.clientY - from[1]) < 10 && !e.target.closest(PRESS)) at.blur();
  }, {passive: true});
}

// ---------- vibration ----------
// The moments site/press.js knows: [when, how hard]
const L = 'light', M = 'medium', H = 'heavy';
const BUZZ = {
  press: [[0, L]], pick: [[0, M]], unpick: [[0, L]], shuffle: [[0, L], [70, L], [140, L]], wrong: [[0, 'error']],
  solve: o => [[0, o.n > 1 ? H : M], [110, L], [190, L]],   // a thump and two ticks after it
  roll: [[0, L], [110, L], [220, L], [330, L]],             // each group hops in turn
  stamp: [[0, H], [150, M], [230, L], [310, L]],
  tally: o => Array.from({length: Math.min(8, o.n || 4)}, (_, i) => [420 + i * 70, L])   // the card has to come up first
};
const buzz = (kind, o = {}) => { const beats = typeof BUZZ[kind] === 'function' ? BUZZ[kind](o) : BUZZ[kind]; if (beats) tell('buzz', {beats}); };

// ---------- sending something to somebody ----------
const share = ({title, text, url}) => tell('share', {title, text, url}).then(ok => !!ok);
try { Object.defineProperty(navigator, 'share', {value: share, configurable: true}); } catch (e) {}
try { Object.defineProperty(navigator, 'clipboard', {value: {writeText: text => tell('copy', {text})}, configurable: true}); } catch (e) {}

site.native = {os: 'ios', moved() {}, share, save: (name, text) => tell('save', {name, text}), here: `on this ${phone ? 'iPhone' : 'iPad'}`, ...(phone ? {buzz} : {})};

// ---------- a second copy ----------
// A phone that runs short of space may clear what a web view has stored. Your progress and who you are would go with it, so the app keeps a copy
// of its own, and puts it back if the original has gone.
const HERE = 'corkboard-app';
let kept = '';
function keep() {
  const all = JSON.stringify(Object.fromEntries(Object.entries(localStorage)));
  if (all === kept || !localStorage.getItem(HERE)) return;
  kept = all;
  tell('keep', {value: all});
}
async function restore() {
  if (FILE !== 'home' || localStorage.getItem(HERE)) return;
  const value = await tell('kept');
  localStorage.setItem(HERE, '1');
  if (!value) return;
  Object.entries(JSON.parse(value)).forEach(([k, v]) => localStorage.setItem(k, v));
  location.reload();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') keep(); });
addEventListener('pagehide', keep);

// ---------- what the app asks for ----------
const cloud = () => site.cloud, GAME = {hoodwink: 'red-herring'}, real = s => GAME[s] || s;
const PREF = {sound: 'corkboard-sound', buzz: 'corkboard-buzz'};
const who = () => { const s = cloud().state; return {ready: s.ready, user: !!s.user, guest: !!(s.user && s.user.guest), email: (s.user && s.user.email) || '', name: s.name || '', owner: s.owner}; };
const does = {
  room,
  // Going back to a page that was there before, and to where it was scrolled
  async show({at, y}) {
    quietly(at);
    if (card) cardGone();
    draw();
    recall();
    scrollTo(0, y || 0);
    settle({how: 'again'});
    await painted();
    scrollTo(0, y || 0);
  },
  // A link, or the menu under the app's icon
  visit({at}) { if (address() === at && shown && place().id === shown.id) return; if (at) location.hash = at; else if (location.hash) location.hash = ''; },
  press({i}) { const b = keys[i]; if (!b || b.disabled) return; if (site.cue) site.cue('press'); b.click(); },
  open({act}) { const b = document.querySelector(`main:not([hidden]) [data-act="${act}"]`); if (b) { if (site.cue) site.cue('press'); b.click(); } },
  cardPress({i}) { const b = cardRow[i]; if (b) { if (site.cue) site.cue('press'); b.click(); } },
  cardLink({k}) { const b = links[k]; if (b) b.click(); },
  cardGone() { if (card) cardGone(); },
  shout({i}) { const b = document.querySelectorAll('.mp-shouts .btn')[i]; if (b) b.click(); },
  // How things stand, for the screens the app draws itself
  async who() { await cloud().load(); if (cloud().state.user && !cloud().state.user.guest && !cloud().state.name) await cloud().profile().catch(() => {}); return who(); },
  games() { const {today, start, number} = cloud().dates, t = today(); return {today: t, games: SLUGS.filter(s => start(real(s)) <= t).map(s => ({id: s, first: start(real(s)), number: number(t, real(s))}))}; },
  async board({game, day, span}) {
    if (cloud().hasStoredSession()) await cloud().load().catch(() => {});
    const d = cloud().daily, x = span === 'week' ? await d.week(real(game), day) : span === 'all' ? await d.allTime(real(game)) : await d.board(real(game), day);
    return {...x, mine: cloud().state.name || '', guest: !!(cloud().state.user && cloud().state.user.guest), signed: !!(cloud().state.user && !cloud().state.user.guest)};
  },
  async stats() { const s = await cloud().daily.stats(); return Object.fromEntries(SLUGS.filter(x => s[real(x)]).map(x => [x, s[real(x)]])); },
  async code({email}) { return cloud().sendLink(email, 'account'); },
  async enter({email, code, kept: k}) { await cloud().useCode(email, code.replace(/\s+/g, ''), k); if (!cloud().state.name) await cloud().profile().catch(() => {}); return who(); },
  async name({name}) { await cloud().setName(name); return who(); },
  async out() { await cloud().signOut(); return who(); },
  async mine() { return JSON.stringify(await cloud().myData(), null, 2); },
  async remove() { await cloud().deleteAccount(); return who(); },
  prefs(set) { for (const k in PREF) if (k in set) { localStorage.setItem(PREF[k], set[k] ? '1' : '0'); if (set[k] && site.cue) site.cue(k === 'buzz' ? 'solve' : 'pick', {n: 1}); } return Object.fromEntries(Object.keys(PREF).map(k => [k, localStorage.getItem(PREF[k]) !== '0'])); },
  keep
};
// Answers with {ok} or {error}, whose words are for the player
site.app = {async call(name, x = {}) { try { return {ok: (await does[name](x)) ?? null}; } catch (e) { return {error: (e && e.message) || 'Something went wrong. Try again.'}; } }};

// ---------- ready ----------
document.addEventListener('DOMContentLoaded', async () => {
  await restore().catch(() => {});
  document.querySelectorAll('main').forEach(m => new MutationObserver(list => { changed(); if (list.some(x => x.type !== 'attributes' || x.attributeName === 'class')) passing(); if (FILE === 'multiplayer') { turns(); mouth(); } })
    .observe(m, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'hidden', 'class']}));
  const four = document.querySelector('.four');   // a game you've finished turns black
  if (four) { recall(); new MutationObserver(() => { dim(); note(); }).observe(four, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden']}); }
  const menu = document.querySelector('.menu');
  if (menu) new MutationObserver(mouth).observe(menu, {subtree: true, childList: true, attributes: true, attributeFilter: ['hidden']});
  await Promise.race([Promise.all([roomy, document.fonts ? document.fonts.ready : null]), new Promise(r => setTimeout(r, 700))]);
  settle({how: 'first'});
  if (cloud()) cloud().on(() => { const w = who(); if (w.ready && !w.user) localStorage.removeItem(LAST); tell('who', w); });
  await painted();
  tell('ready');
});
