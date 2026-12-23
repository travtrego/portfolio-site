export type Project = {
  title: string;
  /** One-sentence hook, shown above the full description. */
  summary?: string;
  description: string;
  github?: string;
  demo?: string;
  /** Optional honest label for walkthroughs instead of live applications. */
  demoLabel?: string;
  /** Link to an in-site case-study page, when one exists for this project. */
  caseStudy?: string;
  tags?: string[];
  improvements?: string[];
  nextSteps?: string[];
  comingSoon?: boolean;
  images?: { src: string; alt: string }[];
};

export const site = {
  name: "Travis Sherman Trego",
  tagline: "Navy veteran, tax accountant, husband, and dog dad, currently teaching myself AI and how to build things.",
  about: [
    "I work in accounting. A few required training modules on AI turned into a real interest in Python and building things. This site is where that interest turns into actual projects — hobby apps, data analytics I'm still learning, and tools aimed at making accounting work less painful.",
  ],
  bio: [
    "Navy veteran, Electronic Warfare Operator, deployed across the Middle East and North Africa. Still dealing with the PTSD that came home with me. Building things is one of the ways I manage it.",
  ],
  // Ordered to mirror the tagline: veteran, husband, dog dad.
  photos: [
    { src: "/photos/body-armor-selfie.jpg", alt: "Geared up on deployment" },
    { src: "/photos/wedding-kiss.jpg", alt: "Wedding day" },
    { src: "/photos/dog-belly-rub.jpg", alt: "Belly rubs for the dog" },
    { src: "/photos/dog-blanket.jpg", alt: "The dog, unbothered" },
  ],
};

export const apps: Project[] = [
  {
    title: "Walrus Bulk",
    summary:
      "A live, phone-first self-coaching app for Olympic weightlifting: on-device pose tracking, a versioned coaching playbook, and structured AI reviews calibrated against real training sessions.",
    description:
      "A self-coached lifter can film every attempt, but a video alone isn't a coach — replay is subjective, friends are polite, and most AI video tools invent faults or ignore the camera angle. Upload a snatch, clean, jerk, squat, or variant, and on-device pose tracking (RTMDet-nano + RTMPose-m, running in the browser over WebGPU with a WASM fallback) finds the lift window, times the phases, and measures what the camera angle can actually support — joint angles and bar travel are only trusted from a true side view, and a 45° or front angle gets its own, narrower set of claims. A versioned coaching playbook and knowledge base ground the review itself: faults use a fixed 63-label vocabulary so they can be tracked over time, each comes with what happened, why, how to fix it, a cue, a timestamp, and a confidence score, and calls below 0.65 confidence or taken from the wrong angle are marked possible rather than definite. The lifter can agree, reject, or edit every call; edits calibrate later reviews as prompt context, never as model fine-tuning, and a public elite-lifter negative set has held at zero invented faults through the last two playbook revisions. Two real tracking bugs were found and fixed this way: a 3.5-second window tail that cut off a held catch and misread extension height as 165–205% of standing height instead of ~95–102%, and a front-view elbow-angle threshold that called a locked-out arm as a late lockout because a true lockout only reads about 158–167° head-on.",
    caseStudy: "/helpful-apps/walrus-bulk",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase (Auth, Postgres, Storage)",
      "Vercel AI Gateway",
      "Gemini",
      "On-device pose estimation (RTMDet / RTMPose, WebGPU)",
      "Computer vision",
    ],
    images: [
      { src: "/projects/walrus-bulk/overlay.png", alt: "Clip page with synced skeleton and bar-path overlays over a snatch attempt" },
      { src: "/projects/walrus-bulk/review.png", alt: "A \"Caught high, rode down\" fault card with a measured sub-cause and a coaching fix" },
      { src: "/projects/walrus-bulk/progress.png", alt: "Patterns tab showing make rate and fault trends across sessions, labeled as example data" },
    ],
    nextSteps: [
      "Hang- and block-aware event detection, and measuring the jerk half of a clean & jerk, are still on the roadmap",
      "The 45° calibration still misses some clearly wide landings the measurements themselves show, so first-pull bar-to-body distance and knee clearance from that angle remain unsettled",
    ],
  },
  {
    title: "CPA Study App",
    summary:
      "An offline-first study app for CPA exam prep — adaptive quizzes, a full analytics dashboard, and a built-in tutor, with no backend at all.",
    description:
      "Installable and works without a connection, running entirely client-side in vanilla HTML/CSS/JavaScript with zero backend or framework. Deployed as a static site on Vercel with custom cache-control headers so service worker and manifest updates roll out immediately instead of going stale. Features an adaptive quiz engine (weak-area drilling, timed mode, custom quizzes, question-of-the-day), a full analytics dashboard (accuracy, streaks, topic breakdowns, weekly heatmap), multi-profile support with JSON backup/restore, and a built-in tutor that explains every question three ways — plain English, step-by-step, and \"why the trap.\"",
    github: "https://github.com/travtrego/-tcp-study-app",
    tags: [
      "Vanilla JavaScript",
      "Progressive Web App (PWA)",
      "Offline-first / service worker",
      "Vercel deployment",
      "Client-side state & analytics",
    ],
    images: [
      { src: "/projects/tcp-mastery/home.png", alt: "Course home and daily study plan" },
      { src: "/projects/tcp-mastery/quiz.png", alt: "Practice quiz with answer feedback" },
      { src: "/projects/tcp-mastery/stats.png", alt: "Analytics dashboard with topic accuracy and study heatmap" },
    ],
    nextSteps: [
      "Having built state management from scratch in vanilla JS, a future project could compare how a framework like React handles the same problem",
      "Now that offline-first caching works end to end, a future app could add real-time sync across devices once there's an actual backend",
    ],
  },
  {
    title: "Doorstop",
    summary:
      "A pre-leave checklist app — swiped through stove, locks, and garage before walking out the door, with streaks and cross-device sync.",
    description:
      "Set up a checklist once (stove off, garage closed, doors locked...) and swiped through it every time you left, like a pre-flight check for the house. Each item was a full-screen card — swipe right to confirm, left to flag it for a second look. Supported multiple profiles (\"Leaving for work\" vs. \"Leaving for vacation\", each its own ordered subset of items), a streak and history log, and accounts with row-level-security-scoped Supabase sync so the same checklists showed up on every device. Also included an honestly-scoped location nudge: while the app was open it could flag that you'd left home without checking in today, clearly labeled as foreground-only, since a browser tab can't watch location in the background the way a native app could.",
    github: "https://github.com/travtrego/Doorstop",
    caseStudy: "/helpful-apps/doorstop",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion (gestures)",
      "PWA / offline support",
      "Supabase (Postgres, Auth, Realtime)",
    ],
    images: [
      { src: "/projects/doorstop/home.png", alt: "Home screen with active streak and checklist profiles" },
      { src: "/projects/doorstop/session.png", alt: "Swipe-to-confirm card mid-checklist" },
      { src: "/projects/doorstop/account.png", alt: "Account settings with the foreground-only geofence nudge" },
    ],
    nextSteps: [
      "Having built a foreground-only geofence nudge here, a future project could explore a native wrapper (Capacitor, React Native) to get real background location",
      "Now that Supabase realtime sync (postgres_changes) works end to end, a future project could reuse the same pattern for any multi-device app that needs live sync",
    ],
  },
];

