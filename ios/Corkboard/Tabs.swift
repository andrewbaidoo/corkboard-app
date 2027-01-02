import SwiftUI
import UIKit

/// The app: four tabs on a bar of glass. Today and Multiplayer show the site's pages, and the Leaderboard and the Account are screens of the
/// app's own. What the pages have to say (src/iphone.js) is heard here.
final class Tabs: UITabBarController, UITabBarControllerDelegate {
    private let games = Web("index.html"), table = Web("multiplayer.html")
    private let account: Account
    private lazy var today = Stack(Page(games, Place(id: "today", kind: "today", title: "Today")))
    private lazy var others = Stack(Page(table, Place(id: "multiplayer", kind: "list", title: "Multiplayer")))
    private lazy var board = Stack(leaderboard(nil, nil))
    private lazy var me = Stack(UIHostingController(rootView: AccountScreen(me: account, privacy: { [weak self] in self?.privacy() }, send: { [weak self] in self?.send($0) })))
    private let card = Card()
    private var cover: Cover?
    private var wanted: (web: Web, at: String)?   // the page that the app was opened for
    private var bound = false                     // and it's on its way there

    init() {
        account = Account(games)
        super.init(nibName: nil, bundle: nil)
        [games, table, card.inside].forEach { $0.ear = self }
    }

    @available(*, unavailable) required init?(coder: NSCoder) { nil }

    override func viewDidLoad() {
        super.viewDidLoad()
        delegate = self
        let names: [(Stack, String, String)] = [(today, "Today", "square.grid.2x2.fill"), (others, "Multiplayer", "person.2.fill"), (board, "Leaderboard", "trophy.fill"), (me, "Account", "person.crop.circle.fill")]
        for (stack, name, symbol) in names { stack.tabBarItem = UITabBarItem(title: name, image: UIImage(systemName: symbol), selectedImage: nil) }
        viewControllers = names.map(\.0)
        if #available(iOS 26.0, *) { tabBarMinimizeBehavior = .onScrollDown }
        // The opening screen stays until the first page is there
        let first = Cover(frame: view.bounds)
        first.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(first)
        cover = first
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        guard let cover else { return }
        if view.subviews.last !== cover { view.bringSubviewToFront(cover) }
        cover.room = room
    }

    override var childForStatusBarStyle: UIViewController? { selectedViewController }

    private var top: UIViewController {
        var it: UIViewController = self
        while let next = it.presentedViewController, !next.isBeingDismissed { it = next }
        return it
    }

    // MARK: getting around

    /// A page by its address: knot-daily, leaderboard, or multiplayer/trap for one of the multiplayer pages
    func open(_ page: String) {
        loadViewIfNeeded()
        card.shut()
        if page == "account" { selectedViewController = me; return }
        if page.hasPrefix("leaderboard") { selectedViewController = board; return }
        let other = page.hasPrefix("multiplayer"), at = other ? String(page.dropFirst(12)) : page
        selectedViewController = other ? others : today
        let web = other ? table : games
        if cover == nil { web.tell("visit", ["at": at]) } else if !at.isEmpty { wanted = (web, at) }
    }

    /// Our own links (corkboard://open#knot-daily, corkboard://multiplayer#trap-blue-teapot) and those to corkboard.games
    func open(_ url: URL) {
        let at = url.fragment ?? ""
        if url.scheme == "corkboard" { open(url.host() == "multiplayer" ? "multiplayer/" + at : at) }
        if url.scheme == "https", url.host() == "corkboard.games" { open(url.path().hasPrefix("/multiplayer") ? "multiplayer/" + at : at) }
    }

    private func leaderboard(_ game: Game?, _ day: String?) -> UIViewController {
        UIHostingController(rootView: LeaderboardScreen(standings: Standings(games, game, day), play: { [weak self] in self?.open("\($0.rawValue)-daily") }, signIn: { [weak self] in self?.open("account") }))
    }

    /// What's covered on the first screen of a tab
    private var room: Room? {
        guard let screen = (selectedViewController as? Stack)?.viewControllers.first?.viewIfLoaded, let phone = screen.window?.safeAreaInsets ?? view.window?.safeAreaInsets else { return nil }
        return Room(screen.safeAreaInsets, phone: phone)
    }

