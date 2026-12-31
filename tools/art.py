"""Draws the app's icons from the site's own (favicon.svg): two eyes, one of them winking. Run again if the icon changes.
iPhone: a picture in the light, one for the dark and one for a phone that tints its icons. Android: shapes, which the phone cuts out itself."""
import math, os
from playwright.sync_api import sync_playwright
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def eyes(eye, white, pupil, wink):   # on the 64 by 64 square of favicon.svg
    return f'''<ellipse cx="19.5" cy="32" rx="12" ry="18" fill="{eye}"/><ellipse cx="44.5" cy="32" rx="12" ry="18" fill="{eye}"/><ellipse cx="19.5" cy="32" rx="8" ry="13.5" fill="{white}"/><circle cx="21.2" cy="34.5" r="5" fill="{pupil}"/><path d="M37.5 31Q44.5 39.5 51.5 31" fill="none" stroke="{wink}" stroke-width="3.6" stroke-linecap="round"/>'''
def square(back, inside): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="{back}"/>{inside}</svg>'
ICONS = {'icon': square('#ffc800', eyes('#000', '#fff', '#000', '#fff')), 'icon-dark': square('#000', eyes('#ffc800', '#fff', '#000', '#000')), 'icon-tinted': square('#000', eyes('#e6e6e6', '#fff', '#000', '#000'))}

ell = lambda cx, cy, rx, ry: f'M{cx - rx:g},{cy:g}a{rx:g},{ry:g} 0 1,0 {2 * rx:g},0a{rx:g},{ry:g} 0 1,0 {-2 * rx:g},0z'
def smile(w=1.8, n=14):   # the wink as a shape with round ends, to be cut out of the eye
    q = lambda t: ((1 - t) ** 2 * 37.5 + 2 * (1 - t) * t * 44.5 + t * t * 51.5, (1 - t) ** 2 * 31 + 2 * (1 - t) * t * 39.5 + t * t * 31)
    d = lambda t: math.atan2(2 * (1 - t) * 8.5 - 2 * t * 8.5, 14)
    side = lambda s, ts: [(q(t)[0] - s * w * math.sin(d(t)), q(t)[1] + s * w * math.cos(d(t))) for t in ts]
    cap = lambda t, a0: [(q(t)[0] + w * math.cos(a0 + k * math.pi / 6), q(t)[1] + w * math.sin(a0 + k * math.pi / 6)) for k in range(1, 6)]
    ts = [k / n for k in range(n + 1)]
    pts = side(1, ts) + cap(1, d(1) + math.pi / 2 - math.pi)[::-1] + side(-1, ts[::-1]) + cap(0, d(0) + math.pi / 2)[::-1]
    return 'M' + 'L'.join(f'{x:.2f},{y:.2f}' for x, y in pts) + 'z'
def vector(paths, note):   # the eyes 50 wide in the middle of 108, inside the circle that every phone leaves whole
    return f'''<?xml version="1.0" encoding="utf-8"?>
<!-- {note} Made by tools/art.py. -->
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
    <group android:translateX="21.35" android:translateY="21.35" android:scaleX="1.0204" android:scaleY="1.0204">
{paths}
    </group>
</vector>
'''
P = lambda d, colour, more='': f'        <path android:fillColor="{colour}"{more} android:pathData="{d}" />'
colour = '\n'.join([P(ell(19.5, 32, 12, 18) + ell(44.5, 32, 12, 18), '#000000'), P(ell(19.5, 32, 8, 13.5), '#FFFFFF'), P(ell(21.2, 34.5, 5, 5), '#000000'), P(smile(), '#FFFFFF')])
one = P(ell(19.5, 32, 12, 18) + ell(19.5, 32, 8, 13.5) + ell(21.2, 34.5, 5, 5) + ell(44.5, 32, 12, 18) + smile(), '#000000', ' android:fillType="evenOdd"')

if __name__ == '__main__':
    app = f'{HERE}/ios/App/App/Assets.xcassets/AppIcon.appiconset'; res = f'{HERE}/android/app/src/main/res'
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome')); p = b.new_page(viewport={'width': 1024, 'height': 1024})
        for n, s in ICONS.items():
            open(f'{HERE}/art/{n}.svg', 'w').write(s + '\n'); p.set_content(f'<style>*{{margin:0}}svg{{display:block;width:1024px}}</style>{s}'); p.screenshot(path=f'{app}/{n}.png')
        b.close()
    open(f'{res}/drawable/eyes.xml', 'w').write(vector(colour, 'The two eyes: the icon, and the screen while the app opens.')); open(f'{res}/drawable/eyes_mono.xml', 'w').write(vector(one, 'The eyes in one colour, for a phone that colours its icons to match the wallpaper.'))
