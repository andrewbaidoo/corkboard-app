import SwiftUI

/// Who you are and how you've done, as the page knows it
@Observable final class Account {
    struct Who: Decodable, Equatable { var ready = false, user = false, guest = false, email = "", name = "", owner = false }
    struct Stat: Decodable { let played: Int, solved: Int, by_mistakes: [Int], lost: Int, streak: Int, best: Int }
    private struct Prefs: Decodable { let sound: Bool, buzz: Bool }
    private struct Sent: Decodable { let kept: Bool }

    var who: Who? { didSet { if who?.user != true || who?.guest == true { stats = nil } } }
    private(set) var stats: [Game: Stat]?
    private(set) var statsTrouble: String?
    private(set) var busy = false
    /// Where the code went, and whether a guest's results come along
    var sent: (email: String, kept: Bool)?
    var said: (words: String, bad: Bool)?
    var trouble: String?
    private(set) var sound = true
    private(set) var vibration = true
    private let web: Web

    init(_ web: Web) { self.web = web }

    var signedIn: Bool { who.map { $0.user && !$0.guest } ?? false }

    func load() async {
        if let p = try? await web.ask("prefs", as: Prefs.self) { sound = p.sound; vibration = p.buzz }
        do {
            who = try await web.ask("who", as: Who.self)
            if said?.bad == true { said = nil }
        } catch { if who == nil { said = (error.localizedDescription, true) } }
        if signedIn { await loadStats() }
    }

    func loadStats() async {
        do {
            let x = try await web.ask("stats", as: [String: Stat].self)
            stats = Dictionary(uniqueKeysWithValues: x.compactMap { k, v in Game(rawValue: k).map { ($0, v) } })
            statsTrouble = nil
        } catch { if stats == nil { statsTrouble = error.localizedDescription } }
    }

    private func try_(_ work: () async throws -> Void) async {
        guard !busy else { return }
        busy = true
        trouble = nil
        do { try await work() } catch { trouble = error.localizedDescription }
        busy = false
    }

    func send(to email: String) async {
        await try_ {
            let x = try await web.ask("code", ["email": email], as: Sent.self)
            said = nil
            sent = (email, x.kept)
        }
    }

    func enter(_ code: String) async {
        guard let to = sent else { return }
        await try_ {
            who = try await web.ask("enter", ["email": to.email, "code": code, "kept": to.kept], as: Who.self)
            sent = nil
            said = (to.kept ? "You’re signed in, and your guest results came with you." : "You’re signed in.", false)
        }
        if signedIn { await loadStats() }
    }

    func save(name: String) async {
        await try_ {
            who = try await web.ask("name", ["name": name], as: Who.self)
            said = ("Name saved.", false)
        }
    }

    func signOut() async {
        await try_ {
            who = try await web.ask("out", as: Who.self)
            said = ("Signed out. Your progress on this iPhone is still here.", false)
        }
    }

    func remove() async {
        let guest = who?.guest == true
        await try_ {
            who = try await web.ask("remove", as: Who.self)
            said = (guest ? "Your guest data is deleted." : "Your account is deleted.", false)
        }
    }

    /// Everything kept about you, as a file
    func data() async -> URL? {
        var file: URL?
        await try_ {
            let text = try await web.ask("mine") as? String ?? "{}", to = FileManager.default.temporaryDirectory.appendingPathComponent("corkboard-my-data.json")
            try text.write(to: to, atomically: true, encoding: .utf8)
            file = to
        }
        return file
    }

    func set(sound: Bool? = nil, vibration: Bool? = nil) {
        if let sound { self.sound = sound; web.tell("prefs", ["sound": sound]) }
        if let vibration { self.vibration = vibration; web.tell("prefs", ["buzz": vibration]) }
    }
}

struct AccountScreen: View {
    @Bindable var me: Account
    let privacy: () -> Void
    let send: (URL) -> Void
    @State private var email = ""
    @State private var code = ""
    @State private var name = ""
    @State private var look = Look.now
    @State private var sure = false
    @State private var under = false
    @FocusState private var typing: Field?
    private enum Field { case email, code, name }

