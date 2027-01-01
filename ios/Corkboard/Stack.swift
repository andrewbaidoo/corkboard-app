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

    func navigationController(_ stack: UINavigationController, willShow screen: UIViewController, animated: Bool) {
        (tabBarController as? Tabs)?.dressBars()
        // A swipe back can change its mind
        stack.transitionCoordinator?.notifyWhenInteractionChanges { [weak self] in
            if $0.isCancelled { (self?.tabBarController as? Tabs)?.dressBars() }
        }
    }

    /// Back on a screen whose page went on to another one: the page comes back too
    func navigationController(_ stack: UINavigationController, didShow screen: UIViewController, animated: Bool) {
        (tabBarController as? Tabs)?.dressBars()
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
