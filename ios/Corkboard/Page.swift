import SwiftUI
import UIKit

/// A screen with one of the site's pages on it. The page runs from edge to edge; the bar at the top and the buttons at the bottom float over it.
final class Page: UIViewController {
    let web: Web
    private(set) var place: Place
    /// The coloured block that the next screen opened from, and shrinks back into
    private(set) var door: UIView?
    private var still: UIView?                 // a picture of the page, for while the page itself is on another screen
    private var down: CGFloat = 0              // how far it was scrolled by then
    private let heading = Heading()
    private let deck = DeckModel()
    private var deckScreen: UIHostingController<Deck>?
    private var lift: NSLayoutConstraint?
    private lazy var toast = Toast()
    private var clockIsWhite = false { didSet { if clockIsWhite != oldValue { setNeedsStatusBarAppearanceUpdate() } } }

    init(_ web: Web, _ place: Place) {
        self.web = web
        self.place = place
        super.init(nibName: nil, bundle: nil)
        hidesBottomBarWhenPushed = place.deep == 2
    }

    @available(*, unavailable) required init?(coder: NSCoder) { nil }

    override var preferredStatusBarStyle: UIStatusBarStyle { clockIsWhite ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        navigationItem.backButtonDisplayMode = .minimal
        if place.deep == 2 { buildDeck() }
        dress()
        if web.screen == nil { take(); web.load() }
    }

    // MARK: the page comes and goes

    /// The page comes to this screen
    func take() {
        web.screen = self
        loadViewIfNeeded()
        web.view.frame = view.bounds
        web.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.insertSubview(web.view, at: 0)
        setContentScrollView(web.view.scrollView)
        measure()
    }

    /// The page is about to become another one on the next screen, so this one keeps a picture of how it is now
    func leave(through box: CGRect?, corner: CGFloat) {
        down = web.view.scrollView.contentOffset.y
        clear()
        guard let picture = web.view.snapshotView(afterScreenUpdates: false) else { return }
        picture.frame = view.bounds
        view.insertSubview(picture, aboveSubview: web.view)
        still = picture
        guard let box, box.width > 40, box.height > 30, let block = web.view.resizableSnapshotView(from: box, afterScreenUpdates: false, withCapInsets: .zero) else { return }
        block.frame = box
        block.layer.cornerRadius = corner
        block.layer.cornerCurve = .continuous
        block.clipsToBounds = true
        view.insertSubview(block, aboveSubview: picture)
        door = block
    }

    /// Back on this screen: the page comes back under the picture, which goes once the page looks the same again
    func comeBack() async {
        take()
        _ = try? await web.ask("show", ["at": place.at, "y": down])
        guard web.screen === self else { return }
        let old = [still, door].compactMap(\.self)
        still = nil
        door = nil
        UIView.animate(withDuration: 0.16, delay: 0, options: .allowUserInteraction) { old.forEach { $0.alpha = 0 } } completion: { _ in old.forEach { $0.removeFromSuperview() } }
    }

    private func clear() {
        [still, door].forEach { $0?.removeFromSuperview() }
        still = nil
        door = nil
    }

    /// The same screen, with another page on it or a new name for it
    func become(_ new: Place) {
        let was = place
        place = new
        if let c = new.ground, c.count == 3 {
            let ground = UIColor(red: c[0] / 255, green: c[1] / 255, blue: c[2] / 255, alpha: 1)
            view.backgroundColor = ground
            web.view.underPageBackgroundColor = ground
        }
        if was.title != new.title || was.sub != new.sub || was.kind != new.kind || was.picker != new.picker { dress() }
    }

    // MARK: the bar at the top

    private func dress() {
        navigationItem.title = place.title   // for the list that holding the back button shows
        if place.picker == true {
            navigationItem.titleView = picker()
        } else {
            heading.set(place.title ?? "", place.sub)
            navigationItem.titleView = heading
        }
        switch place.kind {
        case "today":
            navigationItem.rightBarButtonItem = item("calendar", "Every day’s puzzles") { [web] in web.tell("visit", ["at": "daily"]) }
        case "game":
            navigationItem.rightBarButtonItem = item("questionmark", "Rules") { [web] in web.tell("open", ["act": "help"]) }
        default:
            navigationItem.rightBarButtonItem = nil
        }
    }