    var body: some View {
        List {
            Section {
                VStack(alignment: .leading, spacing: 14) {
                    Text("Account").font(.brand(64)).accessibilityAddTraits(.isHeader)
                    if let said = me.said {
                        Text(said.words).font(.headline).foregroundStyle(.black).padding(.horizontal, 18).padding(.vertical, 13)
                            .background(said.bad ? Game.knot.colour : Game.needle.colour, in: .rect(cornerRadius: 22, style: .continuous))
                    }
                }
                .padding(.top, -5)
                .listRowBackground(Color.clear)
                .listRowInsets(EdgeInsets(top: 0, leading: 4, bottom: 0, trailing: 4))
                .listRowSeparator(.hidden)
            }
            if let who = me.who {
                if me.sent != nil { codeSection } else if me.signedIn { signedIn(who) } else { signIn(guest: who.guest) }
            } else if me.said?.bad == true {
                Section { Button("Try again") { Task { await me.load() } } }
            } else {
                Section { ProgressView().frame(maxWidth: .infinity).listRowBackground(Color.clear) }
            }
            if me.signedIn { stats }
            settings
            if me.who?.user == true { data }
            about
        }
        .listSectionSpacing(26)
        .contentMargins(.top, 0, for: .scrollContent)
        .scrollDismissesKeyboard(.interactively)
        .shade()
        .onScrollGeometryChange(for: Bool.self) { $0.contentOffset.y + $0.contentInsets.top > 64 } action: { _, now in withAnimation(.easeOut(duration: 0.2)) { under = now } }
        .toolbar { ToolbarItem(placement: .principal) { Text("Account").font(.headline).opacity(under ? 1 : 0) } }
        .navigationBarTitleDisplayMode(.inline)
        .task { await me.load() }
        .refreshable { await me.load() }
        .onChange(of: me.who?.name, initial: true) { _, now in name = now ?? "" }
        .animation(.smooth(duration: 0.3), value: me.who)
        .animation(.smooth(duration: 0.3), value: me.sent?.email)
    }

    // MARK: signing in

    private func signIn(guest: Bool) -> some View {
        Section {
            VStack(alignment: .leading, spacing: 8) {
                Text(guest ? "You’re playing as a guest" : "Sign in").font(.brand(30, like: .title2))
                Text(guest ? "Your daily results are only saved on this iPhone, and they don’t go on the leaderboard. Add your email and they’ll move to your account, so you can play on any device and see your name on the leaderboard."
                     : "Sign in to keep your progress on all your devices and get your name on the leaderboards. We’ll email you a code, so there’s no password to remember.")
                    .foregroundStyle(.secondary)
            }
            .padding(.vertical, 6)
            TextField("you@example.com", text: $email)
                .keyboardType(.emailAddress).textContentType(.emailAddress).textInputAutocapitalization(.never).autocorrectionDisabled()
                .submitLabel(.send).focused($typing, equals: .email).onSubmit { ask() }
                .accessibilityLabel("Email")
            go(guest ? "Add my email" : "Email me a code", on: email.contains("@")) { ask() }
        } footer: {
            VStack(alignment: .leading, spacing: 8) {
                trouble
                if !guest { Text("You don’t need an account to play. Without one, you play the dailies as a guest and your progress stays on this iPhone.") }
            }
        }
    }

    private func ask() {
        let to = email.trimmingCharacters(in: .whitespaces)
        guard to.contains("@") else { return }
        typing = nil
        Task { await me.send(to: to); if me.sent != nil { code = ""; typing = .code } }
    }

    private var codeSection: some View {
        Section {
            VStack(alignment: .leading, spacing: 8) {
                Text("Check your email").font(.brand(30, like: .title2))
                Text("We sent a code to **\(me.sent?.email ?? "")**.\(me.sent?.kept == true ? " Type it here and your guest results come with you." : "")").foregroundStyle(.secondary)
            }
            .padding(.vertical, 6)
            TextField("12345678", text: $code)
                .keyboardType(.numberPad).textContentType(.oneTimeCode).font(.system(size: 26, weight: .semibold, design: .monospaced)).focused($typing, equals: .code)
                .accessibilityLabel("Code")
            go(me.sent?.kept == true ? "Confirm" : "Sign in", on: code.filter(\.isNumber).count >= 6) { Task { await me.enter(code) } }
            Button("Use a different email") { me.sent = nil; me.trouble = nil }
        } footer: {
            VStack(alignment: .leading, spacing: 8) {
                trouble
                Text("It can take a minute to arrive, so check your spam folder too.")
            }
        }
    }

