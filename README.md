# The Corkboard app

Corkboard (corkboard.games) as an app for iPhones and Android phones. The pages are the website's own, kept inside the app, so it opens
straight away and the older puzzles work without a connection. [Capacitor](https://capacitorjs.com) puts them on the phone.

What the app adds:

- four tabs at the bottom (Today, Multiplayer, Leaderboard, Account) in place of the website's header and footer
- the phone's own vibration, on iPhones too, and its own share sheet
- going back with an arrow, a swipe or Android's back button
- today's puzzles in the menu under the app's icon
- signing in with a code from an email, as a link would open the browser
- a second copy of your progress, in case the phone clears what the pages have stored

## What's where

| | |
|---|---|
| `src/app.js`, `src/app.css` | what the app adds to the pages |
| `www/` | the pages. Made from the website by `tools/site.mjs`, so don't change them here |
| `ios/`, `android/` | the two apps around them |
| `tools/art.py` | draws the icons |
| `test/` | tries the app's part in a browser, with a pretend phone behind it |

The website leaves room for the app in a few places: look for `site.native` in its code.

## Working on it

You need Node 24. For the iPhone app also a Mac with Xcode 27, and for the Android app Android Studio.

    npm install
    node tools/site.mjs ../corkboard     # the website's folder; makes www/ again
    npx cap sync                         # copies www/ into both apps
    npx cap open ios                     # or android

To put it on your own iPhone from Xcode: pick your phone at the top, choose your Apple ID under Signing & Capabilities, and press Run.
With a free Apple ID it works for seven days, and then you press Run again.

The tests in `test/` lean on the website's own test tools (a pretend Supabase on a local Postgres), which aren't in this repository:
`CORKBOARD_TESTS=<their folder> CORKBOARD_SITE=<the website's folder> python3 test/test_app.py <folder for pictures>`.

Every push builds both apps on GitHub, opens them on a pretend phone and takes pictures (`.github/workflows/build.yml`).

## Not in here

Nothing that signs the app may ever go into this repository. `.gitignore` keeps out the usual files.