export const funStuff: Project[] = [
  {
    title: "Wildlife Drone Program",
    summary:
      "Three aircraft and a human-in-the-loop authorization system: a companion computer can only ever request a flight action, continuously re-validated against live telemetry, with the autopilot keeping every safety-critical call.",
    description:
      "Three airframes, built and flown in simulation under one hard rule: PX4 keeps every flight-critical decision — stabilization, geofence, battery/link failsafes, return-to-launch, pilot override — while a Jetson companion computer can only ever request an action. The X500 V2 is the reference test platform; the Fighter 2430 is a separate lift-and-cruise VTOL for endurance mapping; Coyote is the wildlife-sensing hexacopter, now built around a custom-designed Coyote-1700 carbon frame adopted on December 20, 2026 in place of an earlier off-the-shelf candidate — still a design estimate only, with nothing bought, cut, fitted, weighed, or load-tested beyond one fold joint and one arm tube ordered just to measure. The newest and most substantial piece is Coyote's operator-delegation system: the companion may only act under an explicit, continuously re-validated grant from a human operator, and a deterministic state machine revokes that grant the instant telemetry goes stale, the pilot takes manual control, PX4 enters a recovery mode, a failsafe fires, or the grant-command link itself drops — every revocation queuing a ground alert so the operator is told why, not left to guess. That loop was observed working end-to-end in PX4 SITL: grant, revoke, and refusal on the ground, plus one grant held through a 3-meter Gazebo hover and automatically revoked the moment the aircraft landed. The Fighter VTOL's mission-upload path hit a real dead end first — the standard MAVSDK Mission plugin rejected the survey plan outright — so the upload was rebuilt on raw MAVLink encoding instead, which then passed a full SITL upload-and-read-back: 31 mission items, both VTOL transitions, zero PX4 warnings. None of this has flown on real hardware yet, and the project's own status page is blunt about it: a milestone doesn't get checked off from a plan, a vendor spec, or a passing CI run, only from a logged bench test or flight.",
    github: "https://github.com/travtrego/Wildlife-Drone-Program",
    tags: [
      "PX4 / MAVSDK",
      "Python",
      "Human-in-the-loop delegation",
      "Jetson companion compute",
      "ROS 2",
      "Computer vision",
      "Airframe build",
      "GitHub Actions CI",
    ],
    images: [
      {
        src: "/projects/wildlife-drone/coyote-1700-plan.png",
        alt: "Coyote-1700 hexacopter top-down plan: 1700mm wheelbase, six motors with CW/CCW rotation, 72mm rotor tip gap",
      },
    ],
    nextSteps: [
      "Next real-hardware gate for the X500: inventory and assemble the reference aircraft, then actually record the props-off bench checklist that today exists only as a written plan",
      "For Coyote, the frame is still a design estimate — next is buying and measuring one real fold joint and arm tube before committing to CAD",
    ],
    comingSoon: true,
  },
  {
    title: "Phillies Prospect Pulse",
    summary:
      "A self-updating farm-system dashboard with a custom prospect ranking model and a Claude-powered chat assistant that reasoned over the live database.",
    description:
      "An automated pipeline pulled and reconciled news, stats, promotions, and injuries on a schedule, feeding a ranking model I designed from scratch — weighing scouting, performance, age/level, media sentiment, and risk — that showed exactly what moved each player's rank. \"Prospect Genie\" was a live, Claude-powered chat assistant that reasoned over the database to answer natural-language questions about the system — why a player hadn't been promoted, who was trending, head-to-head comparisons. Used Supabase, and an automated quality pipeline (data audits, ranking backtests against historical outcomes, and typechecking) that ran before every deploy.",
    github: "https://github.com/travtrego/phillies-prospect-pulse",
    caseStudy: "/passion-projects/phillies-prospect-pulse",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Claude API (Anthropic SDK)",
      "Automated data pipelines",
      "Custom ranking model",
    ],
    images: [
      { src: "/projects/prospect-pulse/rankings.png", alt: "Top 30 prospect rankings table" },
      { src: "/projects/prospect-pulse/player.png", alt: "Player profile with organizational rank" },
      { src: "/projects/prospect-pulse/genie.png", alt: "Prospect Genie AI chat assistant" },
    ],
    nextSteps: [
      "Having weighed Claude against DeepSeek and Llama for this Claude assistant — tested live against the real API, not just compared on paper — a future project could build a provider-switchable AI layer to compare cost, latency, and quality head-to-head.",
      "Now that a full backtesting pipeline exists, a future project could swap the weighted ranking formula for a trained model and compare the two",
    ],
  },
  {
    title: "MycoFlow",
    summary:
      "A mushroom cultivation tracker built on a real phase state machine — every batch followed from grain jar to dried harvest, with an audit trail that can't drift.",
    description:
      "Every batch moves through grain colonization, break & shake, bulk colonizing, fruiting, drying, and done, with location assignment and dried-weight yields logged at each step. The lab map (shelves and chambers) derives occupancy from each batch's location instead of storing the relationship twice, and every mutating action writes one entry to both the batch's own history and a global activity log in the same call — so the audit trail can't drift out of sync. Next.js + TypeScript on the frontend, Postgres (Neon) on the backend.",
    github: "https://github.com/travtrego/MycoFlow",
    tags: ["Next.js", "TypeScript", "Postgres (Neon)", "State machine design", "Data modeling"],
    images: [
      { src: "/projects/mycoflow/dashboard.png", alt: "Cultivation overview dashboard" },
      { src: "/projects/mycoflow/batches.png", alt: "Active batches with phase and yield" },
      { src: "/projects/mycoflow/locations.png", alt: "Lab map showing shelf and chamber occupancy" },
    ],
    nextSteps: [
      "Having modeled a real phase state machine here, that same pattern is reusable for any workflow-tracking app, not just cultivation",
      "Now that the audit-log pattern (one write, two tables, always in sync) is proven out, future projects can reuse it anywhere mutations need a paper trail",
    ],
  },
];

