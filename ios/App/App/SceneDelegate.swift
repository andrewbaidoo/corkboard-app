import UIKit
import Capacitor

// SwiftUI owns the window. All this does is the menu under the app's icon: each entry (UIApplicationShortcutItems in Info.plist)
// is one of today's puzzles, and opens as one of our own links, which src/app.js knows what to do with.
// Leave out scene(_:openURLContexts:), which would take links away from App.swift's .onOpenURL.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        if let item = connectionOptions.shortcutItem { open(item.type) }
        #if DEBUG
        // For the pictures: xcrun simctl launch <phone> games.corkboard.app -page knot-1
        if let page = UserDefaults.standard.string(forKey: "page") { open(page) }
        #endif
    }

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        open(shortcutItem.type)
        completionHandler(true)
    }

    // knot-daily, or multiplayer/trap for a page of the multiplayer games
    private func open(_ page: String) {
        let place = page.hasPrefix("multiplayer/") ? "multiplayer#\(page.dropFirst(12))" : "open#\(page)"
        guard let url = URL(string: "corkboard://\(place)") else { return }
        SceneDelegateProxy.shared.handle(openURL: url)
    }
}
