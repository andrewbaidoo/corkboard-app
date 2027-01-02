import SwiftUI

/// Days as the site writes them: 2027-01-01
enum Day {
    private static let calendar = Calendar(identifier: .gregorian)
    private static let form: DateFormatter = {
        let f = DateFormatter()
        f.calendar = calendar
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    static var today: String { form.string(from: .now) }
    static func shift(_ day: String, _ n: Int) -> String { form.date(from: day).flatMap { calendar.date(byAdding: .day, value: n, to: $0) }.map(form.string(from:)) ?? day }
    static func number(_ day: String, since first: String) -> Int {
        guard let a = form.date(from: first), let b = form.date(from: day) else { return 1 }
        return (calendar.dateComponents([.day], from: a, to: b).day ?? 0) + 1
    }
    static func pretty(_ day: String) -> String { form.date(from: day)?.formatted(.dateTime.weekday(.wide).day().month(.wide)) ?? day }
}

/// Who has done how well, as the database says
struct Standing: Decodable {
    struct Row: Decodable, Identifiable {
        let place: Int
        let name: String
        var mistakes: Int?, solved: Int?, perfect: Int?
        var id: String { "\(place) \(name)" }
    }
    struct Mine: Decodable { let place: Int; var mistakes: Int?, solved: Int?, perfect: Int? }
    let top: [Row]
    var me: Mine?
    var players: Int?, solved: Int?
    let mine: String
    let guest: Bool, signed: Bool
}

@Observable final class Standings {
    enum Span: String, CaseIterable, Identifiable { case day, week, all; var id: String { rawValue } }
    struct Start: Decodable { let id: String; let first: String }
    private struct Starts: Decodable { let games: [Start] }

    var game: Game
    var span = Span.day
    var day: String
    private(set) var firsts: [Game: String] = [:]
    private(set) var now: (list: Standing, of: Span, day: String, game: Game)?
    private(set) var trouble: String?
    private(set) var key = ""                // what's on the screen, or what couldn't be had
    private let web: Web

    init(_ web: Web, _ game: Game?, _ day: String?) {
        self.web = web
        self.game = game ?? .hoodwink
        self.day = day.flatMap { $0.isEmpty ? nil : $0 } ?? Day.today
    }

    var wanted: String { "\(game.rawValue) \(span.rawValue) \(day)" }
    var live: [Game] { firsts.isEmpty ? Game.allCases : Game.allCases.filter { firsts[$0] != nil } }
    var first: String { firsts[game] ?? "2026-12-17" }
    var isToday: Bool { day == Day.today }

    func load() async {
        if firsts.isEmpty, let x = try? await web.ask("games", as: Starts.self) { firsts = Dictionary(uniqueKeysWithValues: x.games.compactMap { g in Game(rawValue: g.id).map { ($0, g.first) } }) }
        if day < first { day = first }
        let asked = wanted, span = self.span, day = self.day, game = self.game
        do {
            let x = try await web.ask("board", ["game": game.rawValue, "day": day, "span": span.rawValue], as: Standing.self)
            if asked == wanted { withAnimation(.smooth(duration: 0.3)) { now = (x, span, day, game); trouble = nil; key = asked } }
        } catch {
            if asked == wanted, !(error is CancellationError) { withAnimation(.smooth(duration: 0.3)) { now = nil; trouble = error.localizedDescription; key = asked } }
        }
    }
}

struct LeaderboardScreen: View {
    @State var standings: Standings
    let play: (Game) -> Void
    let signIn: () -> Void
    @State private var under = false
    @Environment(\.colorScheme) private var look

