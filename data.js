/*
 * ============================================================
 *  CONTENT FILE: edit this file to update the site.
 *  render.js turns it into HTML, in the browser and in tools/prerender.mjs.
 * ============================================================
 *
 * Every text exists in English and German: { en: "...", de: "..." }.
 * A plain string is used for both languages (names, numbers, technologies).
 * Paths (images, PDFs, pages) are relative to the site root.
 */

/*
 * SITE: title and description for search engines and link previews, per language.
 */
const SITE = {
  url: "https://pharelljay.me/",
  title: { en: "Pharell Jay Jeyakumar · Software Engineering Student", de: "Pharell Jay Jeyakumar · Software-Engineering-Student" },
  description: {
    en: "Software Engineering student at Hochschule Heilbronn: projects in game security, AI and emulation, coursework, and leading a team of up to 17.",
    de: "Software-Engineering-Student an der Hochschule Heilbronn: Projekte in Spielesicherheit, KI und Emulation, Studienprojekte und ein Team von bis zu 17.",
  },
  // link-preview image (1200 × 630) and its description
  ogImage: { en: "og-image.png", de: "og-image-de.png" },
  ogImageAlt: { en: "Pharell Jay Jeyakumar, Software Engineering student at Hochschule Heilbronn", de: "Pharell Jay Jeyakumar, Software-Engineering-Student an der Hochschule Heilbronn" },
  ogDescription: {
    en: "Software Engineering student at Hochschule Heilbronn, open to internships & working student roles. Projects, coursework and experience.",
    de: "Software-Engineering-Student an der Hochschule Heilbronn, offen für Praktika & Werkstudentenstellen. Projekte, Studium und Werdegang.",
  },
};

/*
 * PROFILE: the profile column and the contact links in the top bar.
 *   status      small line above the name ("" to hide)
 *   role, intro  under the name
 *   cv          path to the CV PDF, e.g. "papers/cv.pdf"; adds the CV buttons ("" hides them)
 *   githubStats true = GitHub card under the projects (live stats, cached in the browser)
 */
const PROFILE = {
  name: "Pharell Jay Jeyakumar",
  status: { en: "Open to internships & working student roles", de: "Offen für Praktika & Werkstudentenstellen" },
  role: { en: "Software Engineering student at Hochschule Heilbronn", de: "Software-Engineering-Student an der Hochschule Heilbronn" },
  intro: {
    en: "I want to know how things work under the hood, so I build them myself, from scratch.",
    de: "Ich will verstehen, wie Dinge unter der Haube funktionieren, also baue ich sie selbst, von Grund auf.",
  },
  location: "Heilbronn",
  languages: { en: "German, English", de: "Deutsch, Englisch" },
  email: "contact@pharelljay.me",
  github: "https://github.com/PharellJay",
  githubStats: true,
  linkedin: "https://www.linkedin.com/in/pharell-jay-jeyakumar/",
  cv: "",
  kofi: "https://ko-fi.com/pharelljay10",
};

/*
 * ABOUT: first section.
 *   lead        large sentence; the part in *stars* is highlighted
 *   paragraphs  text under it
 *   cards       { title, text, link: { href, text }, wide: true = full width }
 */
const ABOUT = {
  lead: {
    en: "It all started with *video games* and the question of what actually happens behind them.",
    de: "Angefangen hat alles mit *Videospielen* und der Frage, was dahinter eigentlich passiert.",
  },
  paragraphs: [
    {
      en: "That curiosity is what made me fall in love with programming. I hit plenty of walls early on, but instead of letting that get me down, it pushed me further. Off the keyboard: basketball, reading and music.",
      de: "Diese Neugier hat mich zum Programmieren gebracht. Am Anfang bin ich ständig gegen Wände gelaufen, aber statt mich davon bremsen zu lassen, hat mich genau das weitergetrieben. Abseits der Tastatur: Basketball, Lesen und Musik.",
    },
  ],
  cards: [
    {
      title: { en: "What I love", de: "Was mich reizt" },
      text: { en: "Solving hard problems, security (especially in gaming) and performance optimization.", de: "Schwierige Probleme lösen, Sicherheit (besonders in Spielen) und Performance." },
    },
    {
      title: { en: "Right now", de: "Gerade jetzt" },
      text: { en: "Fully focused on my studies, while building projects that deliver real value.", de: "Voll auf mein Studium fokussiert, nebenbei Projekte, die echten Nutzen bringen." },
    },
    {
      title: { en: "My other passion: philosophy", de: "Meine zweite Leidenschaft: Philosophie" },
      text: {
        en: "In upper school I discovered philosophy, and since then I engage with life's big questions every day, whether thinking things through on my own, exploring the great philosophers or getting into a good debate.",
        de: "In der Oberstufe habe ich die Philosophie entdeckt. Seitdem beschäftigen mich die großen Fragen jeden Tag, ob allein beim Nachdenken, bei den großen Denkern der Geschichte oder in einer guten Diskussion.",
      },
      link: { href: "#paper", text: { en: "Read my paper on AI and humanity", de: "Zu meiner Facharbeit über KI und Menschsein" } },
      wide: true,
    },
  ],
};

/*
 * PROJECTS: one object per project. Where a project appears depends on its kind:
 *   kind: "flagship"    the large card at the top of Projects (one)
 *   kind: "feature"     large cards with a picture under it
 *   kind: "coursework"  the Coursework section
 *   kind: "more"        the fold-out list "n more projects", grouped by "group" (see PROJECT_GROUPS)
 * Fields:
 *   title, tag (topic label), years, plain (one sentence anyone understands), result (measured result)
 *   points      two short bullet points;  details  technical details (behind a fold-out)
 *   stats       flagship: [{ value, label }];  built, learned  flagship: [{ k, v }] two short columns
 *   how         flagship picture: { caption, steps: [{ text, kind: "hit" | "ban", ids: [...] }] }
 *   shot        { src, width, height, alt, pixel: true = pixel art, scaled up without blur }
 *   course      coursework: label above the title;  short  "more": one line;  stack  "more": short tech line
 *   tech        technologies (chips, and structured data for search engines)
 *   repo, demo, demoLabel, caseStudy   links; caseStudy = page under projects/ (content in CASE_STUDIES)
 */
const PROJECT_GROUPS = [
  { id: "net-ai", name: { en: "Networking & AI", de: "Netzwerk & KI" } },
  { id: "bots", name: "Bots" },
  { id: "tools", name: { en: "Learning & tools", de: "Lernen & Tools" } },
];

