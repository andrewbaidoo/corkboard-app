import UIKit
import UniformTypeIdentifiers
import WebKit

/// What a page says it is (place() in src/iphone.js)
struct Place: Codable, Equatable {
    var at = ""              // its address, after the #
    var id = ""
    var kind = ""            // today, days, game, list, mode, match or text
    var deep = 0             // 0 on a tab's own page, 1 under it, 2 in a game, where the tabs make room
    var title: String?
    var sub: String?
    var game: String?
    var picker: Bool?        // its title opens the list of puzzles
    var ground: [Double]?    // the colour of the page
}

/// A button under a board, which is a button on the page too
struct Key: Codable, Equatable, Identifiable {
    var id: String
    var label: String
    var on: Bool
    var go: Bool             // the one that matters
    var busy: Bool
}

/// How much of a page is covered: by the clock, by that and the bar under it, and at the bottom by the tabs or the buttons under a board. A
/// phone that folds has the clock, the bar and the tabs at the side
struct Room: Equatable {
    var clock: CGFloat, top: CGFloat, low: CGFloat
    var left: CGFloat = 0, right: CGFloat = 0
    var told: [String: Double] { ["clock": clock, "top": top, "low": low, "left": left, "right": right] }

    /// What's covered on a screen
    init(_ screen: UIEdgeInsets, phone: UIEdgeInsets, low: CGFloat? = nil) {
        clock = phone.top
        top = screen.top
        self.low = low ?? screen.bottom
        left = screen.left
        right = screen.right
    }
}

struct Trouble: LocalizedError {
    let words: String
    var errorDescription: String? { words }
}

/// Without the bar of arrows on top of the keyboard. src/iphone.js closes the keyboard when you tap beside the box
final class PageView: WKWebView {
    override var inputAccessoryView: UIView? { nil }
}

/// One of the site's pages: the daily games and the sets (index.html), or the multiplayer games (multiplayer.html). It stays loaded, and
/// moves from screen to screen (Page) as you go through the app.
final class Web: NSObject {
    let file: String
    let view: PageView
    /// Who hears what the page has to say
    weak var ear: WebEar?
    /// The screen it's on now
    weak var screen: Page?
    /// What the bars cover. The page asks for it as it starts (the message "room"), and hears about every change after that
    var room: Room? {
        didSet {
            guard let room, room != oldValue else { return }
            view.callAsyncJavaScript("if (window.Corkboard && Corkboard.app) await Corkboard.app.call('room', x)", arguments: ["x": room.told], in: nil, in: .page, completionHandler: nil)
        }
    }
    private(set) var ready = false
    private var waiting: [CheckedContinuation<Void, Never>] = []
    private(set) var started = false
    private var watch: NSKeyValueObservation?
    private static let home = "capacitor://localhost/"   // where the first version of the app kept what you've played, so that it's still there