export const dataProjects: Project[] = [
  {
    title: "Iris Flower Classification",
    summary:
      "A guided KNN classifier that picks its own K through 5-fold cross-validation instead of eyeballing a train/test split — 100% accuracy on the held-out Iris set.",
    description:
      "The first project in an ongoing machine-learning learning path (regression, decision trees, random forests, and neural networks are planned next). Predicts one of three Iris species from four flower measurements using K-Nearest Neighbors, built two ways: a guided learning notebook walking from EDA through cross-validation, and a five-task independent assessment notebook. Starts with an 80/20 stratified split and a baseline K=3 vs. K=5 comparison, then adds a StandardScaler — fit on training data only, since KNN is distance-based and scale differences would otherwise distort which neighbors count as nearest — wrapped into a pipeline. K itself is chosen by sweeping both odd and even values from 1 to 20 through 5-fold cross-validation on the training data alone, never touching the test set until a final K is picked. Both notebooks reported 100% accuracy on their held-out 30-flower test split and correctly classified an unseen flower never present in training — worth stating carefully: that's a result for one small test sample, not a guarantee of generalization.",
    github: "https://github.com/travtrego/machine-learning-journey",
    tags: ["Python", "pandas", "scikit-learn", "KNN classification", "Cross-validation", "Google Colab"],
    images: [
      {
        src: "/projects/iris-classification/petal-scatter.png",
        alt: "The three Iris species plotted by petal length and width — setosa cleanly separated, versicolor and virginica close enough to need a real classifier",
      },
    ],
    nextSteps: [
      "Having picked K through cross-validation rather than a single train/test split here, the same pipeline pattern carries directly into the regression and decision-tree projects already planned next",
      "Now that scaling is wired into a pipeline instead of applied by hand, it's a one-line swap to compare KNN against a model that doesn't need scaling at all, like a decision tree",
    ],
  },
  {
    title: "Digit Recognizer (Kaggle MNIST)",
    summary:
      "Three convolutional neural networks built from scratch and tuned to 99.34% accuracy — missing just 66 of 10,000 handwritten digits.",
    description:
      "Built in Keras/TensorFlow across three progressively deeper architectures — stacking Conv2D blocks with batch normalization and dropout, tuning learning rate schedules with EarlyStopping and ReduceLROnPlateau, and diagnosing what the model got wrong with a full misclassification breakdown.",
    tags: [
      "Python",
      "TensorFlow / Keras",
      "CNN architecture design",
      "Batch norm & dropout tuning",
      "Model evaluation",
    ],
    images: [
      { src: "/projects/digit-recognizer/training-curves.png", alt: "Training accuracy and loss curves" },
      { src: "/projects/digit-recognizer/misclassified.png", alt: "Misclassified test digits" },
    ],
    nextSteps: [
      "Having trained CNNs from scratch here, a future project could start from a pretrained model and compare transfer learning against training from zero",
      "Now that the misclassification-analysis workflow exists, the same diagnostic approach could be reused on a harder, noisier dataset",
    ],
  },
  {
    title: "Greenwashing Risk Detector",
    summary:
      "Scores airline climate claims 0–5 on how specific and verifiable they are — not on whether they're true.",
    description:
      "A screening model for greenwashing risk in corporate climate claims, built from 2025 sustainability and environmental performance reports from three major airlines. Each claim is scored against five credibility indicators — a stated number, target year, baseline year, emissions scope, and progress evidence — with only the indicators actually applicable to that type of claim counted, so a claim isn't penalized for missing a scope reference it was never expected to have. Claims that back up fewer of their applicable indicators score higher on a 0–5 Greenwashing Risk Score. Built, documented, and presented using Python/pandas pipelines and Next.js/Recharts.",
    tags: [
      "Python / pandas",
      "Rule-based NLP scoring",
      "Jupyter notebook cleanup",
      "Next.js",
      "TypeScript",
      "Recharts",
    ],
    images: [
      { src: "/projects/greenwashing/dashboard.png", alt: "Risk dashboard with per-airline and per-category breakdowns" },
      { src: "/projects/greenwashing/methodology.png", alt: "Methodology page detailing the scoring formula and credibility indicators" },
    ],
    nextSteps: [
      "Having built a rule-based scoring pipeline here, a future project could compare it against an embeddings-based approach on the same claims",
      "Now that the credibility-indicator framework works for airlines, the same scoring approach could be pointed at a completely different industry's disclosures",
    ],
  },
  {
    title: "FSO Risk Explorer",
    summary:
      "8,348 risk factors pulled from 49 bank and insurer 10-K filings, then clustered into themes with no labeled training data.",
    description:
      "Each company's \"Item 1A. Risk Factors\" section is scraped from SEC EDGAR, split into individual risk statements, vectorized with TF-IDF, and grouped into 12 clusters with K-means — 6 of which turned out to be genuine, business-model-aligned risk themes (Bank Capital & Liquidity, Cybersecurity & Data, Regulatory & Privacy, and others), rediscovering the industry's risk taxonomy without any labeled training data. Built as a clean, documented, reproducible pipeline, plus a Next.js/Recharts dashboard for exploring the results by sub-sector and by company.",
    tags: [
      "Python / pandas",
      "scikit-learn (TF-IDF, K-means)",
      "SEC EDGAR data pipeline",
      "Jupyter notebook cleanup",
      "Next.js",
      "TypeScript",
      "Recharts",
    ],
    images: [
      { src: "/projects/fso-risk-explorer/overview.png", alt: "Overview dashboard with risk volume by sub-sector and category" },
      { src: "/projects/fso-risk-explorer/company-explorer.png", alt: "Per-company risk category breakdown and statement table" },
    ],
    nextSteps: [
      "Having built a TF-IDF + K-means clustering pipeline here, a future project could compare it against topic modeling (LDA) or embedding-based clustering on the same data",
      "Now that the SEC EDGAR scraping pattern exists, it's reusable for pulling any other structured section out of a 10-K, not just risk factors",
    ],
  },
];