    private var ground: Color { look == .dark ? .black : standings.game.colour }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                Text("Leaderboard").font(.brand(64)).foregroundStyle(look == .dark ? standings.game.colour : .black).padding(.horizontal, 20).padding(.top, -6).accessibilityAddTraits(.isHeader)
                chips.padding(.top, 10)
                Picker("When", selection: $standings.span) {
                    Text("Day").tag(Standings.Span.day)
                    Text("Week").tag(Standings.Span.week)
                    Text("All time").tag(Standings.Span.all)
                }
                .pickerStyle(.segmented)
                .controlSize(.large)
                .padding(.horizontal, 20)
                .padding(.top, 16)
                if standings.span != .all { steps.padding(.top, 18) }
                list.padding(.top, standings.span == .all ? 22 : 10).opacity(standings.key == standings.wanted || standings.key.isEmpty ? 1 : 0.35)
                Text("The day goes to whoever made the fewest mistakes, and ties share a place. A week runs Monday to Sunday and counts how many dailies you solved, then your mistakes. All time counts perfect solves first. A daily only counts on the day it comes out.")
                    .font(.footnote).foregroundStyle(.secondary).padding(.horizontal, 24).padding(.top, 26)
            }
            .padding(.bottom, 28)
            .frame(maxWidth: 700)
            .frame(maxWidth: .infinity)
        }
        .background(ground.ignoresSafeArea())
        .shade()
        .animation(.smooth(duration: 0.35), value: standings.game)
        .refreshable { await standings.load() }
        .task(id: standings.wanted) { await standings.load() }
        .onScrollGeometryChange(for: Bool.self) { $0.contentOffset.y + $0.contentInsets.top > 58 } action: { _, now in withAnimation(.easeOut(duration: 0.2)) { under = now } }
        .toolbar { ToolbarItem(placement: .principal) { Text("Leaderboard").font(.headline).opacity(under ? 1 : 0) } }
        .navigationBarTitleDisplayMode(.inline)
    }

    private var chips: some View {
        ScrollView(.horizontal) {
            Glasses(spacing: 8) {
                HStack(spacing: 8) {
                    ForEach(standings.live) { game in
                        Button(game.name) { standings.game = game }
                            .buttonStyle(Chip(on: game == standings.game))
                            .accessibilityAddTraits(game == standings.game ? .isSelected : [])
                    }
                }
                .padding(.horizontal, 20)
            }
        }
        .scrollIndicators(.hidden)
        .scrollClipDisabled()
    }

    private var steps: some View {
        HStack {
            Text(standings.span == .week ? week : standings.isToday ? "Today" : Day.pretty(standings.day)).font(.brand(32, like: .title)).accessibilityAddTraits(.isHeader)
            Spacer()
            Glasses(spacing: 8) {
                HStack(spacing: 8) {
                    let n = standings.span == .week ? 7 : 1
                    step("chevron.left", n == 7 ? "Week before" : "Day before", -n, on: standings.day > standings.first)
                    step("chevron.right", n == 7 ? "Week after" : "Day after", n, on: !standings.isToday)
                }
            }
        }
        .padding(.leading, 24).padding(.trailing, 20)
    }

    private var week: String {
        let today = Day.today
        var monday = standings.day
        while Calendar(identifier: .gregorian).component(.weekday, from: (try? Date(monday + "T12:00:00Z", strategy: .iso8601)) ?? .now) != 2 { monday = Day.shift(monday, -1) }
        return monday <= today && today < Day.shift(monday, 7) ? "This week" : "Week of " + Day.pretty(monday).split(separator: " ").dropFirst().joined(separator: " ")
    }

    private func step(_ symbol: String, _ label: String, _ n: Int, on: Bool) -> some View {
        Button(label, systemImage: symbol) { standings.day = min(Day.today, max(standings.first, Day.shift(standings.day, n))) }
        .labelStyle(.iconOnly)
        .buttonStyle(Chip(on: false, round: true))
        .disabled(!on)
    }

    @ViewBuilder private var list: some View {
        if let (now, span, day, game) = standings.now {
            let number = Day.number(day, since: standings.firsts[game] ?? standings.first)
            VStack(alignment: .leading, spacing: 12) {
                if let line = mine(now, span) { Text(line).font(.headline).padding(.horizontal, 24) }
                if now.top.isEmpty {
                    VStack(alignment: .leading, spacing: 14) {
                        Text(nobody(span, number))
                        if day == Day.today, span == .day { Button("Play today’s \(game.puzzle)") { play(game) }.buttonStyle(Chip(on: true)) }
                    }
                    .padding(.horizontal, 24)
                } else {
                    VStack(spacing: 0) {
                        ForEach(now.top) { row in
                            Line(row: row, score: score(row, span), me: !now.mine.isEmpty && row.name == now.mine)
                            if row.id != now.top.last?.id { Divider().padding(.leading, 62) }
                        }
                    }
                    .background(Color.tile, in: .rect(cornerRadius: 28, style: .continuous))
                    .clipShape(.rect(cornerRadius: 28, style: .continuous))
                    .padding(.horizontal, 14)
                }
                if span == .day, let n = now.players, n > 0 {
                    Text(n == 1 ? "1 person has finished No. \(number)\((now.solved ?? 0) > 0 ? " and solved it" : "")." : "\(n) people have finished No. \(number), and \(now.solved ?? 0) solved it.")
                        .font(.subheadline).foregroundStyle(.secondary).padding(.horizontal, 24)
                }
                if span == .day, !now.signed {
                    Button(now.guest ? "Guest results aren’t listed. Sign in to put your name here." : "Sign in to put your name here.") { signIn() }
                        .font(.subheadline.weight(.semibold)).multilineTextAlignment(.leading).padding(.horizontal, 24)
                }
            }
            .transition(.opacity)
        } else if let trouble = standings.trouble {
            VStack(alignment: .leading, spacing: 14) {
                Text(trouble)
                Button("Try again") { Task { await standings.load() } }.buttonStyle(Chip(on: true))
            }
            .padding(.horizontal, 24)
        } else {
            ProgressView().frame(maxWidth: .infinity).padding(.vertical, 60)
        }
    }

    private func nobody(_ span: Standings.Span, _ number: Int) -> String {
        switch span {
        case .day: "No one has solved No. \(number) yet."
        case .week: week == "This week" ? "No one has solved a daily this week yet." : "No one solved a daily that week."
        case .all: "No solves yet."
        }
    }

    private func slips(_ n: Int?) -> String { (n ?? 0) == 0 ? "no mistakes" : n == 1 ? "1 mistake" : "\(n ?? 0) mistakes" }
    private func nth(_ n: Int) -> String {
        let f = NumberFormatter()
        f.locale = Locale(identifier: "en_GB")
        f.numberStyle = .ordinal
        return f.string(from: n as NSNumber) ?? "\(n)"
    }

    private func score(_ row: Standing.Row, _ span: Standings.Span) -> String {
        switch span {
        case .day: (row.mistakes ?? 0) == 0 ? "Perfect" : slips(row.mistakes)
        case .week: "\(row.solved ?? 0) solved, \(slips(row.mistakes))"
        case .all: "\(row.solved ?? 0) solved, \(row.perfect ?? 0) perfect"
        }
    }

    private func mine(_ now: Standing, _ span: Standings.Span) -> String? {
        guard let me = now.me else { return nil }
        switch span {
        case .day: return "You placed \(nth(me.place))" + ((me.mistakes ?? 0) == 0 ? ", without a mistake." : " with \(slips(me.mistakes)).")
        case .week: return "You’re \(nth(me.place)) \(week == "This week" ? "this week" : "that week"), with \(me.solved ?? 0) solved and \(slips(me.mistakes))."
        case .all: return "You’re \(nth(me.place)) of \(now.players ?? me.place)."
        }
    }
}