    @ViewBuilder private var trouble: some View {
        if let words = me.trouble { Text(words).font(.subheadline.weight(.semibold)).foregroundStyle(.red) }
    }

    /// The button that matters in a section
    private func go(_ label: String, on: Bool, _ press: @escaping () -> Void) -> some View {
        Button(action: press) {
            ZStack {
                Text(label).opacity(me.busy ? 0 : 1)
                if me.busy { ProgressView().tint(Color(uiColor: .systemBackground)) }
            }
            .font(.headline).frame(maxWidth: .infinity, minHeight: 50)
            .foregroundStyle(Color(uiColor: .systemBackground))
            .background(Color.primary.opacity(on ? 1 : 0.3), in: .capsule)
        }
        .buttonStyle(.plain)
        .disabled(!on || me.busy)
        .listRowInsets(EdgeInsets(top: 10, leading: 12, bottom: 12, trailing: 12))
    }

    // MARK: signed in

    private func signedIn(_ who: Account.Who) -> some View {
        Section {
            HStack(spacing: 14) {
                Text(String(who.name.first ?? who.email.first ?? "?").uppercased()).font(.brand(34, like: .title)).foregroundStyle(.black).frame(width: 58, height: 58).background(Game.hoodwink.colour, in: .circle)
                VStack(alignment: .leading, spacing: 2) {
                    Text(who.name.isEmpty ? "No name yet" : who.name).font(.title3.weight(.semibold))
                    Text(who.email).font(.subheadline).foregroundStyle(.secondary).lineLimit(1).truncationMode(.middle)
                }
            }
            .padding(.vertical, 6)
            .accessibilityElement(children: .combine)
            HStack {
                TextField("Your name", text: $name).textContentType(.nickname).autocorrectionDisabled().submitLabel(.done).focused($typing, equals: .name).onSubmit { rename(who) }
                    .accessibilityLabel("Your name on the leaderboard")
                if name != who.name { Button("Save") { rename(who) }.fontWeight(.semibold).disabled(me.busy || name.count < 3) }
            }
        } footer: {
            VStack(alignment: .leading, spacing: 8) {
                trouble
                Text("Your name on the leaderboard. 3 to 24 letters or numbers. Spaces, dots, dashes and underscores are fine.")
            }
        }
    }

    private func rename(_ who: Account.Who) {
        typing = nil
        guard name != who.name else { return }
        Task { await me.save(name: name) }
    }

    private var stats: some View {
        Section {
            if let stats = me.stats, stats.values.contains(where: { $0.played > 0 }) {
                StatCards(stats: stats).listRowInsets(EdgeInsets()).listRowBackground(Color.clear)
            } else if me.stats != nil {
                Text("Your stats start with your first daily puzzle.")
            } else if let words = me.statsTrouble {
                Text(words)
            } else {
                ProgressView().frame(maxWidth: .infinity)
            }
        } header: {
            title("Your stats")
        } footer: {
            Text("These count the dailies you finished on their own day. A streak is the days in a row you solved, and it keeps going until you miss one.")
        }
    }

    // MARK: settings

    private var settings: some View {
        Section {
            Picker("Light or dark", selection: $look) { ForEach(Look.allCases) { Text($0.name).tag($0) } }
                .pickerStyle(.segmented)
                .controlSize(.large)
                .onChange(of: look) { _, now in Look.now = now }
                .listRowInsets(EdgeInsets(top: 12, leading: 12, bottom: 12, trailing: 12))
            Toggle("Sound", isOn: Binding { me.sound } set: { me.set(sound: $0) })
            if UIDevice.current.userInterfaceIdiom == .phone { Toggle("Vibration", isOn: Binding { me.vibration } set: { me.set(vibration: $0) }) }
        } header: {
            title("Settings")
        }
        .tint(.green)
    }

    private func title(_ words: String) -> some View {
        Text(words).font(.brand(32, like: .title2)).foregroundStyle(Color(uiColor: .label)).textCase(nil).padding(.bottom, 4)
    }

