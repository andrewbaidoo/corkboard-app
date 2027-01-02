import UIKit

/// What's there while the first page gets ready: its four cards, where it's about to put them (.block in src/iphone.css). The phone's own
/// opening screen (LaunchScreen.storyboard) shows the same
final class Cover: UIView {
    /// What the bars cover: on an iPad the tabs are at the top, and a phone that folds has them at the side
    var room: Room? { didSet { if room != oldValue { setNeedsLayout() } } }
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
        let covered = window?.safeAreaInsets ?? .zero, high = bounds.height, low = room.flatMap { $0.right > 0 ? $0.low : nil } ?? covered.bottom + 49
        for (n, card) in cards.enumerated() {
            card.layer.cornerRadius = n == 0 ? 0 : 34
            card.layer.maskedCorners = [.layerMinXMinYCorner, .layerMaxXMinYCorner]
            if bounds.width >= 700 {
                let top = room?.top ?? covered.top, under = top + (high - top - covered.bottom) * 0.44, wide = bounds.width / 3
                card.frame = n == 0 ? bounds : CGRect(x: wide * CGFloat(n - 1), y: under, width: wide, height: high - under)
            } else {
                let row = (high - covered.top - low - 6) / 4, y = n == 0 ? 0 : covered.top + row * CGFloat(n)
                card.frame = CGRect(x: 0, y: y, width: bounds.width, height: high - y)
            }
        }
    }
}
