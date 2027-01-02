import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    static func main() {
        #if !ONLY_B
        forgetFirstVersion()
        #endif
        _ = UIApplicationMain(CommandLine.argc, CommandLine.unsafeArgv, nil, NSStringFromClass(AppDelegate.self))
    }

    /// In the app's first version SwiftUI looked after the window. The phone remembers that when a new version comes, and would leave the window
    /// to SwiftUI again, which knows nothing about it any more: a black screen. So that memory goes before the app starts
    private static func forgetFirstVersion() {
        guard let library = FileManager.default.urls(for: .libraryDirectory, in: .userDomainMask).first, let id = Bundle.main.bundleIdentifier else { return }
        let windows = library.appendingPathComponent("Saved Application State/\(id).savedState/KnownSceneSessions")
        guard let known = try? Data(contentsOf: windows.appendingPathComponent("data.data")), known.range(of: Data("AppSceneDelegate".utf8)) != nil else { return }
        try? FileManager.default.removeItem(at: windows)
    }

    func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        #if !ONLY_C
        NotificationCenter.default.addObserver(self, selector: #selector(connected), name: UIScene.willConnectNotification, object: nil)
        #endif
        return true
    }

    func application(_ application: UIApplication, configurationForConnecting session: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let scene = UISceneConfiguration(name: nil, sessionRole: session.role)
        scene.delegateClass = SceneDelegate.self
        return scene
    }

    /// And should the phone still give the window to somebody else, it's taken back here
    @objc private func connected(_ note: Notification) {
        guard let scene = note.object as? UIWindowScene, scene.session.configuration.delegateClass != SceneDelegate.self, !(scene.delegate is SceneDelegate) else { return }
        let ours = SceneDelegate()
        scene.delegate = ours
        ours.show(on: scene)
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private var tabs: Tabs? { window?.rootViewController as? Tabs }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        show(on: scene)
        if let item = options.shortcutItem { tabs?.open(item.type) }
        for x in options.urlContexts { tabs?.open(x.url) }
        for x in options.userActivities { if let url = x.webpageURL { tabs?.open(url) } }
    }

    func show(on scene: UIWindowScene) {
        let window = UIWindow(windowScene: scene)
        window.tintColor = .label
        window.overrideUserInterfaceStyle = Look.now.style
        window.rootViewController = Tabs()
        window.makeKeyAndVisible()
        self.window = window
        #if DEBUG
        // For the pictures and the touch tests: xcrun simctl launch <phone> games.corkboard.app -page knot-1
        if let page = UserDefaults.standard.string(forKey: "page") { tabs?.open(page) }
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
