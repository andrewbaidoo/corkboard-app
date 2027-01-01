import SwiftUI

@Observable final class DeckModel { var row: [Key] = [] }

/// The buttons under a board, or at the foot of a card, each a drop of glass. The one that matters fills in when it's ready to be pressed.
struct Deck: View {
    let model: DeckModel
    let press: (Int) -> Void
    @Namespace private var glass

    var body: some View {
        together
            .font(.system(size: 17, weight: .semibold))
            .padding(.horizontal, 18)
            .frame(maxWidth: 560)
            .frame(maxWidth: .infinity)
    }

    @ViewBuilder private var together: some View {
        if #available(iOS 26.0, *) { GlassEffectContainer(spacing: 9) { buttons } } else { buttons }
    }

    private var buttons: some View {
        HStack(spacing: 9) {
            ForEach(Array(model.row.enumerated()), id: \.element.id) { i, key in
                Button { press(i) } label: { Face(key: key) }
                    .buttonStyle(Drop(key: key, space: glass))
                    .disabled(!key.on)
                    .accessibilityLabel(key.label)
            }
        }
    }
}

private struct Face: View {
    let key: Key
    /// The plain ones are a picture, so that there's room for the words that matter
    private var symbol: String? {
        switch key.id {
        case "shuffle": "shuffle"
        case "unpick": "arrow.uturn.backward"
        case "again", "again-close": "arrow.counterclockwise"
        case "leaderboard": "trophy"
        case "daily": "calendar"
        default: nil
        }
    }

    var body: some View {
        if key.busy {
            ProgressView().tint(Color(uiColor: .systemBackground))
        } else if let symbol, !key.go {
            Image(systemName: symbol).font(.system(size: 18, weight: .semibold))
        } else if key.id == "copy" {
            Label(key.label, systemImage: "square.and.arrow.up").labelStyle(.titleAndIcon)
        } else {
            Text(key.label).lineLimit(1).minimumScaleFactor(0.8)
        }
    }
}

private struct Drop: ButtonStyle {
    let key: Key
    let space: Namespace.ID
    private var picture: Bool { !key.go && ["shuffle", "unpick", "again", "again-close", "leaderboard", "daily"].contains(key.id) }
    private var full: Bool { key.go && (key.on || key.busy) }

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .foregroundStyle(full ? Color(uiColor: .systemBackground) : Color.primary.opacity(key.on ? 1 : 0.4))
            .padding(.horizontal, picture ? 0 : 20)
            .frame(maxWidth: key.go ? .infinity : nil)
            .frame(width: picture ? 52 : nil, height: 52)
            .contentShape(.capsule)
            .modifier(Glass(full: full, id: key.go ? "go" : key.id, space: space))
            .opacity(configuration.isPressed ? 0.85 : 1)
    }
}

/// Liquid Glass where the phone has it, and its older material where it doesn't
private struct Glass: ViewModifier {
    let full: Bool
    let id: String
    let space: Namespace.ID

    func body(content: Content) -> some View {
        if #available(iOS 26.0, *) {
            content.glassEffect(full ? .regular.tint(.primary).interactive() : .regular.interactive(), in: .capsule).glassEffectID(id, in: space)
        } else {
            content.background(full ? AnyShapeStyle(.primary) : AnyShapeStyle(.regularMaterial), in: .capsule)
        }
    }
}