private struct Line: View {
    let row: Standing.Row
    let score: String
    let me: Bool

    var body: some View {
        HStack(spacing: 14) {
            Text("\(row.place)").font(.brand(27, like: .title2)).frame(minWidth: 28, alignment: .leading)
            Text(row.name).font(.body.weight(.semibold)).lineLimit(1)
            Spacer(minLength: 8)
            Text(score).font(.subheadline).opacity(0.75).lineLimit(1)
        }
        .padding(.horizontal, 20)
        .frame(minHeight: 54)
        .foregroundStyle(me ? Color(uiColor: .systemBackground) : .primary)
        .background(me ? Color.primary : .clear)
        .accessibilityElement(children: .combine)
    }
}

extension Color {
    /// What lists and boxes lie on, over a game's colour or on black
    static let tile = Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? UIColor(white: 1, alpha: 0.13) : .white })
}

/// Several drops of glass that flow into each other when they're close
struct Glasses<Content: View>: View {
    let spacing: CGFloat
    @ViewBuilder let content: Content

    var body: some View {
        if #available(iOS 26.0, *) { GlassEffectContainer(spacing: spacing) { content } } else { content }
    }
}

/// A small button of glass, filled in when it's the one that's on
struct Chip: ButtonStyle {
    let on: Bool
    var round = false
    @Environment(\.isEnabled) private var enabled

    func makeBody(configuration: Configuration) -> some View {
        let face = configuration.label
            .font(.system(size: 16, weight: .semibold))
            .foregroundStyle(on ? Color(uiColor: .systemBackground) : Color.primary.opacity(enabled ? 1 : 0.35))
            .padding(.horizontal, round ? 0 : 18)
            .frame(width: round ? 44 : nil, height: 44)
            .contentShape(.capsule)
        if #available(iOS 26.0, *) {
            face.glassEffect(on ? .regular.tint(.primary).interactive() : .regular.interactive(enabled), in: .capsule)
        } else {
            face.background(on ? AnyShapeStyle(.primary) : AnyShapeStyle(.regularMaterial), in: .capsule).opacity(configuration.isPressed ? 0.7 : 1)
        }
    }
}
