import UIKit

/// The screens of one tab, one on top of the other
final class Stack: UINavigationController, UINavigationControllerDelegate {
    init(_ first: UIViewController) {
        super.init(navigationBarClass: Bar.self, toolbarClass: nil)
        setViewControllers([first], animated: false)
        delegate = self
    }

    override init(nibName: String?, bundle: Bundle?) { super.init(nibName: nibName, bundle: bundle) }
    @available(*, unavailable) required init?(coder: NSCoder) { nil }

    override var childForStatusBarStyle: UIViewController? { topViewController }

    /// The glass of the bar goes by what's behind it on this screen, which isn't always what the phone is set to
    func dress() {
        let sky = (topViewController as? Page)?.sky ?? .unspecified
        guard navigationBar.overrideUserInterfaceStyle != sky else { return }
        navigationBar.overrideUserInterfaceStyle = sky
        navigationBar.tintColor = sky == .light ? .black : sky == .dark ? .white : nil   // iOS 26 doesn't do that by itself
    }

    func navigationController(_ stack: UINavigationController, willShow screen: UIViewController, animated: Bool) {
        dress()
        // Every screen starts with all four tabs, also when they had made themselves small on the last one
        if #available(iOS 26.0, *) { tabBarController?.tabBarMinimizeBehavior = .never }
        // A swipe back can change its mind
        stack.transitionCoordinator?.notifyWhenInteractionChanges { [weak self] in if $0.isCancelled { self?.dress() } }
    }

    /// Back on a screen whose page went on to another one: the page comes back too
    func navigationController(_ stack: UINavigationController, didShow screen: UIViewController, animated: Bool) {
        dress()
        if #available(iOS 26.0, *) { tabBarController?.tabBarMinimizeBehavior = .onScrollDown }
        guard let page = screen as? Page, page.web.screen !== page else { return }
        Task { await page.comeBack() }
    }
}

/// A bar that only takes the touches on its buttons. The colour of the page runs on beside them, and can be pressed
final class Bar: UINavigationBar {
    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        let hit = super.hitTest(point, with: event)
        var v = hit
        while let x = v, x !== self {
            if x is UIControl { return hit }
            v = x.superview
        }
        return nil
    }
}
