/* What the app adds to the site's own pages: the bar at the bottom, going back, the phone's vibration and share sheet, and a second
   copy of your progress outside the web view. The site's scripts look for window.Corkboard.native and leave those things to it.
   tools/site.mjs puts this at the top of every page, ahead of the site's scripts. */
import {Capacitor, SystemBars, registerPlugin} from '@capacitor/core';
import {App} from '@capacitor/app';
import {Filesystem} from '@capacitor/filesystem';
import {Haptics} from '@capacitor/haptics';
import {Preferences} from '@capacitor/preferences';
import {Share} from '@capacitor/share';
import {SplashScreen} from '@capacitor/splash-screen';

const page = document.documentElement, site = window.Corkboard = window.Corkboard || {};
const os = Capacitor.getPlatform();   // 'ios' or 'android'
const phone = Math.min(screen.width, screen.height) < 600;
const FILE = (location.pathname.match(/(multiplayer|privacy|traffic)\.html$/) || [])[1] || 'home';
page.classList.add('app', os);

// ---------- where you are ----------
const GAMES = /^(hoodwink|knot|thread-the-needle|running-stitch|red-herring|common-thread)(-|$)/;
/* tab: which of the four at the bottom. deep: 0 on a tab's own page, 1 on a page under it, 2 in a game, where the bar makes room.
   up: the page above this one, for when there's nothing to go back to. */
function place() {
  let h = location.hash.slice(1);
  try { h = decodeURIComponent(h).toLowerCase(); } catch (e) {}
  if (FILE === 'multiplayer') {
    const md = ((window.mp && window.mp.modes) || []).map(m => m.id).sort((a, b) => b.length - a.length).find(id => h === id || h.startsWith(id + '-'));
    if (md) return h === md ? {tab: 'multiplayer', deep: 1, up: '#home'} : {tab: 'multiplayer', deep: 2, up: '#' + md};
    return {tab: 'multiplayer', deep: /^(yes|stop)-/.test(h) ? 1 : 0, up: '#home'};
  }
  if (FILE !== 'home') return {tab: 'account', deep: 1, up: './#account'};
  if (h === 'daily') return {tab: 'today', deep: 1, up: '#'};
  if (h === 'account') return {tab: 'account', deep: 0};
  if (h.startsWith('leaderboard')) return {tab: 'leaderboard', deep: 0};
  return GAMES.test(h) ? {tab: 'today', deep: 2, up: '#'} : {tab: 'today', deep: 0};
}
const TABS = [['today', 'Today', './'], ['multiplayer', 'Multiplayer', 'multiplayer.html'], ['leaderboard', 'Leaderboard', './#leaderboard'], ['account', 'Account', './#account']];
let bar = null, back = null;

