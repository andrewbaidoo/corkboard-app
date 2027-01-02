import SwiftUI
import UIKit

/// In the dark the words on the tabs are white, and the glass lets a lot through. So what passes under the tabs gets darker there
final class Shade: UIView {
    fileprivate static let above: CGFloat = 30   // how far over the tabs it starts
    fileprivate static let steps: [(at: CGFloat, dark: CGFloat)] = [(0, 0), (0.14, 0.05), (0.28, 0.21), (0.42, 0.46), (0.56, 0.66), (1, 0.74)]

    override class var layerClass: AnyClass { CAGradientLayer.self }

    /// At the bottom of a screen with the tabs over it
    static func put(on view: UIView) {
        guard #available(iOS 26.0, *) else { return }   // the tabs had a ground of their own before the glass
        let it = Shade()
        it.isUserInteractionEnabled = false
        it.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(it)
        NSLayoutConstraint.activate([
            it.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -above), it.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            it.leadingAnchor.constraint(equalTo: view.leadingAnchor), it.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])
        it.registerForTraitChanges([UITraitUserInterfaceStyle.self]) { (it: Shade, _: UITraitCollection) in it.setNeedsLayout() }
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        guard let g = layer as? CAGradientLayer else { return }
        let tabs = (superview?.safeAreaInsets.bottom ?? 0) - (window?.safeAreaInsets.bottom ?? 0) > 20   // on an iPad they're at the top
        g.locations = Shade.steps.map { NSNumber(value: $0.at) }
        g.colors = Shade.steps.map { UIColor.black.withAlphaComponent($0.dark).cgColor }
        g.opacity = tabs && traitCollection.userInterfaceStyle == .dark ? 1 : 0
    }
}

extension View {
    /// The same for the app's own screens
    func shade() -> some View { modifier(ShadeUnderTabs()) }
}

private struct ShadeUnderTabs: ViewModifier {
    @Environment(\.colorScheme) private var scheme
    @Environment(\.horizontalSizeClass) private var size

    private var on: Bool {
        guard #available(iOS 26.0, *) else { return false }
        return scheme == .dark && size != .regular
    }

    func body(content: Content) -> some View {
        content.overlay {
            if on {
                GeometryReader { space in
                    LinearGradient(stops: Shade.steps.map { .init(color: .black.opacity($0.dark), location: $0.at) }, startPoint: .top, endPoint: .bottom)
                        .frame(height: space.safeAreaInsets.bottom + Shade.above)
                        .offset(y: space.size.height - Shade.above)
                }
                .allowsHitTesting(false)
            }
        }
    }
}
