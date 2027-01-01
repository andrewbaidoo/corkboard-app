import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, configurationForConnecting session: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let scene = UISceneConfiguration(name: nil, sessionRole: session.role)
        scene.delegateClass = SceneDelegate.self
        return scene
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private var tabs: Tabs? { window?.rootViewController as? Tabs }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene), tabs = Tabs()
        window.tintColor = .label
        window.overrideUserInterfaceStyle = Look.now.style
        window.rootViewController = tabs
        window.makeKeyAndVisible()
        self.window = window
        if let item = options.shortcutItem { tabs.open(item.type) }
        for x in options.urlContexts { tabs.open(x.url) }
        for x in options.userActivities { if let url = x.webpageURL { tabs.open(url) } }
        #if DEBUG
        // For the pictures and the touch tests: xcrun simctl launch <phone> games.corkboard.app -page knot-1
        if let page = UserDefaults.standard.string(forKey: "page") { tabs.open(page) }
        #endif
    }

    // The menu under the app's icon: each entry (UIApplicationShortcutItems in Info.plist) is one of today's puzzles
    func windowScene(_ scene: UIWindowScene, performActionFor item: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        tabs?.open(item.type)
        completionHandler(true)
    }

    func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) {
        for x in contexts { tabs?.open(x.url) }
    }

    func scene(_ scene: UIScene, continue activity: NSUserActivity) {
        if let url = activity.webpageURL { tabs?.open(url) }
    }
}
