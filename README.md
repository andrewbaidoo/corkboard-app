# The Corkboard app

Corkboard (corkboard.games) as an app for iPhones and Android phones. The puzzles and pages are the website's own, kept inside the app, so
it opens straight away and the older puzzles work without a connection.

## The iPhone app

Written in Swift, for iOS 18 and later. What floats over a page is Apple's own [Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/liquid-glass):
the tabs, the bar at the top, the buttons under a board, the cards with the rules, the list of puzzles and your result, and what the game
says in passing. Phones with iOS 18 show the same parts in the material they had before. The website's pages lie underneath, edge to edge,
in web views that move from screen to screen. The Leaderboard and the Account are screens of the app's own.

| | |
|---|---|
| `ios/Corkboard/App.swift` | where it starts, and how it takes over from the app's first version |
| `ios/Corkboard/Tabs.swift` | the four tabs, and everything the pages have to say to the app |
| `ios/Corkboard/Page.swift`, `Stack.swift` | a screen with a page on it, and how they lie on top of each other |
| `ios/Corkboard/Web.swift` | a page, its files, and asking it things |
| `ios/Corkboard/Deck.swift`, `Card.swift` | the glass buttons under a board, and the cards |
| `ios/Corkboard/Leaderboard.swift`, `Account.swift` | those two screens |
| `ios/Corkboard/AppIcon.icon` | the icon, in layers. Opens in Apple's Icon Composer |
| `ios/Corkboard/www/` | the pages. Made from the website by `tools/site.mjs`, so don't change them here |
| `src/iphone.js`, `src/iphone.css` | what goes into the pages: they tell the app what belongs in its bars, and do what's pressed there |
| `src/card.html`, `src/card.js` | the inside of a card |
| `tools/xcode.py` | writes `ios/Corkboard.xcodeproj` again after a file comes or goes |

To put it on your own iPhone: open `ios/Corkboard.xcodeproj` on a Mac with Xcode, pick your phone at the top, choose your Apple ID under
Signing & Capabilities, and press Run. With a free Apple ID it works for seven days, and then you press Run again.

## The Android app

[Capacitor](https://capacitorjs.com) puts the pages on the phone, with four tabs in place of the website's header and footer, the phone's
own share sheet, the back button, today's puzzles in the menu under the icon, and a second copy of your progress.

| | |
|---|---|
| `src/app.js`, `src/app.css` | what the app adds to the pages |
| `www/` | the pages. Made from the website by `tools/site.mjs`, so don't change them here |
| `android/` | the app around them |
| `tools/art.py` | draws its icon |

## Working on it

You need Node 24, and Android Studio for the Android app.

    npm install
    node tools/site.mjs ../corkboard     # the website's folder; makes both sets of pages again
    npx cap sync android                 # copies www/ into the Android app
    npx cap open android

The website leaves room for the apps in a few places: look for `site.native` in its code.

`test/test_iphone.py` tries the iPhone's pages in a browser, with the app pretended, and `test/test_app.py` the Android ones. They lean on
the website's own test tools (a pretend Supabase on a local Postgres), which aren't in this repository:
`CORKBOARD_TESTS=<their folder> CORKBOARD_SITE=<the website's folder> python3 test/test_iphone.py <folder for pictures>`.
`test/phone/Touch.swift` puts fingers on the iPhone app itself.

GitHub builds both apps, opens them on pretend phones, tries them and takes pictures (`.github/workflows/`): the iPhone app on every push to
a branch, before it goes into `main`, and the Android one once it's there.

## Not in here

Nothing that signs the app may ever go into this repository. `.gitignore` keeps out the usual files.
