"""Pictures of the Android app's pages on different phones. look.py OUT [phones]"""
import sys, os; sys.path.insert(0, os.environ.get('CORKBOARD_TESTS', '../tests')); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import native
from fake_site import Site
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); WWW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'www'); A = Site(os.path.abspath(WWW), f'cork_app_{os.getpid()}', db=os.environ.get('CORKBOARD_SITE', '../corkboard')); A.dailies(6); ROOT = A.url.rsplit('/', 1)[0] + '/'
UA = 'Mozilla/5.0 (Linux; Android 16; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36'
PHONES = {'pixel': (412, 915, 40, 24, 2.6), 'small': (360, 640, 24, 48, 2), 'tablet': (800, 1280, 24, 24, 2)}
def phone(b, name, scheme='light', launch=None):
    w, h, top, low, dpr = PHONES[name]
    c = b.new_context(viewport={'width': w, 'height': h}, is_mobile=True, has_touch=True, device_scale_factor=dpr, color_scheme=scheme, user_agent=UA, locale='en-GB', timezone_id='Europe/Amsterdam')
    c.add_init_script(native.script(launch)); p = c.new_page(); p.set_default_timeout(12000); p.errs = []
    p.on('pageerror', lambda e: p.errs.append(str(e) + '\n' + (e.stack or '')[:500])); p.on('console', lambda m: p.errs.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
    c.new_cdp_session(p).send('Emulation.setSafeAreaInsetsOverride', {'insets': {'top': top, 'bottom': low, 'left': 0, 'right': 0}}); return p
def chrome(pw): return pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-first-run', '--host-resolver-rules=MAP *.supabase.co 127.0.0.1:9'])
if __name__ == '__main__':
    with sync_playwright() as pw:
        b = chrome(pw)
        for name in (sys.argv[2].split(',') if len(sys.argv) > 2 else PHONES):
            nm, _, dark = name.partition(':'); p = phone(b, nm, 'dark' if dark else 'light')
            for n, u in (('home', ''), ('game', '#knot-daily'), ('daily', '#daily'), ('board', '#leaderboard'), ('account', '#account'), ('multi', 'multiplayer.html'), ('front', 'multiplayer.html#tongue-tied')):
                p.goto('about:blank'); p.goto(ROOT + u); p.wait_for_timeout(1500); p.screenshot(path=f'{OUT}/{name.replace(":", "_")}_{n}.png')
            print(name, 'errors:', p.errs); p.context.close()
        b.close()
