import XCTest

/// Fingers on a pretend iPhone: the tabs, the bars, the buttons and cards of glass, the keyboard, swiping, the menu under the icon, and
/// leaving the app. tools/touch-iphone.sh runs it. The app is on the phone already and can't reach our server, so nothing here counts as a player.
final class Touch: XCTestCase {
    let given = ProcessInfo.processInfo.environment
    lazy var app = XCUIApplication(bundleIdentifier: given["APP_ID"] ?? "games.corkboard.app")
    let home = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    var web: XCUIElementQuery { app.webViews }
    var keyboard: XCUIElement { app.keyboards.firstMatch }
    var bar: XCUIElement { app.navigationBars.firstMatch }
    var back: XCUIElement { bar.buttons.element(boundBy: 0) }
    var tabs: XCUIElement { app.tabBars.firstMatch }

    func the(_ label: String) -> XCUIElement { web.descendants(matching: .any).matching(NSPredicate(format: "label == %@", label)).firstMatch }
    func words(_ start: String) -> XCUIElement { app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", start)).firstMatch }
    /// One of the app's own buttons, which aren't on the page
    func button(_ label: String) -> XCUIElement { app.buttons.matching(NSPredicate(format: "label == %@", label)).firstMatch }
    func tab(_ name: String) { tabs.buttons[name].tap() }

    override func setUp() { continueAfterFailure = false }
    override func tearDown() {
        guard (testRun?.failureCount ?? 0) > 0 else { return }
        picture("went wrong in \(name.filter(\.isLetter))")
        print(app.debugDescription)
    }

    // A pretend phone can write to the Mac it runs on
    func picture(_ name: String) {
        guard let folder = given["PICTURES"] else { return }
        try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: folder).appendingPathComponent("touch \(name).png"))
    }

    /// script runs in every page before the page's own. server: with made-up players and puzzles behind the app
    func start(_ page: String? = nil, script: String? = nil, server: Bool = false, until there: XCUIElement) {
        let made = server ? given["SERVER"].flatMap { try? String(contentsOfFile: $0, encoding: .utf8) } : nil, early = [made, script].compactMap(\.self).joined(separator: "\n")
        app.launchArguments = (page.map { ["-page", $0] } ?? []) + (early.isEmpty ? [] : ["-early", early])
        app.launch()
        XCTAssert(there.waitForExistence(timeout: 120), "\(page ?? "the first page") didn’t open")
        XCTAssert(app.descendants(matching: .any)["opening"].waitForNonExistence(timeout: 60), "the opening screen stays")
    }

    func wait(_ seconds: Double) { RunLoop.current.run(until: Date(timeIntervalSinceNow: seconds)) }

    // MARK: getting around

    // From a card on Today into a game and back, which has to leave everything as it was, however often you do it
    func testIntoAGameAndBack() {
        start(until: words("New puzzles in"))
        for n in 1...3 {
            the("Knot").tap()
            XCTAssert(button("Submit").waitForExistence(timeout: 30), "no buttons under the board")
            XCTAssert(tabs.waitForNonExistence(timeout: 10) || !tabs.isHittable, "the tabs are still there")
            if n == 1 { picture("in a game") }
            back.tap()
            XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "Today isn’t back")
            XCTAssert(tabs.waitForExistence(timeout: 10), "the tabs aren’t back")
        }
        picture("back on Today")
    }

    // A finger from the left edge to the right. A slow Mac doesn't always move it the way a hand would, so this tries a few times
    func swipeBack(until there: XCUIElement) {
        let edge = app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 2, dy: 430))
        for _ in 1...5 where !there.exists {
            edge.press(forDuration: 0.01, thenDragTo: edge.withOffset(CGVector(dx: 378, dy: 6)), withVelocity: .fast, thenHoldForDuration: 0)
            _ = there.waitForExistence(timeout: 6)
        }
    }

    func testSwipingBack() {
        start(until: words("New puzzles in"))
        button("Every day’s puzzles").tap()
        XCTAssert(words("There’s a new puzzle").waitForExistence(timeout: 60), "the page with every day didn’t open")
        swipeBack(until: words("New puzzles in"))
        XCTAssert(words("New puzzles in").exists, "swiping didn’t go back")
        the("Hoodwink").tap()
        XCTAssert(button("Rules").waitForExistence(timeout: 30), "Hoodwink didn’t open")
        swipeBack(until: words("New puzzles in"))
        XCTAssert(words("New puzzles in").exists, "swiping didn’t go back out of a game")
        XCTAssert(tabs.waitForExistence(timeout: 10), "the tabs aren’t back")
        picture("after swiping back")
    }

    func testTheTabs() {
        start(until: words("New puzzles in"))
        tab("Multiplayer"); XCTAssert(words("Seven games to play").waitForExistence(timeout: 60), "Multiplayer didn’t open")
        the("Tongue-Tied").tap(); XCTAssert(the("Play with a friend").waitForExistence(timeout: 30), "Tongue-Tied didn’t open")
        tab("Leaderboard"); XCTAssert(button("All time").waitForExistence(timeout: 30), "the leaderboard didn’t open")
        tab("Account"); XCTAssert(words("Settings").waitForExistence(timeout: 30), "the account didn’t open")
        tab("Multiplayer"); XCTAssert(the("Play with a friend").waitForExistence(timeout: 30), "Multiplayer isn’t where you left it")
        tab("Multiplayer"); XCTAssert(words("Seven games to play").waitForExistence(timeout: 30), "pressing the tab again didn’t go back to its first page")
        tab("Today"); XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "Today isn’t back")
    }

    // Started by a link or from the menu under the icon, the app goes back to a page that's all there
    func testGoingBackFromALink() {
        for n in 1...2 {
            start("knot-1", until: the("HERON"))
            if n == 2 { swipeBack(until: words("New puzzles in")) } else { back.tap() }
            XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "going back didn’t show today’s puzzles")
            XCTAssert(tabs.buttons["Leaderboard"].waitForExistence(timeout: 10), "there are no tabs")
        }
        start("multiplayer/trap", until: the("Play with a friend"))
        back.tap()
        XCTAssert(words("Seven games to play").waitForExistence(timeout: 30))
        tab("Today")
        XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "today’s puzzles aren’t there")
    }

    func testMenuUnderTheIcon() {
        app.terminate()
        XCUIDevice.shared.press(.home)
        let icon = home.icons["Corkboard"].firstMatch
        for _ in 0..<4 where !(icon.exists && icon.isHittable) { home.swipeLeft() }
        icon.press(forDuration: 1.5)
        let choice = home.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Today’s Knot'")).firstMatch
        XCTAssert(choice.waitForExistence(timeout: 30), "no menu")
        picture("menu under the icon")
        choice.tap()
        XCTAssert(app.descendants(matching: .any)["opening"].waitForNonExistence(timeout: 120), "the opening screen stays")
        XCTAssert(words("Couldn’t reach Corkboard").waitForExistence(timeout: 120), "today’s knot didn’t open, or it doesn’t say what’s wrong")
        picture("today's knot without a connection")
        back.tap()
        XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "going back didn’t show today’s puzzles")
    }

    func testLeavingAndComingBack() {
        start("knot-1", until: the("HERON"))
        the("HERON").tap(); the("BOGEY").tap()
        XCTAssert(button("Deselect all").isEnabled, "the cards weren’t picked")
        XCUIDevice.shared.press(.home)
        sleep(5)
        app.activate()
        XCTAssert(the("HERON").waitForExistence(timeout: 60))
        XCTAssert(button("Deselect all").isEnabled, "the cards aren’t picked any more")
    }

    // MARK: cards

    func testTheCards() {
        start("hoodwink-1", until: the("HAIL"))
        button("Rules").tap()
        XCTAssert(words("How to play").waitForExistence(timeout: 30), "no rules")
        wait(1); picture("the rules")
        button("Close").tap()
        XCTAssert(words("How to play").waitForNonExistence(timeout: 20), "the rules didn’t close")
        button("Rules").tap()
        XCTAssert(words("How to play").waitForExistence(timeout: 30), "the rules didn’t open a second time")
        wait(1)
        let handle = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.09))
        for _ in 1...4 where words("How to play").exists {
            handle.press(forDuration: 0.05, thenDragTo: app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.98)), withVelocity: .fast, thenHoldForDuration: 0)
            _ = words("How to play").waitForNonExistence(timeout: 5)
        }
        XCTAssert(!words("How to play").exists, "pulling the rules down didn’t close them")
        button("No. 1, choose another").tap()
        let third = web.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Case 3,'")).firstMatch
        XCTAssert(third.waitForExistence(timeout: 30), "no list of puzzles")
        wait(1); third.tap()
        XCTAssert(button("No. 3, choose another").waitForExistence(timeout: 30), "No. 3 didn’t open")
        XCTAssert(third.waitForNonExistence(timeout: 20), "the list didn’t close")
        picture("No. 3")
    }

    // MARK: the keyboard

    func testTypingWordAfterWord() {
        // Shows a word that fits in place of “The thread so far”, and gives a slow Mac four minutes for each one
        start("multiplayer/hanging-by-a-thread-solo", script: """
            setInterval(() => { const m = window.mp && mp.current && mp.current(), sub = document.querySelector('.mp-sub'); if (!m || !sub) return; \
            if (m.head.snap) { const on = [...document.querySelectorAll('.btn')].find(b => b.textContent === 'Next thread'); if (on) on.click(); return; } \
            const h = m.head, L = mp.links, used = (h.words || []).map(x => x.w), last = used[used.length - 1], mine = h.phase === 'play' && !h.snap && h.turn === m.me && document.querySelector('.mp-over').hidden; \
            if (mine && h.span < 200000) { m.setHead({span: 240000, full: 240000, end: Date.now() + 240000}); return; } \
            const word = mine && [...(L.known.get(last) || []), ...(L.more.get(last) || [])].find(w => !used.includes(w) && L.after(w).some(x => !used.includes(x))), say = word ? 'try ' + word : 'wait'; \
            if (sub.textContent !== say) sub.textContent = say; }, 300)
            """, until: the("Add it"))
        let tip = words("try ")
        XCTAssert(tip.waitForExistence(timeout: 90), "it never was my turn")
        web.textFields.firstMatch.tap()
        XCTAssert(keyboard.waitForExistence(timeout: 20), "no keyboard")
        for n in 1...4 {
            XCTAssert(tip.waitForExistence(timeout: 60), "no turn after word \(n - 1)")
            let word = String(tip.label.dropFirst(4))
            app.typeText(n % 2 == 1 ? word + "\n" : word)      // the keyboard’s own key one time, the button the next
            if n % 2 == 0 { the("Add it").tap() }
            XCTAssert(words("wait").waitForExistence(timeout: 20), "\(word) didn’t count")
            XCTAssert(keyboard.exists, "the keyboard closed after word \(n)")
            if n == 2 { picture("typing") }
        }
    }

    func testClosingTheKeyboard() {
        start("account", until: app.textFields["Email"])
        let box = app.textFields["Email"]
        box.tap()
        if !keyboard.waitForExistence(timeout: 15) { picture("the first tap on the box did nothing"); box.tap() }
        XCTAssert(keyboard.waitForExistence(timeout: 20), "no keyboard")
        picture("account with the keyboard")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.3)).press(forDuration: 0.05, thenDragTo: app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.97)))
        XCTAssert(keyboard.waitForNonExistence(timeout: 10), "dragging down left the keyboard open")
        start("multiplayer/tongue-tied", until: the("Play with a friend"))
        web.textFields.firstMatch.tap()
        XCTAssert(keyboard.waitForExistence(timeout: 20), "no keyboard on a page")
        picture("a page with the keyboard")
        words("You each see half").tap()
        XCTAssert(keyboard.waitForNonExistence(timeout: 10), "a tap beside the box left the keyboard open")
    }

    // MARK: playing

    func testWithoutAConnection() {
        start("leaderboard", until: button("All time"))
        XCTAssert(words("Couldn’t reach Corkboard").waitForExistence(timeout: 60), "the leaderboard doesn’t say what’s wrong")
        XCTAssert(button("Try again").exists, "and there’s no way to try again")
        picture("leaderboard without a connection")
        start("multiplayer/trap", until: the("Play with a friend"))
        web.textFields.firstMatch.tap()
        app.typeText("Sam")
        the("Play with a friend").tap()
        XCTAssert(words("We can’t reach the other players").waitForExistence(timeout: 90), "starting a game doesn’t say what’s wrong")
    }

    func testSettingATrap() {
        start("multiplayer/trap-solo", until: button("Pick for me"))
        let word = web.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "[A-Z’ -]{2,}.*"))
        for n in [0, 5] { word.element(boundBy: n).tap() }      // two different ones, even if each is in the list twice
        XCTAssert(the("2 of 4").waitForExistence(timeout: 20), "two words weren’t picked")
        button("Pick for me").tap(); button("Next").tap()
        XCTAssert(button("Set the trap").waitForExistence(timeout: 30), "no second step")
        XCTAssert(!button("Set the trap").isEnabled, "a trap without a bait")
        word.element(boundBy: 0).tap()
        let ready = expectation(for: NSPredicate(format: "isEnabled == true"), evaluatedWith: button("Set the trap"))
        wait(for: [ready], timeout: 20)
        picture("choosing the bait")
        button("Set the trap").tap()
        XCTAssert(button("Set the trap").waitForNonExistence(timeout: 30))
        XCTAssert(the("Your trap").waitForExistence(timeout: 30))
        picture("the trap is set")
    }

    func testLightAndDark() {
        start("account", until: words("Settings"))
        let look = app.segmentedControls.firstMatch
        XCTAssert(look.waitForExistence(timeout: 20), "no choice of light or dark")
        look.buttons["Dark"].tap()
        wait(1.5); picture("dark")
        tab("Today"); wait(1); picture("Today in the dark")
        tab("Account")
        look.buttons["Automatic"].tap()
        wait(1)
        XCTAssert(look.buttons["Automatic"].isSelected, "it doesn’t go back to what the phone is set to")
    }

    /// A walk through the app, slow enough to film. Only when asked for
    func testFilm() throws {
        try XCTSkipIf(given["FILM"] == nil)
        start(server: true, until: words("New puzzles in"))
        wait(3); the("Hoodwink").tap()
        XCTAssert(button("Submit").waitForExistence(timeout: 30)); wait(1.5)
        for w in ["ROBIN", "WREN", "FINCH", "CROW"] { the(w).tap() }
        wait(1); button("Rules").tap()
        XCTAssert(words("How to play").waitForExistence(timeout: 30)); wait(1.5); button("Close").tap(); wait(1.5)
        back.tap(); wait(2)
        app.swipeUp(velocity: .slow); wait(2); app.swipeDown(velocity: .slow); wait(1.5)
        button("Every day’s puzzles").tap(); wait(2.5); back.tap(); wait(2); picture("back from every day")
        tab("Multiplayer"); wait(2.5); the("Tongue-Tied").tap(); wait(2.5); back.tap(); wait(2)
        tab("Leaderboard"); wait(2.5); button("Knot").tap(); wait(2); button("All time").tap(); wait(2)
        tab("Account"); wait(2.5); app.swipeUp(velocity: .slow); wait(2)
    }
}