const PROJECTS = [
  {
    kind: "flagship",
    title: "RedM Anticheat",
    tag: { en: "Game security", de: "Spielesicherheit" },
    years: "2024 – 2026",
    plain: {
      en: "Protection software for my own servers, including the world's biggest PvP server for Red Dead Redemption 2: it detects cheaters and bans them for good, even when they make a new account.",
      de: "Schutzsoftware für meine eigenen Server, darunter der größte PvP-Server für Red Dead Redemption 2 weltweit: Sie erkennt Cheater und sperrt sie dauerhaft, auch wenn sie einen neuen Account anlegen.",
    },
    stats: [
      { value: { en: "16,000+", de: "16.000+" }, label: { en: "players protected", de: "geschützte Spieler" } },
      { value: "25+", label: { en: "protection modules", de: "Schutzmodule" } },
    ],
    how: {
      caption: { en: "How the anticheat protects a server", de: "So schützt der Anticheat einen Server" },
      steps: [
        { text: { en: "A player acts in the game", de: "Ein Spieler handelt im Spiel" } },
        { text: { en: "The server checks with 25+ modules whether that's possible", de: "Der Server prüft mit 25+ Modulen, ob das möglich ist" } },
        { kind: "hit", text: { en: "Suspicious? Depending on the module: log, kick or ban", de: "Verdacht? Je nach Modul: protokollieren, kicken oder bannen" } },
        { kind: "ban", text: { en: "The ban covers license, Steam, Discord, IP and hardware", de: "Der Bann gilt für Lizenz, Steam, Discord, IP und Hardware" }, ids: ["License", "Steam", "Discord", "IP", "HWID"] },
      ],
    },
    built: [
      { k: { en: "Server-side", de: "Server-seitig" }, v: { en: "Cheats can't switch the checks off", de: "Cheats können die Prüfung nicht abschalten" } },
      { k: { en: "Lasting bans", de: "Dauerhafte Banns" }, v: { en: "Tied to hardware, Steam, Discord and IP", de: "Über Hardware, Steam, Discord und IP" } },
      { k: { en: "Configurable", de: "Anpassbar" }, v: { en: "Every module tunable on its own", de: "Jedes Modul einzeln einstellbar" } },
    ],
    learned: [
      { k: { en: "Leadership", de: "Führung" }, v: { en: "A team of up to 17 people", de: "Team von bis zu 17 Leuten" } },
      { k: { en: "Organisation", de: "Organisation" }, v: { en: "Five roles, tiered support", de: "Fünf Rollen, Support in Stufen" } },
      { k: { en: "Care", de: "Sorgfalt" }, v: { en: "No false bans, test first", de: "Kein falscher Bann, erst testen" } },
      { k: { en: "Pressure", de: "Druck" }, v: { en: "Decide fast, weigh the fallout", de: "Schnell entscheiden, Folgen abwägen" } },
    ],
    details: [
      { en: "25+ detection modules: godmode, invisibility, teleport, freecam, killaura, triggerbot, enlarged hitboxes, infinite ammo, injected resources and more", de: "25+ Erkennungsmodule: Godmode, Unsichtbarkeit, Teleport, Freecam, Killaura, Triggerbot, vergrößerte Hitboxen, unendliche Munition, injizierte Ressourcen u. a." },
      { en: "Persistent MySQL bans matched on license, Steam, Discord, IP and hardware tokens", de: "Dauerhafte MySQL-Banns über Lizenz, Steam, Discord, IP und Hardware-Tokens" },
      { en: "Built-in clientloader: client code is sent at runtime and executed in memory only", de: "Eigener Clientloader: Client-Code wird zur Laufzeit übertragen und nur im Speicher ausgeführt" },
      { en: "Discord integration and stealth mode", de: "Discord-Integration und Stealth-Modus" },
    ],
    tech: ["Lua", "SQL", "JavaScript", "HTML"],
    repo: "https://github.com/PharellJay/RedMAnticheat",
    caseStudy: "projects/redm.html",
  },
  {
    kind: "feature",
    title: "Lua Obfuscator",
    tag: { en: "Security", de: "Sicherheit" },
    plain: {
      en: "Makes Lua programs unreadable so nobody can copy or change the code. Can run entirely in the browser.",
      de: "Macht Lua-Programme unlesbar, damit niemand den Code kopieren oder verändern kann. Läuft auf Wunsch komplett im Browser.",
    },
    result: { en: "All 41 test programs behave exactly as before after obfuscation.", de: "Alle 41 Testprogramme laufen nach dem Verschleiern exakt wie vorher." },
    points: [
      { en: "Its own compiler and virtual machine, all in pure Lua", de: "Eigener Compiler und eine eigene virtuelle Maschine, alles in reinem Lua" },
      { en: "A test harness proves the output behaves exactly like the original", de: "Ein Testsystem beweist, dass das Ergebnis sich genauso verhält wie das Original" },
    ],
    details: [
      "Lexer, Parser, IR, VM-Compiler",
      { en: "Per-build permuted opcodes, encrypted constants", de: "Opcodes pro Build permutiert, Konstanten verschlüsselt" },
      "Control-Flow-Flattening, Anti-Tamper",
    ],
    shot: {
      src: "assets/projects/lua-obfuscator-web.webp", width: 1145, height: 796,
      alt: {
        en: "The obfuscator's web UI: preset and pass settings on the left, an example file obfuscated in the browser with its build log on the right",
        de: "Die Weboberfläche des Obfuscators: links Voreinstellungen und Schritte, rechts eine Beispieldatei, im Browser verschleiert, mit ihrem Build-Protokoll",
      },
    },
    tech: ["Lua", "JavaScript"],
    repo: "https://github.com/PharellJay/LuaObfuscator",
    demo: "https://luaobfuscator.pharelljay.me",
    demoLabel: { en: "Try it out", de: "Ausprobieren" },
  },
  {
    kind: "feature",
    title: "ChessML",
    tag: { en: "AI", de: "KI" },
    plain: {
      en: "A chess AI that only knows the rules and teaches itself to play, on an ordinary PC instead of a data centre.",
      de: "Eine Schach-KI, die nur die Regeln kennt und sich das Spielen selbst beibringt, auf einem normalen PC statt im Rechenzentrum.",
    },
    result: {
      en: "Trained from nothing but the rules to around 1,300 Elo in 23 hours on a laptop, measured against Stockfish.",
      de: "Nur aus den Regeln in 23 Stunden auf einem Laptop zu rund 1.300 Elo trainiert, gemessen gegen Stockfish.",
    },
    points: [
      { en: "The AlphaZero approach, scaled from months on special hardware to hours on a PC", de: "Der AlphaZero-Ansatz, von Monaten auf Spezialhardware auf Stunden am PC verkleinert" },
      { en: "Live dashboard: follow the training and play against the AI yourself", de: "Live-Dashboard: Training verfolgen und selbst gegen die KI spielen" },
    ],
    details: [
      { en: "Residual network (~266k params) with batched MCTS", de: "Residual-Netz (~266k Parameter) mit gebatchter MCTS" },
      { en: "Multi-process pipeline: self-play, trainer, evaluation", de: "Multi-Prozess-Pipeline: Self-Play, Trainer, Evaluation" },
      "FastAPI + WebSocket Dashboard",
    ],
    shot: {
      src: "assets/projects/chessml-play.webp", width: 1360, height: 745,
      alt: {
        en: "ChessML's dashboard in play mode: a chess board on the left, the engine's candidate moves with visits and values on the right",
        de: "Das ChessML-Dashboard im Spielmodus: links ein Schachbrett, rechts die Zugkandidaten der Engine mit Besuchen und Bewertungen",
      },
    },
    tech: ["Python", "PyTorch", "FastAPI", "JavaScript"],
    repo: "https://github.com/PharellJay/ChessML",
  },
  {
    kind: "feature",
    title: "Game Boy Emulator",
    tag: { en: "Systems", de: "Systeme" },
    plain: { en: "The original Game Boy, rebuilt in software from scratch.", de: "Der originale Game Boy, von Grund auf in Software nachgebaut." },
    result: {
      en: "Original games like Tetris run on the computer, with picture, sound and save files.",
      de: "Original-Spiele wie Tetris laufen auf dem Computer, mit Bild, Ton und Spielständen.",
    },
    points: [
      { en: "Passes every community CPU and timing test, pixel-exact graphics", de: "Besteht alle CPU- und Timing-Tests der Community, Grafik pixelgenau" },
      { en: "Cleanly split: a dependency-free core, the interface separate", de: "Sauber getrennt: Kern ohne Abhängigkeiten, Oberfläche extra" },
    ],
    details: [
      "Sharp LR35902 CPU, Blargg cpu_instrs / instr_timing / mem_timing",
      "dmg-acid2, APU, MBC1/3/5",
      "egui, cpal, clippy, rustfmt",
    ],
    shot: {
      src: "assets/projects/gb-emulator-tetris.png", width: 640, height: 576, pixel: true,
      alt: {
        en: "A game of Tetris running in the emulator: a T piece falling onto a small stack, score 114, level 0",
        de: "Eine Partie Tetris im Emulator: ein T-Stein fällt auf einen kleinen Stapel, 114 Punkte, Level 0",
      },
    },
    tech: ["Rust", "egui", "cpal"],
    repo: "https://github.com/PharellJay/GBEmulator",
  },
  {
    kind: "coursework",
    title: "NPC Workshop",
    course: { en: "Design Thinking · team of 3", de: "Design Thinking · 3er-Team" },
    plain: {
      en: "A browser game that teaches students logic gates, no coding needed. From 6 interviews to a playable prototype.",
      de: "Ein Browserspiel, das Schülern Logikgatter beibringt, ganz ohne Programmieren. Von 6 Interviews bis zum spielbaren Prototyp.",
    },
    shot: {
      src: "assets/npc-workshop/game-main-menu.webp", width: 1127, height: 796,
      alt: {
        en: "The NPC Workshop main menu: title and pitch, an AND gate lighting a lamp, the Wild West world map and the badges",
        de: "Das Hauptmenü des NPC Workshop: Titel und Kurzbeschreibung, ein UND-Gatter, das eine Lampe leuchten lässt, die Wildwest-Weltkarte und die Abzeichen",
      },
    },
    tech: ["JavaScript", "HTML", "CSS", "SVG"],
    repo: "https://github.com/PharellJay/NPCWorkshop",
    demo: "https://npcworkshop.pharelljay.me",
    demoLabel: { en: "Play", de: "Spielen" },
    caseStudy: "projects/npc-workshop.html",
  },
  {
    kind: "coursework",
    title: "CampusRide",
    course: { en: "GSE1 · team of 3", de: "GSE1 · 3er-Team" },
    plain: {
      en: "A carpooling app for the university, from idea to clickable prototype: 66 user stories, 10 scenarios, 53 screens.",
      de: "Eine Mitfahr-App für die Hochschule, von der Idee zum klickbaren Prototyp: 66 User Stories, 10 Szenarien, 53 Screens.",
    },
    shot: {
      src: "assets/campusride/prototype-search-results.webp", width: 1500, height: 900,
      alt: {
        en: "The CampusRide prototype: the list of scenarios, a phone showing three rides to campus, and what happens on this screen",
        de: "Der CampusRide-Prototyp: die Liste der Szenarien, ein Handy mit drei Fahrten zum Campus und was auf diesem Screen passiert",
      },
    },
    tech: ["Requirements", "User Stories", "HTML", "CSS", "JavaScript"],
    repo: "https://github.com/PharellJay/CampusRide",
    demo: "https://campusride.pharelljay.me",
    demoLabel: { en: "Prototype", de: "Prototyp" },
    caseStudy: "projects/campusride.html",
  },
  {
    kind: "more", group: "net-ai",
    title: "Decentralised VPN",
    stack: "Rust · libp2p · Tauri",
    short: { en: "A VPN with no central server: traffic runs encrypted through two other users.", de: "VPN ohne zentralen Server: Verkehr läuft verschlüsselt über zwei andere Nutzer." },
    tech: ["Rust", "libp2p", "Tokio", "Noise Protocol", "Tauri", "nftables"],
    repo: "https://github.com/PharellJay/DecentralisedVPN",
  },
  {
    kind: "more", group: "net-ai",
    title: "MineSweepML",
    stack: "Python · PyTorch",
    short: {
      en: "Learns from its own games and wins 45% of Expert boards, nearly as often as a rule-based solver (50%).",
      de: "Lernt aus eigenen Partien und gewinnt 45 % der Expert-Spiele, fast so oft wie ein regelbasierter Löser (50 %).",
    },
    tech: ["Python", "PyTorch", "FastAPI", "JavaScript"],
    repo: "https://github.com/PharellJay/MineSweepML",
  },
  {
    kind: "more", group: "bots",
    title: "Discord Music Bot",
    stack: "Python",
    short: { en: "Music from YouTube or Spotify, controlled together.", de: "Musik von YouTube oder Spotify, gemeinsam gesteuert." },
    tech: ["Python", "discord.py", "yt-dlp", "Spotify API"],
    repo: "https://github.com/PharellJay/DiscordMusicbot",
  },
  {
    kind: "more", group: "bots",
    title: "NotebookLM Discord Bot",
    stack: "Python",
    short: { en: "Ask shared NotebookLM notebooks right from Discord.", de: "Fragen an gemeinsame NotebookLM-Notizbücher direkt aus Discord." },
    tech: ["Python", "discord.py", "NotebookLM"],
    repo: "https://github.com/PharellJay/NotebookLMDiscordBot",
  },
  {
    kind: "more", group: "tools",
    title: "Language Practice Tool",
    stack: "JavaScript",
    short: { en: "Practise everyday sentences with read-aloud and spaced repetition.", de: "Alltagssätze üben, mit Vorlesen und Wiederholung." },
    tech: ["JavaScript", "HTML", "CSS", "LibreTranslate"],
    repo: "https://github.com/PharellJay/LanguagePracticeTool",
  },
  {
    kind: "more", group: "tools",
    title: "Flashcards",
    stack: "Python · Textual",
    short: { en: "Terminal flashcards, shareable as a short code.", de: "Karteikarten im Terminal, teilbar per Kurzcode." },
    tech: ["Python", "Textual", "JSON"],
    repo: "https://github.com/PharellJay/Flashcards",
  },
  {
    kind: "more", group: "tools",
    title: "Questlog",
    stack: "Python · Textual",
    short: { en: "A to-do list as an RPG quest journal.", de: "Eine To-do-Liste als RPG-Questbuch." },
    tech: ["Python", "Textual", "JSON"],
    repo: "https://github.com/PharellJay/Questlog",
  },
  {
    kind: "more", group: "tools",
    title: "Gitcheck",
    stack: "Bash",
    short: { en: "Shows the status of every git repo in a folder.", de: "Zeigt den Status aller Git-Repos in einem Ordner." },
    tech: ["Bash", "Git"],
    repo: "https://github.com/PharellJay/Gitcheck",
  },
  {
    kind: "more", group: "tools",
    title: "My Website",
    stack: "HTML · CSS · JS",
    short: { en: "This site, built without a framework.", de: "Diese Seite, ohne Framework gebaut." },
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/PharellJay/MyWebsite",
  },
];

/*
 * EDUCATION: Experience & education, newest first.
 *   when, title, at, desc, grew (optional "Grew in" line), chips, grade (optional)
 */
const EDUCATION = [
  {
    when: { en: "2026 – now", de: "2026 – heute" },
    title: "B.Sc. Software Engineering",
    at: "Hochschule Heilbronn",
    type: "university",
    desc: {
      en: "How software gets built in practice, from requirements and design to testing and deployment.",
      de: "Wie Software in der Praxis entsteht: von Anforderungen und Entwurf bis zu Test und Betrieb.",
    },
    chips: ["Software Development", "Architecture", "Project Management", "Quality Assurance"],
  },
  {
    when: "2024 – 2026",
    title: { en: "Independent Developer & Server Operator", de: "Selbstständiger Entwickler & Server-Betreiber" },
    at: "RedM",
    desc: {
      en: "Two years between school and university spent building real things: I founded two RedM servers, including the world's biggest PvP server, and developed an anticheat from scratch, at peak with a team of 17.",
      de: "Zwei Jahre zwischen Schule und Studium, in denen ich echte Dinge gebaut habe: Ich habe zwei RedM-Server gegründet, darunter den weltweit größten PvP-Server, und einen Anticheat von Grund auf entwickelt. In Bestzeiten mit einem Team von 17 Leuten.",
    },
    grew: {
      en: "team leadership, owning a live system, deciding under pressure",
      de: "Teamführung, Verantwortung für ein Live-System, Entscheidungen unter Druck",
    },
    chips: ["Lua", "Game Security", "Server Administration", "Game Design", "Team Lead"],
  },
  {
    when: "2024",
    title: "Abitur",
    at: "Leibniz-Gymnasium Dormagen",
    type: "school",
    grade: "1,2",
    desc: {
      en: "Where I discovered my passion for philosophy and wrote my Facharbeit on whether AI could ever be like a human.",
      de: "Hier habe ich meine Leidenschaft für Philosophie entdeckt und meine Facharbeit darüber geschrieben, ob KI jemals wie ein Mensch sein kann.",
    },
    chips: [{ en: "Mathematics", de: "Mathematik" }, { en: "Computer Science", de: "Informatik" }],
  },
  {
    when: "2023",
    title: "Deutsche SchülerAkademie",
    at: "Europäisches Gymnasium Waldenburg",
    desc: {
      en: "Nominated by my school as one of its top students and then selected for this national academy for gifted students. 16 days in the course “Philosophy: Art or Science?”, learning to work scientifically alongside equally curious peers.",
      de: "Von meiner Schule als einer ihrer besten Schüler nominiert und dann für diese bundesweite Akademie für besonders begabte Schüler ausgewählt. 16 Tage im Kurs „Philosophie: Kunst oder Wissenschaft?“, wissenschaftliches Arbeiten mit ebenso neugierigen Gleichaltrigen.",
    },
    chips: [{ en: "Philosophy", de: "Philosophie" }, { en: "Academic Work", de: "Wissenschaftliches Arbeiten" }],
  },
];

/*
 * PAPERS: scientific work. pdf = path inside papers/ ("" to keep the document private).
 */
const PAPERS = [
  {
    title: "Wird eine künstliche Intelligenz irgendwann wie ein Mensch sein?",
    type: "Facharbeit",
    subject: { en: "Philosophy", de: "Philosophie" },
    year: "2023",
    school: "Leibniz-Gymnasium Dormagen",
    grade: { en: "15/15 points (top grade)", de: "15 Punkte (1+)" },
    abstract: {
      en: "The paper weighs Nagel's double-aspect theory, Searle's Chinese Room, functionalism and the Turing test, and uses Kant to ask how we should deal with AI. Conclusion: AI will soon imitate humans convincingly, but a truly human AI with real feelings is still far off. (Written in German.)",
      de: "Die Arbeit wägt Nagels Doppelaspekttheorie, Searles Chinesisches Zimmer, den Funktionalismus und den Turing-Test gegeneinander ab und fragt mit Kant, wie wir mit KI umgehen sollten. Fazit: KI wird Menschen bald überzeugend imitieren, eine wirklich menschliche KI mit echten Gefühlen ist aber noch weit entfernt.",
    },
    pdf: "papers/wird-eine-kuenstliche-intelligenz-irgendwann-wie-ein-mensch-sein.pdf",
  },
];

/*
 * SKILLS: abilities in plain words (with the projects that show them), then every technology.
 */
const SKILLS = {
  caps: [
    {
      title: { en: "Secure game and server software", de: "Sichere Spiel- und Serversoftware" },
      used: "RedM Anticheat · Lua Obfuscator",
      text: { en: "Detecting tampering and protecting code from being read.", de: "Manipulation erkennen und Code vor dem Auslesen schützen." },
      chips: ["Lua", "SQL"],
    },
    {
      title: { en: "AI that teaches itself", de: "KI, die selbst lernt" },
      used: "ChessML · MineSweepML",
      text: { en: "Programs that get better by playing themselves.", de: "Programme, die durch eigenes Spielen besser werden." },
      chips: ["Python", "PyTorch", "FastAPI"],
    },
    {
      title: { en: "Low-level systems", de: "Systemnahe Programmierung" },
      used: "Game Boy Emulator · Decentralised VPN",
      text: { en: "Recreating hardware and routing network traffic securely.", de: "Hardware nachbauen und Netzwerkverkehr sicher weiterleiten." },
      chips: ["Rust", "Tokio", "libp2p"],
    },
    {
      title: { en: "Web and prototypes", de: "Web und Prototypen" },
      used: "NPC Workshop · CampusRide",
      text: { en: "From idea to clickable prototype, with users in mind.", de: "Von der Idee zum klickbaren Prototyp, mit Nutzern im Blick." },
      chips: ["JavaScript", "HTML & CSS", "Design Thinking"],
    },
  ],
  tech: [
    { group: { en: "Languages", de: "Sprachen" }, items: ["Java", "Python", "Lua", "Rust", "C", "C++", "JavaScript", "SQL", "Bash"] },
    { group: "Frameworks", items: ["HTML & CSS", "React", "Node.js", "Spring Boot", "PyTorch", "FastAPI", "Tokio", "libp2p", "Tauri"] },
    { group: "Tools", items: ["Git", "Linux", "Docker", "IntelliJ", "VS Code"] },
    { group: { en: "Concepts", de: "Konzepte" }, items: ["OOP", "Design Patterns", "Agile / Scrum", "Testing", "UML", "Design Thinking"] },
    { group: "Game Dev", items: ["Unity", "Godot", "Cfx.re (FiveM / RedM)"] },
  ],
};

