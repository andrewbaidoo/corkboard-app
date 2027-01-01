/* Stands in for Corkboard's server on a pretend iPhone: -early "$(cat test/phone/server.js)". Everybody here is made up. */
(() => {
const KEY = 'sb-jeyvkqwwvushwuhtwcqo-auth-token', real = window.fetch.bind(window), pad = n => String(n).padStart(2, '0'), now = new Date(), day = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const since = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5), shift = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
const user = {id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'sam@example.com', is_anonymous: false, app_metadata: {}, user_metadata: {}, created_at: '2026-12-20T10:00:00Z'};
const b64 = x => btoa(JSON.stringify(x)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_'), end = Math.floor(Date.now() / 1000) + 36000;
if (!window.NOBODY) try { localStorage.setItem(KEY, JSON.stringify({access_token: `${b64({alg: 'HS256', typ: 'JWT'})}.${b64({sub: user.id, exp: end, role: 'authenticated'})}.x`, refresh_token: 'x', token_type: 'bearer', expires_in: 36000, expires_at: end, user})); } catch (e) {}
const NAMES = ['Maud', 'Otis', 'Sam', 'Ingrid', 'Bram', 'Priya', 'Wout', 'Lena', 'Felix', 'Noor', 'Tess', 'Hugo'], START = {'red-herring': '2026-12-17', knot: '2026-12-17', 'thread-the-needle': '2026-12-27', 'running-stitch': '2026-12-27'};
const place = (list, same) => { let p = 0; return list.map((x, i) => { if (!i || !same(x, list[i - 1])) p = i + 1; return {place: p, ...x}; }); };
const BOARD = {
  'red-herring': ['ROBIN WREN FINCH CROW', 'PAN CHEESE FISH SPONGE', 'JUPITER MARS VENUS SATURN', 'OAK ELM ASH PINE'], knot: ['FOOT SNOW BASKET FIRE', 'EARTH AIR FIRE WATER', 'BOOK BENCH WATER LAND', 'NIGHT RAIN LAND FOOT'],
  'thread-the-needle': ['FLAG POLE STAR FISH NET WORK SHOP LIFT OFF'], 'running-stitch': ['SECOND MINUTE HOUR DAY', 'PENNY NICKEL DIME QUARTER', 'RED ORANGE YELLOW GREEN', 'CUB SCOUT LEADER CHIEF']
};
const words = g => [...new Set(BOARD[g].join(' ').split(' '))].map((w, i) => [w, (i * 7 + 3) % 16]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
const fresh = g => (g === 'thread-the-needle' ? {status: 'play', mistakes: 0, thread: ['FLAG'], board: words(g).filter(w => w !== 'FLAG'), wrong: [], solved: [], stuck: false, ranked: true} : {status: 'play', mistakes: 0, board: words(g), solved: [], wrong: [], ranked: true});
const RPC = {
  my_profile: () => ({guest: false, name: 'Sam', owner: false}), my_games: () => ({matches: [], traps: []}), my_messages: () => ({key: '', mail: true, device: false, email: null}),
  daily_days: ({p_game: g}) => Array.from({length: since(START[g], day) + 1}, (_, i) => { const d = shift(START[g], i), k = (i * 5 + g.length) % 7; return d === day ? {day: d, status: g === 'knot' ? 'won' : 'new', mistakes: g === 'knot' ? 1 : 0} : {day: d, status: k === 6 ? 'new' : k === 5 ? 'lost' : 'won', mistakes: k === 5 ? 4 : k % 4}; }),
  get_daily: ({p_game: g}) => fresh(g),
  leaderboard: () => ({number: 16, players: 14, solved: 12, top: place(NAMES.map((name, i) => ({name, mistakes: [0, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 3][i]})), (a, b) => a.mistakes === b.mistakes), me: {place: 1, mistakes: 0}}),
  leaderboard_week: () => ({players: 12, top: place(NAMES.map((name, i) => ({name, solved: 5 - Math.floor(i / 3), mistakes: i})), () => false), me: {place: 3, solved: 5, mistakes: 2}}),
  leaderboard_all: () => ({players: 12, top: place(NAMES.map((name, i) => ({name, solved: 16 - i, perfect: 11 - Math.floor(i / 2)})), () => false), me: {place: 3, solved: 14, perfect: 10}}),
  my_stats: () => Object.fromEntries(Object.keys(START).map((g, i) => [g, {played: 15 - i * 4, solved: 13 - i * 4, perfect: 5, by_mistakes: [5, 4, 3 - i % 2, 1], lost: 2, streak: 4 + i, best: 9 - i}]))
};
window.fetch = async (url, o = {}) => {
  const u = String(url && url.url || url);
  if (!u.includes('.supabase.co/')) return real(url, o);
  const json = (x, status = 200) => new Response(JSON.stringify(x), {status, headers: {'Content-Type': 'application/json'}}), fn = (u.match(/\/rpc\/(\w+)/) || [])[1];
  await new Promise(r => setTimeout(r, 120));
  if (fn) return RPC[fn] ? json(RPC[fn](JSON.parse(o.body || '{}'))) : json(null);
  if (u.includes('/auth/v1/user')) return json(user);
  return json([]);
};
window.WebSocket = class { constructor() { this.readyState = 0; } send() {} close() {} addEventListener() {} removeEventListener() {} };
})();