export const videoGames: Project[] = [
  {
    title: "RyuuPlay — Pokémon TCG Trainer",
    summary:
      "Twenty modern Standard decks built end-to-end on an open-source Pokémon TCG engine — several forcing real new rules into the engine itself — plus a learn mode that never shows a player hidden information.",
    description:
      "RyuuPlay is keeshii's open-source Pokémon TCG simulator; this fork's job is building out current Standard (Scarlet & Violet / Mega Evolution era) support and a self-teaching learn mode on top of it, one deck at a time. Twenty decks are done end-to-end so far, each checked against a real tournament decklist, confirmed legal, and run through bot-vs-bot mirror games clean before starting the next. Several didn't just need new cards: Mega Excadrill ex forced in the Mega Evolution Pokémon ex three-Prize rule, Festival Lead forced in a Pokémon attacking more than once a turn, Basic Box forced in a different bench size per player, and Alakazam / Dusknoir forced in devolving. Those same mirror-game runs are also how bot weaknesses get found, not guessed — N's Zoroark used to always copy the same attack until a seeded trace caught it missing a cleaner kill, while Alakazam still loses close to half its mirrors to its own over-drawing, a known, named weakness rather than a hidden one. A learn mode (tutorial game, deck primers, after-game recap, bot \"Why?\" notes, and a \"Copy game for Claude\" button for asking questions about a live game) teaches the format against the bot under one hard rule: anything shown to a player is built from their point of view only, so deck searches, the starting hand, and hand contents never get an explanation, because that would leak hidden information. Maintained through a nightly scheduled Claude Code run plus manual work, gated by CI, with every change going through a reviewed PR.",
    caseStudy: "/video-games/ryuuplay",
    github: "https://github.com/travtrego/ryuu-play",
    tags: [
      "TypeScript",
      "Angular",
      "Pokémon TCG engine",
      "Open-source fork",
      "Bot reasoning / explainability",
      "Automated nightly development",
    ],
    nextSteps: [
      "Deck 21 is next on the meta list, but four scheduled runs in a row couldn't start it — the unattended agent has no tool to open a web page and confirm a current decklist",
      "The bot-weakness list is mostly open, not closed: Alakazam, Dhelmise, and Festival Lead all have a named, measured failure mode and no fix shipped yet",
    ],
  },
  {
    title: "Star Wars: The Wound in the Force",
    summary:
      "A from-scratch Unreal Engine 5 open-world RPG — planets, ship flight and combat, a skill-tree progression system, and 7-state enemy ship AI, all in C++ before a single frame has been compiled.",
    description:
      "A fan-made open-world Star Wars RPG for Unreal Engine 5.3, mixing Skyrim's classless character building, Starfield's planet-hopping, Far Cry's tactical combat, and Battlefront's Star Wars feel. The current milestone is a C++ code foundation, not a playable build: planet data and travel-by-ID through the Asset Manager, a third-person on-foot character built on Unreal's Gameplay Ability System (GAS) with HP/Force/Stamina/XP/Credits/Alignment, 9 races by 7 origins by 12 background skills at character creation, manual 6DOF ship flight with momentum in space and drag in atmosphere, ship weapons and projectiles defined as data rather than hardcoded per type, 7-state enemy ship AI (patrol through flank/evade) with lead-targeting, and a faction-reputation subsystem. No art, levels, or Blueprints exist yet, and the code hasn't been compiled inside Unreal itself — it currently only passes the repository's own static checks.",
    tags: [
      "Unreal Engine 5",
      "C++",
      "Gameplay Ability System (GAS)",
      "Open-world RPG",
      "Game AI",
      "Data-driven design",
    ],
    comingSoon: true,
  },
];

