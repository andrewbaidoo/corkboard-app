// site/press.js
/* Corkboard's touch: what pressing feels like, a light buzz on Android phones, and sounds.
   Every button, link and card gets the class "down" while it is held, and for at least a moment after a quick tap,
   so the press always shows (the styles say what down looks like). Corkboard.cue('pick') plays the buzz and the sound
   for a moment in a game. Each part does nothing where it is switched off or the device can't do it.
   The switches live in the footer: sound and vibration are on until a visitor turns them off (vibration only where a phone can buzz).
   iPhones can't vibrate for a website at all; the one thing they allow is the tick of a native switch, so there
   every card and button carries an invisible switch that the visitor's own tap flips (see Ticks below).
   In the iPhone app none of that is needed: the app brings site.native.buzz(kind, o), which has the phone do it. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};

const KEYS = {sound: ['corkboard-sound', true], buzz: ['corkboard-buzz', true]};
const pref = name => { const [key, def] = KEYS[name]; try { const v = localStorage.getItem(key); return v === null ? def : v === '1'; } catch (e) { return def; } };
// Every choice is kept, so a later change of default never overrides what a visitor picked.
const setPref = (name, on) => { const [key] = KEYS[name]; try { localStorage.setItem(key, on ? '1' : '0'); } catch (e) {} };

// Pressing. iPhones only show :active when the page listens for touches, so listen.
const PRESS = 'button,a[href],[role=button]';
const KEYCAP = '.btn,.rh-btn,.kn-btn,.gk-btn,.rh-chip,.kn-chip,.gk-chip,.menu .pill,.block,.set,.d-now';
const HOLD = 90;   // ms: the shortest a press shows, so a quick tap still reads as one
let down = null, since = 0, pend = null, timer = 0;
const release = el => el.classList.remove('down');
function press(el) {
  if (pend) { clearTimeout(timer); release(pend); pend = null; }
  if (down && down !== el) release(down);
  down = el;
  since = performance.now();
  el.classList.add('down');
}
function up() {
  if (!down) return;
  const el = down, left = HOLD - (performance.now() - since);
  down = null;
  if (left <= 0) { release(el); return; }
  pend = el;
  timer = setTimeout(() => { release(el); if (pend === el) pend = null; }, left);
}
const pressable = el => el && !el.disabled && el.getAttribute('aria-disabled') !== 'true';
document.addEventListener('touchstart', () => {}, {passive: true});
document.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !e.isPrimary) return;
  const el = e.target.closest && e.target.closest(PRESS);
  if (!pressable(el)) return;
  press(el);
  if (el.matches(KEYCAP)) { if (e.pointerType !== 'mouse') buzz('press'); play('press'); }
}, {capture: true, passive: true});
['pointerup', 'pointercancel', 'dragstart'].forEach(t => document.addEventListener(t, up, {capture: true, passive: true}));
document.addEventListener('pointerout', e => { if (down && !down.contains(e.relatedTarget)) up(); }, {capture: true, passive: true});
document.addEventListener('keydown', e => {
  if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
  const el = document.activeElement;
  if (!el || !el.matches || !el.matches(PRESS) || !pressable(el) || (e.key === ' ' && el.matches('a'))) return;
  press(el);
}, true);
document.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') up(); }, true);
addEventListener('blur', up);

// Vibration, on phones that can do it (Android).
const coarse = matchMedia('(pointer: coarse)');
const vibrates = () => typeof navigator.vibrate === 'function' && coarse.matches;
// Every solved group lands with a thump, a little heavier each time, and two ticks after it. When a puzzle is solved the
// groups tick in turn, the words come down with a heavy thud and a little trill, and the result card ticks once per row
// as it fills.
const BUZZ = {press: 7, pick: 10, unpick: 6, wrong: 80,
  solve: o => [20 + 4 * Math.min(4, Math.max(1, o.n || 1)), 70, 14, 60, 14],
  roll: [10, 100, 10, 100, 10, 100, 10],
  stamp: [55, 90, 14, 60, 14, 60, 30],
  tally: o => [0, 200, ...Array.from({length: Math.min(8, o.n || 4) * 2 - 1}, (_, i) => i % 2 ? 62 : 8)]};   // waits for the rows to start
const native = site.native && site.native.buzz;
function buzz(kind, o = {}) {
  if (native) { if (!document.hidden && pref('buzz')) native(kind, o); return; }
  const p = typeof BUZZ[kind] === 'function' ? BUZZ[kind](o) : BUZZ[kind];
  if (!vibrates() || document.hidden || !pref('buzz') || !p) return;
  try { navigator.vibrate(p); } catch (e) {}
}

// Ticks, on iPhones. Flipping an <input type=checkbox switch> plays the system tick, and since iOS 26.5 only when the
// visitor's own tap flips it, never a click from script. So each card and button gets an invisible label wired to a
// hidden switch, laid over the whole button: the tap lands on the label, the switch flips and the phone ticks, and the
// tap still reaches the button as usual. The switch's own click goes no further, so nothing happens twice.
// One light tick per tap is all an iPhone gives a web page: no double tick for a solved group, no long one for a mistake.
// iPads have no tick to give, and announce themselves as Macs, so they are left alone. Links don't get one either.
const iphone = !native && /iPhone|iPod/.test(navigator.userAgent) && navigator.maxTouchPoints > 0;
const canBuzz = () => !!native || vibrates() || iphone;
// Only type=button: a label inside a submit button would take over the tap, and the form would not send.
const TICK = 'button[type=button]:is(.rh-card,.kn-card,.gk-card,.btn,.rh-btn,.kn-btn,.gk-btn,.rh-chip,.kn-chip,.gk-chip),.theme button[type=button]';
function ticks() {
  if (!iphone) return;
  if (!pref('buzz')) { document.querySelectorAll('.tick').forEach(t => t.remove()); return; }
  document.querySelectorAll(TICK).forEach(el => {
    if (el.querySelector(':scope > .tick')) return;
    const t = document.createElement('label');
    t.className = 'tick';
    t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<input type="checkbox" switch tabindex="-1">';
    el.append(t);
  });
}
if (iphone) {
  document.addEventListener('click', e => { if (e.target.matches && e.target.matches('.tick > input')) e.stopPropagation(); }, true);
  new MutationObserver(recs => { if (recs.some(r => r.addedNodes.length || r.removedNodes.length)) ticks(); })
    .observe(document.documentElement, {childList: true, subtree: true});
}

// Sound, made on the spot with Web Audio, so there are no sound files to load.
let ac = null, out = null, noise = null;
const strings = new Map();
function engine() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac.state === 'closed' ? null : ac; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}   // mix with music, and stay quiet when an iPhone is on silent
  try { ac = new AC({latencyHint: 'interactive'}); } catch (e) { return null; }
  const soft = ac.createWaveShaper(), curve = new Float32Array(1025);   // rounds off the rare moment when sounds pile up, and leaves quiet ones alone
  for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh(i / 512 - 1);
  soft.curve = curve;
  soft.oversample = '2x';
  out = ac.createGain();
  out.gain.value = .7;
  out.connect(soft);
  soft.connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}
// A gain that swells to peak and dies away, feeding the output.
function env(t, peak, attack, decay, into = out) {
  const g = ac.createGain();
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(.0001, t + attack + decay);
  g.connect(into);
  return g;
}
function tone(t, {type = 'sine', f, to, glide, peak, attack = .002, decay}) {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + (glide || decay));
  o.connect(env(t, peak, attack, decay));
  o.start(t);
  o.stop(t + attack + decay + .05);
}
function hiss(t, {f, to, q = 1, kind = 'bandpass', peak, attack = .002, decay}) {
  const s = ac.createBufferSource(), flt = ac.createBiquadFilter();
  s.buffer = noise;
  flt.type = kind;
  flt.Q.value = q;
  flt.frequency.setValueAtTime(f, t);
  if (to) flt.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
  s.connect(flt);
  flt.connect(env(t, peak, attack, decay));
  s.start(t, Math.random() * .6);
  s.stop(t + attack + decay + .05);
}
// A plucked string (Karplus-Strong), kept once made. damp below 1 mutes it.
function string(f, damp = .9985) {
  const key = `${Math.round(f)}/${damp}`;
  if (strings.has(key)) return strings.get(key);
  const sr = ac.sampleRate, b = ac.createBuffer(1, Math.round(sr * 1.4), sr), d = b.getChannelData(0);
  const n = Math.max(2, Math.round(sr / f - .5));
  let last = 0, peak = 0;
  for (let i = 0; i < n; i++) { last = last * .45 + (Math.random() * 2 - 1) * .55; d[i] = last; }
  for (let i = n; i < d.length; i++) d[i] = damp * .5 * (d[i - n] + d[i - n - 1 < 0 ? 0 : i - n - 1]);
  for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (peak) for (let i = 0; i < d.length; i++) d[i] /= peak;
  strings.set(key, b);
  return b;
}
function pluck(t, f, peak = .32, damp) {
  const s = ac.createBufferSource(), soft = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = string(f, damp);
  soft.type = 'lowpass';
  soft.frequency.value = 3200;
  g.gain.setValueAtTime(peak, t);
  g.gain.setTargetAtTime(.0001, t + .5, .25);
  s.connect(soft);
  soft.connect(g);
  g.connect(out);
  s.start(t);
  s.stop(t + 1.4);
}
const G = [392, 493.88, 587.33, 783.99];   // G B D G: each group found rings a little higher
const pin = (t, lift = 1, peak = .34) => {   // a tile going down: a short woody knock with a tick on top
  tone(t, {type: 'triangle', f: 560 * lift, to: 280 * lift, glide: .04, peak, decay: .08});
  tone(t, {f: 300 * lift, to: 150 * lift, glide: .04, peak: peak * .6, decay: .07});
  hiss(t, {f: 3400, q: 1.2, peak: peak * .7, decay: .012});
};
const rustle = (t, span, grains, peak) => {   // paper: short bursts of filtered noise
  for (let i = 0; i < grains; i++) hiss(t + Math.random() * span, {f: 2200 + Math.random() * 3200, q: .7 + Math.random() * .8, peak: peak * (.4 + Math.random() * .6), decay: .02 + Math.random() * .035});
};
const strum = (t, notes, peak) => notes.forEach((f, k) => pluck(t + k * .028, f, peak));
const SOUNDS = {
  press: t => { hiss(t, {f: 3000, q: .8, peak: .22, decay: .01}); tone(t, {type: 'triangle', f: 1400, to: 900, peak: .08, decay: .02}); },
  pick: (t, o) => pin(t, [1, 1.122, 1.26, 1.335][Math.min(3, Math.max(0, (o.n || 1) - 1))] * (.98 + Math.random() * .04)),
  unpick: t => { tone(t, {type: 'triangle', f: 600, to: 900, glide: .03, peak: .2, decay: .045}); hiss(t, {f: 4500, q: 1.4, peak: .14, decay: .008}); },
  clear: (t, o) => { for (let k = 0; k < Math.min(4, o.n || 1); k++) SOUNDS.unpick(t + k * .045); },
  shuffle: t => { hiss(t, {f: 900, to: 3000, q: .6, peak: .2, attack: .06, decay: .22}); rustle(t, .3, 11, .32); },
  solve: (t, o) => {   // a string plucked, a brighter note on top, and two knocks after it
    const f = G[Math.min(3, Math.max(0, (o.n || 1) - 1))];
    pluck(t, f, .4);
    pluck(t + .03, f * 2, .13);
    pin(t + .1, 1.3, .24);
    pin(t + .18, 1.4, .2);
  },
  roll: t => { for (let k = 0; k < 4; k++) pin(t + k * .11, 1.15 + k * .1, .2); },   // each group hops in turn
  tally: (t, o) => { for (let k = 0; k < Math.min(8, o.n || 4); k++) tone(t + .2 + k * .07, {type: 'triangle', f: 1500 + k * 140, to: 1350 + k * 126, peak: .14, decay: .04}); },
  reveal: t => pluck(t, 196, .3, .992),
  wrong: t => {
    [[0, 1, .38], [.12, .86, .3]].forEach(([at, low, peak]) => {   // two wooden knocks, the second lower: no
      tone(t + at, {f: 640 * low, to: 560 * low, peak: peak * .7, decay: .06});
      tone(t + at, {type: 'triangle', f: 300 * low, to: 170 * low, peak, decay: .1});
      hiss(t + at, {f: 1000 * low, q: 1.5, peak: peak * .8, decay: .02});
    });
    tone(t + .56, {type: 'triangle', f: 2600, to: 2350, peak: .08, decay: .05});   // the dot hits the floor
    tone(t + .69, {type: 'triangle', f: 2500, to: 2300, peak: .04, decay: .04});
  },
  stamp: t => {
    hiss(t, {f: 1800, kind: 'lowpass', peak: .7, attack: .001, decay: .08});   // the words come down
    tone(t, {f: 125, to: 46, glide: .18, peak: .9, decay: .3});
    tone(t, {type: 'triangle', f: 220, to: 110, glide: .1, peak: .35, decay: .15});
    strum(t + .07, [196, 293.66, 392, 493.88, 587.33], .2);
    rustle(t + .12, .8, 16, .1);
  }
};
function play(kind, o = {}) {
  if (!SOUNDS[kind] || document.hidden || !pref('sound') || !engine()) return;
  try { SOUNDS[kind](ac.currentTime + .005, o); } catch (e) {}
}

// A moment in a game: pick, unpick, clear, shuffle, solve, reveal, wrong, roll, stamp or tally.
// o.n says which tile or group it was, or how many rows the result card has.
site.cue = (kind, o = {}) => { buzz(kind, o); play(kind, o); };

// The footer switches: sound for everyone, vibration only where a phone can buzz.
const NAMES = {sound: 'Sound', buzz: 'Vibration'};
function paint() {
  const which = (canBuzz() ? ['sound', 'buzz'] : ['sound']).join(' ');
  document.querySelectorAll('[data-senses]').forEach(box => {
    if (box.dataset.has !== which) {
      box.innerHTML = which.split(' ').map(n => `<button type="button" data-sense="${n}"></button>`).join('');
      box.dataset.has = which;
    }
    box.querySelectorAll('[data-sense]').forEach(b => {
      const n = b.dataset.sense, on = pref(n);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = `${NAMES[n]} ${on ? 'on' : 'off'}`;
    });
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-sense]');
  if (!b) return;
  const n = b.dataset.sense, on = !pref(n);
  setPref(n, on);
  paint();
  if (n === 'buzz') ticks();
  if (on && n === 'sound') play('pick', {n: 1});
  if (on && n === 'buzz') buzz('solve');
});
addEventListener('storage', e => { if (e.key === KEYS.sound[0] || e.key === KEYS.buzz[0]) { paint(); ticks(); } });
coarse.addEventListener && coarse.addEventListener('change', paint);
const start = () => { paint(); ticks(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
site.senses = {paint, on: pref};
})();

;
// site/cloud.js
/* Corkboard cloud: sign-in, daily puzzles, leaderboards and progress sync, through Supabase.
   The Supabase library loads only when something needs it: a daily puzzle, the leaderboard,
   the account page, or a visitor who is already signed in. Exposes window.Corkboard.cloud. */
