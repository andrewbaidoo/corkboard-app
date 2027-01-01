"""Draws what the apps need from the site's own shapes: two eyes, one of them winking (favicon.svg), and the four games' marks. Run it again if
one of those changes: python3 tools/art.py <the website's folder>
iPhone: the layers of the icon (AppIcon.icon, which opens in Icon Composer) and the marks in the menu under it. Android: shapes, which the
phone cuts out itself."""
import json, math, os, re, sys
from playwright.sync_api import sync_playwright
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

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

# The marks of the games in one colour, 35 by 35: the eyes, the knot in Knot, a needle with its thread, and some stitches
def marks(site):
    knot = re.search(r'<g class="tie"[^>]*>(.*?)</g>', open(f'{site}/index.html').read(), re.S).group(1)
    rope = re.sub(r'class="rope"', 'stroke="#fff" stroke-width="8.6"', re.sub(r'class="gap"', 'stroke="#000" stroke-width="13.6"', knot))
    return {
        'Hoodwink': f'<g transform="translate(-3.9 -3.9) scale(.669)"><path fill-rule="evenodd" d="{ell(19.5, 32, 12, 18) + ell(19.5, 32, 8, 13.5) + ell(21.2, 34.5, 5, 5) + ell(44.5, 32, 12, 18) + smile()}"/></g>',
        'Knot': f'<mask id="m" maskUnits="userSpaceOnUse" x="70" y="-75" width="95" height="90"><g fill="none">{rope}</g></mask><g transform="translate(17.5 18.6) scale(.45) translate(-117.1 27.4)"><rect x="75" y="-70" width="85" height="80" mask="url(#m)"/></g>',
        'Needle': '<path fill-rule="evenodd" d="M4.2 31.6L22.6 9.2C24.9 6.4 28.2 3.9 30 5.4C31.8 6.9 29.9 10.6 27.6 13.4L4.9 32.2C4.3 32.6 3.8 32.1 4.2 31.6ZM25.1 11.2L26.4 12.2C27.7 10.8 28.9 8.7 28.3 8.2C27.7 7.7 26.3 9.6 25.1 11.2Z"/><path d="M27.3 9.8C20 2.6 9.5 4.4 8.6 11.3C7.8 17.5 17.5 19.3 21 22.6C24.6 26 22.5 31 16.8 30.2" fill="none" stroke="#000" stroke-width="2.1" stroke-linecap="round"/>',
        'Stitch': '<path d="M3.4 24.5C5.6 6.2 13.4 6.2 17.5 17.5S29.4 28.8 31.6 10.5" fill="none" stroke="#000" stroke-width="3.7" stroke-linecap="round" stroke-dasharray="5 6.9" pathLength="52.6"/>'
    }

if __name__ == '__main__':
    site = sys.argv[1] if len(sys.argv) > 1 else f'{HERE}/../corkboard'; res = f'{HERE}/android/app/src/main/res'; app = f'{HERE}/ios/Corkboard'
    for n, d, colour_ in (('eyes', ell(19.5, 32, 12, 18) + ell(44.5, 32, 12, 18), '#000'), ('white', ell(19.5, 32, 8, 13.5), '#fff'), ('pupil', ell(21.2, 34.5, 5, 5), '#000'), ('wink', smile(), '#fff')):
        open(f'{app}/AppIcon.icon/Assets/{n}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 64 64"><path d="{d}" fill="{colour_}"/></svg>\n')
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        for n, inside in marks(site).items():
            to = f'{app}/Assets.xcassets/Menu{n}.imageset'; os.makedirs(to, exist_ok=True)
            for k in (2, 3):
                p = b.new_page(viewport={'width': 35, 'height': 35}, device_scale_factor=k)
                p.set_content(f'<style>*{{margin:0;background:none}}svg{{display:block;width:35px}}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 35">{inside}</svg>'); p.screenshot(path=f'{to}/mark@{k}x.png', omit_background=True); p.close()
            json.dump({'images': [{'idiom': 'universal', 'scale': '1x'}] + [{'filename': f'mark@{k}x.png', 'idiom': 'universal', 'scale': f'{k}x'} for k in (2, 3)], 'info': {'author': 'xcode', 'version': 1}, 'properties': {'template-rendering-intent': 'template'}}, open(f'{to}/Contents.json', 'w'), indent=2)
        b.close()
    open(f'{res}/drawable/eyes.xml', 'w').write(vector(colour, 'The two eyes: the icon, and the screen while the app opens.')); open(f'{res}/drawable/eyes_mono.xml', 'w').write(vector(one, 'The eyes in one colour, for a phone that colours its icons to match the wallpaper.'))