    private var data: some View {
        Section {
            Button("Download \(me.signedIn ? "my data" : "guest data")") { Task { if let file = await me.data() { send(file) } } }
            if me.signedIn { Button("Sign out") { Task { await me.signOut() } } }
            Button(me.signedIn ? "Delete my account" : "Delete guest data", role: .destructive) { sure = true }
                .confirmationDialog(me.signedIn ? "Delete your account?" : "Delete your guest data?", isPresented: $sure, titleVisibility: .visible) {
                    Button("Delete it", role: .destructive) { Task { await me.remove() } }
                    Button("Keep it", role: .cancel) {}
                } message: {
                    Text((me.signedIn ? "Your name, daily results and saved progress will be gone for good." : "Your daily results as a guest will be gone for good, and you’ll start again as a new guest.") + " This can’t be undone.")
                }
        }
        .tint(.primary)
    }

    private var about: some View {
        Section {
            Button(action: privacy) { HStack { Text("Privacy"); Spacer(); Image(systemName: "chevron.right").font(.footnote.weight(.bold)).foregroundStyle(.tertiary) } }
            Link("Write to us", destination: URL(string: "mailto:hello@corkboard.games")!)
        } footer: {
            let info = Bundle.main.infoDictionary ?? [:]
            Text("Corkboard \(info["CFBundleShortVersionString"] as? String ?? "") (\(info["CFBundleVersion"] as? String ?? "")). © \(String(Calendar.current.component(.year, from: .now))) Corkboard Games")
                .frame(maxWidth: .infinity).padding(.top, 10)
        }
        .tint(.primary)
    }
}

/// A card for each game you've played, to swipe through
private struct StatCards: View {
    let stats: [Game: Account.Stat]
    @State private var at: Game?
    private var games: [Game] { Game.allCases.filter { stats[$0] != nil } }

    var body: some View {
        VStack(spacing: 12) {
            ScrollView(.horizontal) {
                HStack(spacing: 0) {
                    ForEach(games) { game in StatCard(game: game, stat: stats[game]!).containerRelativeFrame(.horizontal) }
                }
                .scrollTargetLayout()
            }
            .scrollIndicators(.hidden)
            .scrollTargetBehavior(.paging)
            .scrollPosition(id: $at)
            .clipShape(.rect(cornerRadius: 30, style: .continuous))
            HStack(spacing: 8) {
                ForEach(games) { game in
                    Circle().fill(game == (at ?? games.first) ? Color.primary : Color.primary.opacity(0.22)).frame(width: 7, height: 7)
                }
            }
            .accessibilityHidden(true)
        }
    }
}

/// How one of the games has been going, on its colour
private struct StatCard: View {
    let game: Game
    let stat: Account.Stat

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(game.name).font(.brand(30, like: .title2))
            HStack(alignment: .top) {
                number(stat.played, "Played")
                Spacer()
                number(stat.played > 0 ? 100 * stat.solved / stat.played : 0, "Solved", "%")
                Spacer()
                number(stat.streak, "Streak")
                Spacer()
                number(stat.best, "Best")
            }
            if stat.played > 0 {
                VStack(spacing: 5) {
                    ForEach(Array(["Perfect", "1 mistake", "2 mistakes", "3 mistakes"].enumerated()), id: \.offset) { i, name in bar(name, stat.by_mistakes.indices.contains(i) ? stat.by_mistakes[i] : 0) }
                    bar("Not solved", stat.lost)
                }
            } else {
                Text("No \(game.puzzle)s finished yet.").font(.subheadline)
            }
        }
        .foregroundStyle(.black)
        .padding(22)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(game.colour)
    }

    private func number(_ n: Int, _ name: String, _ unit: String = "") -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("\(n)\(unit)").font(.brand(38, like: .title))
            Text(name).font(.footnote)
        }
        .accessibilityElement(children: .combine)
    }

    private func bar(_ name: String, _ n: Int) -> some View {
        HStack(spacing: 10) {
            Text(name).font(.footnote).frame(width: 78, alignment: .leading)
            GeometryReader { room in
                Text("\(n)").font(.brand(17, like: .body)).foregroundStyle(.white).padding(.horizontal, 9)
                    .frame(width: 30 + (room.size.width - 30) * CGFloat(n) / CGFloat(max(1, stat.by_mistakes.max() ?? 1, stat.lost)), height: 22, alignment: .trailing)
                    .background(.black, in: .capsule)
            }
            .frame(height: 22)
        }
        .accessibilityElement(children: .combine)
    }
}