    init(_ file: String) {
        self.file = file
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Files(), forURLScheme: "capacitor")
        c.mediaTypesRequiringUserActionForPlayback = []       // a press on one of the phone's own buttons makes a sound too
        c.allowsInlineMediaPlayback = true
        c.preferences.inactiveSchedulingPolicy = .none        // the Leaderboard and the Account ask the page things while it's out of sight
        view = PageView(frame: CGRect(x: 0, y: 0, width: 402, height: 874), configuration: c)
        super.init()
        c.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "app")
        view.navigationDelegate = self
        view.uiDelegate = self
        view.allowsLinkPreview = false
        view.allowsBackForwardNavigationGestures = false
        view.isOpaque = false
        view.backgroundColor = .clear
        view.scrollView.backgroundColor = .clear
        view.scrollView.contentInsetAdjustmentBehavior = .never   // the page itself keeps clear of the bars (--top and --low)
        view.scrollView.keyboardDismissMode = .interactive
        #if DEBUG
        view.isInspectable = true
        if let early = UserDefaults.standard.string(forKey: "early") {   // for the tests: a script that comes before all of the page's own
            c.userContentController.addUserScript(WKUserScript(source: early, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        #endif
        watch = view.scrollView.observe(\.contentOffset) { [weak self] scroll, _ in
            MainActor.assumeIsolated { self?.screen?.scrolled(to: scroll.contentOffset.y) }
        }
    }

    func load() {
        guard !started, let url = URL(string: Web.home + file) else { return }
        started = true
        view.load(URLRequest(url: url))
    }

    func loaded() async {
        load()
        if !ready { await withCheckedContinuation { waiting.append($0) } }
    }

    fileprivate func isReady() {
        ready = true
        let all = waiting
        waiting = []
        all.forEach { $0.resume() }
    }

    /// Until what the page has drawn last is really on the screen, which can be a good while after the page itself thinks so
    func seen() async {
        guard view.window != nil else { return }
        let look = WKSnapshotConfiguration()
        look.rect = CGRect(x: 0, y: 0, width: 8, height: 8)
        look.afterScreenUpdates = true
        await withCheckedContinuation { (done: CheckedContinuation<Void, Never>) in
            var told = false
            let tell = {
                if !told { told = true; done.resume() }
            }
            view.takeSnapshot(with: look) { _, _ in tell() }
            Task { try? await Task.sleep(for: .seconds(1.5)); tell() }   // but never for ever
        }
    }

    /// Has the page do something, or asks it something (the list called "does" in src/iphone.js)
    @discardableResult
    func ask(_ name: String, _ x: [String: Any] = [:]) async throws -> Any? {
        await loaded()
        let answer = try await view.callAsyncJavaScript("return await Corkboard.app.call(name, x)", arguments: ["name": name, "x": x], in: nil, contentWorld: .page) as? [String: Any]
        if let words = answer?["error"] as? String { throw Trouble(words: words) }
        let ok = answer?["ok"]
        return ok is NSNull ? nil : ok
    }

    func ask<T: Decodable>(_ name: String, _ x: [String: Any] = [:], as type: T.Type) async throws -> T {
        try Web.read(try await ask(name, x), as: type)
    }

    func tell(_ name: String, _ x: [String: Any] = [:]) {
        Task { _ = try? await ask(name, x) }
    }

    static func read<T: Decodable>(_ x: Any?, as type: T.Type) throws -> T {
        guard let x, JSONSerialization.isValidJSONObject(x) else { throw Trouble(words: "Something went wrong. Try again.") }
        return try JSONDecoder().decode(type, from: JSONSerialization.data(withJSONObject: x))
    }
}

protocol WebEar: AnyObject {
    func hear(_ what: String, _ x: [String: Any], from web: Web) async -> Any?
}

extension Web: WKScriptMessageHandlerWithReply {
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping @MainActor @Sendable (Any?, String?) -> Void) {
        guard let x = message.body as? [String: Any], let what = x["what"] as? String else { return replyHandler(nil, "?") }
        if what == "ready" { isReady() }
        Task { replyHandler(await ear?.hear(what, x, from: self), nil) }
    }
}

extension Web: WKNavigationDelegate, WKUIDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping @MainActor @Sendable (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url, url.scheme != "capacitor" else {
            let other = action.request.url?.lastPathComponent == "privacy.html" && file != "privacy.html"
            if other { Task { _ = await ear?.hear("screen", ["screen": "privacy"], from: self) } }
            return decisionHandler(other ? .cancel : .allow)
        }
        if ["http", "https", "mailto"].contains(url.scheme), action.targetFrame?.isMainFrame != false { UIApplication.shared.open(url) }   // in the browser, or the mail app
        decisionHandler(url.scheme == "about" ? .allow : .cancel)
    }

    // The phone was short of memory and threw the page away while the app was out of sight
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        ready = false
        webView.reload()
    }
}

/// Hands the pages their files, out of the app
final class Files: NSObject, WKURLSchemeHandler {
    private let root = Bundle.main.bundleURL.appendingPathComponent("www", isDirectory: true).standardizedFileURL

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let path = url.path.isEmpty || url.path == "/" ? "/index.html" : url.path
        let file = root.appendingPathComponent(path).standardizedFileURL
        let data = file.path.hasPrefix(root.path) ? try? Data(contentsOf: file) : nil
        let type = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        let text = type.hasPrefix("text/") || type.hasSuffix("javascript") || type.hasSuffix("json") || type.hasSuffix("xml")
        let headers = ["Content-Type": text ? type + "; charset=utf-8" : type, "Content-Length": String(data?.count ?? 0), "Cache-Control": "no-cache"]
        guard let answer = HTTPURLResponse(url: url, statusCode: data == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: headers) else { return }
        task.didReceive(answer)
        if let data { task.didReceive(data) }
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}