export const agenticProjects: Project[] = [
  {
    title: "Cold War: Decided",
    summary:
      "An evidence-disciplined, production-deployed multi-agent decision simulator — document ingestion, specialist agents, independent review, deterministic guardrails, human authorization, and a persistent audit trail.",
    description:
      "Four evidence-siloed specialists (Submarine, ELINT, Air, HUMINT) analyze the same crisis from isolated dossiers, get targeted Chief feedback, revise once each, and pass through Counterintelligence red-team review before a Decision Auditor challenges the proposal and a deterministic software policy matrix — not free-form prose — decides which actions are actually eligible. A human still authorizes every outcome. The system ingests PDF scenarios with page-level citations, and every one of the 16 pipeline stages is preserved in a persistent Postgres mission ledger for later inspection. The Cold War setting is the user-facing theme; the reusable part is the architecture underneath.",
    caseStudy: "/agentic-pipelines/cold-war-decided",
    tags: [
      "OpenAI Responses API",
      "GPT-5 Mini",
      "Neon Postgres",
      "Vercel Functions",
      "JSON Schema structured outputs",
      "PDF ingestion (unpdf)",
      "SHA-256 fingerprinting",
    ],
    images: [
      {
        src: "/projects/cold-war-simulator/command-center.png",
        alt: "Cold War: Decided final assessment with confidence, supporting findings, uncertainties, and the Chief's NATO recommendation",
      },
      {
        src: "/projects/cold-war-simulator/agent-pipeline.png",
        alt: "Completed Cold War: Decided pipeline showing four specialist agents, Chief feedback, counterintelligence review, and final synthesis",
      },
    ],
    nextSteps: [
      "Having built a rule-based evaluator to score evidence discipline and independence, a future project could pit it against an LLM-as-judge grader on the same transcripts and see where they disagree",
      "Now that every mission stage lands in an immutable ledger, a future project could add a side-by-side replay view to diff two runs of the same scenario",
    ],
  },
  {
    title: "Blackstone Carry Review",
    summary:
      "Six Claude agents turn public Blackstone carry disclosures into a graded review memo, while a separate calculator keeps the waterfall math in ordinary JavaScript.",
    description:
      "Built to test what happens when one AI agent's output becomes the next agent's only source. A retriever pulls SEC and Blackstone material; a mechanics agent explains hurdles, catch-up, and the GP/LP split; a summarizer compresses it; a skeptic challenges what survived; and a final judge grades the memo against the original source. A separate branch handles the numbers differently: normal JavaScript calculates a hypothetical fund waterfall, then Claude explains the already-computed result in plain English instead of doing the math itself. Repeated testing caught both one-off agent drift and a real timing bug in the calculator. The underlying fund table is a dated teaching dataset, so the tool is intentionally presented as a learning experiment — not an estimate of Blackstone's actual carry.",
    github: "https://github.com/travtrego/Blackstone-Carry-Project",
    caseStudy: "/agentic-pipelines/blackstone-carry-review",
    tags: [
      "Anthropic Claude API",
      "Six-agent pipeline",
      "Deterministic JavaScript",
      "Evaluation-first testing",
      "Primary-source review",
      "Vinext + React",
    ],
    images: [
      {
        src: "/projects/blackstone-carry/disclosure-review.png",
        alt: "Completed Blackstone Carry Review showing all six agent stages and the judge's chain-intact verdict",
      },
      {
        src: "/projects/blackstone-carry/carry-calculator.png",
        alt: "BCP IV modeled carry result with total GP carry, effective carry, and a plain-English AI explanation",
      },
    ],
    nextSteps: [
      "Having worked with a dated teaching table here, a future version could rebuild the inputs from versioned, independently verified source records with explicit provenance",
      "Now that the six-stage chain is observable, a future project could compare repeated runs and measure which handoffs most often lose or distort facts",
    ],
  },
];

