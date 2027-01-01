import UIKit

/// What's there while the first page gets ready: its four cards, where it's about to put them (.block in src/iphone.css). The phone's own
/// opening screen (LaunchScreen.storyboard) shows the same
final class Cover: UIView {
    private let cards = Game.allCases.map { game in
        let card = UIView()
        card.backgroundColor = game.ink
        return card
    }

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = Game.hoodwink.ink
        isAccessibilityElement = true
        accessibilityIdentifier = "opening"
        accessibilityLabel = "Corkboard"
        cards.forEach(addSubview)
    }

    @available(*, unavailable) required init?(coder: NSCoder) { nil }

    override func didMoveToWindow() {
        super.didMoveToWindow()
        setNeedsLayout()
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        let covered = window?.safeAreaInsets ?? .zero, clock = covered.top, low = covered.bottom + 49, round: CGFloat = 34, wide = bounds.width >= 700
        let high = wide ? (bounds.height - clock - low) / 2 : (bounds.height - clock - low - 6) / 4
        for (n, card) in cards.enumerated() {
            let row = wide ? n / 2 : n, top = row == 0 ? 0 : clock + high * CGFloat(row)
            card.frame = CGRect(x: wide && n % 2 == 1 ? bounds.midX : 0, y: top, width: wide ? bounds.width / 2 : bounds.width, height: bounds.height - top)
            card.layer.cornerRadius = row == 0 ? 0 : round
            card.layer.maskedCorners = wide ? (n == 2 ? .layerMaxXMinYCorner : .layerMinXMinYCorner) : [.layerMinXMinYCorner, .layerMaxXMinYCorner]
        }
    }
}
