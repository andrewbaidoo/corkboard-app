import XCTest

/// Fingers on a pretend iPhone, for what a browser on a computer can't show: the keyboard, swiping, the menu under the icon, and leaving
/// the app. tools/touch-iphone.sh runs it. The app is on the phone already and can't reach our server, so nothing here counts as a player.
final class Touch: XCTestCase {
    let given = ProcessInfo.processInfo.environment
    lazy var app = XCUIApplication(bundleIdentifier: given["APP_ID"] ?? "games.corkboard.trial")
    let home = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    var web: XCUIElement { app.webViews.firstMatch }
    var keyboard: XCUIElement { app.keyboards.firstMatch }

    func the(_ label: String) -> XCUIElement { web.descendants(matching: .any).matching(NSPredicate(format: "label == %@", label)).firstMatch }
    func words(_ start: String) -> XCUIElement { web.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", start)).firstMatch }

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

    func start(_ page: String? = nil, script: String? = nil, more: [String] = [], until label: String) {
        app.launchArguments = (page.map { ["-page", $0] } ?? []) + (script.map { ["-js", $0] } ?? []) + more
        app.launch()
        XCTAssert(the(label).waitForExistence(timeout: 120), "\(page ?? "the first page") didn’t open")
    }

    func testTypingWordAfterWord() {
        // Shows a word that fits in place of “The thread so far”, and gives a slow Mac four minutes for each one
        start("multiplayer/hanging-by-a-thread-solo", script: """
            setInterval(() => { const m = window.mp && mp.current && mp.current(), sub = document.querySelector('.mp-sub'); if (!m || !sub) return; \
            if (m.head.snap) { const on = [...document.querySelectorAll('.btn')].find(b => b.textContent === 'Next thread'); if (on) on.click(); return; } \
            const h = m.head, L = mp.links, used = (h.words || []).map(x => x.w), last = used[used.length - 1], mine = h.phase === 'play' && !h.snap && h.turn === m.me && document.querySelector('.mp-over').hidden; \
            if (mine && h.span < 200000) { m.setHead({span: 240000, full: 240000, end: Date.now() + 240000}); return; } \
            const word = mine && [...(L.known.get(last) || []), ...(L.more.get(last) || [])].find(w => !used.includes(w) && L.after(w).some(x => !used.includes(x))), say = word ? 'try ' + word : 'wait'; \
            if (sub.textContent !== say) sub.textContent = say; }, 300)
            """, until: "Add it")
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
        start("account", until: "Email me a code")
        let box = web.textFields.firstMatch
        box.tap()
        if !keyboard.waitForExistence(timeout: 15) { picture("the first tap on the box did nothing"); box.tap() }
        XCTAssert(keyboard.waitForExistence(timeout: 20), "no keyboard")
        picture("account with the keyboard")
        words("Sign in to keep").tap()
        XCTAssert(keyboard.waitForNonExistence(timeout: 10), "a tap beside the box left the keyboard open")
        box.tap()
        XCTAssert(keyboard.waitForExistence(timeout: 20), "no keyboard the second time")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.45)).press(forDuration: 0.05, thenDragTo: app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.97)))
        XCTAssert(keyboard.waitForNonExistence(timeout: 10), "dragging down left the keyboard open")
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
        start(until: "Earlier days")
        the("Earlier days").tap()
        XCTAssert(words("There’s a new puzzle").waitForExistence(timeout: 60), "Earlier days didn’t open")
        swipeBack(until: words("New puzzles in"))
        XCTAssert(words("New puzzles in").exists, "swiping didn’t go back")
        picture("after swiping back")
    }

    // Started by a link or from the menu under the icon, the app goes back to a page that's all there
    func testGoingBackFromALink() {
        for n in 1...3 {
            start("knot-1", until: "HERON")
            if n == 2 { swipeBack(until: words("New puzzles in")) } else { the("Back").tap() }
            XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "going back didn’t show today’s puzzles")
            XCTAssert(web.links["Leaderboard"].exists, "there are no tabs")
            picture("back from a link \(n)")
        }
        start("multiplayer/trap", until: "Play with a friend")
        the("Back").tap()
        XCTAssert(the("Multiplayer").waitForExistence(timeout: 30))
        web.links["Today"].tap()
        XCTAssert(words("New puzzles in").waitForExistence(timeout: 30), "today’s puzzles aren’t there")
    }

    func testMenuUnderTheIcon() {
        app.terminate()
        for game in ["Knot"] {
            XCUIDevice.shared.press(.home)
            let icon = home.icons["Corkboard"].firstMatch
            for _ in 0..<4 where !(icon.exists && icon.isHittable) { home.swipeLeft() }
            icon.press(forDuration: 1.5)
            let choice = home.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", "Today’s \(game)")).firstMatch
            XCTAssert(choice.waitForExistence(timeout: 30), "no menu")
            picture("menu under the icon")
            choice.tap()
            XCTAssert(the("\(game) of the day").waitForExistence(timeout: 120), "today’s \(game) didn’t open")
            XCTAssert(words("Couldn’t reach Corkboard").waitForExistence(timeout: 60), "it doesn’t say what’s wrong")
        }
        picture("today's puzzle without a connection")
    }

    func testLeavingAndComingBack() {
        start("knot-1", until: "HERON")
        the("HERON").tap(); the("BOGEY").tap()
        XCTAssert(the("Deselect all").isEnabled, "the cards weren’t picked")
        XCUIDevice.shared.press(.home)
        sleep(5)
        app.activate()
        XCTAssert(the("HERON").waitForExistence(timeout: 60))
        XCTAssert(the("Deselect all").isEnabled, "the cards aren’t picked any more")
        picture("after coming back")
    }

    func testWithoutAConnection() {
        start("leaderboard", until: "All time")
        XCTAssert(words("Couldn’t reach Corkboard").waitForExistence(timeout: 60), "the leaderboard doesn’t say what’s wrong")
        picture("leaderboard without a connection")
        start("multiplayer/trap", until: "Play with a friend")
        web.textFields.firstMatch.tap()
        app.typeText("Sam")
        the("Play with a friend").tap()
        XCTAssert(words("We can’t reach the other players").waitForExistence(timeout: 90), "starting a game doesn’t say what’s wrong")
        picture("starting a game without a connection")
    }

    func testSettingATrap() {
        start("multiplayer/trap-solo", more: given["PICTURES"].map { ["-views", $0 + "/views.txt"] } ?? [], until: "Pick for me")
        let word = web.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "[A-Z’ -]{2,}.*"))
        for n in [0, 5] { word.element(boundBy: n).tap() }      // two different ones, even if each is in the list twice
        XCTAssert(the("2 of 4").waitForExistence(timeout: 20), "two words weren’t picked")
        picture("picking words")
        the("Pick for me").tap(); the("Next").tap()
        XCTAssert(the("Set the trap").waitForExistence(timeout: 30), "no second step")
        word.element(boundBy: 0).tap()
        XCTAssert(the("Set the trap").isEnabled, "no bait")
        picture("choosing the bait")
        the("Set the trap").tap()
        XCTAssert(the("Set the trap").waitForNonExistence(timeout: 30))
        for n in 1...8 { picture("the trap is set \(n)"); usleep(700_000) }
    }
}