export const comingSoonProjects: Project[] = [
  {
    title: "Guided Visualization",
    summary:
      "An app that writes an original guided visualization every session, choosing from six generation templates — from calming pre-competition nerves to winding down for sleep. Nothing is pre-recorded; each one is generated fresh, built to feel like a memory, not a script.",
    description:
      "Text pipeline is built and wired to Claude, with six session templates each validated against a hand-written exemplar. Audio narration is next.",
    tags: ["Claude API (Anthropic SDK)", "Prompt engineering", "Audio-first UX"],
    images: [
      { src: "/projects/mindfulness/intro.png", alt: "App intro screen for the guided visualization prototype" },
    ],
    comingSoon: true,
  },
  {
    title: "Right Whale Classifier",
    summary:
      "A planned computer-vision model to identify individual North Atlantic right whales, using a photo-based dataset.",
    description:
      "Researchers already track right whales individually by the unique callosity patterns on their heads. The idea: fine-tune a CNN on that same identification task and see how close a from-scratch model gets.",
    tags: ["Python", "Computer vision", "CNN / transfer learning", "Image classification"],
    images: [
      { src: "/projects/right-whale-classifier/whale-photo.jpg", alt: "A North Atlantic right whale underwater, its head callosities visible, with a diver for scale" },
    ],
    comingSoon: true,
  },
];