    private func privacy() {
        let web = Web("privacy.html")
        web.ear = self
        web.room = room
        (selectedViewController as? Stack)?.pushViewController(Page(web, Place(id: "privacy", kind: "text", deep: 1, title: "Privacy")), animated: true)
    }

    // The tab you're on: back to its first screen, or to the top of that
    func tabBarController(_ tabBarController: UITabBarController, shouldSelect controller: UIViewController) -> Bool {
        if controller === selectedViewController, let stack = controller as? Stack, stack.viewControllers.count == 1, let page = stack.topViewController as? Page {
            page.web.view.scrollView.setContentOffset(.zero, animated: true)
        }
        return true
    }

    // MARK: sending something to somebody

    @discardableResult
    private func share(_ things: [Any]) async -> Bool {
        await withCheckedContinuation { done in
            let sheet = UIActivityViewController(activityItems: things, applicationActivities: nil)
            var told = false
            sheet.completionWithItemsHandler = { _, sent, _, _ in
                if !told { told = true; done.resume(returning: sent) }
            }
            let from = top
            sheet.popoverPresentationController?.sourceView = from.view
            sheet.popoverPresentationController?.sourceRect = CGRect(x: from.view.bounds.midX, y: from.view.bounds.maxY - 80, width: 1, height: 1)
            from.present(sheet, animated: true)
        }
    }

    private func send(_ file: URL) { Task { await share([file]) } }
}

extension Tabs: WebEar {
    func hear(_ what: String, _ x: [String: Any], from web: Web) async -> Any? {
        let screen = web.screen
        switch what {
        case "ready": await began(web)
        case "go": return going(x, web)
        case "here": await arrived(x, web)
        case "named": screen?.name(shown: x["on"] as? Bool ?? false)
        case "room": return web.room?.told
        case "sky": screen?.sky(is: x["dark"] as? Bool == true ? .dark : .light)
        case "buttons": screen?.buttons((try? Web.read(x["row"], as: [Key].self)) ?? [])
        case "say": screen?.say(x["text"] as? String ?? "")
        case "shouts": screen?.shouts(x["list"] as? [String] ?? [])
        case "turns": others.tabBarItem.badgeValue = (x["n"] as? Int).flatMap { $0 > 0 ? String($0) : nil }
        case "card": Task { await card.show(x, of: web, over: self) }
        case "uncard": card.shut()
        case "cardLink": card.link(x["k"] as? Int ?? -1)
        case "cardHeight": card.grew(to: x["h"] as? Double ?? 0)
        case "screen": go(to: x, from: web)
        case "buzz": Buzz.play((x["beats"] as? [[Any]] ?? []).map { (at: $0.first as? Double ?? 0, how: $0.last as? String ?? "") })
        case "share": return await share([x["text"], (x["url"] as? String).flatMap(URL.init(string:))].compactMap(\.self))
        case "save": await save(x["name"] as? String ?? "corkboard.json", x["text"] as? String ?? "")
        case "copy": UIPasteboard.general.string = x["text"] as? String
        case "look": if let look = Look(rawValue: x["look"] as? String ?? ""), UserDefaults.standard.string(forKey: "look") == nil { Look.now = look }
        case "keep": UserDefaults.standard.set(x["value"] as? String, forKey: Tabs.copy)
        case "kept": return UserDefaults.standard.string(forKey: Tabs.copy)
        case "who": account.who = try? Web.read(x, as: Account.Who.self)
        default: break
        }
        return nil
    }

    /// Where the first version of the app kept its second copy of what you've played
    private static let copy = "CapacitorStorage.copy"