// The site calls this whenever it shows another page
function moved() {
  const p = place();
  ['tab', 'under', 'deep'].forEach((c, i) => page.classList.toggle(c, p.deep === i));
  page.dataset.at = FILE === 'home' && p.tab === 'today' && !p.deep ? 'home' : p.tab;
  if (bar) bar.querySelectorAll('a').forEach(a => { if (a.dataset.tab === p.tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  requestAnimationFrame(top);
}
// Whether it's in the file that's open now. An iPhone starts the app at capacitor://localhost, without a slash at the end, so that counts as one
const here = to => [to, location].map(u => u.pathname.replace(/index\.html$/, '') || '/').every((p, i, all) => p === all[0]);
// Changing tabs doesn't pile up pages to go back through: the new one takes the old one's place, and its number
function go(url) {
  sessionStorage.setItem(AT, JSON.stringify([number() - 1, -1]));
  const to = new URL(url, location.href);
  location.replace(here(to) ? to.hash || '#' : to.href);
}
function build() {
  bar = document.createElement('nav');
  bar.className = 'tabs';
  bar.setAttribute('aria-label', 'Corkboard');
  bar.innerHTML = TABS.map(([id, name, href]) => `<a data-tab="${id}" href="${href}">${name}</a>`).join('');
  bar.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    const p = place();
    if (a.dataset.tab === p.tab && !p.deep) scrollTo({top: 0, behavior: 'smooth'}); else go(a.getAttribute('href'));
  });
  document.body.append(bar);
  const head = document.querySelector('.bar');
  back = document.createElement('button');
  back.type = 'button';
  back.className = 'app-back';
  back.setAttribute('aria-label', 'Back');
  back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4 7.5 12l8 8"/></svg>';
  back.addEventListener('click', goBack);
  if (head) head.prepend(back);
  settings();
  moved();
  const four = document.querySelector('.four');   // a game you've finished turns black
  if (four) new MutationObserver(top).observe(four, {subtree: true, attributes: true, attributeFilter: ['class', 'hidden']});
}

// ---------- going back ----------
// How many pages there are to go back through. Newer phones say so. For the others (iPhones before iOS 26.2), every page in the history
// gets a number, kept with how long the history was at the time.
const AT = 'corkboard-at', exact = !!(window.navigation && navigation.currentEntry);
function number() {
  const s = history.state, was = JSON.parse(sessionStorage.getItem(AT) || 'null');
  let n = s && Number.isInteger(s.at) ? s.at : null;
  if (n === null) {   // a new page. If the last one was at the end and the history hasn't grown, this one took its place.
    n = !was ? 0 : was[0] === was[1] - 1 && history.length === was[1] ? was[0] : was[0] + 1;
    try { history.replaceState({...(s && typeof s === 'object' ? s : {}), at: n}, ''); } catch (e) {}
  }
  sessionStorage.setItem(AT, JSON.stringify([n, history.length]));
  return n;
}
const behind = () => (exact ? navigation.currentEntry.index : number());
let leaving = 0;
function goBack() {
  const open = [...document.querySelectorAll('dialog[open]')].pop();
  if (open) { open.close(); return true; }
  const p = place();
  if (!p.deep) return false;
  clearTimeout(leaving);
  if (behind() > 0) {
    if (!exact) leaving = setTimeout(() => go(p.up), 1500);   // in case the count was wrong and nothing happens
    history.back();
  } else go(p.up);
  return true;
}
addEventListener('hashchange', () => { clearTimeout(leaving); number(); });
addEventListener('pagehide', () => clearTimeout(leaving));
number();
App.addListener('backButton', () => {   // Android's own
  if (goBack()) return;
  if (place().tab !== 'today') go('./'); else App.minimizeApp();
});
// A link to corkboard.games that the phone opens here, or one of our own: corkboard://open#knot-daily and corkboard://multiplayer#trap-...
// The menu under the app's icon uses those.
App.addListener('appUrlOpen', ({url}) => {
  const [, web, own, hash = ''] = String(url).match(/^(?:https:\/\/corkboard\.games\/?([\w.-]*)(?:\?[^#]*)?|corkboard:\/\/(\w+)\/?)(#.*)?$/) || [];
  if (web === undefined && own === undefined) return;
  const to = new URL((/^multiplayer/.test(web || own) ? 'multiplayer.html' : './') + hash, location.href);
  // If the app was started for this link, this page is only half there, and it stays like that. Nobody should be able to go back to it.
  if (here(to)) location.hash = to.hash; else if (document.readyState === 'complete') location.href = to.href; else location.replace(to.href);
});

// ---------- the keyboard on an iPhone ----------
// It has no key that closes it. A tap on the page does, beside anything you can press.
if (os === 'ios') {
  const PRESS = 'input, textarea, select, button, a, label, summary, [role="button"], [tabindex]';
  let from = null;
  addEventListener('touchstart', e => { const [t, second] = e.touches; from = second ? null : [t.clientX, t.clientY]; }, {passive: true});
  addEventListener('touchend', e => {
    const at = document.activeElement, t = e.changedTouches[0];
    if (from && at && at.matches('input, textarea') && Math.hypot(t.clientX - from[0], t.clientY - from[1]) < 10 && !e.target.closest(PRESS)) at.blur();
  }, {passive: true});
}

// With the keyboard open, an iPhone slides the page up past what's fixed to the top. The strip behind the clock has to come along
if (os === 'ios' && window.visualViewport) {
  const along = () => page.style.setProperty('--slid', Math.max(0, visualViewport.offsetTop) + 'px');
  for (const on of ['scroll', 'resize']) visualViewport.addEventListener(on, along);
}

// ---------- the top of the screen ----------
// The clock and the battery sit on whatever is up there: a game's colour, or the page's own. They have to stay readable on it.
const Look = registerPlugin('Look');   // the iPhone app's own (ios/App/App/CapacitorView.swift): the keyboard goes light or dark with the page
let bars = '', look = '';
function top() {
  let dark = page.dataset.theme ? page.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches, colour = '';
  if (page.dataset.at === 'home') {
    // one on a phone, two side by side on a tablet
    const up = [...document.querySelectorAll('.block')].filter(b => { const r = b.getBoundingClientRect(); return !b.hidden && r.top <= 1 && r.bottom > 24; });
    const of = b => (b.classList.contains('done') ? '#000' : getComputedStyle(b).getPropertyValue('--game'));
    if (up.length) { dark = up[0].classList.contains('done'); colour = up.length > 1 ? `linear-gradient(90deg,${of(up[0])} 50%,${of(up[1])} 50%)` : of(up[0]); }
  }
  page.style.setProperty('--strip', colour || 'var(--bg)');
  // On an Android phone with an older web view the page stops short of the clock, which then has the phone's own light or dark behind it
  if (!parseFloat(getComputedStyle(document.body, '::before').height)) dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const style = dark ? 'DARK' : 'LIGHT';
  if (style !== bars) { bars = style; SystemBars.setStyle({style}).catch(() => {}); }
  const chosen = page.dataset.theme || 'auto';
  if (os === 'ios' && chosen !== look) { look = chosen; Look.set({look}).catch(() => {}); }
}
let due = 0;
addEventListener('scroll', () => { if (!due && page.dataset.at === 'home') due = requestAnimationFrame(() => { due = 0; top(); }); }, {passive: true});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', top);
new MutationObserver(top).observe(page, {attributes: true, attributeFilter: ['data-theme']});

// ---------- the phone's own vibration ----------
// The moments site/press.js knows, on an iPhone: [when, how hard]. Android phones do them with the site's own patterns.
const L = 'LIGHT', M = 'MEDIUM', H = 'HEAVY';
const BUZZ = {
  press: [[0, L]], pick: [[0, M]], unpick: [[0, L]], shuffle: [[0, L], [70, L], [140, L]],
  solve: o => [[0, o.n > 1 ? H : M], [110, L], [190, L]],   // a thump and two ticks after it
  roll: [[0, L], [110, L], [220, L], [330, L]],             // each group hops in turn
  stamp: [[0, H], [150, M], [230, L], [310, L]],
  tally: o => Array.from({length: Math.min(8, o.n || 4)}, (_, i) => [200 + i * 70, L])
};
let beats = [];
function buzz(kind, o = {}) {
  beats.forEach(clearTimeout);
  beats = [];
  if (kind === 'wrong') { Haptics.notification({type: 'ERROR'}).catch(() => {}); return; }
  const list = typeof BUZZ[kind] === 'function' ? BUZZ[kind](o) : BUZZ[kind];
  (list || []).forEach(([at, style]) => { const go = () => Haptics.impact({style}).catch(() => {}); if (at) beats.push(setTimeout(go, at)); else go(); });
}

// ---------- sending something to somebody ----------
const share = async ({title, text, url}) => {
  try { await Share.share({title: title || 'Corkboard', text, url, dialogTitle: title}); return true; } catch (e) { return false; }   // closed again
};
async function save(name, text) {
  const {uri} = await Filesystem.writeFile({path: name, data: text, directory: 'CACHE', encoding: 'utf8'});
  try { await Share.share({title: name, files: [uri]}); } catch (e) {}
}
if (!navigator.share || os === 'android') try { Object.defineProperty(navigator, 'share', {value: share, configurable: true}); } catch (e) {}

site.native = {
  os, moved, share, save,
  here: `on this ${phone ? 'phone' : 'tablet'}`,
  ...(os === 'ios' && phone ? {buzz} : {})
};

// ---------- a second copy ----------
// A phone that runs short of space may clear what a web view has stored. Your progress and who you are would go with it, so the app
// keeps a copy of its own, and puts it back if the original has gone.
const HERE = 'corkboard-app', COPY = 'copy';
let kept = '';
async function keep() {
  const all = JSON.stringify(Object.fromEntries(Object.entries(localStorage)));
  if (all === kept || !localStorage.getItem(HERE)) return;
  kept = all;
  await Preferences.set({key: COPY, value: all}).catch(() => { kept = ''; });
}
async function restore() {
  if (localStorage.getItem(HERE)) return;
  const {value} = await Preferences.get({key: COPY}).catch(() => ({value: null}));
  localStorage.setItem(HERE, '1');
  if (!value) return;
  Object.entries(JSON.parse(value)).forEach(([k, v]) => localStorage.setItem(k, v));
  location.reload();
}
restore().catch(() => {});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') keep(); });
addEventListener('pagehide', keep);

// ---------- settings, on the Account page ----------
function settings() {
  const foot = document.querySelector('.foot'), switches = foot && foot.querySelector('.switches');
  if (!foot || !switches) return;
  const box = document.createElement('section');
  box.className = 'app-set';
  box.innerHTML = '<h2>Settings</h2><p class="app-links"><a href="privacy.html">Privacy</a><a href="mailto:hello@corkboard.games">Write to us</a></p><p class="app-v">© 2026 Corkboard Games</p>';
  box.querySelector('h2').after(switches);
  foot.replaceChildren(box);
  App.getInfo().then(i => { box.querySelector('.app-v').textContent = `Corkboard ${i.version} (${i.build}). © ${new Date().getFullYear()} Corkboard Games`; }).catch(() => {});
}

// ---------- ready ----------
document.addEventListener('DOMContentLoaded', () => {
  build();
  const show = () => requestAnimationFrame(() => requestAnimationFrame(() => SplashScreen.hide({fadeOutDuration: 160}).catch(() => {})));
  Promise.race([document.fonts ? document.fonts.ready : null, new Promise(r => setTimeout(r, 700))]).then(show);
});