// Not linked from the nav or homepage — assignments and projects from courses and training,
// not flagship work. Standout entries get promoted into one of the real categories above.
export const courseworkProjects: Project[] = [
  {
    title: "Meetup REST API",
    summary:
      "A backend for a meetup app where anyone can browse events, and signed-in users can add, edit, or remove meetup listings.",
    description:
      "Each meetup has a title, a short summary, and an address. Users register with an email and password, then log in to receive a token that lets them create listings, update individual details, or delete meetups. Viewing the list is open to everyone; any signed-in user can change any meetup. The API rejects incomplete or blank details, stores passwords as salted hashes, and saves accounts and meetups in local JSON files so they remain available after a restart. Built with Node.js and Express during online training with AI assistance and tested in Thunder Client. The walkthrough illustrates these actions, and the source includes instructions for running the API locally.",
    demo: "/coursework/meetup-api",
    demoLabel: "API walkthrough",
    github: "https://github.com/travtrego/meetup-rest-api",
    tags: ["Node.js", "Express", "REST API", "JWT", "JSON file storage", "Prompt engineering"],
    images: [
      { src: "/projects/meetup-api/create-meetup.png", alt: "Meetup API walkthrough showing an authenticated POST request and its 201 Created response using sample data" },
      { src: "/projects/meetup-api/protected-route.png", alt: "Meetup API walkthrough showing a request without a token rejected with 401 Unauthorized" },
    ],
  },
  {
    title: "Monster Slayer",
    summary:
      "A turn-based battle game built from a plain-English brief, then expanded with difficulty levels and a leaderboard for the fastest wins.",
    description:
      "Started as a Python game with a Tkinter window: choose a username, fight a monster using regular attacks, strong attacks, or healing, and try to win before your health reaches zero. Easy, Normal, and Hard change the recovery time between special actions. Each username keeps its best winning round count, saved in a text file. The live demo brings the same rules to the browser, with scores stored on the device and a text-file export. The original commented Python game is available to download from the demo.",
    demo: "/coursework/monster-slayer/index.html",
    github: "https://github.com/travtrego/portfolio-site/tree/main/public/coursework/monster-slayer",
    tags: ["Python", "Tkinter", "JavaScript", "Game state", "File persistence", "Prompt engineering"],
    images: [
      { src: "/projects/monster-slayer/battle.jpg", alt: "Monster Slayer battle with health bars, attack choices, cooldowns, and a turn-by-turn log" },
      { src: "/projects/monster-slayer/difficulty.jpg", alt: "Monster Slayer difficulty selection with Easy, Normal, and Hard attack and healing cooldowns" },
    ],
  },
  {
    title: "Resume & Story Site",
    summary:
      "The first project from Udemy's \"ChatGPT and Generative AI\" — built to practice prompt engineering, not just generate throwaway output. A resume page and a separate narrative \"My Story\" page.",
    description:
      "Built as the first course project for Udemy's \"ChatGPT and Generative AI,\" using it as a testbed for prompt engineering technique — iterating on prompts to get a structured resume (experience, skills, education, selected work) and a separate four-chapter narrative page tracing the path from Navy electronic warfare through civilian technical roles to a Master's in Accounting and work at EY. Static HTML/CSS, no framework or backend. The link opens to the resume page — use its own nav to reach \"My Story.\"",
    demo: "/coursework/resume-website/index.html",
    tags: ["HTML", "CSS", "Static site", "Prompt engineering"],
    images: [
      { src: "/projects/resume-website/resume.png", alt: "Resume page with portrait, experience timeline, skills, and education" },
      { src: "/projects/resume-website/story.png", alt: "My Story page with a four-chapter narrative" },
    ],
  },
];

