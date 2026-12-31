import UIKit
import Capacitor

// SwiftUI owns the window. All this does is the menu under the app's icon: each entry (UIApplicationShortcutItems in Info.plist)
// is one of today's puzzles, and opens as one of our own links, which src/app.js knows what to do with.
// Leave out scene(_:openURLContexts:), which would take links away from App.swift's .onOpenURL.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        if let item = connectionOptions.shortcutItem { open(item) }
    }

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        open(shortcutItem)
        completionHandler(true)
    }

    private func open(_ item: UIApplicationShortcutItem) {
        guard let url = URL(string: "corkboard://open#\(item.type)") else { return }
        SceneDelegateProxy.shared.handle(openURL: url)
    }
}