/*
 * CONTACT: text above the email address.
 */
const CONTACT = {
  text: {
    en: "Email or LinkedIn are the best ways to reach me. I'm open to internships and working student roles.",
    de: "E-Mail oder LinkedIn sind die besten Wege, mich zu erreichen. Ich bin offen für Praktika und Werkstudentenstellen.",
  },
};

/*
 * CASE_STUDIES: long-form pages under projects/, keyed by the name in <body data-case-study="...">.
 *   title, label, pitch, intro   hero
 *   facts        [{ k, v }] under the intro
 *   live, liveLabel, repo        buttons in the hero
 *   section      "work" or "coursework": where the back links lead on the home page
 *   about        optional schema.org description of what the case study is about (search engines)
 *   screenshot   { src, width, height, alt }, in a browser frame under the hero, links to "live"
 *   stats        [{ value, label }];  challenge  the question the project started from
 *   phases       chapters: id, name, when (optional), status ("next" = not done yet), lead, blocks
 *   decisions, next   [{ title, text }], shown as the last chapters
 *   seo          { title, description, ogTitle, ogDescription, ogImage, ogImage, ogImageAlt } for the page head (title: browser tab)
 * Block types (each may have a "title"):
 *   text      { paragraphs, leadIn }            leadIn = a bold line after the paragraphs
 *   stats     { items: [{ value, label }] }      cards  { items: [{ tag, title, text, badge }], layout: "five" | "two" }
 *   quote     { label, text }                    list   { intro, items } (numbered)
 *   flow      { items: [text | { text, kind: "up" | "done" }], note: { label, text } }
 *   steps     { items: [{ title, text }] }       numbered steps on a line
 *   figure    { src, pdf, alt, caption }         image that opens its PDF
 *   gallery   { items: [{ src, alt, href }], pdf, caption }
 *   table     { head, rows, collapsed }          collapsed = behind a fold-out
 *   code      { file, firstLine, code }          a code excerpt (Lua colouring)
 *   dilemma   { sides: [{ title, items: [{ pro | con }], chosen: true, badge }] }
 */