(() => {
'use strict';
const site = window.Corkboard = window.Corkboard || {};

const CONFIG = {
  url: 'https://jeyvkqwwvushwuhtwcqo.supabase.co',
  // The publishable key is meant to be in the page; row-level security in the database does the guarding.
  key: 'sb_publishable_1ho81wpLf0CipQ_xv74fsA_sm1wvRib',
  lib: 'site/vendor/supabase-2.120.1.js',
  launch: '2026-12-17',   // the day daily puzzle No. 1 went out; keep in step with private.settings in the database
  // Games whose dailies began after the launch, and the day each one's daily No. 1 went out: the first day
  // loaded for it in private.daily_puzzles. Hoodwink and Knot count from the launch.
  starts: {'thread-the-needle': '2026-12-27', 'running-stitch': '2026-12-27'},
  google: !site.native    // Google sign-in: set up in Google Cloud (project corkboard-518015) and Supabase. Google won't show its page inside an app
};
const AUTH_KEY = 'sb-jeyvkqwwvushwuhtwcqo-auth-token';
const NEXT_KEY = 'corkboard-after-sign-in';
const LINK_KEY = 'corkboard-linking-google';   // this tab just sent a guest off to add Google
const GAMES = ['red-herring', 'knot', 'thread-the-needle', 'running-stitch'];   // the games public.saves takes

let client = null, loading = null, pushTimer = 0;
const pending = {};
const listeners = new Set();
const state = {ready: false, user: null, name: null, owner: false, callback: null};   // owner: may see the site's traffic

// Dates ----------------------------------------------------------------------------------------
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const dateOf = day => new Date(day + 'T12:00:00');
const shift = (day, n) => { const d = dateOf(day); d.setDate(d.getDate() + n); return iso(d); };
const start = game => (game && CONFIG.starts[game]) || CONFIG.launch;
const number = (day, game) => Math.round((dateOf(day) - dateOf(start(game))) / 864e5) + 1;
const dayOf = (n, game) => shift(start(game), n - 1);
const pretty = (day, long) => dateOf(day).toLocaleDateString('en-GB', long ? {weekday: 'long', day: 'numeric', month: 'long'} : {day: 'numeric', month: 'short'});
function untilTomorrow() {
  const now = new Date(), next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const m = Math.max(1, Math.round((next - now) / 6e4));
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

// Loading and session --------------------------------------------------------------------------
const hasStoredSession = () => { try { return !!localStorage.getItem(AUTH_KEY); } catch (e) { return false; } };
// A session that has run out is renewed on the spot. Without a connection the library would go on trying for 25 seconds, so look first.
const spent = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)).expires_at * 1000 < Date.now() + 9e4; } catch (e) { return false; } };
async function renewable() {
  if (!spent()) return;
  try { await Promise.race([fetch(`${CONFIG.url}/auth/v1/health?apikey=${CONFIG.key}`, {mode: 'no-cors', cache: 'no-store'}), new Promise((ok, no) => setTimeout(no, 8000))]); }
  catch (e) { throw new Error(friendly()); }
}
const isCallback = () => /(^|[#&])(access_token|error_description|error_code)=/.test(location.hash);

function emit() { listeners.forEach(fn => { try { fn(state); } catch (e) { console.error(e); } }); }
function on(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function script(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => fail(new Error(friendly()));
    document.head.appendChild(s);
  });
}

function setUser(session) {
  const u = session && session.user;
  const was = state.user && state.user.id;
  state.user = u ? {id: u.id, email: u.email || u.new_email || '', guest: !!u.is_anonymous} : null;
  if (!u || u.id !== was) { state.name = null; state.owner = false; }
}

// Whoever is signed in here, guests too. A session that couldn't be renewed stays in the browser for when there's a connection again,
// so that's an error and not “nobody”: for nobody the next step is a new guest, who would take its place.
async function whoever() {
  await renewable();
  client.auth.lastRefreshFailure = null;   // the library waits a minute after a failure, but somebody has just asked
  const {data} = await client.auth.getSession();
  if (!data.session && hasStoredSession()) throw new Error(friendly());
  return data.session;
}

function load() {
  if (loading) return loading;
  let linking = false;
  try { linking = sessionStorage.getItem(LINK_KEY) === '1'; sessionStorage.removeItem(LINK_KEY); } catch (e) {}
  if (isCallback()) {
    const p = new URLSearchParams(location.hash.slice(1));
    state.callback = p.get('error_description') ? {error: p.get('error_description').replace(/\+/g, ' '), code: p.get('error_code') || ''} : {ok: true};
  }
  loading = (async () => {
    await renewable();
    if (!window.supabase) await script(CONFIG.lib);
    client = client || window.supabase.createClient(CONFIG.url, CONFIG.key, {
      auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit'}
    });
    // A guest tried to add a Google account that already has a Corkboard account of its own:
    // sign in to that account instead, as the email form does for an email that is taken.
    const cb = state.callback;
    if (linking && cb && cb.error && /already|exist/i.test(cb.code + ' ' + cb.error)) {
      state.callback = null;
      const {error} = await client.auth.signInWithOAuth({provider: 'google', options: {redirectTo: location.origin + location.pathname}});
      if (!error) return new Promise(() => {});   // on the way to Google
      state.callback = {error: friendly(error), code: ''};
    }
    const session = await whoever();
    setUser(session);
    if (state.callback && state.callback.ok && !session) state.callback = {error: 'That sign-in link didn’t work. Send yourself a new one.'};
    state.ready = true;
    client.auth.onAuthStateChange((event, session) => {
      const before = state.user && state.user.id + state.user.guest;
      setUser(session);
      if ((state.user && state.user.id + state.user.guest) !== before) {
        emit();
        if (state.user && !state.user.guest) setTimeout(() => { profile().catch(() => {}); syncPractice(); }, 0);
      }
    });
    if (state.user && !state.user.guest) { await profile().catch(() => {}); await syncPractice(); }
    emit();
    return client;
  })();
  loading.catch(() => { loading = null; });
  return loading;
}
addEventListener('online', () => { if (!state.ready && hasStoredSession()) load().catch(() => {}); });

// Where to go after a sign-in link brings the player back.
function afterSignIn() {
  let h = '';
  try { h = localStorage.getItem(NEXT_KEY) || ''; localStorage.removeItem(NEXT_KEY); } catch (e) {}
  return /^[a-z0-9-]+$/.test(h) ? h : 'account';
}

function friendly(err) {
  const m = (err && (err.message || err.error_description)) || '';
  if (!m || /fetch|network|offline|load failed/i.test(m)) return 'Couldn’t reach Corkboard. Check your connection and try again.';
  if (/rate limit|too many/i.test(m)) return 'Too many tries just now. Wait a few minutes and try again.';
  if (/not authorized|email address not authorized/i.test(m)) return 'Email sign-in isn’t open to everyone yet. You can still play as a guest.';
  return m;
}

async function guest() {
  await load();
  if (state.user) return state.user;
  let session = await whoever();
  if (!session) {
    const {data, error} = await client.auth.signInAnonymously();
    if (error) throw new Error(friendly(error));
    session = data.session;
  }
  setUser(session);
  emit();
  return state.user;
}

// call() needs the client already made; rpc() loads it first (and so must not be used inside load()).
async function call(fn, args = {}) {
  if (state.user) await whoever();   // or the library would ask as nobody
  const {data, error} = await client.rpc(fn, args);
  if (error) throw new Error(friendly(error));
  return data;
}
async function rpc(fn, args = {}, needUser = true) {
  await load();
  if (needUser) await guest();
  return call(fn, args);
}

async function profile() {
  if (!client || !state.user) return null;
  const p = await call('my_profile');
  state.name = p && !p.guest ? p.name : null;
  state.owner = !!(p && p.owner);
  emit();
  return p;
}

async function setName(name) {
  const p = await rpc('set_display_name', {p_name: name});
  state.name = p.name;
  emit();
  return p;
}

// Email link: a guest keeps their results by adding an email; anyone else gets a sign-in link. The email also has a code in it,
// for whoever reads it on another device, or plays in the app.
async function sendLink(email, next) {
  await load();
  try { localStorage.setItem(NEXT_KEY, next || 'account'); } catch (e) {}
  const emailRedirectTo = site.native ? 'https://corkboard.games/' : location.origin + location.pathname;
  if (state.user && state.user.guest) {
    const {error} = await client.auth.updateUser({email}, {emailRedirectTo});
    if (!error) return {kept: true};
    if (error.code !== 'email_exists' && !/already/i.test(error.message || '')) throw new Error(friendly(error));
  }
  const {error} = await client.auth.signInWithOtp({email, options: {emailRedirectTo, shouldCreateUser: true}});
  if (error) throw new Error(friendly(error));
  return {kept: false};
}

// kept: what sendLink answered. A guest's code confirms the new address, and any other signs in.
async function useCode(email, token, kept) {
  await load();
  const {data, error} = await client.auth.verifyOtp({email, token, type: kept ? 'email_change' : 'email'});
  if (error) throw new Error(/expired|invalid/i.test(error.message || '') ? 'That code isn’t right, or it has run out. Check the email, or send yourself a new one.' : friendly(error));
  try { localStorage.removeItem(NEXT_KEY); } catch (e) {}
  setUser(data.session);
  emit();
}

// Google: a guest adds it to their own account, so their results come along; anyone else signs in.
async function google(next) {
  await load();
  try { localStorage.setItem(NEXT_KEY, next || 'account'); } catch (e) {}
  const opts = {redirectTo: location.origin + location.pathname};
  const linking = !!(state.user && state.user.guest);
  if (linking) try { sessionStorage.setItem(LINK_KEY, '1'); } catch (e) {}
  const {error} = linking
    ? await client.auth.linkIdentity({provider: 'google', options: opts})
    : await client.auth.signInWithOAuth({provider: 'google', options: opts});
  if (error) {
    try { sessionStorage.removeItem(LINK_KEY); } catch (e) {}
    throw new Error(friendly(error));
  }
}

function noBell() { try { const b = JSON.parse(localStorage.getItem('mp-bell')); localStorage.removeItem('mp-bell'); return b && b.token; } catch (e) { return ''; } }
async function signOut() {
  await load();
  await flush();
  // This browser's notifications (mp/bell.js) were for the player who is leaving
  const bell = noBell();
  if (bell) await call('drop_device', {p_token: bell}).catch(() => {});
  await client.auth.signOut({scope: 'local'});
  setUser(null);
  emit();
}

async function deleteAccount() {
  await rpc('delete_my_account');
  noBell();
  await client.auth.signOut({scope: 'local'}).catch(() => {});
  setUser(null);
  emit();
}

async function myData() {
  const data = await rpc('my_data');
  return Object.assign({exported: new Date().toISOString(), email: state.user ? state.user.email : ''}, data);
}

// Practice progress follows a signed-in player ----------------------------------------------
const keyOf = id => site.games && site.games[id] && site.games[id].key;
function readLocal(id) { try { const s = JSON.parse(localStorage.getItem(keyOf(id))); return s && typeof s === 'object' ? s : null; } catch (e) { return null; } }
function score(x) {
  if (!x || typeof x !== 'object') return -1;
  if (x.status === 'won') return 1001;
  if (x.status === 'lost') return 1000;
  return Array.isArray(x.guesses) ? x.guesses.length : 0;
}
function merge(local, remote) {
  const a = local && local.games && typeof local.games === 'object' ? local.games : {};
  const b = remote && remote.games && typeof remote.games === 'object' ? remote.games : {};
  const games = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(n => { games[n] = score(b[n]) > score(a[n]) ? b[n] : a[n]; });
  const current = local && Number.isInteger(local.current) ? local.current : remote && Number.isInteger(remote.current) ? remote.current : 0;
  return {current, games};
}
const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);

