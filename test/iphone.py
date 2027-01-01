"""The iPhone's pages in a browser on a computer, with the phone pretended (pretend.js). iphone.py OUT [light,dark,small...] takes pictures."""
import sys, os; sys.path.insert(0, os.environ.get('CORKBOARD_TESTS', '../tests')); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fake_site import Site
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); WWW = os.path.join(HERE, '..', 'ios', 'Corkboard', 'www'); DB = os.environ.get('CORKBOARD_SITE', '../corkboard')
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
#         width, height, clock, what the tabs cover, what the buttons cover, dots
PHONES = {'pro': (402, 874, 62, 83, 96, 3), 'max': (440, 956, 62, 83, 96, 3), 'small': (375, 667, 20, 70, 72, 2), 'e': (390, 844, 47, 83, 96, 3), 'ipad': (834, 1194, 24, 30, 90, 2)}
class Phone:
    def __init__(s, b, root, name='pro', scheme='light', draw=True, more=''):
        s.w, s.h, s.clock, s.tabs, s.deck, dots = PHONES[name]; s.root = root
        s.c = b.new_context(viewport={'width': s.w, 'height': s.h}, is_mobile=True, has_touch=True, device_scale_factor=dots, color_scheme=scheme, user_agent=UA, locale='en-GB', timezone_id='Europe/Amsterdam')
        s.c.add_init_script(f'window.PRETEND = {{draw: {str(draw).lower()}}};' + more); s.c.add_init_script(path=os.path.join(HERE, 'pretend.js')); s.p = s.c.new_page(); s.p.set_default_timeout(12000); s.errs = []
        s.p.on('pageerror', lambda e: s.errs.append(str(e) + '\n' + (e.stack or '')[:600])); s.p.on('console', lambda m: s.errs.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        s.cdp = s.c.new_cdp_session(s.p); s.low(s.tabs)
    def low(s, n): s.cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets': {'top': s.clock + 54, 'bottom': n, 'left': 0, 'right': 0}})
    def go(s, to='', wait=900):
        """A page by its address, as the app opens it"""
        s.p.goto('about:blank'); f, _, at = to.partition('#'); s.low(s.tabs); s.p.goto(s.root + (f or '')); s.p.wait_for_function("() => PRETEND.calls('ready').length > 0")
        if at: s.p.evaluate("at => Corkboard.app.call('visit', {at})", at); s.p.wait_for_function("() => PRETEND.stack.length > 1"); s.low(s.deck if s.p.evaluate('PRETEND.stack.at(-1).deep') == 2 else s.tabs)
        s.p.wait_for_timeout(wait); s.p.evaluate('PRETEND.paint()')
    said = lambda s, what='': s.p.evaluate('w => w ? PRETEND.calls(w) : PRETEND.said', what)
    last = lambda s, what: s.p.evaluate('w => PRETEND.last(w)', what)
    def shot(s, path): s.p.screenshot(path=path)
def chrome(pw): return pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-first-run', '--host-resolver-rules=MAP *.supabase.co 127.0.0.1:9'])
def site(): A = Site(os.path.abspath(WWW), f'cork_iphone_{os.getpid()}', db=DB); A.dailies(6); return A, A.url.rsplit('/', 1)[0] + '/'
if __name__ == '__main__':
    OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); A, ROOT = site(); which = sys.argv[3].split(',') if len(sys.argv) > 3 else None
    PAGES = {'today': '', 'hoodwink': '#hoodwink-1', 'knot': '#knot-daily', 'needle': '#thread-the-needle-2', 'stitch': '#running-stitch-daily', 'days': '#daily', 'multi': 'multiplayer.html', 'mode': 'multiplayer.html#tongue-tied', 'trap': 'multiplayer.html#trap-solo', 'hanging': 'multiplayer.html#hanging-by-a-thread-solo'}
    with sync_playwright() as pw:
        b = chrome(pw)
        for name in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['pro']):
            nm, _, dark = name.partition(':'); s = Phone(b, ROOT, nm, 'dark' if dark else 'light')
            for n, u in PAGES.items():
                if which and n not in which: continue
                s.go(u); s.shot(f'{OUT}/{name.replace(":", "_")}_{n}.png')
            print(name, 'errors:', s.errs); s.c.close()
        b.close()
