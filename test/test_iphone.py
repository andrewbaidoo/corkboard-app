"""The pages inside the iPhone app, with the app itself pretended (pretend.js): what they tell it, and what they do when it asks.
test_iphone.py OUT"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from iphone import *
import json, re
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/iphone'; os.makedirs(OUT, exist_ok=True)
ok, bad = 0, []
even = lambda x: max(x) - min(x) < 1
def check(name, cond, more=''):
    global ok
    if cond: ok += 1; print('  .', name, flush=True)
    else: bad.append(name); print('  FAIL', name, str(more)[:500], flush=True)
def until(s, js, ms=6000, arg=None):
    try: s.p.wait_for_function(js, arg=arg, timeout=ms); return True
    except Exception: return False
def ask(s, name, x=None):
    r = s.p.evaluate('([n, x]) => Corkboard.app.call(n, x)', [name, x or {}])
    return r['ok'] if 'ok' in r else r
forget = lambda s: s.p.evaluate('() => { PRETEND.said = []; }')
top = lambda s: s.p.evaluate('PRETEND.stack.at(-1)')
deep = lambda s: s.p.evaluate('PRETEND.stack.length')
row = lambda s: [(k['id'], k['on'], k['go']) for k in s.p.evaluate('PRETEND.row')]
press = lambda s, id: ask(s, 'press', {'i': [k[0] for k in row(s)].index(id)})
def goes(s, id, ms=6000): return until(s, 'id => PRETEND.stack.at(-1) && PRETEND.stack.at(-1).id === id', ms, id)
def pick(s, words, cls='rh'):
    for w in words.split(): s.p.tap(f'.{cls}-card[data-w="{w}"]')
def guess(s, words, cls='rh'):
    pick(s, words, cls); s.p.wait_for_timeout(60); press(s, 'submit')
def back(s): s.p.evaluate('() => PRETEND.back()'); s.p.wait_for_timeout(350)
SETS = ['RAIN SNOW SLEET FOG', 'ORANGE LIME LEMON KUMQUAT', 'BROAD RUNNER BAKED JELLY', 'HAIL KIDNEY CORNER MILE']
A, ROOT = site()
with sync_playwright() as pw:
    b = chrome(pw); s = Phone(b, ROOT); p = s.p; day = p.evaluate("() => { const d = new Date(), n = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${n(d.getMonth() + 1)}-${n(d.getDate())}`; }")
    print('Starting')
    s.go(); all = [m['what'] for m in s.said()]
    check('it asks at once what the bars cover', all[0] == 'room', all); check('says it’s ready last, once the page is drawn', all.index('ready') > all.index('here'), all)
    h = s.said('here'); check('the first page is Today', len(h) == 1 and h[0]['how'] == 'first' and h[0]['place']['id'] == 'today' and h[0]['place']['deep'] == 0, h)
    check('the clock is black on yellow', s.last('sky') == {'what': 'sky', 'dark': False}, s.last('sky')); check('no buttons at the bottom', row(s) == [])
    check('nothing of the site’s own bars', p.locator('.bar:visible, .foot:visible, .pm:visible').count() == 0)
    ask(s, 'room', {'clock': 59, 'top': 113, 'low': 90}); r = p.evaluate("() => [...document.querySelectorAll('.block')].map(b => { const r = b.getBoundingClientRect(); return [r.top, r.bottom]; })")
    check('the four cards fill the screen exactly, whatever the bars take', r[0][0] == 0 and abs(r[3][1] - s.h) < 1.5 and even([r[1][0] - 59] + [y[0] - x[0] for x, y in zip(r[1:], r[2:])]), r)
    check('and their words stay clear of the clock', p.evaluate("() => document.querySelector('.b-say').getBoundingClientRect().top") >= 59)
    print('Into a game and back')
    ask(s, 'room', {'clock': 62, 'top': 116, 'low': 83}); p.evaluate('scrollTo(0, 120)'); p.wait_for_timeout(200); forget(s); p.tap('.block[data-game=knot]'); g = goes(s, f'knot {day}'); m = s.last('go') or {}
    check('a card asks the app for a new screen, and says where the card was', g and m['from']['w'] == s.w and 20 < m['from']['h'] < 260 and m['from']['r'] == 34 and m['place']['deep'] == 2, m)
    h = s.last('here'); check('the new page says who it is', h['how'] == 'push' and h['place']['sub'] == 'Today' and h['place']['title'].startswith('No. ') and h['place']['ground'] == [255, 92, 53], h)
    p.wait_for_selector('.kn-card'); p.wait_for_timeout(200); check('its buttons come with it, the one that matters on the right', row(s) == [('shuffle', True, False), ('deselect', False, False), ('submit', False, True)], row(s))
    check('and aren’t on the page as well', p.locator('.kn-ctrl:visible, .kn-help:visible, .kn-nav:visible').count() == 0)
    check('the whole game fits on the screen', p.evaluate('() => document.documentElement.scrollHeight <= innerHeight + 1'), p.evaluate('() => [document.documentElement.scrollHeight, innerHeight]'))
    was = p.evaluate("() => [...document.querySelectorAll('.kn-card')].map(x => x.dataset.w).join()"); press(s, 'shuffle'); p.wait_for_timeout(900); now = p.evaluate("() => [...document.querySelectorAll('.kn-card')].map(x => x.dataset.w).join()")
    check('Shuffle shuffles', was != now and sorted(was.split(',')) == sorted(now.split(',')))
    forget(s); p.tap('.kn-card >> nth=0'); p.wait_for_timeout(150); check('a card picked lights up Deselect all', row(s)[1] == ('deselect', True, False), row(s)); check('and can be felt', s.last('buzz')['beats'] == [[0, 'medium']], s.last('buzz'))
    press(s, 'deselect'); p.wait_for_timeout(100); check('which puts it back', row(s)[1] == ('deselect', False, False) and p.locator('.kn-card[aria-pressed=true]').count() == 0)
    guess(s, 'EAGLE WREN HERON IRON', 'kn'); check('“One away” is said in passing', until(s, "() => /one away/i.test((PRETEND.last('say') || {}).text || '')", 4000), s.said('say')); check('and not on the page, whose name makes way for it', p.locator('.kn-toast:visible').count() == 0 and until(s, "() => getComputedStyle(document.querySelector('.kn-title')).opacity === '0'", 1000))
    check('then goes again', until(s, "() => PRETEND.last('say').text === ''", 6000)); check('a mistake can be felt', [[0, 'error']] in [x['beats'] for x in s.said('buzz')], s.said('buzz')); press(s, 'deselect')
    forget(s); back(s); check('going back shows Today again, as far down as it was', top(s)['id'] == 'today' and abs(p.evaluate('scrollY') - 120) < 2, (top(s), p.evaluate('scrollY'))); check('and says everything again, for a screen that has missed things', {'here', 'sky', 'buttons'} <= {m['what'] for m in s.said()} and row(s) == [], s.said())
    p.tap('.block[data-game=knot]'); goes(s, f'knot {day}'); p.wait_for_selector('.kn-card'); p.wait_for_timeout(200); check('the same game again gets its buttons again', len(row(s)) == 3, row(s)); back(s)
    print('Cards')
    p.tap('.block[data-game=red-herring]') if p.evaluate('scrollY') == 0 else ask(s, 'visit', {'at': 'hoodwink-daily'}); goes(s, f'hoodwink {day}'); p.wait_for_selector('.rh-card'); forget(s); ask(s, 'open', {'act': 'help'}); p.wait_for_timeout(200); c = s.last('card')
    check('the rules come up as a card of the phone’s', c and c['title'] == 'How to play' and '<h2' in c['html'] and c['row'] == [] and p.locator('dialog[open]').count() == 0, c)
    check('with nothing on it that the phone draws itself', not any(x in c['html'] for x in ('rh-x', 'rh-ctrl', 'data-act="close"')), c['html'][:300]); ask(s, 'cardGone'); ask(s, 'open', {'act': 'help'}); p.wait_for_timeout(200); check('and can come up again', len(s.said('card')) == 2); ask(s, 'cardGone')
    for w in SETS: guess(s, w); p.wait_for_timeout(1700)
    until(s, "() => (PRETEND.last('card') || {}).kind === 'result'", 9000); c = s.last('card'); ids = [k['id'] for k in c['row']]; check('the result does too, with its buttons', c['kind'] == 'result' and 'copy' in ids and c['row'][-1]['go'], c['row'])
    forget(s); ask(s, 'cardPress', {'i': ids.index('copy')}); p.wait_for_timeout(300); x = s.last('share'); check('Share opens the phone’s own way of sending things', x and x['text'].startswith('Hoodwink, daily No. ') and len(x['text'].split('\n')) == 5, s.said())
    ask(s, 'cardGone'); p.wait_for_timeout(300); check('a finished game keeps buttons at the bottom', [k for k in row(s) if k[2]] and row(s)[-1][2], row(s)); back(s); p.evaluate('scrollTo(0, 0)'); p.wait_for_selector('.block.done'); check('on Today it’s black, with a white clock on it', until(s, "() => PRETEND.last('sky').dark"), s.last('sky'))
    print('The sets')
    ask(s, 'visit', {'at': 'hoodwink-1'}); goes(s, 'hoodwink'); check('a puzzle from a set has a name that opens the list', top(s)['title'] == 'No. 1' and top(s)['picker'] is True, top(s)); forget(s); ask(s, 'open', {'act': 'files'}); p.wait_for_timeout(200); c = s.last('card')
    k = [int(n) for n, t in re.findall(r'data-k="(\d+)"[^>]*>(?:<span>)?\s*(\d+)', c['html']) if t == '3']; check('the list has a number for each', len(re.findall('data-k=', c['html'])) >= 40 and len(k) == 1, c['html'][:400]); n = deep(s); ask(s, 'cardLink', {'k': k[0]}); p.wait_for_timeout(500)
    check('choosing one puts it on the same screen', top(s)['title'] == 'No. 3' and deep(s) == n and s.last('uncard') is not None, (top(s), deep(s), n)); back(s)
    print('Every day')
    ask(s, 'visit', {'at': 'daily'}); goes(s, 'days'); p.wait_for_selector('.pd'); check('the page with every day keeps the tabs', top(s)['deep'] == 1); check('its name is on the page, so not in the bar', s.last('named')['on'] is False, s.last('named')); p.evaluate('scrollTo(0, 400)'); check('until it has gone under the bar', until(s, "() => PRETEND.last('named').on"))
    p.evaluate('scrollTo(0, 0)'); forget(s); p.tap('.pg-lede a'); p.wait_for_timeout(300); check('the leaderboard is a screen of the app’s own', s.last('screen')['screen'] == 'leaderboard' and top(s)['id'] == 'days' and p.evaluate('location.hash') == '#daily', (s.said(), p.evaluate('location.hash')))
    p.tap('.pd >> nth=0'); p.wait_for_timeout(600); check('an earlier day opens over it, with its date', deep(s) == 3 and top(s)['sub'] not in ('Today', None), top(s)); back(s); back(s)
    print('What the app’s own screens ask')
    g = ask(s, 'games'); check('the games and when each began', g['today'] == day and [x['id'] for x in g['games']] == ['hoodwink', 'knot', 'thread-the-needle', 'running-stitch'] and min(len(re.findall(r'^\d{4}-\d\d-\d\d$', x['first'])) for x in g['games']) == 1, g)
    for span in ('day', 'week', 'all'): x = ask(s, 'board', {'game': 'hoodwink', 'day': day, 'span': span}); check(f'the leaderboard for {dict(day="a day", week="a week", all="all time")[span]}', isinstance(x.get('top'), list) and x['guest'] is True and x['signed'] is False, x)
    w = ask(s, 'who'); check('who you are', w['guest'] is True and w['user'] is True and w['email'] == '', w); x = ask(s, 'prefs'); check('sound and vibration are on', x == {'sound': True, 'buzz': True}, x); x = ask(s, 'prefs', {'sound': False}); check('and can be turned off', x == {'sound': False, 'buzz': True} and p.evaluate("localStorage.getItem('corkboard-sound')") == '0', x); ask(s, 'prefs', {'sound': True})
    A.api.sent.clear(); x = ask(s, 'code', {'email': 'sam@example.com'}); check('a code for a guest, whose results come along', A.api.sent and x.get('kept') is True, (x, A.api.sent)); x = ask(s, 'enter', {'email': 'sam@example.com', 'code': '111111', 'kept': True}); check('a wrong code says so', 'isn’t right' in x.get('error', ''), x)
    forget(s); x = ask(s, 'enter', {'email': 'sam@example.com', 'code': '4819 0273', 'kept': True}); check('the right one signs in', x.get('email') == 'sam@example.com' and x['guest'] is False, x); check('and the app hears about it', any(m['email'] == 'sam@example.com' for m in s.said('who')), s.said('who'))
    x = ask(s, 'stats'); check('the results came too', x.get('hoodwink', {}).get('solved') == 1, x); x = ask(s, 'name', {'name': 'Sam'}); check('a name', x.get('name') == 'Sam', x); x = ask(s, 'name', {'name': 'S'}); check('not one that’s too short', 'error' in x, x)
    x = json.loads(ask(s, 'mine')); check('everything that’s kept about you', x.get('email') == 'sam@example.com', x); A.api.db.execute('update public.plays set flag = null')   # nobody is that fast
    x = ask(s, 'board', {'game': 'hoodwink', 'day': day, 'span': 'day'}); check('your name on the leaderboard', x['mine'] == 'Sam' and x['signed'] and [r['name'] for r in x['top']] == ['Sam'], x)
    x = ask(s, 'out'); check('signing out', x['user'] is False, x); ask(s, 'code', {'email': 'sam@example.com'}); x = ask(s, 'enter', {'email': 'sam@example.com', 'code': '48190273', 'kept': False}); check('and in again', x.get('name') == 'Sam', x); x = ask(s, 'remove'); check('deleting the account', x['user'] is False and A.api.db.execute("select count(*) from auth.users where email = 'sam@example.com'").fetchone()[0] == 0, x)
    print('The second copy')
    ask(s, 'visit', {'at': 'knot-1'}); goes(s, 'knot'); p.wait_for_selector('.kn-card'); [p.tap(f'.kn-card >> nth={i}') for i in range(4)]; p.wait_for_timeout(80); press(s, 'submit'); p.wait_for_timeout(600); kn = p.evaluate("localStorage.getItem('knot-v1')"); ask(s, 'keep'); p.wait_for_timeout(100); kept = s.p.evaluate('PRETEND.kept')
    check('the app gets a copy of what you’ve played', kn and json.loads(kept)['knot-v1'] == kn, kept); q = Phone(b, ROOT, draw=False, more=f'PRETEND.kept = {json.dumps(kept)};'); q.p.goto(ROOT); check('and it comes back on a phone that has lost the original', until(q, "x => localStorage.getItem('knot-v1') === x && PRETEND.calls('ready').length", 8000, kn)); q.c.close()
    q = Phone(b, ROOT, draw=False, more="if (location.protocol !== 'about:' && !localStorage.getItem('seen')) { localStorage.setItem('seen', '1'); localStorage.setItem('corkboard-theme', 'dark'); }"); q.go(); check('dark mode, chosen before this app did that, moves over to it', q.last('look') == {'what': 'look', 'look': 'dark'} and q.p.evaluate("localStorage.getItem('corkboard-theme')") is None, q.said('look')); q.c.close()
    print('Multiplayer')
    s.go('multiplayer.html'); check('the list', top(s)['id'] == 'multiplayer' and top(s)['deep'] == 0, top(s)); forget(s); p.tap('.mp-block >> text="Tongue-Tied"'); check('a game’s page opens from its block', goes(s, 'tongue-tied') and s.last('go')['from']['r'] == 34 and top(s)['deep'] == 1, s.last('go'))
    p.fill('#name', 'Sam'); p.tap('text="Play with a friend"'); p.wait_for_selector('.mp-invite'); p.wait_for_timeout(300); check('a game with somebody makes the tabs go', top(s)['deep'] == 2 and top(s)['title'] == 'Tongue-Tied', top(s)); forget(s); p.tap('text="Send the link"'); p.wait_for_timeout(300); x = s.last('share'); check('the link to send goes to the website', x and x['url'].startswith('https://corkboard.games/multiplayer#tongue-tied-'), x)
    back(s); check('back to the game’s page', top(s)['id'] == 'tongue-tied'); back(s); check('and to the list', top(s)['id'] == 'multiplayer' and p.locator('.mp-block:visible').count() == 7)
    ask(s, 'visit', {'at': 'trap-solo'}); p.wait_for_selector('.mp-pick'); p.wait_for_timeout(400); check('Set the Trap has its buttons at the bottom', row(s) == [('pick for me', True, False), ('next', False, True)] and p.locator('.mp-foot .btn:visible').count() == 0, row(s)); press(s, 'pick for me'); p.wait_for_timeout(300); check('picking for me', p.locator('.mp-pick[aria-pressed=true]').count() == 16 and row(s)[1] == ('next', True, True), row(s))
    press(s, 'next'); p.wait_for_timeout(600); check('the next step has others', [k[0] for k in row(s)] == ['shuffle', 'back', 'set the trap'] and not row(s)[2][1], row(s)); p.tap('.rh-board .rh-card >> nth=3'); p.wait_for_timeout(200); check('a bait chosen, the trap can be set', row(s)[2] == ('set the trap', True, True), row(s)); press(s, 'back'); p.wait_for_timeout(500); check('and back again', [k[0] for k in row(s)] == ['pick for me', 'next'], row(s))
    print('Light and dark'); s.c.close(); d = Phone(b, ROOT, 'pro', 'dark'); d.go('#hoodwink-1'); check('a game is black, and so is what’s behind the bars', d.last('sky')['dark'] is True and top(d)['ground'] == [0, 0, 0], (d.last('sky'), top(d))); back(d); check('Today keeps its colours', d.last('sky') == {'what': 'sky', 'dark': False}, d.last('sky'))
    t = Phone(b, ROOT, 'ipad', draw=False); t.go(); x = t.p.evaluate("() => [...document.querySelectorAll('.block')].map(b => [b, b.querySelector('.b-top'), b.querySelector('.nm')].map(y => { const r = y.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }))")
    check('on an iPad the first card is behind the tabs, with its words under them', x[0][0][:3] == [0, 0, 834] and x[0][1][1] >= 134, x); check('and the others are in a row below it', len({c[0][1] for c in x[1:]}) == 1 and [c[0][0] for c in x[1:]] == [0, 278, 556] and {c[0][3] for c in x[1:]} == {1194}, x)
    check('each name fits on its card', min([n[0] >= c[0] and n[2] <= c[2] and n[1] >= w[3] and n[3] <= 1194 - 20 for c, w, n in x]), x)
    t.p.evaluate("document.querySelector('.block:first-child').classList.add('done')"); t.p.wait_for_timeout(300)
    check('a finished first card keeps its own colour behind an iPad’s tabs, and a dark clock', t.last('sky')['dark'] is False and t.p.evaluate("getComputedStyle(document.querySelector('.block')).backgroundColor") == 'rgb(255, 200, 0)', t.last('sky'))
    u = Phone(b, ROOT, 'pro', draw=False); u.go(); u.p.evaluate("document.querySelector('.block:last-child').classList.add('done')"); u.p.wait_for_timeout(900); x = u.p.evaluate("() => { const b = document.querySelector('.block:last-child'), a = getComputedStyle(b, '::after'), n = b.querySelector('.nm').getBoundingClientRect(), r = b.getBoundingClientRect(); return [getComputedStyle(b).backgroundColor, a.boxShadow.slice(0, 18), Math.round(r.bottom - parseFloat(a.bottom)), Math.round(n.bottom)]; }")
    check('and a finished last one behind an iPhone’s, with its name above them', x[0] == 'rgb(0, 0, 0)' and x[1] == 'rgb(255, 176, 208)' and x[2] == 874 - 83 - 5 and x[3] <= x[2] - 8, x); u.c.close()
    f = Phone(b, ROOT, 'duo', draw=False); f.go(); x = f.p.evaluate("() => [...document.querySelectorAll('.block')].map(b => [b.getBoundingClientRect().right, ...[...b.querySelectorAll('.b-say, .b-st, .nm')].map(y => y.getBoundingClientRect().right)].map(Math.round))")
    check('a phone that folds has its bars at the side: the cards go under them, and their words don’t', len(x) == 4 and min([c[0] == 466 and max(c[1:]) <= 466 - 84 for c in x]), x); f.go('#hoodwink-1'); x = f.p.evaluate("() => Math.max(...[...document.querySelectorAll('.rh-card')].map(c => c.getBoundingClientRect().right))"); check('nor does a board', x <= 466 - 84, x)
    check('no errors on any page', s.errs + d.errs + q.errs + t.errs + f.errs == [], s.errs + d.errs + q.errs + t.errs + f.errs); b.close()
print(f'\n{ok} fine, {len(bad)} not: {bad}'); sys.exit(1 if bad else 0)