const CASE_STUDIES = {
  redm: {
    title: { en: "My time as a server operator and anticheat developer", de: "Meine Zeit als Server-Betreiber und Anticheat-Entwickler" },
    short: "RedM",
    label: "Case study · RedM · 2024 – 2026",
    pitch: {
      en: "Two years between school and university: I founded two RedM servers, one of which became the world's biggest PvP server for RedM, led a team and built an anticheat from scratch.",
      de: "Zwei Jahre zwischen Schule und Studium: zwei RedM-Server gegründet, einer davon wurde der größte PvP-Server für RedM weltweit. Dazu ein Team geführt und einen Anticheat von Grund auf gebaut.",
    },
    intro: {
      en: "RedM is a multiplayer platform for Red Dead Redemption 2: communities run their own servers with their own rules and game modes. Running one means being developer, admin and point of contact for thousands of players at once.",
      de: "RedM ist eine Multiplayer-Plattform für Red Dead Redemption 2: Communities betreiben dort eigene Server mit eigenen Regeln und Spielmodi. Wer so einen Server betreibt, ist gleichzeitig Entwickler, Admin und Ansprechpartner für tausende Spieler.",
    },
    facts: [
      { k: { en: "Role", de: "Rolle" }, v: { en: "Founder, owner & developer", de: "Gründer, Inhaber & Entwickler" } },
      { k: { en: "Timeframe", de: "Zeitraum" }, v: "2024 – 2026" },
      { k: "Team", v: { en: "up to 17 people", de: "bis zu 17 Personen" } },
      { k: { en: "Built with", de: "Gebaut mit" }, v: "Lua · SQL · JavaScript" },
    ],
    repo: "https://github.com/PharellJay/RedMAnticheat",
    section: "work",
    about: { "@type": "SoftwareSourceCode", name: "Deadeye Anticheat (RedM Anticheat)", programmingLanguage: ["Lua", "SQL", "JavaScript"] },
    stats: [
      { value: { en: "16,000+", de: "16.000+" }, label: { en: "players protected", de: "geschützte Spieler" } },
      { value: "25+", label: { en: "detection modules", de: "Erkennungsmodule" } },
      { value: "2", label: { en: "servers founded", de: "eigene Server" } },
      { value: "#1", label: { en: "PvP server for RedM worldwide", de: "PvP-Server für RedM weltweit" } },
    ],
    challenge: {
      en: "How do you keep a large server fair when cheats evolve just as fast as the protection against them?",
      de: "Wie hält man einen großen Server fair, wenn sich Cheats genauso schnell weiterentwickeln wie der Schutz dagegen?",
    },
    seo: {
      title: { en: "RedM: server & anticheat · Case study", de: "RedM: Server & Anticheat · Case Study" },
      description: {
        en: "Two years running my own RedM servers, incl. the world's biggest RedM PvP server: a team of up to 17 and an anticheat protecting 16,000+ players.",
        de: "Zwei Jahre eigene RedM-Server, darunter der größte RedM-PvP-Server weltweit: ein Team von bis zu 17 und ein Anticheat für über 16.000 Spieler.",
      },
      ogTitle: { en: "My time as a server operator and anticheat developer", de: "Meine Zeit als Server-Betreiber und Anticheat-Entwickler" },
      ogDescription: {
        en: "Two RedM servers, one of them the world's biggest PvP server for RedM, a team of up to 17 and an anticheat built from scratch.",
        de: "Zwei RedM-Server, darunter der größte PvP-Server für RedM weltweit, ein Team von bis zu 17 Leuten und ein selbst gebauter Anticheat.",
      },
      ogImage: { en: "assets/redm/og-image.png", de: "assets/redm/og-image-de.png" },
      ogImageAlt: {
        en: "Case study RedM: my time as a server operator and anticheat developer. 16,000+ players protected, 25+ detection modules, #1 PvP server for RedM worldwide",
        de: "Case Study RedM: meine Zeit als Server-Betreiber und Anticheat-Entwickler. 16.000+ geschützte Spieler, 25+ Erkennungsmodule, #1 PvP-Server für RedM weltweit",
      },
    },
    phases: [
      {
        id: "start",
        name: { en: "Starting point", de: "Ausgangslage" },
        lead: { en: "Founded because we wanted to do it better.", de: "Gegründet, weil wir es besser machen wollten." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "The group I used to play with and I were disappointed by the existing servers: wasted potential, unfriendly teams, unreasonable bans. So I founded our own.", de: "Meine damalige Spielgruppe und ich waren von den bestehenden Servern enttäuscht: verschenktes Potenzial, unfreundliche Teams, unverhältnismäßige Banns. Also habe ich eigene gegründet." },
          ] },
          { type: "cards", layout: "two", items: [
            { tag: "SERVER 1", title: { en: "German server", de: "Deutscher Server" }, text: { en: "For a German-speaking audience, one of the three biggest RedM servers in Germany.", de: "Für ein deutschsprachiges Publikum, einer der drei größten RedM-Server Deutschlands." }, badge: { en: "Top 3 in Germany", de: "Top 3 in Deutschland" } },
            { tag: "SERVER 2", title: { en: "International PvP server", de: "Internationaler PvP-Server" }, text: { en: "Later became the world's biggest PvP server for RedM.", de: "Wurde später der größte PvP-Server für RedM weltweit." }, badge: { en: "#1 worldwide", de: "weltweit #1" } },
          ] },
          { type: "text", title: { en: "Why our own anticheat?", de: "Warum ein eigenes Anticheat?" }, paragraphs: [
            { en: "As the player count grew, so did the cheaters, and new cheats kept coming out.", de: "Mit den Spielern wuchsen auch die Cheater, und ständig kamen neue Cheats heraus." },
          ], leadIn: { en: "The existing anticheats couldn't keep up:", de: "Die vorhandenen Anticheats hielten nicht mit:" } },
          { type: "cards", items: [
            { tag: "01", title: { en: "Untested", de: "Ungetestet" }, text: { en: "Never tested against real cheats.", de: "Nicht gegen echte Cheats erprobt." } },
            { tag: "02", title: { en: "Slow", de: "Langsam" }, text: { en: "Poor performance on the server.", de: "Schlechte Performance auf dem Server." } },
            { tag: "03", title: { en: "Encrypted", de: "Verschlüsselt" }, text: { en: "Hardly any way to connect it to our code, so no way to cut false positives.", de: "Kaum an unseren Code anzubinden, also keine Chance, Fehlalarme gezielt zu senken." } },
          ] },
        ],
      },
      {
        id: "team",
        name: { en: "The team", de: "Das Team" },
        lead: { en: "Up to 17 people in five roles, without a rota.", de: "Bis zu 17 Leute in fünf Rollen, ohne Dienstplan." },
        blocks: [
          { type: "cards", layout: "five", items: [
            { tag: "01", title: { en: "Owner & developer", de: "Inhaber & Entwickler" }, text: { en: "Direction, technology and the anticheat.", de: "Richtung, Technik und das Anticheat." }, badge: { en: "me", de: "ich" } },
            { tag: "02", title: { en: "Team management", de: "Teamverwaltung" }, text: { en: "Organises the team, makes hard calls and keeps everyone up to date.", de: "Organisiert das Team, trifft schwierige Entscheidungen und hält alle auf dem Laufenden." } },
            { tag: "03", title: { en: "Player support", de: "Spielersupport" }, text: { en: "Requests and conflicts in the game.", de: "Anliegen und Konflikte im Spiel." } },
            { tag: "04", title: { en: "Technical support", de: "Techniksupport" }, text: { en: "Takes over as soon as it gets technical.", de: "Übernimmt, sobald es technisch wird." } },
            { tag: "05", title: { en: "Whitelist support", de: "Whitelist-Support" }, text: { en: "Helps newcomers get started and checks accounts for ban evasion.", de: "Hilft Neuen beim Einstieg und prüft Accounts auf Bann-Umgehung." } },
          ] },
          { type: "quote", label: { en: "Our principle", de: "Unser Grundsatz" }, text: { en: "If you have the time and the headspace, you help. If not, nobody holds it against you.", de: "Wer Zeit und den Kopf frei hat, hilft mit. Wer nicht, dem nimmt das niemand übel." } },
          { type: "list", title: { en: "How we coordinated", de: "So haben wir uns abgestimmt" }, items: [
            { en: "Internal team chats for day-to-day work", de: "Interne Teamchats für den Alltag" },
            { en: "Regular team meetings on changes, events and tasks", de: "Regelmäßige Teammeetings zu Änderungen, Events und Aufgaben" },
            { en: "Direct contact when things had to move fast", de: "Direkter Kontakt, wenn es schnell gehen musste" },
          ] },
        ],
      },
      {
        id: "support",
        name: { en: "Support with a system", de: "Support mit System" },
        nav: "Support",
        lead: { en: "One simple rule: if you can't solve it, pass it up to the next role.", de: "Einfache Regel: Wer es nicht lösen kann, gibt an die nächste Rolle weiter." },
        blocks: [
          { type: "flow", items: [
            { en: "Open a ticket", de: "Ticket eröffnen" },
            "Whitelist-Support",
            { en: "Player support", de: "Spielersupport" },
            { kind: "up", text: { en: "Team management", de: "Teamverwaltung" } },
            { kind: "done", text: { en: "Owner", de: "Inhaber" } },
          ], note: { label: { en: "Side route:", de: "Seitenweg:" }, text: { en: "Player support passes technical questions straight to technical support.", de: "Technische Fragen gibt der Spielersupport direkt an den Techniksupport weiter." } } },
          { type: "text", paragraphs: [
            { en: "For special cases we also offered voice support, but only after a ticket was opened. At least in theory: in practice, many people tried to get straight into voice support anyway.", de: "Für besondere Fälle gab es zusätzlich Voice-Support, aber nur nach einem Ticket. Zumindest in der Theorie: In der Praxis versuchten viele, direkt in den Voice-Support zu kommen." },
          ] },
        ],
      },
      {
        id: "anticheat",
        name: { en: "The anticheat", de: "Das Anticheat" },
        lead: { en: "Deadeye Anticheat: tested against real cheats, fast and tightly connected to our code.", de: "Deadeye Anticheat: getestet gegen echte Cheats, schnell und eng mit unserem Code verzahnt." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "Detection runs on the server wherever possible, so a modified client can't simply switch it off. Every module can be toggled and tuned on its own, with separate log, kick and ban settings and exemptions for groups and zones. Because the code was our own, we could connect it directly to the server and rule out false positives.", de: "Die Erkennung läuft wo immer möglich auf dem Server, damit ein manipuliertes Spiel sie nicht einfach abschalten kann. Jedes Modul lässt sich einzeln an- und abschalten und mit eigenen Einstellungen für Log, Kick und Bann versehen, mit Ausnahmen für Gruppen und Zonen. Weil der Code unser eigener war, konnten wir ihn direkt mit dem Server verbinden und Fehlalarme gezielt ausschließen." },
          ] },
          { type: "code", file: "config.lua", firstLine: 71, alt: { en: "Excerpt from config.lua: detection modules, each switched on with true", de: "Ausschnitt aus config.lua: Erkennungsmodule, jedes mit true eingeschaltet" },
            code: "--MODULES\nConfig.Modules = {\n    Antirapidfire    = true,\n    AntiInjection    = true,\n    AntiInvincible   = true,\n    AntiFreecam      = true, --(ALPHA)\n    AntiInvisible    = true,\n    AntiKillaura     = true,\n    EntityBlacklist  = true," },
          { type: "list", title: { en: "Key building blocks", de: "Die wichtigsten Bausteine" }, items: [
            { en: "25+ detection modules, from godmode and invisibility to triggerbots and injected resources", de: "25+ Erkennungsmodule, von Godmode und Unsichtbarkeit bis Triggerbot und injizierten Ressourcen" },
            { en: "Lasting bans across license, Steam, Discord, IP and hardware: a new account on the same machine is recognised", de: "Dauerhafte Banns über Lizenz, Steam, Discord, IP und Hardware: ein neuer Account auf demselben Rechner wird erkannt" },
            { en: "Own clientloader: client code is sent at runtime and executed in memory only", de: "Eigener Clientloader: Client-Code wird zur Laufzeit übertragen und nur im Speicher ausgeführt" },
            { en: "Discord integration with per-module logs, role check and a priority queue", de: "Discord-Anbindung mit Logs pro Modul, Rollenprüfung und Prioritäts-Warteschlange" },
          ] },
        ],
      },
      {
        id: "pressure",
        name: { en: "Under pressure", de: "Unter Druck" },
        lead: { en: "When things are on fire, speed and precision count at the same time.", de: "Wenn es brennt, zählen Tempo und Präzision gleichzeitig." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "Many cheaters deliberately went after streamers: disrupting a live stream shows the project in the worst light to thousands of viewers. That called for fast, precise action, even when the anticheat didn't yet recognise a new cheat. And with influential cheaters, the question was often whether an instant ban would only bring more cheaters to the server.", de: "Viele Cheater hatten es gezielt auf Streamer abgesehen: Wer live gestört wird, zeigt das Projekt vor tausenden Zuschauern im schlechtesten Licht. Dann musste schnell und präzise gehandelt werden, auch wenn das Anticheat einen neuen Cheat noch nicht erkannte. Und bei einflussreichen Cheatern stellte sich oft die Frage, ob ein sofortiger Bann nur noch mehr Cheater auf den Server holt." },
          ] },
          { type: "list", title: { en: "The case of the mole", de: "Der Fall mit dem Maulwurf" }, items: [
            { en: "Right at the start, while the anticheat was still young: a talented cheater put a lot of work into our server. He kept creating new identities, spoofed his hardware IDs and hid among the other players. Every time, we had to find and ban him by hand.", de: "Ganz am Anfang, das Anticheat war noch jung: Ein talentierter Cheater steckte viel Arbeit in unseren Server. Er erfand ständig neue Identitäten, fälschte seine Hardware-IDs und tauchte zwischen den anderen Spielern unter. Wir mussten ihn jedes Mal von Hand finden und bannen." },
            { en: "A friend of his also played on our server and felt he was going too far. He warned me every time before the cheater joined and, when he knew it, gave me the new account name.", de: "Ein Freund von ihm spielte ebenfalls bei uns und fand, dass er zu weit ging. Er warnte mich jedes Mal, bevor der Cheater auf den Server kam, und nannte mir, wenn er sie kannte, den neuen Accountnamen." },
            { en: "I had the new identity and could have banned him right away. But what does a ban that comes too fast give away?", de: "Ich hatte die neue Identität und hätte sofort bannen können. Aber was verrät ein Bann, der zu schnell kommt?" },
          ] },
          { type: "dilemma", sides: [
            { title: { en: "Ban right away", de: "Sofort bannen" }, items: [
              { pro: { en: "Players get peace straight away", de: "Die Spieler haben sofort Ruhe" } },
              { con: { en: "The cheater suspects a mole and learns from it", de: "Der Cheater ahnt, dass es einen Maulwurf gibt, und lernt daraus" } },
              { con: { en: "The most valuable source may be gone", de: "Die wertvollste Quelle ist womöglich weg" } },
            ] },
            { title: { en: "Hold off on the ban", de: "Nicht sofort bannen" }, chosen: true, badge: { en: "my decision", de: "meine Entscheidung" }, items: [
              { pro: { en: "The mole stays protected and keeps trusting me", de: "Der Maulwurf bleibt geschützt und vertraut mir weiter" } },
              { pro: { en: "The cheater doesn't know that we know", de: "Der Cheater weiß nicht, dass wir Bescheid wissen" } },
              { con: { en: "Players get frustrated and may look for other servers", de: "Spieler sind genervt und suchen sich womöglich andere Server" } },
            ] },
          ] },
          { type: "text", paragraphs: [
            { en: "I decided against the instant ban. The cheater would have made a new account right away anyway, only then without any warning for us. And had he distanced himself from his group, no more tips would have come in the future either. A quick ban would only have helped briefly; protecting the source helped every player for longer.", de: "Ich habe mich gegen den sofortigen Bann entschieden. Der Cheater hätte ohnehin sofort einen neuen Account angelegt, dann aber ohne Vorwarnung für uns. Und hätte er sich von seiner Gruppe distanziert, wären auch künftig keine Hinweise mehr gekommen. Ein schneller Bann hätte also nur kurz geholfen. Die Quelle zu schützen half allen Spielern länger." },
            { en: "The price was frustrated players, and I accepted it deliberately. It wasn't an easy call.", de: "Der Preis dafür waren genervte Spieler, und den habe ich bewusst in Kauf genommen. Leicht gefallen ist mir das nicht." },
          ] },
          { type: "quote", label: { en: "Looking back", de: "Rückblick" }, text: { en: "Always making the right call in situations like these wasn't easy, but it was a very valuable lesson.", de: "In solchen Situationen stets die richtige Entscheidung zu treffen, war nicht einfach, aber eine sehr wertvolle Lektion." } },
        ],
      },
      {
        id: "learned",
        name: { en: "What I took away", de: "Was ich mitnehme" },
        lead: { en: "Four things I bring to every team today.", de: "Vier Dinge, die ich heute in jedes Team mitbringe." },
        blocks: [
          { type: "cards", layout: "two", items: [
            { title: { en: "Leadership", de: "Führung" }, text: { en: "Keeping a team of up to 17 people in five roles together, without any rota.", de: "Ein Team von bis zu 17 Leuten in fünf Rollen zusammenhalten, ganz ohne Dienstplan." } },
            { title: { en: "Care", de: "Sorgfalt" }, text: { en: "A mistake hits thousands of players at once, a false ban a real person. So test first, then roll out.", de: "Ein Fehler trifft sofort tausende Spieler, ein falscher Bann eine echte Person. Also erst testen, dann ausrollen." } },
            { title: { en: "Speed with precision", de: "Tempo mit Präzision" }, text: { en: "Acting fast without getting sloppy.", de: "Schnell handeln, ohne dabei ungenau zu werden." } },
            { title: { en: "Weighing it up", de: "Abwägen" }, text: { en: "Making calls where every option has a cost.", de: "Entscheidungen treffen, bei denen jede Option einen Preis hat." } },
          ] },
        ],
      },
    ],
    end: { en: "Questions about this time? Happy to tell you more.", de: "Fragen zu dieser Zeit? Ich erzähle gern mehr." },
  },

  "npc-workshop": {
    title: "NPC Workshop",
    label: "Case study · Design Thinking",
    pitch: {
      en: "You've just started at a game studio, and the NPCs of its castle game are broken. Fix them by wiring sensors, logic gates and actions together, no coding needed.",
      de: "Du hast gerade in einem Spielestudio angefangen, und die NPCs seines Burgspiels sind kaputt. Repariere sie, indem du Sensoren, Logikgatter und Aktionen verdrahtest, ganz ohne Programmieren.",
    },
    intro: {
      en: "A browser game that teaches students aged 16 and up the basics of digital logic: signals 0/1 and the gates AND, OR and NOT. The test scene shows right away whether the NPC reacts correctly.",
      de: "Ein Browserspiel, das Schülern ab 16 die Grundlagen der Digitaltechnik beibringt: Signale 0/1 und die Gatter UND, ODER und NICHT. Die Testszene zeigt sofort, ob der NPC richtig reagiert.",
    },
    facts: [
      { k: { en: "Role", de: "Rolle" }, v: { en: "Developer of the digital prototype, part of a 3-person team", de: "Entwickler des digitalen Prototyps, Teil eines 3er-Teams" } },
      { k: { en: "Course", de: "Kurs" }, v: { en: "Design Thinking, Software Engineering (SEB), Hochschule Heilbronn – TechCampus Sontheim, winter term 2026/27", de: "Design Thinking, Software Engineering (SEB), Hochschule Heilbronn – TechCampus Sontheim, Wintersemester 2026/27" } },
      { k: { en: "Timeframe", de: "Zeitraum" }, v: { en: "Oct 2026 – Feb 2027", de: "Okt. 2026 – Feb. 2027" } },
      { k: { en: "Built with", de: "Gebaut mit" }, v: { en: "Vanilla JavaScript · SVG · no build step", de: "Vanilla JavaScript · SVG · ohne Build-Schritt" } },
    ],
    live: "https://npcworkshop.pharelljay.me",
    liveLabel: { en: "Play it live", de: "Live spielen" },
    repo: "https://github.com/PharellJay/NPCWorkshop",
    section: "coursework",
    screenshot: {
      src: "assets/npc-workshop/game-main-menu.webp", width: 1127, height: 796,
      alt: {
        en: "The NPC Workshop main menu: title and pitch, an AND gate lighting a lamp, the Wild West world map with level stations, and the badges “What have I learned?”",
        de: "Das Hauptmenü des NPC Workshop: Titel und Kurzbeschreibung, ein UND-Gatter, das eine Lampe leuchten lässt, die Wildwest-Weltkarte mit Level-Stationen und die Abzeichen „Was habe ich gelernt?“",
      },
    },
    stats: [
      { value: "6", label: { en: "student interviews", de: "Schülerinterviews" } },
      { value: "6", label: { en: "key insights", de: "Kernerkenntnisse" } },
      { value: "7", label: { en: "levels in 2 worlds", de: "Level in 2 Welten" } },
      { value: "45–60", label: { en: "minutes of play", de: "Minuten Spielzeit" } },
    ],
    challenge: { en: "How might we make computer science more exciting for students?", de: "Wie könnten wir Informatik für Schüler spannender machen?" },
    seo: {
      description: {
        en: "Case study: a browser game that teaches students logic gates, built by a team of three with Design Thinking, from interviews to a playable prototype.",
        de: "Case Study: ein Browserspiel, das Schülern Logikgatter beibringt, im Dreierteam per Design Thinking entwickelt, von Interviews bis zum Prototyp.",
      },
      ogTitle: { en: "NPC Workshop · Case study", de: "NPC Workshop · Case Study" },
      headline: { en: "NPC Workshop: Design Thinking case study", de: "NPC Workshop: Case Study zu Design Thinking" },
      ogDescription: {
        en: "A browser game that teaches students logic gates, from six student interviews to a playable prototype: the Design Thinking process behind it.",
        de: "Ein Browserspiel, das Schülern Logikgatter beibringt, von sechs Schülerinterviews bis zum spielbaren Prototyp: der Design-Thinking-Prozess dahinter.",
      },
      ogImage: "assets/npc-workshop/og-image.jpg",
      ogImageAlt: { en: "The NPC Workshop main menu: an AND gate lighting a lamp and the mentor robot Bit", de: "Das Hauptmenü des NPC Workshop: ein UND-Gatter, das eine Lampe leuchten lässt, und der Mentor-Roboter Bit" },
    },
    phases: [
      {
        id: "empathize",
        name: "Empathize",
        when: { en: "Oct 29 & Nov 10, 2026", de: "29. Okt. & 10. Nov. 2026" },
        lead: { en: "We started by talking to the people the game is for.", de: "Wir haben mit denen angefangen, für die das Spiel ist: mit Schülern." },
        blocks: [
          { type: "stats", items: [
            { value: "6", label: { en: "interviews", de: "Interviews" } },
            { value: "14–17", label: { en: "years old", de: "Jahre alt" } },
            { value: "2", label: { en: "school types", de: "Schularten" } },
          ] },
          { type: "text", paragraphs: [
            { en: "Six interviews with students aged 14 to 17: from a vocational college with a business & IT track, and from a Year 9 class with the science & technology profile (NwT), among others at a Gymnasium.", de: "Sechs Interviews mit Schülern zwischen 14 und 17: von einem beruflichen Gymnasium mit Profil Wirtschaftsinformatik und aus einer 9. Klasse mit NwT-Profil, unter anderem an einem allgemeinbildenden Gymnasium." },
            { en: "The interview guide mixed open questions with rating scales on interest in computer science, previous experiences, self-confidence, ideas about IT jobs and gaming habits. All interviews were transcribed and anonymised; quotes from them stay private on purpose.", de: "Der Interviewleitfaden mischte offene Fragen mit Skalen zu Interesse an Informatik, bisherigen Erfahrungen, Selbstvertrauen, Vorstellungen von IT-Berufen und Spielgewohnheiten. Alle Interviews wurden transkribiert und anonymisiert; Zitate daraus bleiben bewusst privat." },
          ] },
        ],
      },
      {
        id: "define",
        name: "Define",
        lead: { en: "From a pile of statements to one clear question: who exactly are we designing for?", de: "Von einem Berg an Aussagen zu einer klaren Frage: Für wen genau gestalten wir?" },
        blocks: [
          { type: "text", title: "Clustering", paragraphs: [
            { en: "From every interview we pulled out statements (observation) and the needs behind them (interpretation), then derived six traits: interest in computer science, wanting to understand how technology works, self-confidence, experiences of failure, the image of an IT job and social play. Three groups emerged:", de: "Aus jedem Interview haben wir Aussagen (Beobachtung) und die Bedürfnisse dahinter (Interpretation) herausgezogen und daraus sechs Merkmale abgeleitet: Interesse an Informatik, verstehen wollen, wie Technik funktioniert, Selbstvertrauen, Misserfolgserlebnisse, das Bild vom IT-Beruf und gemeinsames Spielen. Drei Gruppen haben sich gezeigt:" },
          ] },
          { type: "cards", items: [
            { tag: "A", title: { en: "Interested despite setbacks", de: "Interessiert trotz Rückschlägen" }, text: { en: "Curious and wants to understand how technology works, but held back by concrete failures, so computer science feels like “not for me”.", de: "Neugierig und will verstehen, wie Technik funktioniert, wird aber von konkreten Misserfolgen ausgebremst, sodass sich Informatik nach „nichts für mich“ anfühlt." }, badge: { en: "Our target group", de: "Unsere Zielgruppe" } },
            { tag: "B", title: { en: "Use-oriented", de: "Nutzungsorientiert" }, text: { en: "Computer science is mainly a compulsory subject. Technology is there to be used, not understood.", de: "Informatik ist vor allem Pflichtfach. Technik ist zum Benutzen da, nicht zum Verstehen." } },
            { tag: "C", title: { en: "Interested and confident", de: "Interessiert und selbstsicher" }, text: { en: "Computer science already fits, built on positive experiences.", de: "Informatik passt schon, aufgebaut auf positiven Erfahrungen." } },
          ] },
          { type: "text", paragraphs: [
            { en: "Across all groups, almost everyone prefers playing in a team, and whoever keeps losing stops. We chose cluster A: the interest is there, but it is blocked by hurdles that a game can actually address.", de: "Über alle Gruppen hinweg spielen fast alle lieber im Team, und wer ständig verliert, hört auf. Wir haben uns für Cluster A entschieden: Das Interesse ist da, wird aber von Hürden blockiert, die ein Spiel tatsächlich angehen kann." },
          ] },
          { type: "cards", title: { en: "Key insights", de: "Kernerkenntnisse" }, items: [
            { tag: "E1", title: { en: "Basics before jargon", de: "Grundlagen vor Fachbegriffen" }, text: { en: "The entry has to start with the basics; technical terms come after.", de: "Der Einstieg muss bei den Grundlagen anfangen; Fachbegriffe kommen danach." } },
            { tag: "E2", title: { en: "One mistake mustn't break everything", de: "Ein Fehler darf nicht alles kaputt machen" }, text: { en: "So far, a single mistake feels like everything is wrong.", de: "Bisher fühlt sich ein einzelner Fehler an, als wäre alles falsch." } },
            { tag: "E3", title: { en: "“You need talent for that”", de: "„Dafür braucht man Talent“" }, text: { en: "Whoever has failed explains it with a lack of talent and counts themselves out.", de: "Wer gescheitert ist, erklärt das mit fehlendem Talent und zählt sich selbst aus." } },
            { tag: "E4", title: { en: "Curious about what's behind it", de: "Neugierig auf das Dahinter" }, text: { en: "For example, how NPCs in games react to situations. Understanding instead of memorising.", de: "Zum Beispiel, wie NPCs in Spielen auf Situationen reagieren. Verstehen statt auswendig lernen." } },
            { tag: "E5", title: { en: "Puzzling together gives confidence", de: "Gemeinsam knobeln gibt Sicherheit" }, text: { en: "Talking it through, and laughing about mistakes together.", de: "Darüber reden und gemeinsam über Fehler lachen." } },
            { tag: "E6", title: { en: "Constant losing kills motivation", de: "Ständiges Verlieren tötet die Motivation" }, text: { en: "It takes regular moments of success.", de: "Es braucht regelmäßige Erfolgserlebnisse." } },
          ] },
          { type: "figure", title: "Persona",
            src: "assets/npc-workshop/persona-lena.png", pdf: "assets/npc-workshop/persona-lena.pdf",
            alt: {
              en: "Persona Lena, 16: profile, how her interest in computer science dropped with Arduino as the turning point, her attitude towards computer science, what holds her back and what drives her, her gaming habits and what the game has to do for her",
              de: "Persona Lena, 16: Steckbrief, wie ihr Interesse an Informatik mit Arduino als Wendepunkt gesunken ist, ihre Haltung zur Informatik, was sie bremst und was sie antreibt, ihre Spielgewohnheiten und was das Spiel für sie leisten muss",
            },
            caption: {
              en: "Lena, 16, “the curious one who got left behind”: fictional, condensed from several interviews. Quotes and personal details are paraphrased in this public version. Document in German.",
              de: "Lena, 16, „die Neugierige, die abgehängt wurde“: fiktiv, verdichtet aus mehreren Interviews. Zitate und persönliche Details sind in dieser öffentlichen Fassung umschrieben.",
            } },
          { type: "quote", label: "Point of view", text: {
            en: "Lena wants to finally understand how the technology behind the things that make her curious works. But when she started, she was overwhelmed without the basics and with untranslated technical terms, every small mistake brought everything to a halt, and since then she believes you need talent for it.",
            de: "Lena will endlich verstehen, wie die Technik hinter den Dingen funktioniert, die sie neugierig machen. Doch beim Einstieg war sie ohne Grundlagen und mit unübersetzten Fachbegriffen überfordert, jeder kleine Fehler brachte alles zum Stillstand, und seitdem glaubt sie, man brauche dafür Talent.",
          } },
          { type: "text", title: { en: "Topic: digital logic", de: "Thema: Digitaltechnik" }, paragraphs: [
            { en: "Signals 0/1, the gates AND, OR and NOT, simple circuits. This is exactly where Lena dropped out: at its core, Arduino is about digital signals (button on/off, LED on/off). The topic ties into the science & technology class, can be taught entirely without programming and is small enough for a game.", de: "Signale 0/1, die Gatter UND, ODER und NICHT, einfache Schaltungen. Genau hier ist Lena ausgestiegen: Im Kern geht es bei Arduino um digitale Signale (Taster an/aus, LED an/aus). Das Thema knüpft an den NwT-Unterricht an, lässt sich komplett ohne Programmieren vermitteln und ist klein genug für ein Spiel." },
          ] },
          { type: "list", title: { en: "Learning goals", de: "Lernziele" }, intro: { en: "After playing, Lena can …", de: "Nach dem Spielen kann Lena …" }, items: [
            { en: "explain that digital circuits work with two states (0/1), and tell inputs (sensors) from outputs (actions)", de: "erklären, dass digitale Schaltungen mit zwei Zuständen (0/1) arbeiten, und Eingänge (Sensoren) von Ausgängen (Aktionen) unterscheiden" },
            { en: "predict the output of AND, OR and NOT and record it in a truth table", de: "den Ausgang von UND, ODER und NICHT vorhersagen und in einer Wahrheitstabelle festhalten" },
            { en: "combine several gates into a circuit for an everyday rule", de: "mehrere Gatter zu einer Schaltung für eine Alltagsregel kombinieren" },
            { en: "narrow down a faulty circuit step by step instead of starting over", de: "eine fehlerhafte Schaltung Schritt für Schritt eingrenzen, statt von vorn anzufangen" },
          ] },
          { type: "text", title: { en: "Impact goal", de: "Wirkungsziel" }, paragraphs: [
            { en: "Lena sees mistakes as a normal part of solving a problem, and trusts herself again to work on circuits, for example on an Arduino.", de: "Lena sieht Fehler als normalen Teil des Problemlösens und traut sich wieder zu, an Schaltungen zu arbeiten, zum Beispiel an einem Arduino." },
          ] },
          { type: "quote", label: "How might we", text: {
            en: "How might we give Lena, who lost track when starting with Arduino, insights into digital logic through a game, so that she understands how logic gates turn input signals into an output, and trusts herself again to try out circuits on her own?",
            de: "Wie könnten wir Lena, die beim Einstieg mit Arduino den Anschluss verloren hat, durch ein Spiel Einblicke in die Digitaltechnik geben, sodass sie versteht, wie Logikgatter aus Eingangssignalen einen Ausgang machen, und sich wieder zutraut, Schaltungen selbst auszuprobieren?",
          } },
        ],
      },
      {
        id: "ideate",
        name: "Ideate",
        when: { en: "Nov 19, 2026", de: "19. Nov. 2026" },
        lead: { en: "Many rough ideas, fast, then narrowed down to one concept.", de: "Viele grobe Ideen, schnell, dann eingegrenzt auf ein Konzept." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "As our team method we researched and presented Quick Sketching: instead of writing ideas down, you sketch them roughly under time pressure (for example Crazy 8s: 8 ideas in 8 minutes), keep drawing on each other's sketches and rate them by dot voting.", de: "Als Teammethode haben wir Quick Sketching recherchiert und vorgestellt: Statt Ideen aufzuschreiben, skizziert man sie grob unter Zeitdruck (zum Beispiel Crazy 8s: 8 Ideen in 8 Minuten), zeichnet an den Skizzen der anderen weiter und bewertet per Dot-Voting." },
          ] },
          { type: "flow", title: { en: "The ideation session", de: "Die Ideenfindung" }, items: [
            { en: "Collect ideas", de: "Ideen sammeln" }, { en: "Cluster", de: "Clustern" }, "Dot-Voting", { en: "3 favourites", de: "3 Favoriten" }, { en: "1 concept", de: "1 Konzept" },
          ] },
          { type: "figure", title: { en: "Result: the concept brief", de: "Ergebnis: der Konzeptsteckbrief" },
            src: "assets/npc-workshop/konzept-steckbrief.png", pdf: "assets/npc-workshop/konzept-steckbrief.pdf",
            alt: {
              en: "Concept brief NPC Workshop: game name, persona and how-might-we question, learning goals, game idea, goal and characters, core game loop, mechanics, organisation, a sketch, and open questions and assumptions",
              de: "Konzeptsteckbrief NPC Workshop: Spielname, Persona und How-might-we-Frage, Lernziele, Spielidee, Ziel und Figuren, Core Game Loop, Mechaniken, Organisation, eine Skizze sowie offene Fragen und Annahmen",
            },
            caption: {
              en: "Game idea, core loop, mechanics, a sketch, and the open questions and assumptions to test. Document in German.",
              de: "Spielidee, Core Loop, Mechaniken, eine Skizze und die offenen Fragen und Annahmen, die getestet werden sollen.",
            } },
        ],
      },
      {
        id: "prototype",
        name: "Prototype",
        when: { en: "From Nov 25, 2026", de: "Ab 25. Nov. 2026" },
        lead: {
          en: "The brief planned a paper prototype, with one team member playing “the computer”. We built a digital prototype in the browser instead: it was quicker to change, so it could go through many more iterations.",
          de: "Der Steckbrief sah einen Papierprototyp vor, bei dem ein Teammitglied „den Computer“ spielt. Wir haben stattdessen einen digitalen Prototyp im Browser gebaut: Er ließ sich schneller ändern und konnte so viel mehr Iterationen durchlaufen.",
        },
        blocks: [
          { type: "steps", title: { en: "Iterations", de: "Iterationen" }, items: [
            { title: { en: "The first version wasn't intuitive", de: "Die erste Version war nicht intuitiv" }, text: { en: "The switches looked like the answer, although the test run checked every situation by itself. Next, players set and tested each situation one by one, so the truth table came from their own testing.", de: "Die Schalter sahen aus wie die Antwort, obwohl der Testlauf jede Situation selbst prüfte. Danach haben Spieler jede Situation einzeln eingestellt und getestet, sodass die Wahrheitstabelle aus ihren eigenen Tests entstand." } },
            { title: { en: "Testing one by one was tedious", de: "Einzeln testen war mühsam" }, text: { en: "Four test runs per circuit, and back to the start after every change. Now “Test run” plays through all situations in a row: the switches visibly follow along, the scene shows each situation and the checklist fills up line by line, so it's clear the result doesn't depend on the switch positions.", de: "Vier Testläufe pro Schaltung und nach jeder Änderung zurück zum Anfang. Jetzt spielt „Testlauf“ alle Situationen nacheinander durch: Die Schalter laufen sichtbar mit, die Szene zeigt jede Situation und die Checkliste füllt sich Zeile für Zeile, sodass klar ist, dass das Ergebnis nicht von der Schalterstellung abhängt." } },
            { title: { en: "Level 1 becomes a guided tutorial", de: "Level 1 wird ein geführtes Tutorial" }, text: { en: "Bit, the mentor robot, helps right next to the control you need next.", de: "Bit, der Mentor-Roboter, hilft direkt neben dem Bedienelement, das man als Nächstes braucht." } },
            { title: { en: "Gates get their real names", de: "Gatter bekommen ihre echten Namen" }, text: { en: "Neutral names (“Block 1/2”) were confusing, so the gates are called AND, OR and NOT from the start.", de: "Neutrale Namen („Block 1/2“) haben verwirrt, also heißen die Gatter von Anfang an UND, ODER und NICHT." } },
            { title: { en: "Around the core", de: "Rund um den Kern" }, text: { en: "Mission briefs, a main menu, badges, a certificate, German and English, and a landscape layout for phones so you don't have to scroll.", de: "Missionsbriefe, ein Hauptmenü, Abzeichen, eine Urkunde, Deutsch und Englisch und ein Querformat-Layout fürs Handy, damit man nicht scrollen muss." } },
          ] },
          { type: "table", title: { en: "From interview to game mechanic", de: "Vom Interview zur Spielmechanik" }, head: [{ en: "Insight", de: "Erkenntnis" }, { en: "Requirement", de: "Anforderung" }, { en: "In the game", de: "Im Spiel" }], rows: [
            [{ en: "E1 Basics before jargon", de: "E1 Grundlagen vor Fachbegriffen" }, { en: "Start without prior knowledge", de: "Einstieg ohne Vorwissen" }, { en: "Level 1 as a step-by-step tutorial; missions in everyday language; one new gate per level", de: "Level 1 als Schritt-für-Schritt-Tutorial; Missionen in Alltagssprache; ein neues Gatter pro Level" }],
            [{ en: "E2 One mistake mustn't break everything", de: "E2 Ein Fehler darf nicht alles kaputt machen" }, { en: "Mistakes are harmless", de: "Fehler sind harmlos" }, { en: "Unlimited test runs, no game over; the checklist shows exactly which situation is wrong; Bit gives a concrete hint", de: "Unbegrenzte Testläufe, kein Game Over; die Checkliste zeigt genau, welche Situation falsch ist; Bit gibt einen konkreten Hinweis" }],
            [{ en: "E3 “You need talent for that”", de: "E3 „Dafür braucht man Talent“" }, { en: "Experience success step by step", de: "Erfolg Schritt für Schritt erleben" }, { en: "Rising difficulty; badges in first person (“I know: AND only gives 1 if …”); a certificate", de: "Steigende Schwierigkeit; Abzeichen in der Ich-Form („Ich weiß: UND gibt nur 1, wenn …“); eine Urkunde" }],
            [{ en: "E4 Curious about what's behind it", de: "E4 Neugierig auf das Dahinter" }, { en: "Show the technology behind familiar things", de: "Die Technik hinter Bekanntem zeigen" }, { en: "Repair the NPCs of a game; signals light up live on the wires and the lamp", de: "Die NPCs eines Spiels reparieren; Signale leuchten live auf den Drähten und der Lampe" }],
            [{ en: "E5 Puzzling together", de: "E5 Gemeinsam knobeln" }, { en: "Teamwork and aha moments", de: "Teamarbeit und Aha-Momente" }, { en: "Made for 1–2 players per device; funny mishaps in the scenes (“False alarm?!”, “Zzz …”)", de: "Für 1–2 Spieler pro Gerät gemacht; lustige Pannen in den Szenen („Fehlalarm?!“, „Zzz …“)" }],
            [{ en: "E6 Constant losing", de: "E6 Ständiges Verlieren" }, { en: "Win early", de: "Früh gewinnen" }, { en: "Short, guided first levels; every correct situation turns green right away and gets praise; a badge for every level solved", de: "Kurze, geführte erste Level; jede richtige Situation wird sofort grün und gelobt; ein Abzeichen für jedes gelöste Level" }],
          ] },
          { type: "table", title: { en: "Where we deviated from the concept brief", de: "Wo wir vom Konzeptsteckbrief abgewichen sind" }, collapsed: true, head: [{ en: "In the brief", de: "Im Steckbrief" }, { en: "In the game", de: "Im Spiel" }, { en: "Why", de: "Warum" }], rows: [
            [{ en: "Paper prototype, a team member plays “the computer”", de: "Papierprototyp, ein Teammitglied spielt „den Computer“" }, { en: "Digital prototype in the browser", de: "Digitaler Prototyp im Browser" }, { en: "Quicker to change digitally, so it could improve over more iterations", de: "Digital schneller zu ändern, so konnte er sich über mehr Iterationen verbessern" }],
            [{ en: "Bit names technical terms only after trying things out", de: "Bit nennt Fachbegriffe erst nach dem Ausprobieren" }, { en: "The gates are called AND, OR and NOT from the start", de: "Die Gatter heißen von Anfang an UND, ODER und NICHT" }, { en: "Neutral names (“Block 1/2”) were confusing and too unfriendly while trying things out", de: "Neutrale Namen („Block 1/2“) haben verwirrt und waren beim Ausprobieren zu unfreundlich" }],
            [{ en: "A new gate per chapter", de: "Ein neues Gatter pro Kapitel" }, { en: "A new gate per level; a chapter is a world with several levels", de: "Ein neues Gatter pro Level; ein Kapitel ist eine Welt mit mehreren Leveln" }, { en: "Difficulty rises in smaller steps", de: "Die Schwierigkeit steigt in kleineren Schritten" }],
            [{ en: "NPC order: gate guard (AND), lantern (NOT), tower guard (OR), merchant", de: "NPC-Reihenfolge: Torwache (UND), Laterne (NICHT), Turmwache (ODER), Händler" }, { en: "The tower guard (OR) comes as level 2, before the lantern (NOT)", de: "Die Turmwache (ODER) kommt als Level 2, vor der Laterne (NICHT)" }, { en: "OR has two inputs like AND; NOT is a new kind of part with a single input", de: "ODER hat wie UND zwei Eingänge; NICHT ist eine neue Art von Bauteil mit nur einem Eingang" }],
            [{ en: "NPCs of a castle game", de: "NPCs eines Burgspiels" }, { en: "Chapter 1 castle, plus chapter 2 “Wild West” with three sensors", de: "Kapitel 1 Burg, dazu Kapitel 2 „Wilder Westen“ mit drei Sensoren" }, { en: "Its own theme per chapter (confirmed by the team); three sensors are the next step in difficulty", de: "Ein eigenes Thema pro Kapitel (vom Team bestätigt); drei Sensoren sind die nächste Schwierigkeitsstufe" }],
            [{ en: "Signal magnifier: check 0/1 on every wire", de: "Signallupe: 0/1 auf jedem Draht prüfen" }, { en: "No magnifier; every wire shows its signal live", de: "Keine Lupe; jeder Draht zeigt sein Signal live" }, { en: "Since every signal is visible anyway, a separate tool would be redundant", de: "Da jedes Signal ohnehin sichtbar ist, wäre ein eigenes Werkzeug überflüssig" }],
            [{ en: "Pair mode: one builds, one predicts", de: "Paarmodus: einer baut, einer sagt vorher" }, { en: "No separate mode; made for 1–2 players per device", de: "Kein eigener Modus; für 1–2 Spieler pro Gerät gemacht" }, { en: "Two people at one device works without a mode, they just talk it through", de: "Zwei Leute an einem Gerät klappt auch ohne Modus, sie sprechen sich einfach ab" }],
          ] },
          { type: "stats", title: { en: "The prototype today", de: "Der Prototyp heute" }, items: [
            { value: "7", label: { en: "levels in 2 worlds", de: "Level in 2 Welten" } },
            { value: "9", label: { en: "badges", de: "Abzeichen" } },
            { value: "26", label: { en: "mishaps to collect", de: "Pannen zum Sammeln" } },
            { value: "DE / EN", label: { en: "languages", de: "Sprachen" } },
          ] },
        ],
      },
      {
        id: "test",
        name: "Test",
        when: { en: "Up next", de: "Als Nächstes" },
        status: "next",
        lead: { en: "So far the prototype has only been tried internally. Next, we test it with students from the target group.", de: "Bisher wurde der Prototyp nur intern ausprobiert. Als Nächstes testen wir ihn mit Schülern aus der Zielgruppe." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "For this there is a six-page test guide: the learning goals and eight assumptions with success criteria (for example: is lit/dark understood as 1/0 without explanation?), the session flow with a moderation script, an observation sheet, a debrief with a transfer task, and the evaluation.", de: "Dafür gibt es einen sechsseitigen Testleitfaden: die Lernziele und acht Annahmen mit Erfolgskriterien (zum Beispiel: Wird hell/dunkel ohne Erklärung als 1/0 verstanden?), den Ablauf mit Moderationsskript, einen Beobachtungsbogen, eine Nachbesprechung mit Transferaufgabe und die Auswertung." },
          ] },
          { type: "gallery", title: { en: "Test guide", de: "Testleitfaden" }, pdf: "assets/npc-workshop/testleitfaden.pdf",
            caption: { en: "Three of the six pages. Click a page to open the full guide (German).", de: "Drei der sechs Seiten. Ein Klick auf eine Seite öffnet den ganzen Leitfaden." },
            items: [
              { src: "assets/npc-workshop/testleitfaden-seite1.png", alt: { en: "Test guide page 1: learning goals and assumptions with success criteria", de: "Testleitfaden Seite 1: Lernziele und Annahmen mit Erfolgskriterien" } },
              { src: "assets/npc-workshop/testleitfaden-seite4.png", alt: { en: "Test guide: observation sheet per participant", de: "Testleitfaden: Beobachtungsbogen pro Teilnehmer" } },
              { src: "assets/npc-workshop/testleitfaden-seite5.png", alt: { en: "Test guide: debrief with ratings and a transfer task", de: "Testleitfaden: Nachbesprechung mit Bewertungen und einer Transferaufgabe" } },
            ] },
        ],
      },
    ],
    decisions: [
      { title: { en: "Web instead of Godot", de: "Web statt Godot" }, text: { en: "Vanilla JavaScript and SVG with no build step: runs on any device without installing anything, is easy to host on GitHub Pages and quick to change.", de: "Vanilla JavaScript und SVG ohne Build-Schritt: läuft auf jedem Gerät ohne Installation, lässt sich leicht auf GitHub Pages hosten und schnell ändern." } },
      { title: { en: "One test run plays every situation", de: "Ein Testlauf spielt jede Situation" }, text: { en: "Testing situations one by one was tedious and not self-explanatory. Checking live without a test run would have been too easy, since you could just wire at random.", de: "Situationen einzeln zu testen war mühsam und nicht selbsterklärend. Live zu prüfen ganz ohne Testlauf wäre zu einfach gewesen, weil man dann einfach zufällig verdrahten könnte." } },
      { title: { en: "Tiered hints after two red test runs", de: "Gestufte Hinweise nach zwei roten Testläufen" }, text: { en: "Three steps: rule, gate, solution. Only the solution costs the “All by myself” badge. Whoever gets stuck gets help instead of frustration, but tries alone first.", de: "Drei Stufen: Regel, Gatter, Lösung. Nur die Lösung kostet das Abzeichen „Ganz allein geschafft“. Wer feststeckt, bekommt Hilfe statt Frust, versucht es aber zuerst allein." } },
      { title: { en: "Mistakes become collectibles", de: "Fehler werden zu Sammelstücken" }, text: { en: "Every red line in the checklist is a named mishap that goes into a gallery, so a mistake turns into something to find instead of a failure (E2).", de: "Jede rote Zeile in der Checkliste ist eine benannte Panne, die in eine Galerie wandert. So wird ein Fehler zu etwas, das man findet, statt zu einem Scheitern (E2)." } },
      { title: { en: "A mission card instead of a letter", de: "Eine Missionskarte statt eines Briefs" }, text: { en: "Long texts put the target group off. The mission is now a chain of blocks that looks like the workbench: 31 instead of over 100 words in level 1.", de: "Lange Texte schrecken die Zielgruppe ab. Die Mission ist jetzt eine Kette aus Blöcken, die wie die Werkbank aussieht: 31 statt über 100 Wörter in Level 1." } },
      { title: { en: "A world map instead of a level list", de: "Eine Weltkarte statt einer Levelliste" }, text: { en: "An idea from the team: more playful than a list, and the landscape shows each world's theme at a glance.", de: "Eine Idee aus dem Team: verspielter als eine Liste, und die Landschaft zeigt das Thema jeder Welt auf einen Blick." } },
    ],
    next: [
      { title: { en: "Test with real players", de: "Test mit echten Spielern" }, text: { en: "Students from the target group who don't know the game yet. The test guide is ready.", de: "Schüler aus der Zielgruppe, die das Spiel noch nicht kennen. Der Testleitfaden steht." } },
      { title: { en: "More chapters and levels", de: "Mehr Kapitel und Level" }, text: { en: "The world map already says “More soon”.", de: "Auf der Weltkarte steht schon „Bald mehr“." } },
    ],
  },

  campusride: {
    title: "CampusRide",
    label: "Case study · Software Engineering",
    pitch: {
      en: "Many students drive to campus alone, while others drive the same route with empty seats. CampusRide matches drivers and passengers of one university by route and lecture times.",
      de: "Viele Studierende fahren allein zum Campus, während andere dieselbe Strecke mit leeren Sitzen fahren. CampusRide bringt Fahrer und Mitfahrer einer Hochschule nach Strecke und Vorlesungszeiten zusammen.",
    },
    intro: {
      en: "A team project in which we took an app idea through the requirements phase: from a scope statement and a product backlog of 66 user stories to 10 usage scenarios and clickable mock-ups of 53 screens. It is a design prototype, not a released app.",
      de: "Ein Teamprojekt, in dem wir eine App-Idee durch die Anforderungsphase gebracht haben: von einem Scope Statement und einem Product Backlog mit 66 User Stories bis zu 10 Nutzungsszenarien und klickbaren Mock-ups von 53 Screens. Es ist ein Design-Prototyp, keine veröffentlichte App.",
    },
    facts: [
      { k: { en: "Role", de: "Rolle" }, v: { en: "Idea owner and Product Owner, part of a 3-person team", de: "Ideengeber und Product Owner, Teil eines 3er-Teams" } },
      { k: { en: "Course", de: "Kurs" }, v: { en: "GSE1, Software Engineering (SEB), Hochschule Heilbronn – TechCampus Sontheim, winter term 2026/27", de: "GSE1, Software Engineering (SEB), Hochschule Heilbronn – TechCampus Sontheim, Wintersemester 2026/27" } },
      { k: { en: "Deliverables", de: "Ergebnisse" }, v: { en: "Scope statement · product backlog · scenarios · clickable mock-ups", de: "Scope Statement · Product Backlog · Szenarien · klickbare Mock-ups" } },
      { k: { en: "Built with", de: "Gebaut mit" }, v: { en: "HTML · CSS · JavaScript · no framework", de: "HTML · CSS · JavaScript · ohne Framework" } },
    ],
    live: "https://campusride.pharelljay.me",
    liveLabel: { en: "Try the prototype", de: "Prototyp ausprobieren" },
    repo: "https://github.com/PharellJay/CampusRide",
    section: "coursework",
    about: { "@type": "CreativeWork", name: "CampusRide – clickable mock-ups", genre: "Interactive prototype of a carpooling app", url: "https://campusride.pharelljay.me" },
    screenshot: {
      src: "assets/campusride/prototype-search-results.webp", width: 1500, height: 900,
      alt: {
        en: "The CampusRide prototype: on the left the ten scenarios, in the middle a phone with three rides from Bad Rappenau to campus, on the right what happens on this screen and the user stories it covers",
        de: "Der CampusRide-Prototyp: links die zehn Szenarien, in der Mitte ein Handy mit drei Fahrten von Bad Rappenau zum Campus, rechts was auf diesem Screen passiert und welche User Stories er abdeckt",
      },
    },
    stats: [
      { value: "81", label: { en: "backlog items", de: "Backlog-Einträge" } },
      { value: "66", label: "User Stories" },
      { value: "10", label: { en: "usage scenarios", de: "Nutzungsszenarien" } },
      { value: "53", label: { en: "mobile screens", de: "mobile Screens" } },
    ],
    challenge: {
      en: "How can students and staff who drive the same way to campus share the ride, and only with people from their own university?",
      de: "Wie können Studierende und Beschäftigte, die denselben Weg zum Campus fahren, die Fahrt teilen, und zwar nur mit Leuten ihrer eigenen Hochschule?",
    },
    seo: {
      description: {
        en: "Case study: a carpooling app for students and staff, taken by a team of three from an idea card to 66 user stories, 10 scenarios and clickable mock-ups.",
        de: "Case Study: eine Mitfahr-App für Studierende und Beschäftigte, im Dreierteam von der Ideenkarte zu 66 User Stories, 10 Szenarien und klickbaren Mock-ups.",
      },
      ogTitle: { en: "CampusRide · Case study", de: "CampusRide · Case Study" },
      headline: { en: "CampusRide: Software Engineering case study", de: "CampusRide: Case Study aus dem Software Engineering" },
      ogDescription: {
        en: "From an idea card to clickable mock-ups: the requirements phase of a carpooling app for students, with scope statement, product backlog and 10 usage scenarios.",
        de: "Von der Ideenkarte zu klickbaren Mock-ups: die Anforderungsphase einer Mitfahr-App für Studierende, mit Scope Statement, Product Backlog und 10 Nutzungsszenarien.",
      },
      ogImage: "assets/campusride/og-image.jpg",
      ogImageAlt: { en: "The CampusRide prototype: scenario list, a phone with the ride search, and the scenario description", de: "Der CampusRide-Prototyp: Szenarienliste, ein Handy mit der Fahrtsuche und die Szenariobeschreibung" },
    },
    phases: [
      {
        id: "idea",
        name: { en: "Idea", de: "Idee" },
        lead: { en: "It started as one card on the course's idea board.", de: "Angefangen hat es als eine Karte auf der Ideenwand des Kurses." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "At the start of the project every student pinned an app idea to a shared TaskCards board: a short description, the main features and the value it brings. My card was CampusRide. Our team of three chose it for the project, and as the idea owner I took the role of Product Owner.", de: "Zu Projektbeginn hat jeder Studierende eine App-Idee auf eine gemeinsame TaskCards-Wand gepinnt: eine kurze Beschreibung, die Hauptfunktionen und den Nutzen. Meine Karte war CampusRide. Unser Dreierteam hat sie für das Projekt ausgewählt, und als Ideengeber habe ich die Rolle des Product Owners übernommen." },
          ] },
          { type: "quote", label: { en: "The idea card", de: "Die Ideenkarte" }, text: {
            en: "CampusRide is a mobile app that helps students and staff share rides to the university. Many students commute from villages with poor public transport and drive alone, while others drive the same route with empty seats. CampusRide matches drivers and passengers by route and lecture times, so they save money and reduce CO₂. Only university members can sign up.",
            de: "CampusRide ist eine mobile App, mit der Studierende und Beschäftigte Fahrten zur Hochschule teilen. Viele pendeln aus Dörfern mit schlechtem Nahverkehr und fahren allein, während andere dieselbe Strecke mit leeren Sitzen fahren. CampusRide bringt Fahrer und Mitfahrer nach Strecke und Vorlesungszeiten zusammen, so sparen sie Geld und CO₂. Anmelden können sich nur Hochschulangehörige.",
          } },
          { type: "cards", title: { en: "Main features on the card", de: "Hauptfunktionen auf der Karte" }, items: [
            { tag: "F1", title: { en: "Offer & find rides", de: "Fahrten anbieten & finden" }, text: { en: "Drivers post rides with route, time, free seats and price; passengers search by start, campus and arrival time. One-time or weekly.", de: "Fahrer stellen Fahrten mit Strecke, Uhrzeit, freien Plätzen und Preis ein; Mitfahrer suchen nach Start, Campus und Ankunftszeit. Einmalig oder wöchentlich." } },
            { tag: "F2", title: "Matching", text: { en: "A timetable import suggests rides that fit your lectures; filters such as non-smoking or women-only.", de: "Ein Stundenplan-Import schlägt Fahrten passend zu den Vorlesungen vor; Filter wie Nichtraucher oder nur Frauen." } },
            { tag: "F3", title: { en: "Booking & chat", de: "Buchen & Chat" }, text: { en: "Request a seat, the driver accepts or declines; in-app chat and push notifications.", de: "Platz anfragen, der Fahrer nimmt an oder lehnt ab; Chat in der App und Push-Benachrichtigungen." } },
            { tag: "F4", title: { en: "Safety", de: "Sicherheit" }, text: { en: "Sign-up with a university email address and ratings after each ride.", de: "Anmeldung mit Hochschul-E-Mail-Adresse und Bewertungen nach jeder Fahrt." } },
          ] },
          { type: "flow", title: { en: "Value & impact", de: "Nutzen & Wirkung" }, items: [
            { en: "Cheaper commuting", de: "Günstiger pendeln" }, { en: "Fewer cars on campus", de: "Weniger Autos am Campus" }, { en: "Less CO₂", de: "Weniger CO₂" },
          ] },
        ],
      },
      {
        id: "scope",
        name: "Scope",
        when: { en: "Part 1 · Nov 2026", de: "Teil 1 · Nov. 2026" },
        lead: { en: "Before writing a single user story, we pinned down what CampusRide is, who has a stake in it and what it is not.", de: "Bevor wir eine einzige User Story geschrieben haben, haben wir festgelegt, was CampusRide ist, wer ein Interesse daran hat und was es nicht ist." },
        blocks: [
          { type: "text", title: { en: "The name", de: "Der Name" }, paragraphs: [
            { en: "CampusRide says in two words what the app does: rides to and from campus. It reads the same in German and English and makes clear that the app is limited to the university community rather than general carpooling. The tagline “Share the way to uni.” stresses that every ride splits the costs.", de: "CampusRide sagt in zwei Wörtern, was die App macht: Fahrten zum und vom Campus. Der Name funktioniert auf Deutsch und Englisch und macht klar, dass die App auf die Hochschulgemeinschaft beschränkt ist und keine allgemeine Mitfahrbörse. Der Slogan „Share the way to uni.“ betont, dass sich bei jeder Fahrt die Kosten teilen." },
          ] },
          { type: "quote", label: { en: "Project goal", de: "Projektziel" }, text: {
            en: "A mobile app (Release 1) with which a verified university member can offer a ride to campus, and another member can find it, request a seat and receive a confirmation from the driver.",
            de: "Eine mobile App (Release 1), mit der ein verifiziertes Hochschulmitglied eine Fahrt zum Campus anbieten kann und ein anderes Mitglied sie finden, einen Platz anfragen und eine Bestätigung vom Fahrer erhalten kann.",
          } },
          { type: "stats", title: { en: "The scope statement", de: "Das Scope Statement" }, items: [
            { value: "14", label: { en: "stakeholder groups", de: "Stakeholder-Gruppen" } },
            { value: "9", label: { en: "deliverables", de: "Liefergegenstände" } },
            { value: "9", label: { en: "constraints & risks", de: "Einschränkungen & Risiken" } },
            { value: "8", label: { en: "assumptions", de: "Annahmen" } },
          ] },
          { type: "cards", title: { en: "Assumptions that could change the plan", de: "Annahmen, die den Plan ändern könnten" }, items: [
            { tag: "A2", title: { en: "Timetables export as iCal", de: "Stundenpläne lassen sich als iCal exportieren" }, text: { en: "If the university's timetable system can't export .ics files, timetable matching needs a custom import and moves to a later release.", de: "Kann das Stundenplansystem der Hochschule keine .ics-Dateien exportieren, braucht das Stundenplan-Matching einen eigenen Import und rückt in ein späteres Release." } },
            { tag: "A4", title: { en: "Enough drivers join", de: "Genug Fahrer machen mit" }, text: { en: "The app only works with enough rides (target: 50 per week at one campus). Otherwise passengers find nothing and leave.", de: "Die App funktioniert nur mit genug Fahrten (Ziel: 50 pro Woche an einem Campus). Sonst finden Mitfahrer nichts und springen ab." } },
            { tag: "A5", title: { en: "Prices are capped, payment happens outside the app", de: "Preise sind gedeckelt, bezahlt wird außerhalb der App" }, text: { en: "Drivers may only share their costs, so prices are capped at €0.15 per km. If a legal check asks for less, or for in-app payment, the backlog changes.", de: "Fahrer dürfen nur ihre Kosten teilen, deshalb sind die Preise auf 0,15 € pro km gedeckelt. Verlangt eine rechtliche Prüfung weniger oder eine Bezahlung in der App, ändert sich das Backlog." } },
          ] },
          { type: "list", title: { en: "Deliberately left out", de: "Bewusst weggelassen" }, intro: { en: "To keep Release 1 small, the scope statement excludes, among others:", de: "Damit Release 1 klein bleibt, schließt das Scope Statement unter anderem aus:" }, items: [
            { en: "in-app payment (kept as an epic for a later release)", de: "Bezahlung in der App (als Epic für ein späteres Release behalten)" },
            { en: "rides that don't start or end at a campus", de: "Fahrten, die nicht an einem Campus beginnen oder enden" },
            { en: "real-time GPS tracking and navigation during the ride", de: "GPS-Tracking in Echtzeit und Navigation während der Fahrt" },
            { en: "insurance, commercial drivers and taxis", de: "Versicherung, gewerbliche Fahrer und Taxis" },
            { en: "members of other universities, tablet and web apps", de: "Angehörige anderer Hochschulen, Tablet- und Web-Apps" },
          ] },
        ],
      },
      {
        id: "backlog",
        name: "Backlog",
        when: { en: "Part 1 · Nov 2026", de: "Teil 1 · Nov. 2026" },
        lead: { en: "The initial product backlog: 81 items on three levels, every one with acceptance criteria.", de: "Das erste Product Backlog: 81 Einträge auf drei Ebenen, jeder mit Akzeptanzkriterien." },
        blocks: [
          { type: "flow", title: { en: "Structure", de: "Aufbau" }, items: [
            { en: "3 themes", de: "3 Themen" }, "12 Epics", "66 User Stories", "Given / When / Then",
          ] },
          { type: "stats", items: [
            { value: "32", label: { en: "Must: Release 1 (MVP)", de: "Must: Release 1 (MVP)" } },
            { value: "34", label: { en: "Should: the release after", de: "Should: das Release danach" } },
            { value: "1–3", label: { en: "complexity per story", de: "Komplexität pro Story" } },
          ] },
          { type: "quote", label: { en: "Example: US-01", de: "Beispiel: US-01" }, text: {
            en: "As a new user, I want to register with my university email address so that only university members can join.",
            de: "Als neuer Nutzer möchte ich mich mit meiner Hochschul-E-Mail-Adresse registrieren, damit nur Hochschulangehörige mitmachen können.",
          } },
          { type: "table", title: { en: "Its acceptance criteria", de: "Ihre Akzeptanzkriterien" }, head: ["Given", "When", "Then"], rows: [
            [{ en: "an email address with an allowed university domain and a password with at least 8 characters", de: "eine E-Mail-Adresse mit erlaubter Hochschul-Domain und ein Passwort mit mindestens 8 Zeichen" }, { en: "I register", de: "ich mich registriere" }, { en: "my account is created and stays inactive until I verify my address", de: "wird mein Konto angelegt und bleibt inaktiv, bis ich meine Adresse bestätige" }],
            [{ en: "an email address with any other domain", de: "eine E-Mail-Adresse mit einer anderen Domain" }, { en: "I register", de: "ich mich registriere" }, { en: "registration is rejected and I am told that a university address is required", de: "wird die Registrierung abgelehnt und mir gesagt, dass eine Hochschuladresse nötig ist" }],
            [{ en: "the email address is already registered", de: "die E-Mail-Adresse ist schon registriert" }, { en: "I register", de: "ich mich registriere" }, { en: "registration is rejected and I am told that an account already exists", de: "wird die Registrierung abgelehnt und mir gesagt, dass es schon ein Konto gibt" }],
          ] },
          { type: "steps", title: { en: "How the backlog took shape", de: "Wie das Backlog entstanden ist" }, items: [
            { title: { en: "First draft: 95 items", de: "Erster Entwurf: 95 Einträge" }, text: { en: "4 themes, 12 epics and 79 user stories, prioritised with Must, Should and Could, including a fourth theme on sustainable commuting with an epic for impact statistics.", de: "4 Themen, 12 Epics und 79 User Stories, priorisiert nach Must, Should und Could, darunter ein viertes Thema zu nachhaltigem Pendeln mit einem Epic für Wirkungsstatistiken." } },
            { title: { en: "Cut to what the releases need: 74 items", de: "Gekürzt auf das, was die Releases brauchen: 74 Einträge" }, text: { en: "The Could stories and the sustainability theme were dropped; CO₂ and savings statistics moved to the list of later releases. What remained: 3 themes, 11 epics and 60 stories, each Must or Should.", de: "Die Could-Stories und das Nachhaltigkeitsthema sind weggefallen; CO₂- und Spar-Statistiken sind in die Liste für spätere Releases gewandert. Übrig blieben 3 Themen, 11 Epics und 60 Stories, jede Must oder Should." } },
            { title: { en: "Criteria as business rules, not screens", de: "Kriterien als Geschäftsregeln, nicht als Screens" }, text: { en: "The acceptance criteria were rewritten without forms, button labels or exact messages. “Then I see ‘An account with this email already exists’” became “Then registration is rejected and I am told that an account already exists”, so the solution stays open for the team.", de: "Die Akzeptanzkriterien wurden ohne Formulare, Button-Beschriftungen oder genaue Meldungen neu geschrieben. Aus „Dann sehe ich ‚Ein Konto mit dieser E-Mail existiert bereits‘“ wurde „Dann wird die Registrierung abgelehnt und mir gesagt, dass es schon ein Konto gibt“. So bleibt die Lösung für das Team offen." } },
            { title: { en: "Team review: 81 items", de: "Team-Review: 81 Einträge" }, text: { en: "The review with the team added six stories, such as automatic seat confirmation, an emergency call during the ride and automatic timetable updates, and in-app payment as epic E-12.", de: "Das Review mit dem Team hat sechs Stories ergänzt, etwa die automatische Platzbestätigung, einen Notruf während der Fahrt und automatische Stundenplan-Updates, dazu die Bezahlung in der App als Epic E-12." } },
          ] },
          { type: "table", title: { en: "From idea card to user stories", de: "Von der Ideenkarte zu den User Stories" }, collapsed: true, head: [{ en: "Feature on the idea card", de: "Funktion auf der Ideenkarte" }, { en: "Covered by", de: "Abgedeckt durch" }], rows: [
            [{ en: "Drivers post rides with route, time, free seats and price", de: "Fahrer stellen Fahrten mit Strecke, Uhrzeit, freien Plätzen und Preis ein" }, "US-14, US-15, US-16, US-17"],
            [{ en: "Passengers search by start location, campus and arrival time", de: "Mitfahrer suchen nach Startort, Campus und Ankunftszeit" }, "US-25, US-26, US-27"],
            [{ en: "One-time or weekly rides", de: "Einmalige oder wöchentliche Fahrten" }, "US-14, US-18, US-21, US-36"],
            [{ en: "Timetable import suggests rides that fit your lectures", de: "Stundenplan-Import schlägt passende Fahrten vor" }, "US-40, US-42, US-43"],
            [{ en: "Filters (non-smoking, women-only)", de: "Filter (Nichtraucher, nur Frauen)" }, "US-09, US-23, US-28, US-29"],
            [{ en: "Request a seat; the driver accepts or declines", de: "Platz anfragen; der Fahrer nimmt an oder lehnt ab" }, "US-32, US-33, US-34, US-35"],
            [{ en: "In-app chat and push notifications", de: "Chat in der App und Push-Benachrichtigungen" }, "US-45, US-46, US-47, US-52"],
            [{ en: "Sign-up with a university email address", de: "Anmeldung mit Hochschul-E-Mail-Adresse" }, "US-01, US-02"],
            [{ en: "Ratings after each ride", de: "Bewertungen nach jeder Fahrt" }, "US-53, US-54, US-55"],
            [{ en: "Value & impact: cheaper commuting, less CO₂", de: "Nutzen & Wirkung: günstiger pendeln, weniger CO₂" }, "US-14, US-16"],
          ] },
        ],
      },
      {
        id: "scenarios",
        name: { en: "Scenarios", de: "Szenarien" },
        when: { en: "Part 2 · Dec 2026", de: "Teil 2 · Dez. 2026" },
        lead: { en: "Ten usage scenarios show the backlog in action, each told from the view of one person.", de: "Zehn Nutzungsszenarien zeigen das Backlog in Aktion, jedes aus der Sicht einer Person erzählt." },
        blocks: [
          { type: "cards", title: { en: "The people in the scenarios", de: "Die Personen in den Szenarien" }, items: [
            { tag: "Lena", title: { en: "Passenger", de: "Mitfahrerin" }, text: { en: "First-semester student from Bad Rappenau who rides along as a passenger. Appears in six of the ten scenarios.", de: "Erstsemester aus Bad Rappenau, die als Mitfahrerin mitfährt. Kommt in sechs der zehn Szenarien vor." } },
            { tag: "Jonas", title: { en: "Driver", de: "Fahrer" }, text: { en: "Student from Sinsheim who drives to campus and has free seats.", de: "Student aus Sinsheim, der zum Campus fährt und freie Plätze hat." } },
            { tag: "Markus", title: { en: "Staff driver", de: "Fahrer aus dem Personal" }, text: { en: "Lab engineer at the university who offers a weekly ride for the whole semester.", de: "Laboringenieur an der Hochschule, der für das ganze Semester eine wöchentliche Fahrt anbietet." } },
            { tag: "Aylin", title: { en: "Passenger", de: "Mitfahrerin" }, text: { en: "Student from Neckarsulm who looks for women-only, non-smoking rides.", de: "Studentin aus Neckarsulm, die Nichtraucher-Fahrten nur mit Frauen sucht." } },
          ] },
          { type: "list", title: { en: "The ten scenarios", de: "Die zehn Szenarien" }, items: [
            { en: "Sign up with a university email address", de: "Mit Hochschul-E-Mail-Adresse anmelden" },
            { en: "Offer a one-time ride to campus", de: "Eine einmalige Fahrt zum Campus anbieten" },
            { en: "Find a ride and request a seat", de: "Eine Fahrt finden und einen Platz anfragen" },
            { en: "Accept a seat request", de: "Eine Platzanfrage annehmen" },
            { en: "Get the confirmation and agree on the meeting point", de: "Die Bestätigung bekommen und den Treffpunkt absprechen" },
            { en: "Offer a weekly ride for the semester", de: "Eine wöchentliche Fahrt fürs Semester anbieten" },
            { en: "Import the timetable and get matching rides", de: "Den Stundenplan importieren und passende Fahrten bekommen" },
            { en: "Filter for women-only and non-smoking rides", de: "Nach Fahrten nur mit Frauen und Nichtraucher filtern" },
            { en: "Rate the driver after the ride", de: "Den Fahrer nach der Fahrt bewerten" },
            { en: "Driver cancels, passenger finds another ride", de: "Fahrer sagt ab, Mitfahrerin findet eine andere Fahrt" },
          ] },
          { type: "text", paragraphs: [
            { en: "Each scenario names its actor, goal and the user stories it covers, and lists the steps; the steps where the system shows a page point to a screen. Together, the scenarios cover every main feature of the idea card.", de: "Jedes Szenario nennt Akteur, Ziel und die abgedeckten User Stories und listet die Schritte auf; die Schritte, in denen das System eine Seite zeigt, verweisen auf einen Screen. Zusammen decken die Szenarien jede Hauptfunktion der Ideenkarte ab." },
          ] },
        ],
      },
      {
        id: "mockups",
        name: "Mock-ups",
        when: { en: "Part 2 · Dec 2026", de: "Teil 2 · Dez. 2026" },
        lead: { en: "A landing page and one set of high-fidelity mobile screens per scenario: 53 screens in all.", de: "Eine Landingpage und pro Szenario ein Satz detaillierter mobiler Screens: insgesamt 53 Screens." },
        blocks: [
          { type: "text", paragraphs: [
            { en: "The screens are not drawn in a design tool but built in HTML and CSS from one shared set of components: ride cards, buttons, the tab bar, the profile header. That keeps all 53 screens consistent, and one source produces both the clickable prototype and the printed storyboard.", de: "Die Screens sind nicht in einem Design-Tool gezeichnet, sondern in HTML und CSS aus einem gemeinsamen Satz an Komponenten gebaut: Fahrtkarten, Buttons, die Tab-Leiste, der Profilkopf. Das hält alle 53 Screens einheitlich, und aus einer Quelle entstehen sowohl der klickbare Prototyp als auch das gedruckte Storyboard." },
          ] },
          { type: "gallery", title: { en: "A few of the screens", de: "Ein paar der Screens" }, caption: { en: "Landing page, ride details, ride suggestions from the timetable and the search filters. Click a screen to open it in the prototype.", de: "Landingpage, Fahrtdetails, Fahrtvorschläge aus dem Stundenplan und die Suchfilter. Ein Klick auf einen Screen öffnet ihn im Prototyp." },
            items: [
              { src: "assets/campusride/screen-landing.webp", alt: { en: "Landing page: “Share the way to uni.”, a map from your village to campus, three benefits and sign-up with a university email", de: "Landingpage: „Share the way to uni.“, eine Karte vom Dorf zum Campus, drei Vorteile und Anmeldung mit Hochschul-E-Mail" }, href: "https://campusride.pharelljay.me/#L-1" },
              { src: "assets/campusride/screen-ride-details.webp", alt: { en: "Ride details: route from Sinsheim via Bad Rappenau to Campus Sontheim, price €3.00, 3 free seats and the driver Jonas W.", de: "Fahrtdetails: Strecke von Sinsheim über Bad Rappenau zum Campus Sontheim, Preis 3,00 €, 3 freie Plätze und der Fahrer Jonas W." }, href: "https://campusride.pharelljay.me/#3-3" },
              { src: "assets/campusride/screen-timetable-suggestions.webp", alt: { en: "Suggestions based on the timetable: a ride that arrives 25 minutes before the first lecture, and one for the way home", de: "Vorschläge aus dem Stundenplan: eine Fahrt, die 25 Minuten vor der ersten Vorlesung ankommt, und eine für den Heimweg" }, href: "https://campusride.pharelljay.me/#7-4" },
              { src: "assets/campusride/screen-filters.webp", alt: { en: "Search results with the filters non-smoking and women-only switched on", de: "Suchergebnisse mit eingeschalteten Filtern Nichtraucher und nur Frauen" }, href: "https://campusride.pharelljay.me/#8-3" },
            ] },
        ],
      },
      {
        id: "prototype",
        name: { en: "Prototype", de: "Prototyp" },
        when: { en: "Dec 2026", de: "Dez. 2026" },
        lead: { en: "All scenarios clickable in the browser, with no account and nothing to install.", de: "Alle Szenarien klickbar im Browser, ohne Konto und ohne Installation." },
        blocks: [
          { type: "flow", title: { en: "How it works", de: "So funktioniert's" }, items: [
            { en: "Pick a scenario", de: "Szenario wählen" }, { en: "Tap the orange element", de: "Orangenes Element antippen" }, { en: "Read what happens", de: "Lesen, was passiert" }, { en: "See the user stories", de: "User Stories sehen" },
          ] },
          { type: "text", paragraphs: [
            { en: "On the left you choose the landing page or one of the ten scenarios. In the middle, the element to tap next is marked in orange on the phone (the arrow keys work too). On the right you see what happens on the current screen, the next user action and the user stories the scenario covers. Every screen has its own link, so a reviewer can jump straight to it.", de: "Links wählt man die Landingpage oder eines der zehn Szenarien. In der Mitte ist auf dem Handy das Element, das als Nächstes angetippt wird, orange markiert (die Pfeiltasten gehen auch). Rechts steht, was auf dem aktuellen Screen passiert, die nächste Nutzeraktion und welche User Stories das Szenario abdeckt. Jeder Screen hat einen eigenen Link, so kann ein Prüfer direkt dorthin springen." },
          ] },
        ],
      },
    ],
    decisions: [
      { title: { en: "Stories describe needs, not screens", de: "Stories beschreiben Bedürfnisse, keine Screens" }, text: { en: "User stories and acceptance criteria don't prescribe screens, labels or technology, so the solution stays open for discussion with the team.", de: "User Stories und Akzeptanzkriterien schreiben keine Screens, Beschriftungen oder Technik vor, so bleibt die Lösung im Team offen für Diskussion." } },
      { title: { en: "Payment stays an epic", de: "Bezahlung bleibt ein Epic" }, text: { en: "In-app payment is still too vague to split into stories, so it remains epic E-12 until a provider and refund rules are agreed.", de: "Die Bezahlung in der App ist noch zu unklar, um sie in Stories aufzuteilen. Sie bleibt Epic E-12, bis Anbieter und Erstattungsregeln feststehen." } },
      { title: { en: "A price cap from the law", de: "Eine Preisgrenze aus dem Gesetz" }, text: { en: "Under the German Passenger Transport Act drivers may only share their costs, so the app suggests €0.08 per km and rejects prices above €0.15 per km.", de: "Nach dem Personenbeförderungsgesetz dürfen Fahrer nur ihre Kosten teilen. Deshalb schlägt die App 0,08 € pro km vor und lehnt Preise über 0,15 € pro km ab." } },
      { title: { en: "Only Must and Should", de: "Nur Must und Should" }, text: { en: "Must means Release 1, Should the release after. The Could items of the first draft were dropped to keep the backlog focused.", de: "Must heißt Release 1, Should das Release danach. Die Could-Einträge des ersten Entwurfs sind weggefallen, damit das Backlog fokussiert bleibt." } },
      { title: { en: "Mock-ups in code", de: "Mock-ups in Code" }, text: { en: "Building the screens in HTML and CSS gave one source for the clickable prototype and the storyboard PDF.", de: "Die Screens in HTML und CSS zu bauen ergab eine Quelle für den klickbaren Prototyp und das Storyboard-PDF." } },
      { title: { en: "The same people in every scenario", de: "Dieselben Personen in jedem Szenario" }, text: { en: "Four recurring people instead of a new name per scenario, so the scenarios read as one story and fit together.", de: "Vier wiederkehrende Personen statt eines neuen Namens pro Szenario, so lesen sich die Szenarien wie eine Geschichte und passen zusammen." } },
    ],
  },
};
