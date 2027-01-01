/* Inside a card (card.html). The app passes on what src/iphone.js says is in it, and a press here goes back the same way. */
const page = document.documentElement;
page.classList.add('app', 'ios');
const tell = (what, x = {}) => webkit.messageHandlers.app.postMessage({what, ...x}).catch(() => null);
let was = '', watch = null;
const does = {
  show({kind, cls, game, html}) {
    const box = document.querySelector('#card'), again = was === kind + game;   // the same card with something new in it, such as your place on the leaderboard
    was = kind + game;
    if (game) page.dataset.game = game; else delete page.dataset.game;
    box.innerHTML = `<div class="${cls}"><div class="${cls}-dialog"><div class="${cls}-sheet">${html}</div></div></div>`;
    box.querySelectorAll(':is(.rh-rows,.kn-rows,.gk-rows) div').forEach((row, n) => [...row.children].forEach((x, c) => { x.style.setProperty('--n', n); x.style.setProperty('--c', c); }));
    box.classList.toggle('new', kind === 'result' && !again);
    if (!again) scrollTo(0, 0);
    if (!watch) { watch = new ResizeObserver(() => tell('cardHeight', {h: box.offsetHeight})); watch.observe(box); }
    return box.offsetHeight;
  },
  clear() { was = ''; document.querySelector('#card').replaceChildren(); }
};
window.Corkboard = {app: {async call(name, x = {}) { try { return {ok: (await does[name](x)) ?? null}; } catch (e) { return {error: String(e && e.message)}; } }}};
addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (!b) return;
  e.preventDefault();
  tell('cardLink', {k: +b.dataset.k});
});
document.addEventListener('DOMContentLoaded', () => tell('ready'));
