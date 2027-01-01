import SwiftUI
import WebKit
import Capacitor

/// Without the bar of arrows that an iPhone puts on top of the keyboard. It lay over whatever comes after the box you're typing in.
/// src/app.js closes the keyboard when you tap beside the box, and so does dragging the page down.
class CorkboardWebView: WKWebView {
    override var inputAccessoryView: UIView? { nil }
}

/// The light or dark look chosen on the Account page, for the parts that the pages don't draw themselves, such as the keyboard.
@objc(LookPlugin)
class LookPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "LookPlugin"
    let jsName = "Look"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise)]

    @objc func set(_ call: CAPPluginCall) {
        let looks: [String: UIUserInterfaceStyle] = ["light": .light, "dark": .dark]
        let look = looks[call.getString("look") ?? ""] ?? .unspecified
        DispatchQueue.main.async {
            self.bridge?.viewController?.overrideUserInterfaceStyle = look
            self.webView?.window?.overrideUserInterfaceStyle = look
            call.resolve()
        }
    }
}

class CorkboardViewController: CAPBridgeViewController {
    override func webView(with frame: CGRect, configuration: WKWebViewConfiguration) -> WKWebView {
        CorkboardWebView(frame: frame, configuration: configuration)
    }

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(LookPlugin())
        // Swiping in from the left edge goes back, as it does everywhere else on an iPhone
        webView?.allowsBackForwardNavigationGestures = true
        webView?.scrollView.keyboardDismissMode = .interactive
        // Behind the clock the pages have a strip of their own colour (src/app.js), so the phone needn't shade what scrolls under it
        if #available(iOS 26.0, *) {
            webView?.scrollView.topEdgeEffect.isHidden = true
            webView?.scrollView.bottomEdgeEffect.isHidden = true
        }
    }

    #if DEBUG
    // For the tests: xcrun simctl launch <phone> games.corkboard.app -page daily -js "scrollTo(0, 300)". It runs once on every page that
    // has been there for three seconds, because the app may still be on its way to the one from -page
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        // -views <file> keeps a list there of everything on the screen and where it is, for a stripe that no page has drawn
        if let file = UserDefaults.standard.string(forKey: "views") {
            Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in
                MainActor.assumeIsolated {
                    let all = self?.view.window?.perform(Selector(("recursiveDescription")))?.takeUnretainedValue() as? String
                    try? all?.write(toFile: file, atomically: true, encoding: .utf8)
                }
            }
        }
        guard let script = UserDefaults.standard.string(forKey: "js") else { return }
        let once = "if (document.readyState === 'complete' && performance.now() > 3000 && window.ran !== location.href) { window.ran = location.href; \(script) }"
        Task {
            while true {
                webView?.evaluateJavaScript(once, completionHandler: nil)
                try await Task.sleep(nanoseconds: 1_000_000_000)
            }
        }
    }
    #endif
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        CorkboardViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}