    private func item(_ symbol: String, _ label: String, _ press: @escaping () -> Void) -> UIBarButtonItem {
        let it = UIBarButtonItem(image: UIImage(systemName: symbol), primaryAction: UIAction(image: UIImage(systemName: symbol)) { _ in press() })
        it.accessibilityLabel = label
        return it
    }

    /// Which puzzle of a set this is. It opens the list of them
    private func picker() -> UIButton {
        var c: UIButton.Configuration
        if #available(iOS 26.0, *) { c = .glass() } else { c = .gray(); c.cornerStyle = .capsule }
        var words = AttributedString(place.title ?? "")
        words.font = .systemFont(ofSize: 17, weight: .semibold)
        c.attributedTitle = words
        c.image = UIImage(systemName: "chevron.down", withConfiguration: UIImage.SymbolConfiguration(pointSize: 12, weight: .bold))
        c.imagePlacement = .trailing
        c.imagePadding = 6
        c.contentInsets = NSDirectionalEdgeInsets(top: 10, leading: 17, bottom: 10, trailing: 15)
        let b = UIButton(configuration: c, primaryAction: UIAction { [web] _ in web.tell("open", ["act": "files"]) })
        b.accessibilityLabel = "\(place.title ?? ""), choose another"
        return b
    }

    /// A page that starts with its name in big letters has it up here only once those have gone under the bar
    func name(shown: Bool) {
        guard heading.alpha != (shown ? 1 : 0) else { return }
        UIView.animate(withDuration: 0.2) { self.heading.alpha = shown ? 1 : 0 }
    }

    /// A few things to call out to the others in a game
    func shouts(_ list: [String]) {
        guard !list.isEmpty else { navigationItem.rightBarButtonItem = nil; return }
        let menu = UIMenu(title: "Shout", children: list.enumerated().map { n, words in UIAction(title: words) { [web] _ in web.tell("shout", ["i": n]) } })
        let it = UIBarButtonItem(image: UIImage(systemName: "bubble.left.and.bubble.right"), menu: menu)
        it.accessibilityLabel = "Shout"
        navigationItem.rightBarButtonItem = it
    }

    func sky(white: Bool) { clockIsWhite = white }

    /// At rest nothing blurs under the bars. Once the page moves, what goes under them does
    func scrolled(to y: CGFloat) {
        guard #available(iOS 26.0, *) else { return }
        let scroll = web.view.scrollView, rest = y < 4
        if scroll.topEdgeEffect.isHidden != rest { scroll.topEdgeEffect.isHidden = rest }
        let bottom = place.kind == "today" && rest
        if scroll.bottomEdgeEffect.isHidden != bottom { scroll.bottomEdgeEffect.isHidden = bottom }
    }

    // MARK: the buttons under a board

    private static let deckHeight: CGFloat = 52

