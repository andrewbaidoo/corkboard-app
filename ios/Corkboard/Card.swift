import SwiftUI
import UIKit

/// A card over a game: the rules, the list of puzzles, or how it went. The phone draws the glass, the way to close it and its buttons. What's
/// written on it is the site's own (src/card.html), and a press on that is a press on the page under it.
final class Card: UIViewController, UIAdaptivePresentationControllerDelegate {
    let inside = Web("app/card.html")
    private weak var page: Web?              // whose card it is
    private let deck = DeckModel()
    private var tall: CGFloat = 400          // what's written on it
    private var foot: CGFloat = 0            // the buttons under that
    private lazy var buttons = UIHostingController(rootView: Deck(model: deck) { [weak self] i in self?.page?.tell("cardPress", ["i": i]) })
    private var showing = false

    override func viewDidLoad() {
        super.viewDidLoad()
        inside.view.frame = view.bounds
        inside.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(inside.view)
        setContentScrollView(inside.view.scrollView)

        addChild(buttons)
        buttons.view.backgroundColor = .clear
        buttons.safeAreaRegions = []
        buttons.sizingOptions = .intrinsicContentSize
        buttons.didMove(toParent: self)

        var c: UIButton.Configuration
        if #available(iOS 26.0, *) { c = .glass() } else { c = .gray(); c.cornerStyle = .capsule }
        c.image = UIImage(systemName: "xmark", withConfiguration: UIImage.SymbolConfiguration(pointSize: 16, weight: .semibold))
        let close = UIButton(configuration: c, primaryAction: UIAction { [weak self] _ in self?.shut(); self?.gone() })
        close.accessibilityLabel = "Close"

        for v in [buttons.view!, close] {
            v.translatesAutoresizingMaskIntoConstraints = false
            view.addSubview(v)
        }
        NSLayoutConstraint.activate([
            buttons.view.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor, constant: 2),
            buttons.view.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -2),
            buttons.view.bottomAnchor.constraint(equalTo: view.bottomAnchor, constant: -22),
            close.topAnchor.constraint(equalTo: view.topAnchor, constant: 18),
            close.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -18),
            close.widthAnchor.constraint(equalToConstant: 44),
            close.heightAnchor.constraint(equalToConstant: 44)
        ])
    }

    /// Fills the card, and brings it up if it isn't there yet
    func show(_ x: [String: Any], of page: Web, over screen: UIViewController) async {
        self.page = page
        let row = (try? Web.read(["row": x["row"] ?? []], as: Row.self).row) ?? []
        loadViewIfNeeded()
        view.backgroundColor = ground(x)
        if showing { withAnimation(.smooth(duration: 0.3)) { deck.row = row } } else { deck.row = row }
        foot = row.isEmpty ? 0 : 66
        additionalSafeAreaInsets.bottom = foot
        if let h = try? await inside.ask("show", x.filter { $0.key != "row" && $0.key != "what" }) as? Double { tall = h }
        guard !showing, screen.viewIfLoaded?.window != nil else { resize(); return }
        showing = true
        modalPresentationStyle = .pageSheet
        presentationController?.delegate = self
        if let sheet = sheetPresentationController {
            sheet.detents = [.custom(identifier: .init("fits")) { [weak self] context in min((self?.tall ?? 400) + (self?.foot ?? 0), context.maximumDetentValue) }]
            sheet.prefersGrabberVisible = true
        }
        screen.present(self, animated: true)
    }

    private struct Row: Decodable { let row: [Key] }

    /// In the light a solved group is black, and under clear glass that's a murky grey to read your result from. So that card has milk in it,
    /// with a drop of the game's colour
    private func ground(_ x: [String: Any]) -> UIColor {
        guard #available(iOS 26.0, *) else { return .systemBackground }
        guard x["kind"] as? String == "result" else { return .clear }
        let name = x["game"] as? String ?? "", game = Game(rawValue: name == "red-herring" ? "hoodwink" : name)
        let milk = UIColor((game?.colour ?? .white).mix(with: .white, by: 0.72)).withAlphaComponent(0.62)
        return UIColor { $0.userInterfaceStyle == .dark ? .clear : milk }
    }

    func grew(to h: CGFloat) {
        guard abs(h - tall) > 1 else { return }
        tall = h
        resize()
    }

    private func resize() {
        guard let sheet = sheetPresentationController else { return }
        sheet.animateChanges { sheet.invalidateDetents() }
    }

    /// A press on something written on the card
    func link(_ k: Int) { page?.tell("cardLink", ["k": k]) }

    @discardableResult
    func shut() -> Bool {
        guard showing else { return false }
        showing = false
        dismiss(animated: true)
        return true
    }

    private func gone() {
        showing = false
        page?.tell("cardGone")
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) { gone() }
}
