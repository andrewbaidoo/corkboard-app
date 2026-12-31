"""The app in Safari's engine, with the iPhone side pretended. test_safari.py OUT"""
import sys, os, time, json; sys.path.insert(0, os.environ.get('CORKBOARD_TESTS', '../tests')); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import native, wk, real_site
from aiohttp import web
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); WWW = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'www')); HEAD = '<head><style>.app{--sat:59px!important;--sab:34px!important}</style><script>Object.defineProperty(screen, "width", {get: () => 393}); Object.defineProperty(screen, "height", {get: () => 852}); ' + native.script('ios').replace('</', '<\\/') + '</script>'
class AppSite(real_site.RealSite):
    async def file(self, q):
        x = q.match_info['x'] or 'index.html'
        if x.endswith('.html'): return web.Response(text=open(os.path.join(self.folder, x), encoding='utf-8').read().replace('<head>', HEAD, 1), content_type='text/html', headers={'Cache-Control': 'no-store'})
        return await super().file(q)
A = AppSite(WWW, db=os.environ.get('CORKBOARD_SITE', '../corkboard')); A.dailies(6); ROOT = A.home.rsplit('/', 1)[0] + '/' if hasattr(A, 'home') else f'http://localhost:{A.port}/'; ok, bad = 0, []
def check(name, cond, more=''):
    global ok
    if cond: ok += 1; print('  .', name, flush=True)
    else: bad.append(name); print('  FAIL', name, str(more)[:400], flush=True)
p = wk.Page(wk.window(393, 852)); shot = lambda n: (time.sleep(.6), p.shot(f'{OUT}/{n}.png'))
calls = lambda name='': [c for c in json.loads(p.ev("sessionStorage.getItem('__native') || '{\"calls\":[]}'"))['calls'] if c[0].startswith(name)]
forget = lambda: p.js("const k = JSON.parse(sessionStorage.getItem('__native')); k.calls = []; sessionStorage.setItem('__native', JSON.stringify(k))")
tab = lambda t: (p.js("[...document.querySelectorAll('.tabs a')].find(a => a.textContent === arguments[0]).click()", t), time.sleep(.9)); at = lambda: p.ev("location.pathname.replace(/^\\/(index\\.html)?/, '') + location.hash")
now = lambda: p.ev("(() => { const a = document.querySelector('.tabs a[aria-current]'), c = document.documentElement.classList; return [a && a.textContent, ['tab', 'under', 'deep'].filter(x => c.contains(x)).join()]; })()")
try:
    p.goto(ROOT); p.wait("document.querySelector('.tabs')"); time.sleep(1); check('opens on Today', now() == ['Today', 'tab'], now()); shot('home'); check('the opening screen goes', len(calls('SplashScreen.hide')) == 1, calls())
    check('everything fits above the tabs', p.ev("document.querySelector('.when').getBoundingClientRect().bottom <= document.querySelector('.tabs').getBoundingClientRect().top + 1"))
    for t in ('Multiplayer', 'Leaderboard', 'Account', 'Today'): tab(t); check(f'{t} opens', now() == [t, 'tab'], (at(), now())); shot(t.lower())
    p.js("document.querySelector('.block[data-game=red-herring]').click()"); p.wait("document.querySelector('.rh-card')"); time.sleep(.8); check('in a game the tabs make room', now() == ['Today', 'deep'], now()); forget()
    p.js("['RAIN','SNOW','SLEET'].forEach(w => [...document.querySelectorAll('.rh-card')].find(c => c.textContent === w).click())"); time.sleep(.3); check('tiles tap back', [c[1]['style'] for c in calls('Haptics.impact')] == ['MEDIUM'] * 3, calls()); shot('game')
    p.js("[...document.querySelectorAll('.rh-card')].find(c => c.textContent === 'FOG').click()"); p.js("document.querySelector('[data-act=submit]').click()"); time.sleep(1.6); shot('group')
    p.js("document.querySelector('.app-back').click()"); time.sleep(1.2); check('the arrow goes back', now() == ['Today', 'tab'] and at() in ('', '#'), (at(), now()))
    p.js("location.href = 'multiplayer.html#trap'"); time.sleep(1); p.wait("document.querySelector('#name')"); p.js("document.querySelector('#name').value = 'Sam'"); p.press('Play with a friend'); p.wait("document.querySelector('.mp-group')"); time.sleep(.6); check('a multiplayer game', now() == ['Multiplayer', 'deep'], now()); shot('trap')
    p.js("document.querySelector('.app-back').click()"); time.sleep(1); check('back to its own page', at() == 'multiplayer.html#trap', at()); p.js("document.querySelector('.app-back').click()"); time.sleep(1.2); check('and on back to Today, where it was opened from', now()[0] == 'Today', (at(), now()))
    p.js("location.hash = '#account'"); time.sleep(.6); p.js("[...document.querySelectorAll('.app-set button')].find(b => b.textContent === 'Dark').click()"); time.sleep(.5); shot('dark'); tab('Today'); shot('home_dark'); check('dark, and the clock on a colour is black', calls('SystemBars')[-1][1]['style'] == 'LIGHT', calls('SystemBars')); check('no errors', p.errs() == [], p.errs())
finally: p.d.quit()
print(f'\n{ok} fine, {len(bad)} not: {bad}'); print('server:', A.log[-3:]); sys.exit(1 if bad else 0)