    private func buildDeck() {
        let screen = UIHostingController(rootView: Deck(model: deck) { [web] i in web.tell("press", ["i": i]) })
        screen.view.backgroundColor = .clear
        screen.safeAreaRegions = []
        screen.sizingOptions = .intrinsicContentSize
        screen.view.translatesAutoresizingMaskIntoConstraints = false
        addChild(screen)
        view.addSubview(screen.view)
        screen.didMove(toParent: self)
        let low = screen.view.bottomAnchor.constraint(equalTo: view.bottomAnchor, constant: -26)
        NSLayoutConstraint.activate([
            low,
            screen.view.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor),
            screen.view.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor)
        ])
        lift = low
        deckScreen = screen
    }

    func buttons(_ row: [Key]) {
        if deck.row.isEmpty || row.isEmpty { deck.row = row; measure() } else { withAnimation(.smooth(duration: 0.32)) { deck.row = row } }
    }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        measure()
    }

    /// Tells the page how much of it the clock and the buttons cover
    private func measure() {
        let phone = view.safeAreaInsets.bottom - additionalSafeAreaInsets.bottom, gap = max(10, phone - 8)
        lift?.constant = -gap
        let more = deckScreen != nil && !deck.row.isEmpty ? gap + Page.deckHeight + 8 - phone : 0
        if abs(additionalSafeAreaInsets.bottom - more) > 0.5 { additionalSafeAreaInsets.bottom = more }
        guard web.screen === self, let clock = view.window?.safeAreaInsets.top ?? navigationController?.view.window?.safeAreaInsets.top else { return }
        web.clock(clock)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        measure()
    }

    // MARK: what the game says in passing

    func say(_ words: String) {
        if toast.superview == nil {
            toast.translatesAutoresizingMaskIntoConstraints = false
            view.addSubview(toast)
            NSLayoutConstraint.activate([
                toast.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 6),
                toast.centerXAnchor.constraint(equalTo: view.centerXAnchor),
                toast.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, constant: -40)
            ])
        }
        view.bringSubviewToFront(toast)
        toast.say(words)
    }
}

/// The name of a page in the bar, with the day under it for a daily
private final class Heading: UIStackView {
    private let name = UILabel(), sub = UILabel()

    init() {
        super.init(frame: .zero)
        axis = .vertical
        alignment = .center
        spacing = -1
        name.font = .systemFont(ofSize: 17, weight: .semibold)
        sub.font = .systemFont(ofSize: 12, weight: .medium)
        sub.alpha = 0.72
        [name, sub].forEach(addArrangedSubview)
        isAccessibilityElement = true
        accessibilityTraits = .header
    }

    @available(*, unavailable) required init(coder: NSCoder) { fatalError() }

    func set(_ title: String, _ line: String?) {
        name.text = title
        sub.text = line
        sub.isHidden = line == nil
        accessibilityLabel = [title, line].compactMap(\.self).joined(separator: ", ")
        sizeToFit()
    }
}

/// A few words in a drop of glass under the bar, such as “One away…”
private final class Toast: UIVisualEffectView {
    private let words = UILabel()

    init() {
        super.init(effect: nil)
        words.font = .systemFont(ofSize: 17, weight: .semibold)
        words.textAlignment = .center
        words.numberOfLines = 2
        words.translatesAutoresizingMaskIntoConstraints = false
        contentView.addSubview(words)
        NSLayoutConstraint.activate([
            words.topAnchor.constraint(equalTo: contentView.topAnchor, constant: 13),
            words.bottomAnchor.constraint(equalTo: contentView.bottomAnchor, constant: -13),
            words.leadingAnchor.constraint(equalTo: contentView.leadingAnchor, constant: 22),
            words.trailingAnchor.constraint(equalTo: contentView.trailingAnchor, constant: -22)
        ])
        isUserInteractionEnabled = false
        alpha = 0
        if #available(iOS 26.0, *) { cornerConfiguration = .capsule() } else { layer.cornerRadius = 23; clipsToBounds = true }
    }

    @available(*, unavailable) required init?(coder: NSCoder) { nil }

    func say(_ line: String) {
        if line.isEmpty {
            UIView.animate(withDuration: 0.25) { self.alpha = 0; self.transform = CGAffineTransform(translationX: 0, y: -14).scaledBy(x: 0.9, y: 0.9) }
            return
        }
        words.text = line
        layoutIfNeeded()
        transform = CGAffineTransform(translationX: 0, y: -22).scaledBy(x: 0.7, y: 0.7)
        UIView.animate(withDuration: 0.5, delay: 0, usingSpringWithDamping: 0.68, initialSpringVelocity: 0, options: .allowUserInteraction) {
            if #available(iOS 26.0, *) { self.effect = UIGlassEffect(style: .regular) } else { self.effect = UIBlurEffect(style: .systemThickMaterial) }
            self.alpha = 1
            self.transform = .identity
        }
        UIAccessibility.post(notification: .announcement, argument: line)
    }
}
