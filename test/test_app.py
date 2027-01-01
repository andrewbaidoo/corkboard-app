"""The app's own part, on a pretend iPhone and a pretend Android phone: tabs, going back, vibration, sharing, the top of the screen, the second
copy of your progress, and signing in with a code. test_app.py OUT [ios,android]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from look import *
import json
ok, bad = 0, []
def check(name, cond, more=''):
    global ok
    if cond: ok += 1; print('  .', name, flush=True)
    else: bad.append(name); print('  FAIL', name, str(more)[:400], flush=True)
def within(p, js, ms=6000, arg=None):
    try: p.wait_for_function(js, arg=arg, timeout=ms); return True
    except Exception: return False
at = lambda p: p.evaluate("() => location.pathname.replace(/^\\/(index\\.html)?/, '') + location.hash")
def went(p, to, ms=5000): return within(p, "to => location.pathname.replace(/^\\/(index\\.html)?/, '') + location.hash === to && document.readyState === 'complete' && !!document.querySelector('.tabs')", ms, to)
here = lambda p: p.evaluate("() => { const a = document.querySelector('.tabs a[aria-current]'), c = document.documentElement.classList; return [a && a.textContent, ['tab', 'under', 'deep'].filter(x => c.contains(x)).join()]; }")
def stands(p, *want): return within(p, "([t, k]) => { const a = document.querySelector('.tabs a[aria-current]'); return !!a && a.textContent === t && document.documentElement.classList.contains(k); }", 3000, list(want))   # the address changes a moment before the page does
tab = lambda p, name: p.tap(f'.tabs >> text="{name}"')
native_calls = native.calls
SETS = {'RAIN SNOW SLEET FOG': 0, 'ORANGE LIME LEMON KUMQUAT': 1, 'BROAD RUNNER BAKED JELLY': 2, 'HAIL KIDNEY CORNER MILE': 3}
def guess(p, words):
    for w in words.split(): p.tap(f'.rh-card >> text="{w}"')
    p.tap('text="Submit"')
def moods(p): return [c[1]['style'] for c in native_calls(p, 'SystemBars.setStyle')]

with sync_playwright() as pw:
    b = chrome(pw)
    for kind in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['ios', 'old', 'android']):
        name = {'android': 'pixel'}.get(kind, 'iphone'); print({'ios': 'An iPhone', 'old': 'An older iPhone, which doesn’t say how many pages there are to go back through', 'android': 'An Android phone'}[kind]); old, mail = kind == 'old', f'{kind}@example.com'
        if old: kind = 'ios'
        def fresh():
            p = phone(b, name)
            if old: p.context.add_init_script("Object.defineProperty(window, 'navigation', {value: undefined})")
            return p
        A.api.db.execute('delete from public.plays'); p = fresh(); p.goto(ROOT); p.wait_for_selector('.tabs'); p.wait_for_timeout(700)
        # ---- the bar at the bottom
        check('opens on Today, with the four games', stands(p, 'Today', 'tab') and p.locator('.block:visible').count() == 4, here(p))
        check('and takes the opening screen away once it’s drawn', len(native_calls(p, 'SplashScreen.hide')) == 1, native_calls(p))
        check('the first colour goes up to the top of the screen', p.evaluate("() => { const r = document.querySelector('.block').getBoundingClientRect(); return r.top === 0 && r.left === 0 && r.right === innerWidth; }"))
        check('and the words on it stay clear of the clock', p.evaluate("() => document.querySelector('.b-say').getBoundingClientRect().top") >= PHONES[name][3])
        check('all four games and the line under them fit above the tabs', p.evaluate("() => document.querySelector('.when').getBoundingClientRect().bottom <= document.querySelector('.tabs').getBoundingClientRect().top + 1"), p.evaluate("() => [document.querySelector('.when').getBoundingClientRect().bottom, document.querySelector('.tabs').getBoundingClientRect().top]"))
        check('no header, footer or Play button', p.locator('.bar:visible, .foot:visible, .pm:visible').count() == 0)
        n = p.evaluate('history.length')
        for t, u in (('Multiplayer', 'multiplayer.html'), ('Leaderboard', '#leaderboard'), ('Account', '#account'), ('Today', ''), ('Account', '#account'), ('Multiplayer', 'multiplayer.html'), ('Today', '')):
            tab(p, t); g = went(p, u) or went(p, u + '#', 500); check(f'{t} opens', g and stands(p, t, 'tab'), (at(p), here(p)))
        check('changing tabs leaves nothing to go back through', p.evaluate('history.length') == n, (n, p.evaluate('history.length')))
        p.evaluate('scrollTo(0, 900)'); p.wait_for_timeout(300); y = p.evaluate('scrollY'); tab(p, 'Today'); check('pressing the tab you’re on goes to the top', y > 100 and within(p, '() => scrollY < 2'), y)
        # ---- going back
        p.tap('.block[data-game=red-herring]'); p.wait_for_selector('.rh-card'); p.wait_for_timeout(700); check('in a game the tabs make room', stands(p, 'Today', 'deep') and p.locator('.tabs').is_hidden(), here(p))
        check('the whole game fits on the screen', p.evaluate("() => document.documentElement.scrollHeight <= innerHeight + 1"), p.evaluate("() => [document.documentElement.scrollHeight, innerHeight]"))
        p.tap('.app-back'); check('the arrow goes back to Today', went(p, '', 4000) or went(p, '#', 300), at(p)); check('with the tabs there again', stands(p, 'Today', 'tab') and p.locator('.tabs').is_visible())
        p.tap('text="Earlier days"'); went(p, '#daily'); check('the daily page has an arrow and keeps the tabs', stands(p, 'Today', 'under') and p.locator('.app-back').is_visible() and p.locator('.tabs').is_visible(), (here(p), at(p), p.evaluate("() => ['.app-back', '.tabs', '.bar'].map(q => { const e = document.querySelector(q), r = e && e.getBoundingClientRect(); return e && [q, getComputedStyle(e).display, r.width, r.height]; })"), p.evaluate("() => [document.documentElement.className, document.activeElement && document.activeElement.outerHTML.slice(0, 80)]")))
        p.tap('.app-back'); check('and goes back too', went(p, '') or went(p, '#', 300), at(p))
        tab(p, 'Leaderboard'); went(p, '#leaderboard'); p.wait_for_selector('text=/Play today’s case/'); p.tap('text=/Play today’s case/'); p.wait_for_selector('.rh-card'); p.tap('.app-back'); check('from the leaderboard into a game and back to the leaderboard', went(p, '#leaderboard') and stands(p, 'Leaderboard', 'tab'), (at(p), here(p)))
        tab(p, 'Multiplayer'); went(p, 'multiplayer.html'); p.tap('.mp-block >> text="Tongue-Tied"'); went(p, 'multiplayer.html#tongue-tied'); check('a multiplayer game’s own page', stands(p, 'Multiplayer', 'under'), here(p))
        p.fill('#name', 'Sam'); p.tap('text="Play with a friend"'); p.wait_for_selector('.mp-invite'); code = p.evaluate('location.hash'); check('and a game in it', stands(p, 'Multiplayer', 'deep'), here(p))
        native.forget(p); p.tap('text="Send the link"'); p.wait_for_timeout(300); s = native_calls(p, 'Share.share'); check('Send the link opens the phone’s own share sheet, with a link to the website', len(s) == 1 and s[0][1]['url'] == 'https://corkboard.games/multiplayer' + code, s)
        p.tap('.app-back'); check('back to the game’s page', went(p, 'multiplayer.html#tongue-tied'), at(p)); p.tap('.app-back'); check('and to the list', went(p, 'multiplayer.html') or went(p, 'multiplayer.html#home', 300), at(p))
        # ---- opened from a link or a message, with nothing before it
        q = fresh(); q.goto(ROOT + 'multiplayer.html' + code); q.wait_for_selector('text="Join"'); check('a link opens the game', stands(q, 'Multiplayer', 'deep'), here(q))
        q.tap('.app-back'); check('with nothing before it, the arrow goes up a page', went(q, 'multiplayer.html#tongue-tied'), at(q)); q.tap('.app-back'); check('and up again', went(q, 'multiplayer.html#home'), at(q))
        native.event(q, 'App', 'appUrlOpen', {'url': 'https://corkboard.games/multiplayer' + code}); check('a link to the website that the phone hands over opens here', went(q, 'multiplayer.html' + code), at(q))
        native.event(q, 'App', 'appUrlOpen', {'url': 'https://corkboard.games/#knot-daily'}); check('and one to a daily', went(q, '#knot-daily'), at(q))
        for bad_link in ('https://example.com/multiplayer#trap-x', 'https://corkboard.games.example.com/#hoodwink-1', 'corkboardx://open#hoodwink-1', 'javascript:alert(1)'): native.event(q, 'App', 'appUrlOpen', {'url': bad_link})
        q.wait_for_timeout(500); check('but not from anywhere else', at(q) == '#knot-daily', at(q))
        native.event(q, 'App', 'appUrlOpen', {'url': 'corkboard://open#hoodwink-daily'}); check('the menu under the icon opens a daily', went(q, '#hoodwink-daily'), at(q)); native.event(q, 'App', 'appUrlOpen', {'url': 'corkboard://multiplayer#trap'}); check('or a multiplayer game', went(q, 'multiplayer.html#trap'), at(q)); q.context.close()
        # ---- started by a link, or from the menu under the icon: back leads to a whole page, and not to the one that was left half drawn
        WHOLE = "() => document.querySelectorAll('.tabs a').length === 4 && /New puzzles in/.test(document.body.innerText) && /No\\. \\d/.test(document.querySelector('.block').innerText)"
        q = phone(b, name, launch='corkboard://open#knot-daily'); q.goto(ROOT); q.wait_for_selector('.kn-card'); check('the icon’s menu starts the app in today’s knot', stands(q, 'Today', 'deep'), here(q))
        q.tap('.app-back'); check('and from there you get back to Today', went(q, '') or went(q, '#', 300), at(q)); check('which is all there', within(q, WHOLE), q.inner_text('body')[:200]); q.context.close()
        q = phone(b, name, launch='https://corkboard.games/multiplayer#trap'); q.goto(ROOT); check('a link starts the app in a multiplayer game', went(q, 'multiplayer.html#trap'), at(q)); q.wait_for_selector('text="Play with a friend"')
        q.tap('.app-back'); check('and back goes up a page', went(q, 'multiplayer.html#home'), at(q)); tab(q, 'Today'); check('and Today is all there', within(q, WHOLE), q.inner_text('body')[:200]); q.context.close()
        if kind == 'android':
            tab(p, 'Leaderboard'); went(p, '#leaderboard'); native.event(p, 'App', 'backButton', {'canGoBack': True}); check('the phone’s back button goes from another tab to Today', went(p, '') or went(p, '#', 300), at(p))
            native.forget(p); native.event(p, 'App', 'backButton', {'canGoBack': False}); p.wait_for_timeout(300); check('and from Today it leaves the app', [c[0] for c in native_calls(p, 'App')] == ['App.minimizeApp'], native_calls(p))
            p.tap('.block[data-game=knot]'); p.wait_for_selector('.kn-card'); p.wait_for_timeout(500); p.tap('text="Rules"'); p.wait_for_selector('dialog[open]'); native.event(p, 'App', 'backButton'); check('it closes a card first', within(p, "() => !document.querySelector('dialog[open]')") and at(p) == '#knot-daily', at(p)); p.wait_for_timeout(300)
            native.event(p, 'App', 'backButton'); check('then goes back', went(p, '') or went(p, '#', 300), at(p))
            tab(p, 'Account'); p.wait_for_selector('#acEmail'); p.tap('#acEmail'); p.wait_for_timeout(200); check('the tabs hide while the keyboard is up', p.locator('.tabs').is_hidden()); p.evaluate("() => document.activeElement.blur()")
        if kind == 'ios':
            tab(p, 'Account'); p.wait_for_selector('#acEmail'); p.wait_for_timeout(300)
            TOUCH = "q => { const e = document.querySelector(q), r = e.getBoundingClientRect(), at = [new Touch({identifier: 1, target: e, clientX: r.x + 9, clientY: r.y + 9})]; for (const k of ['touchstart', 'touchend']) e.dispatchEvent(new TouchEvent(k, {bubbles: true, touches: k === 'touchend' ? [] : at, changedTouches: at})); return document.activeElement.id; }"
            p.tap('#acEmail'); check('a tap on the box itself leaves the keyboard open', p.evaluate(TOUCH, '#acEmail') == 'acEmail'); check('a tap beside it closes the keyboard', p.evaluate(TOUCH, '#page h1') == '', p.evaluate("() => document.activeElement.outerHTML.slice(0, 90)"))
            strip = "() => new DOMMatrix(getComputedStyle(document.body, '::before').transform).m42"; slide = "y => { Object.defineProperty(visualViewport, 'offsetTop', {value: y, configurable: true}); visualViewport.dispatchEvent(new Event('scroll')); }"
            p.evaluate(slide, 61); down = p.evaluate(strip); p.evaluate(slide, 0); check('the strip behind the clock slides along with the page', [down, p.evaluate(strip)] == [61, 0], (down, p.evaluate(strip)))
            native.forget(p); looks = lambda: [c[1]['look'] for c in native_calls(p, 'Look.set')]
            for look in ('Dark', 'Light', 'Auto'): p.tap(f'.app-set button >> text="{look}"'); p.wait_for_timeout(150)
            check('the iPhone’s own parts take the same look', looks() == ['dark', 'light', 'auto'], looks())
        # ---- the top of the screen, and what a finger feels
        tab(p, 'Today'); p.wait_for_timeout(900); check('the clock is black on the first colour', moods(p)[-1:] == ['LIGHT'] or not moods(p), moods(p)); p.evaluate("() => { window.__v = []; navigator.vibrate = x => { __v.push(x); return true; }; }")
        p.evaluate("location.hash = '#hoodwink-daily'"); p.wait_for_selector('.rh-card'); native.forget(p); p.evaluate("() => { window.__v = []; }"); p.tap('.rh-card >> text="RAIN"'); p.wait_for_timeout(250); h = native_calls(p, 'Haptics'); v = p.evaluate('__v')
        if kind == 'ios': check('picking a tile taps back', [c[1] for c in h] == [{'style': 'MEDIUM'}] and v == [], (h, v))
        else: check('picking a tile buzzes, the way it does on the website', h == [] and v == [10], (h, v))
        check('no hidden switches on the tiles', p.locator('.tick').count() == 0); p.tap('.rh-card >> text="RAIN"'); p.wait_for_timeout(200); native.forget(p); p.evaluate("() => { __v = []; }")
        guess(p, 'RAIN SNOW SLEET ORANGE'); p.wait_for_timeout(1500); h = native_calls(p, 'Haptics'); v = p.evaluate('__v')
        check('a mistake feels like one', (h[-1][:2] == ['Haptics.notification', {'type': 'ERROR'}]) if kind == 'ios' else v[-1] == 80, (h, v)); p.tap('text="Deselect all"'); p.wait_for_timeout(200); native.forget(p); p.evaluate("() => { __v = []; }")
        guess(p, 'RAIN SNOW SLEET FOG'); p.wait_for_timeout(1500); h = native_calls(p, 'Haptics'); v = p.evaluate('__v'); tail = [c[1].get('style') for c in h][-3:]
        check('a group lands with a thump and two ticks', tail == ['MEDIUM', 'LIGHT', 'LIGHT'] if kind == 'ios' else len(v[-1]) == 5, (h, v))
        for w in list(SETS)[1:]: guess(p, w); p.wait_for_timeout(1700)
        p.wait_for_selector('dialog[open]', timeout=15000); p.wait_for_timeout(900); native.forget(p); p.tap('text="Share result"'); p.wait_for_timeout(300); s = native_calls(p, 'Share'); check('Share result opens the share sheet', len(s) == 1 and s[0][1]['text'].startswith('Hoodwink, daily No. '), s); p.screenshot(path=f'{OUT}/{kind}_won.png')
        p.tap('.rh-x >> visible=true'); p.wait_for_timeout(400); p.tap('.app-back'); went(p, '') or went(p, '#', 300); p.wait_for_selector('.block.done'); p.wait_for_timeout(900); check('a finished game turns black, and the clock on it white', moods(p)[-1:] == ['DARK'], moods(p)); p.screenshot(path=f'{OUT}/{kind}_done.png')
        p.evaluate("() => scrollTo(0, document.querySelectorAll('.block')[1].offsetTop + 4)"); p.wait_for_timeout(500); check('scrolled to the next colour, it’s black again', moods(p)[-1:] == ['LIGHT'], moods(p)); st = p.evaluate("() => getComputedStyle(document.body, '::before').backgroundColor"); check('and the strip behind it has that colour', st == 'rgb(255, 92, 53)', st); p.screenshot(path=f'{OUT}/{kind}_scrolled.png')
        # ---- settings
        tab(p, 'Account'); p.wait_for_selector('.app-set'); check('settings are on the Account page', p.locator('.app-set >> text="Dark"').is_visible() and 'Corkboard 0.1 (1)' in p.inner_text('.app-v'), p.inner_text('.app-set')); check('nothing says “browser”', 'browser' not in p.inner_text('body').lower(), p.inner_text('body')[:600])
        p.tap('.app-set >> text="Dark"'); p.wait_for_timeout(500); check('dark makes the clock white', moods(p)[-1:] == ['DARK'], moods(p)); p.screenshot(path=f'{OUT}/{kind}_dark.png'); p.tap('.app-set >> text="Auto"'); p.wait_for_timeout(300)
        if p.locator('text="Vibration on"').count():
            p.tap('text="Vibration on"'); p.evaluate("location.hash = '#knot-1'"); p.wait_for_selector('.kn-card'); native.forget(p); p.evaluate("() => { __v = []; }"); p.tap('.kn-card >> nth=0'); p.wait_for_timeout(250); check('with vibration off, nothing buzzes', native_calls(p, 'Haptics') == [] and p.evaluate('__v') == []); tab_back = p.tap('.app-back'); p.wait_for_timeout(500); tab(p, 'Account'); p.wait_for_selector('.app-set'); p.tap('text="Vibration off"')
        else: check('there is a switch for vibration', False, (p.inner_text('.app-set'), p.evaluate("() => [typeof navigator.vibrate, matchMedia('(pointer: coarse)').matches]")))
        p.tap('.app-links >> text="Privacy"'); check('the privacy page opens in the app', went(p, 'privacy.html') and stands(p, 'Account', 'under'), (at(p), here(p))); p.screenshot(path=f'{OUT}/{kind}_privacy.png'); p.tap('.app-back'); check('and has a way back', went(p, '#account'), at(p))
        # ---- signing in with a code
        A.api.sent.clear(); p.wait_for_selector('#acEmail'); p.fill('#acEmail', mail); p.tap('text="Add my email"'); p.wait_for_selector('#acCode'); check('a guest’s email gets a code', A.api.sent and A.api.sent[-1][0] == 'change' and 'We sent a code to' in p.inner_text('#page'), A.api.sent); p.screenshot(path=f'{OUT}/{kind}_code.png')
        p.fill('#acCode', '111111'); p.tap('text="Confirm"'); p.wait_for_selector('.pg-err:visible'); check('a wrong code says so', 'That code isn’t right' in p.inner_text('.pg-err:visible'), p.inner_text('#page'))
        p.fill('#acCode', '4819 0273'); p.tap('text="Confirm"'); check('the right one signs in and keeps the guest’s results', within(p, "() => /your guest results came with you/.test(document.querySelector('#page').innerText) && /Signed in as/.test(document.querySelector('#page').innerText)"), p.inner_text('#page')[:300])
        native.forget(p); p.tap('text="Download my data"'); p.wait_for_timeout(700); s = native_calls(p); w = [c for c in s if c[0] == 'Filesystem.writeFile']; check('your data goes to the share sheet as a file', len(w) == 1 and json.loads(w[0][1]['data'])['email'] == mail and any(c[0] == 'Share.share' and c[1].get('files') == ['file:///cache/corkboard-my-data.json'] for c in s), s)
        p.tap('text="Sign out"'); p.wait_for_selector('text=/Signed out/'); check('signing out', f'on this phone is still here' in p.inner_text('#page'), p.inner_text('#page')[:200]); p.fill('#acEmail', mail); p.tap('text="Email me a code"'); p.wait_for_selector('#acCode'); p.fill('#acCode', '48190273'); p.tap('.pg-code >> text="Sign in"'); check('and in again', within(p, "() => /You’re signed in\\./.test(document.querySelector('#page').innerText)"), p.inner_text('#page')[:300])
        check('no Google button, as Google won’t open in an app', p.locator('text=/Google/').count() == 0)
        # ---- the second copy
        p.evaluate("location.hash = '#knot-1'"); p.wait_for_selector('.kn-card'); [p.tap(f'.kn-card >> nth={i}') for i in range(4)]; p.tap('text="Submit"'); p.wait_for_timeout(500); kn = p.evaluate("() => localStorage.getItem('knot-v1')")
        tab_ = p.tap('.app-back'); p.wait_for_timeout(600); native.forget(p); p.evaluate("() => { Object.defineProperty(document, 'visibilityState', {value: 'hidden', configurable: true}); document.dispatchEvent(new Event('visibilitychange')); }"); p.wait_for_timeout(300); s = native_calls(p, 'Preferences.set'); check('leaving the app keeps a copy', len(s) == 1 and 'knot-v1' in s[0][1]['value'], [c[0] for c in native_calls(p)])
        p.evaluate("() => { delete document.visibilityState; localStorage.clear(); }"); p.evaluate("() => { window.__same = 1; }")
        p.goto(ROOT + 'privacy.html'); p.wait_for_timeout(600); p.goto(ROOT); check('and brings everything back if the phone has cleared it', within(p, "x => localStorage.getItem('knot-v1') === x", 6000, kn) and p.evaluate("() => Object.keys(localStorage).some(k => /auth-token/.test(k))"), p.evaluate("() => Object.keys(localStorage)"))
        check('no errors on any page', p.errs == [], p.errs); p.context.close()
    b.close()
print(f'\n{ok} fine, {len(bad)} not: {bad}'); sys.exit(1 if bad else 0)