/**
 * A course is a bare string until it's finished, at which point it becomes
 * `{ name, done: true }`. Keeping the string form means marking something
 * complete is a local edit to that one line, not a rewrite of the whole list.
 */
export type Course = string | { name: string; done?: boolean };

export type LearningGroup = {
  group: string;
  note: string;
  courses: Course[];
};

export const courseName = (course: Course) =>
  typeof course === "string" ? course : course.name;

export const courseDone = (course: Course) =>
  typeof course !== "string" && course.done === true;

export const learningPlan: LearningGroup[] = [
  {
    group: "Currently working through",
    note: "Internal EY training, running alongside everything below.",
    courses: ["EY Sustainability Courses", "EY Technology Courses"],
  },
  {
    group: "Cloud & data fundamentals",
    note: "The vocabulary layer — what the services are, and where AI and data sit in a cloud stack.",
    courses: [
      "Microsoft Azure Fundamentals (AZ-900)",
      "Microsoft Azure AI Fundamentals (AI-901)",
      "Microsoft Azure Data Fundamentals (DP-900)",
    ],
  },
  {
    group: "Building with LLM APIs & agents",
    note: "Free, fast, and closest to what I'm already building — these feed the projects on this site directly. Anthropic's courses now live at Claude Academy, which folded in the old Anthropic Academy catalog.",
    courses: [
      "Claude Academy — Building with the Claude API",
      "Claude Academy — Claude Code in Action",
      "Claude Academy — Introduction to Model Context Protocol",
      "Claude Academy — Model Context Protocol: Advanced Topics",
      "Claude Academy — Introduction to Agent Skills",
      "Hugging Face — LLM Course",
      "Hugging Face — AI Agents Course",
      "DeepLearning.AI — Multi AI Agent Systems",
      "DataCamp — Developing AI Applications with the OpenAI & Anthropic APIs",
    ],
  },
  {
    group: "Data platform & BI",
    note: "The stack client work actually runs on. My projects prove Python; this proves the rest of the pipeline.",
    courses: [
      "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
      "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    ],
  },
  {
    group: "Machine learning depth",
    note: "The part behind the Data Science tab — so the CNN and clustering work rests on theory, not just tutorials.",
    courses: [
      "DeepLearning.AI — Machine Learning Specialization",
      "DeepLearning.AI — Deep Learning Specialization",
      "Kaggle — Feature Engineering and Intro to Deep Learning",
      "Microsoft Certified: MLOps Engineer Associate (AI-300)",
    ],
  },
  {
    group: "Applied Azure AI",
    note: "Hands-on assessments rather than multiple choice — you build the thing to pass.",
    courses: [
      "Microsoft Applied Skills — Develop generative AI apps using Azure AI Foundry",
      "Microsoft Applied Skills — Get started developing agents in Microsoft Foundry",
      "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    ],
  },
  {
    group: "Vendor specializations",
    note: "Depth in the model and data-platform layer.",
    courses: [
      "NVIDIA-Certified Associate — Generative AI LLMs (NCA-GENL)",
      "NVIDIA-Certified Associate — Generative AI Multimodal (NCA-GENM)",
      "Databricks Certified Generative AI Engineer Associate",
    ],
  },
  {
    group: "Risk, sustainability & governance",
    note: "Where the accounting background actually compounds — the AI work is more useful if I can speak climate disclosure and model risk too.",
    courses: [
      "GARP — Sustainability and Climate Risk (SCR)",
      "IFRS Foundation — Fundamentals of Sustainability Accounting (FSA) Credential",
      "IAPP — AI Governance Professional (AIGP)",
    ],
  },
  {
    group: "Stretch goals",
    note: "Breadth once the core path is done. NCP-AAI expects a year or two of production agentic work, so it's genuinely last.",
    courses: [
      "Google Cloud — Generative AI Leader",
      "AWS Certified AI Practitioner (AIF-C01)",
      "NVIDIA Certified Professional — Agentic AI (NCP-AAI)",
    ],
  },
  {
    group: "Outside the AI track",
    note: "A side project rather than part of the path above — though a drone and the computer-vision work would pair well eventually.",
    courses: ["FAA Part 107 — Remote Pilot Certificate (small UAS)"],
  },
];