async function syncPractice() {
  if (!client || !state.user || state.user.guest) return [];
  const {data, error} = await client.from('saves').select('game,data');
  if (error) return [];
  const changed = [];
  for (const id of GAMES) {
    if (!keyOf(id)) continue;
    const local = readLocal(id), row = (data || []).find(r => r.game === id), remote = row ? row.data : null;
    if (!local && !remote) continue;
    const merged = merge(local, remote);
    if (!same(merged, local)) {
      try { localStorage.setItem(keyOf(id), JSON.stringify(merged)); changed.push(id); } catch (e) {}
    }
    if (!same(merged, remote)) pending[id] = merged;
  }
  await flush();
  if (changed.length && site.onSynced) site.onSynced(changed);
  return changed;
}

// Called by the site whenever a game saves; uploads a moment later, or straight away when the page is hidden.
// Only games the database takes are sent (public.saves checks the ID), so a game still being tried out never
// spoils the upload of the others.
function queueSave(id, data) {
  if (!state.user || state.user.guest || !data || !GAMES.includes(id)) return;
  pending[id] = data;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(flush, 2500);
}
async function flush() {
  clearTimeout(pushTimer);
  const ids = Object.keys(pending);
  if (!ids.length || !client || !state.user || state.user.guest) return;
  const {data} = await client.auth.getSession();
  const token = data.session && data.session.access_token;
  if (!token) return;
  const rows = ids.map(id => ({user_id: state.user.id, game: id, data: pending[id], updated_at: new Date().toISOString()}));
  ids.forEach(id => delete pending[id]);
  try {
    const r = await fetch(`${CONFIG.url}/rest/v1/saves?on_conflict=user_id,game`, {
      method: 'POST',
      keepalive: JSON.stringify(rows).length < 60000,
      headers: {apikey: CONFIG.key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal'},
      body: JSON.stringify(rows)
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch (e) {
    rows.forEach(r => { if (!pending[r.game]) pending[r.game] = r.data; });
  }
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

// How each daily was played -------------------------------------------------------------------
// After every guess: how long it had taken, how far the player had got and how many mistakes they'd made. It's kept in this browser,
// and goes nowhere unless they join a game of Beat My Daily, where their friends race it. The clock stops while the page is closed or
// out of sight. Nothing here can get in the way of the puzzle itself.
const runs = (() => {
  const KEY = 'corkboard-runs-v1', KEEP = 28, safe = fn => (...a) => { try { return fn(...a); } catch (e) { return null; } };
  let on = null;   // the daily whose clock is ticking on this page: {key, from}
  const read = () => { const x = JSON.parse(localStorage.getItem(KEY) || '{}'); return x && typeof x === 'object' ? x : {}; };
  const write = all => { const keys = Object.keys(all).sort(); keys.slice(0, Math.max(0, keys.length - KEEP)).forEach(k => delete all[k]); localStorage.setItem(KEY, JSON.stringify(all)); };
  const mine = (all, key) => (all[key] && state.user && all[key].u === state.user.id ? all[key] : null);
  const far = s => (s.game === 'thread-the-needle' ? s.thread.length - 1 : s.solved.length);
  // The time so far goes into the record, and the clock starts again from now, or stops
  const tick = (all, run, go) => { if (on && on.from) run.ms += Date.now() - on.from; if (on) on.from = go ? Date.now() : 0; };
  const opened = safe((game, day, s) => {
    const key = `${day}/${game}`, all = read();
    if (on && mine(all, on.key)) { tick(all, all[on.key], false); write(all); }
    on = null;
    if (!s || s.status !== 'play') return;
    const last = (mine(all, key) || {log: []}).log.slice(-1)[0] || [0, 0, 0], same = last[1] === far(s) && last[2] === s.mistakes;
    if (!mine(all, key) && same) all[key] = {u: state.user.id, ms: 0, log: []};
    else if (!same) delete all[key];   // some of it was played on another device, so there's no knowing how long that took
    write(all);
    if (all[key]) on = {key, from: document.visibilityState === 'hidden' ? 0 : Date.now()};
  });
  const guessed = safe((game, day, s) => {
    const key = `${day}/${game}`, all = read(), run = mine(all, key);
    if (!on || on.key !== key || !run || s.result === 'already') return;
    tick(all, run, true);
    run.log.push([run.ms, far(s), s.mistakes, s.status]);
    write(all);
    if (s.status !== 'play') on = null;
  });
  const pause = safe(go => { if (!on) return; const all = read(), run = mine(all, on.key); if (!run) return; if (go) { if (!on.from) on.from = Date.now(); } else { tick(all, run, false); write(all); } });
  addEventListener('visibilitychange', () => pause(document.visibilityState !== 'hidden'));
  addEventListener('pagehide', () => pause(false));
  return {
    opened, guessed,
    // {log: [[ms, how far, mistakes, status]], ms: the time so far}, or null if this browser hasn't seen all of it
    get: safe((game, day) => { const key = `${day}/${game}`, run = mine(read(), key); return run ? {log: run.log, ms: run.ms + (on && on.key === key && on.from ? Date.now() - on.from : 0)} : null; })
  };
})();

// Daily puzzles -------------------------------------------------------------------------------
const daily = {
  get: (game, day) => rpc('get_daily', {p_game: game, p_day: day}).then(s => { runs.opened(game, day, s); return s; }),
  guess: (game, day, words) => rpc('submit_guess', {p_game: game, p_day: day, p_words: words}).then(s => { runs.guessed(game, day, s); return s; }),
  days: game => rpc('daily_days', {p_game: game}),
  board: (game, day) => rpc('leaderboard', {p_game: game, p_day: day}, false),
  allTime: game => rpc('leaderboard_all', {p_game: game}, false),
  week: (game, day) => rpc('leaderboard_week', {p_game: game, p_day: day}, false),
  stats: () => rpc('my_stats')
};

site.cloud = {
  CONFIG, state, on, load, whoever, guest, rpc, client: () => client, profile, setName, sendLink, useCode, google, signOut, deleteAccount, myData,
  queueSave, flush, syncPractice, daily, runs, afterSignIn, hasStoredSession, isCallback, friendly,
  dates: {today, shift, number, dayOf, start, pretty, untilTomorrow, launch: CONFIG.launch}
};
})();

;
// site/traffic.js
/* The traffic page (traffic.html), for the site's owner: how many people come, from where, and what they play.
   The numbers come from public.site_stats in supabase/schema.sql, which answers only to an owner; site/count.js sends in
   the visits. Names of sites come from visitors' browsers, so everything here goes onto the page as text, never as HTML. */
(() => {
'use strict';
const site = window.Corkboard, cloud = site.cloud, box = document.querySelector('#traffic');
const OWN = 'corkboard-not-counted';   // read by count.js: '1' leaves this browser's visits out
const NAME = {'red-herring': 'Hoodwink', knot: 'Knot', 'thread-the-needle': 'Thread the Needle', 'running-stitch': 'Running Stitch'};
const SLUG = {'red-herring': 'hoodwink', knot: 'knot', 'thread-the-needle': 'thread-the-needle', 'running-stitch': 'running-stitch'};
const GAMES = Object.keys(NAME);
// The part of the address after #, the days it covers (null for all of them), its name, and what the time before it is called.
const RANGES = [['today', 1, 'Today', 'yesterday'], ['7', 7, '7 days', 'the week before'], ['30', 30, '30 days', 'the 30 days before'],
  ['90', 90, '90 days', 'the 90 days before'], ['all', null, 'All', '']];
const FIGURES = [['visitors', 'Visitors'], ['views', 'Page views'], ['players', 'Played a daily'], ['joined', 'New accounts']];
const LISTS = [['source', 'Came from'], ['page', 'Pages'], ['country', 'Countries'], ['device', 'Devices']];
const PAGES = {home: 'Home page', daily: 'Daily', leaderboard: 'Leaderboard', account: 'Account', multiplayer: 'Multiplayer', 'mp-trap': 'Set the Trap',
  'mp-hoodwinker': 'The Hoodwinker', 'mp-tongue-tied': 'Tongue-Tied', 'mp-hanging-by-a-thread': 'Hanging by a Thread', 'mp-stitch-up': 'Stitch-Up',
  'mp-beat-my-daily': 'Beat My Daily', 'mp-tourist-trap': 'Tourist Trap'};
GAMES.forEach(g => { PAGES[SLUG[g]] = `${NAME[g]} archives`; PAGES[`${SLUG[g]}-daily`] = `${NAME[g]} of the day`; });
const SOURCES = {direct: 'Typed, bookmark or app', reddit: 'Reddit', google: 'Google', gmail: 'Gmail', x: 'X', facebook: 'Facebook',
  instagram: 'Instagram', bing: 'Bing', linkedin: 'LinkedIn', pinterest: 'Pinterest', youtube: 'YouTube', whatsapp: 'WhatsApp',
  discord: 'Discord', duckduckgo: 'DuckDuckGo', other: 'Somewhere else'};
const DEVICES = {phone: 'Phone', tablet: 'Tablet', computer: 'Computer'};
let places = null;
try { places = new Intl.DisplayNames(['en'], {type: 'region'}); } catch (e) {}
const country = code => { try { return (places && places.of(code)) || code; } catch (e) { return code; } };
const LABEL = {source: n => SOURCES[n] || n, page: n => PAGES[n] || n, country, device: n => DEVICES[n] || n};
const SHOWN = 7;   // rows of a list before "Show all"

const el = (tag, props, ...kids) => {
  const n = document.createElement(tag);
  Object.entries(props || {}).forEach(([k, v]) => {
    if (v == null || v === false) return;
    if (k.startsWith('--')) n.style.setProperty(k, v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  });
  n.append(...kids.flat().filter(x => x != null && x !== false).map(x => x instanceof Node ? x : String(x)));
  return n;
};
const num = n => Number(n).toLocaleString('en-GB');
const big = n => n < 1e5 ? num(n) : Number(n).toLocaleString('en-GB', {notation: 'compact', maximumFractionDigits: 1});
const many = (n, one, more) => `${num(n)} ${n === 1 ? one : more || one + 's'}`;
const date = (day, opts) => new Date(day + 'T12:00:00').toLocaleDateString('en-GB', opts);
const short = day => date(day, {day: 'numeric', month: 'short'});
const full = day => date(day, {weekday: 'long', day: 'numeric', month: 'long'});
const range = () => RANGES.find(r => r[0] === location.hash.slice(1)) || RANGES[1];

// What the chart shows: an hour, a day or seven days in each column. "part" isn't over yet, and "off" wasn't counted.
function columns(d, wide) {
  if (range()[0] === 'today') {
    const by = Object.fromEntries((d.lists.hour || []).map(h => [+h.name, h]));
    return {unit: 'hour', cols: Array.from({length: 24}, (_, h) => ({
      tick: `${h}:00`, name: `${h}:00 to ${h + 1}:00`, visitors: by[h] ? by[h].visitors : 0, views: by[h] ? by[h].views : 0, part: h === d.hour, off: h > d.hour}))};
  }
  const off = day => !d.since || day < d.since;
  const days = d.days.map(x => ({...x, tick: x.day === d.today ? 'Today' : short(x.day), name: full(x.day), part: x.day === d.today, off: off(x.day)}));
  if (wide / days.length >= 7) return {unit: 'day', cols: days};
  const cols = [];
  for (let end = days.length; end > 0; end -= 7) {
    const w = days.slice(Math.max(0, end - 7), end), sum = k => w.reduce((t, x) => t + x[k], 0);
    cols.unshift({tick: short(w[0].day), name: w.length > 1 ? `${short(w[0].day)} to ${short(w[w.length - 1].day)}` : w[0].name, visitors: sum('visitors'), views: sum('views'),
      players: sum('players'), joined: sum('joined'), part: false, off: w.every(x => x.off), week: true});
  }
  return {unit: 'week', cols};
}
function scale(max) {   // round steps for the lines behind the columns
  if (max <= 4) return {step: 1, top: Math.max(max, 1)};
  const raw = max / 4, p = 10 ** Math.floor(Math.log10(raw)), step = Math.max(1, [1, 2, 5, 10].find(m => m * p >= raw) * p);
  return {step, top: Math.ceil(max / step) * step};
}

function chart(d) {
  const room = Math.max(200, box.clientWidth - 34), {unit, cols} = columns(d, room), n = cols.length;
  const {step, top} = scale(Math.max(...cols.map(c => c.visitors))), peak = Math.max(...cols.map(c => c.visitors));
  const every = Math.max(1, Math.ceil(n * (unit === 'hour' ? 46 : 58) / room)), jump = unit === 'hour' ? [3, 6].find(k => k >= every) || 6 : every;
  const labelled = i => unit === 'hour' ? i % jump === 0 : (n - 1 - i) % jump === 0;
  const plot = el('div', {class: 'tf-plot', tabindex: 0, role: 'group', 'aria-label': `Visitors each ${unit}. Use the left and right arrow keys to read the columns.`});
  for (let v = 0; v <= top; v += step) plot.append(el('div', {class: 'tf-line', '--at': `${100 * v / top}%`, 'aria-hidden': 'true'}, el('b', null, num(v))));
  const early = unit === 'hour' ? 0 : cols.filter(c => c.off).length;   // the days before anything was counted
  if (early) plot.append(el('div', {class: 'tf-off', '--w': early / n}, room * early / n > 150 ? 'Not counted yet' : ''));
  let crowned = false;
  const bars = cols.map(c => {
    const best = c.visitors === peak && !crowned && peak > 0;
    if (best) crowned = true;
    const show = c.visitors > 0 && (n <= 8 || best);
    return el('div', {class: `tf-col${c.part ? ' part' : ''}${c.visitors ? ' some' : ''}`}, el('i', {'--h': `${100 * c.visitors / top}%`}, show && el('b', null, num(c.visitors))));
  });
  plot.append(...bars);
  if (!peak && early < n) plot.append(el('p', {class: 'tf-none'}, 'No visitors'));
  const tip = el('div', {class: 'tf-tip', hidden: true}), said = el('p', {class: 'sr', 'aria-live': 'polite'});
  plot.append(tip);
  const lines = c => [c.off && !c.visitors ? 'Not counted yet' : `${many(c.visitors, 'visitor')}${c.part ? ' so far' : ''}`, c.name,
    c.off && !c.visitors ? null : many(c.views, 'page view'), c.players ? `${num(c.players)} played a daily` : null, c.joined ? many(c.joined, 'new account') : null].filter(Boolean);
  let at = -1;
  function point(i, aloud) {
    if (i === at) return;
    if (bars[at]) bars[at].classList.remove('on');
    at = i;
    const c = cols[i];
    tip.hidden = !c || (unit === 'hour' && c.off);
    if (tip.hidden) return;
    bars[i].classList.add('on');
    const [first, ...rest] = lines(c);
    tip.replaceChildren(el('strong', null, first), ...rest.map(t => el('span', null, t)));
    tip.style.setProperty('--x', '0px');
    const w = plot.clientWidth, half = tip.offsetWidth / 2, mid = (i + .5) * w / n;
    tip.style.setProperty('--x', `${Math.min(w - half, Math.max(half, mid))}px`);
    tip.style.setProperty('--y', `calc(${100 * c.visitors / top}% + ${bars[i].querySelector('b') ? 36 : 10}px)`);   // just above its column
    if (aloud) said.textContent = [first, ...rest].join(', ');
  }
  const under = e => { const r = plot.getBoundingClientRect(); return Math.min(n - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * n))); };
  plot.addEventListener('pointermove', e => point(under(e)));
  plot.addEventListener('pointerdown', e => point(under(e)));
  plot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') point(-1); });
  plot.addEventListener('blur', () => point(-1));
  plot.addEventListener('keydown', e => {
    const last = unit === 'hour' ? cols.filter(c => !c.off).length - 1 : n - 1;
    const to = {ArrowLeft: at < 0 ? last : Math.max(0, at - 1), ArrowRight: at < 0 ? 0 : Math.min(last, at + 1), Home: 0, End: last, Escape: -1}[e.key];
    if (to === undefined) return;
    e.preventDefault();
    point(to, true);
  });
  const x = el('div', {class: 'tf-x', 'aria-hidden': 'true'}, cols.map((c, i) => el('span', null, labelled(i) ? c.tick : '')));
  const fig = el('section', {class: 'tf-chart'}, el('h2', null, `Visitors each ${unit}`), plot, x, said);
  fig.style.setProperty('--gut', `${10 + 8 * num(top).length}px`);
  return fig;
}

function table(d) {
  const today = range()[0] === 'today', {cols} = today ? columns(d, 1e6) : {cols: d.days.map(x => ({...x, name: date(x.day, {weekday: 'short', day: 'numeric', month: 'short', year: x.day.slice(0, 4) === d.today.slice(0, 4) ? undefined : 'numeric'})}))};
  const keys = today ? FIGURES.slice(0, 2) : FIGURES, counted = c => today || (d.since && c.day >= d.since);
  const rows = cols.filter(c => !today || !c.off).reverse().map(c => el('tr', null, el('th', {scope: 'row'}, c.name),
    keys.map(([k]) => el('td', null, (k === 'visitors' || k === 'views') && !counted(c) ? '–' : num(c[k])))));
  return el('details', {class: 'tf-days', 'data-keep': 'days'}, el('summary', null, today ? 'Show the hours as a table' : 'Show the days as a table'),
    el('div', {class: 'tf-scroll'}, el('table', null, el('thead', null, el('tr', null, el('th', {scope: 'col'}, today ? 'Hour' : 'Day'), keys.map(([, name]) => el('th', {scope: 'col'}, name)))), el('tbody', null, rows))));
}

const opened = new Set();   // the lists shown in full
function list(d, what, title) {
  const rows = d.lists[what] || [], most = Math.max(1, ...rows.map(r => r.visitors)), all = opened.has(what);
  return el('section', null, el('h2', null, title), rows.length
    ? el('ol', null, rows.slice(0, all ? rows.length : SHOWN).map(r => el('li', {title: many(r.views, what === 'source' ? 'visit' : 'page view')},
        el('div', {class: 'tf-row'}, el('span', null, LABEL[what](r.name)), el('b', null, num(r.visitors))), el('span', {class: 'tf-bar', '--w': (r.visitors / most).toFixed(4)}))))
    : el('p', null, 'Nothing yet.'),
  rows.length > SHOWN && el('button', {class: 'tf-link', type: 'button', onclick: () => { if (all) opened.delete(what); else opened.add(what); draw(); }}, all ? 'Show fewer' : `Show all ${rows.length}`));
}

function games(d) {
  const did = Object.fromEntries((d.lists.did || []).map(r => [r.name, r.views]));
  const times = (g, what) => did[`${SLUG[g]}:${what}`] || 0;
  return el('div', {class: 'tf-games'}, GAMES.map(g => {
    const t = d.games[g], copied = times(g, 'share') + (did[`${SLUG[g]}-daily:share`] || 0);
    const fig = (name, v) => el('div', null, el('dt', null, name), el('dd', null, v));
    const older = [[times(g, 'start'), 'started'], [times(g, 'solve'), 'solved'], [times(g, 'lose'), 'lost']];
    return el('section', {class: 'tf-game', 'data-game': g}, el('h3', null, NAME[g]),
      el('dl', null, fig('Opened', num(t.opened)), fig('Finished', num(t.finished)), fig('Solved', t.finished ? `${Math.round(100 * t.solved / t.finished)}%` : '–'),
        fig('Mistakes', t.mistakes == null ? '–' : Number(t.mistakes).toLocaleString('en-GB', {minimumFractionDigits: 1}))),
      el('p', null, older.some(([n]) => n) ? `Archives: ${older.map(([n, w]) => `${num(n)} ${w}`).join(', ')}.` : 'Archives: none played.'),
      copied > 0 && el('p', null, copied === 1 ? 'One result copied to share.' : `${num(copied)} results copied to share.`));
  }));
}

const own = () => { try { return localStorage.getItem(OWN) === '1'; } catch (e) { return false; } };
const setOwn = on => { try { localStorage.setItem(OWN, on ? '1' : '0'); } catch (e) {} };
let data = null, asked = 0, timer = 0;

function draw() {
  const d = data, [, , , before] = range(), sum = k => d.days.reduce((t, x) => t + x[k], 0);
  const totals = {visitors: sum('visitors'), views: sum('views'), players: d.players, joined: d.joined};
  const keep = [...box.querySelectorAll('details[data-keep][open]')].map(x => x.dataset.keep);
  const out = el('div', {class: 'tf-out'},
    el('dl', {class: 'tf-figs'}, FIGURES.map(([k, name]) => el('div', null, el('dt', null, name), el('dd', {class: 'tf-fig', title: num(totals[k])}, big(totals[k])),
      before && d.before[k] != null && el('dd', {class: 'tf-was'}, `${num(d.before[k])} ${before}`)))),
    chart(d),
    table(d),
    el('div', {class: 'tf-lists'}, LISTS.map(([what, title]) => list(d, what, title))),
    el('h2', null, 'What they played'),
    el('p', null, !d.players ? (range()[0] === 'today' ? 'Nobody has played a daily yet today.' : 'Nobody played a daily in this time.') : `${many(d.players, 'person', 'people')} played a daily${d.back ? `, and ${num(d.back)} of them came back on another day` : ''}. The big numbers are for the dailies. Mistakes is the average in the ones they solved.`),
    games(d),
    el('div', {class: 'tf-notes'},
      el('p', null, `A visitor counts once a day, so someone who comes back on three days counts three times. The lists count visitors too. Days start at midnight in ${d.zone.split('/').pop().replace(/_/g, ' ')}. Browsers that ask not to be tracked aren’t counted.${d.since ? ` Counting began on ${date(d.since, {day: 'numeric', month: 'long', year: 'numeric'})}. Players and accounts go back to the start of the site.` : ''}`),
      el('p', null, own() ? 'Your own visits from this browser aren’t counted. Open this page on your other devices to leave those out too. ' : 'Your own visits from this browser are counted. ',
        el('button', {class: 'tf-link', type: 'button', onclick: () => { setOwn(!own()); draw(); }}, own() ? 'Count this browser' : 'Don’t count this browser'))));
  const now = d.now ? `${many(d.now, 'person', 'people')} here in the last half hour.` : 'Nobody here in the last half hour.';
  box.replaceChildren(el('p', null, now), picker(), out);
  keep.forEach(k => { const x = box.querySelector(`details[data-keep="${k}"]`); if (x) x.open = true; });
}
const picker = () => el('nav', {class: 'tf-range', 'aria-label': 'Which days'}, RANGES.map(r => el('a', {href: `#${r[0]}`, 'aria-current': r === range() && 'true'}, r[2])));
const say = (...kids) => { data = null; box.replaceChildren(el('p', null, ...kids)); };

async function load(quiet) {
  const mine = ++asked, r = range();
  if (!quiet && data) { const nav = box.querySelector('.tf-range'); if (nav) nav.replaceWith(picker()); const o = box.querySelector('.tf-out'); if (o) o.classList.add('busy'); }
  try {
    await cloud.load();
    const u = cloud.state.user;
    if (!u || u.guest) { say(el('a', {href: './#account'}, 'Sign in'), ' with the account that owns the site, then open this page from there.'); return; }
    const d = await cloud.rpc('site_stats', {p_days: r[1]}, false);
    if (mine !== asked) return;
    try { if (localStorage.getItem(OWN) === null) setOwn(true); } catch (e) {}
    if (quiet && data && JSON.stringify(d) === JSON.stringify(data)) return;
    if (quiet && box.querySelector('.tf-tip:not([hidden])')) return;   // someone is reading a column: leave it for the next round
    data = d;
    draw();
  } catch (x) {
    if (mine !== asked || (quiet && data)) return;
    if (/owner/.test(x.message)) say('Only the site’s owner can see this page. ', el('a', {href: './'}, 'Go to the puzzles'));
    else say(x.message + ' ', el('button', {class: 'tf-link', type: 'button', onclick: () => load()}, 'Try again'));
  }
}
addEventListener('hashchange', () => load());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') load(true); });
setInterval(() => { if (document.visibilityState === 'visible' && data) load(true); }, 60000);
let wide = innerWidth;   // a phone's address bar sliding away changes only the height, and nothing here depends on that
addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(timer); timer = setTimeout(() => { if (data) draw(); }, 150); });
load();
})();

