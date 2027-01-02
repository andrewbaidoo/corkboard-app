import SwiftUI
import UIKit

/// The four games: their colours, and what each calls one of its puzzles
enum Game: String, CaseIterable, Identifiable {
    case hoodwink, knot
    case needle = "thread-the-needle"
    case stitch = "running-stitch"

    var id: String { rawValue }
    var name: String {
        switch self {
        case .hoodwink: "Hoodwink"
        case .knot: "Knot"
        case .needle: "Thread the Needle"
        case .stitch: "Running Stitch"
        }
    }
    var puzzle: String {
        switch self {
        case .hoodwink: "case"
        case .knot: "knot"
        case .needle: "thread"
        case .stitch: "puzzle"
        }
    }
    var colour: Color { Color(uiColor: ink) }
    var ink: UIColor {
        switch self {
        case .hoodwink: UIColor(red: 1, green: 200 / 255, blue: 0, alpha: 1)
        case .knot: UIColor(red: 1, green: 92 / 255, blue: 53 / 255, alpha: 1)
        case .needle: UIColor(red: 127 / 255, green: 176 / 255, blue: 1, alpha: 1)
        case .stitch: UIColor(red: 1, green: 176 / 255, blue: 208 / 255, alpha: 1)
        }
    }
}

extension Font {
    /// Special Gothic Condensed, for titles, names and numbers. It grows with the text size set on the phone
    static func brand(_ size: CGFloat, like style: TextStyle = .largeTitle) -> Font { .custom("SpecialGothicCondensedOne-Regular", size: size, relativeTo: style) }
}

/// Light, dark, or whatever the phone is. Every screen and every page follows it, as they do the phone
enum Look: String, CaseIterable, Identifiable {
    case auto, light, dark

    var id: String { rawValue }
    var name: String { self == .auto ? "Automatic" : rawValue.capitalized }
    var style: UIUserInterfaceStyle { self == .auto ? .unspecified : self == .light ? .light : .dark }

    static var now: Look {
        get { Look(rawValue: UserDefaults.standard.string(forKey: "look") ?? "") ?? .auto }
        set {
            UserDefaults.standard.set(newValue.rawValue, forKey: "look")
            for case let scene as UIWindowScene in UIApplication.shared.connectedScenes {
                for window in scene.windows {
                    UIView.transition(with: window, duration: 0.3, options: [.transitionCrossDissolve, .allowUserInteraction]) { window.overrideUserInterfaceStyle = newValue.style }
                }
            }
        }
    }
}