    // MARK: opening

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        guard cover != nil else { return }
        // Started by a link, the app can open on another tab than Today. The Leaderboard and the Account are there at once
        if !((selectedViewController as? Stack)?.topViewController is Page) { uncover() }
        if !games.started, games.screen?.viewIfLoaded?.window == nil { prepare(games) }
    }

    private func began(_ web: Web) async {
        if cover != nil, web.screen?.viewIfLoaded?.window != nil {
            await web.seen()
            if let it = wanted, it.web === web {   // opened for a page: then that's the first one to see
                wanted = nil
                bound = true
                web.tell("visit", ["at": it.at])
                for _ in 0..<60 where bound { try? await Task.sleep(for: .seconds(0.05)) }   // arrived() sees to the rest. But never for ever
            }
            uncover()
        }
        guard web === games || web === table else { return }
        try? await Task.sleep(for: .seconds(1))
        for other in [games, table] where !other.started { prepare(other) }
    }

    /// The opening screen goes once the first page is really there
    private func uncover() {
        guard let cover else { return }
        self.cover = nil
        if let it = wanted { wanted = nil; it.web.tell("visit", ["at": it.at]) }
        cover.isUserInteractionEnabled = false
        UIView.animate(withDuration: 0.16) { cover.alpha = 0 } completion: { _ in cover.removeFromSuperview() }
        #if DEBUG
        // For the scripts that take pictures: the page is there, and this is what the bars cover
        let told = ((selectedViewController as? Stack)?.topViewController as? Page)?.web.room?.told ?? [:]
        try? Data(told.sorted { $0.key < $1.key }.map { "\($0.key) \($0.value)" }.joined(separator: ", ").utf8).write(to: FileManager.default.temporaryDirectory.appendingPathComponent("ready"))
        #endif
    }

    /// Gets a page ready behind everything else, the size it's going to be, so that its tab opens at once
    private func prepare(_ web: Web) {
        web.room = web.room ?? room
        if web.screen == nil {
            web.view.frame = view.bounds
            web.view.accessibilityElementsHidden = true
            view.window?.insertSubview(web.view, at: 0)
        }
        web.load()
    }

    /// The page wants to become another one. Say how: "push" for a screen over this one, "back" for one that's there already, or "stay". And
    /// what will be covered there
    private func going(_ x: [String: Any], _ web: Web) -> [String: Any] {
        guard let to = try? Web.read(x["place"], as: Place.self), let screen = web.screen, let stack = screen.navigationController else { return ["how": "stay"] }
        card.shut()
        if let back = stack.viewControllers.first(where: { ($0 as? Page)?.web === web && ($0 as? Page)?.place.id == to.id }), back !== screen {
            stack.popToViewController(back, animated: true)
            return ["how": "back"]
        }
        guard to.deep > screen.place.deep else { return ["how": "stay"] }
        let b = x["from"] as? [String: Double]
        screen.leave(through: b.map { CGRect(x: $0["x"] ?? 0, y: $0["y"] ?? 0, width: $0["w"] ?? 0, height: $0["h"] ?? 0) }, corner: b?["r"] ?? 0)
        var answer: [String: Any] = ["how": "push"]
        if let room = screen.room(for: to) {
            web.room = room
            for (what, much) in room.told { answer[what] = much }
        }
        return answer
    }

    private func arrived(_ x: [String: Any], _ web: Web) async {
        guard let place = try? Web.read(x["place"], as: Place.self), let screen = web.screen else { return }
        guard x["how"] as? String == "push", let stack = screen.navigationController else {
            screen.become(place)
            if x["how"] as? String == "stay" { bound = false }
            return
        }
        // The new screen hears what the page says from now on. The page itself comes along once it's really drawn
        let next = Page(web, place)
        web.screen = next
        next.loadViewIfNeeded()
        next.become(place)
        await web.seen()
        next.take()
        if screen.door != nil {
            // It grows out of the card, and shrinks back into it. A swipe to the right does that too, but one down the board doesn't
            let how = UIViewController.Transition.ZoomOptions()
            how.interactiveDismissShouldBegin = { $0.willBegin && $0.velocity.dx > abs($0.velocity.dy) }
            next.preferredTransition = .zoom(options: how) { [weak screen] _ in screen?.door }
        }
        stack.pushViewController(next, animated: cover == nil)
        if bound {
            await web.seen()
            bound = false
        }
    }

    private func go(to x: [String: Any], from web: Web) {
        card.shut()
        switch x["screen"] as? String {
        case "account": selectedViewController = me
        case "privacy": privacy()
        case "leaderboard": web.screen?.navigationController?.pushViewController(leaderboard(Game(rawValue: x["game"] as? String ?? ""), x["day"] as? String), animated: true)
        default: break
        }
    }

    private func save(_ name: String, _ text: String) async {
        let file = FileManager.default.temporaryDirectory.appendingPathComponent(name)
        guard (try? text.write(to: file, atomically: true, encoding: .utf8)) != nil else { return }
        await share([file])
    }
}
