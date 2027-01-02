import UIKit

/// What a hand feels: [when in milliseconds, how hard], from src/iphone.js
enum Buzz {
    private static let light = UIImpactFeedbackGenerator(style: .light), medium = UIImpactFeedbackGenerator(style: .medium), heavy = UIImpactFeedbackGenerator(style: .heavy)
    private static let note = UINotificationFeedbackGenerator()
    private static var playing: Task<Void, Never>?

    static func play(_ beats: [(at: Double, how: String)]) {
        playing?.cancel()
        playing = Task {
            var now = 0.0
            for beat in beats {
                if beat.at > now { try? await Task.sleep(for: .milliseconds(beat.at - now)); now = beat.at }
                if Task.isCancelled { return }
                switch beat.how {
                case "error": note.notificationOccurred(.error)
                case "heavy": heavy.impactOccurred()
                case "medium": medium.impactOccurred()
                default: light.impactOccurred()
                }
            }
        }
    }
}
