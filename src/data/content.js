export const profile = {
  name: "Samuel Micheal Pelumi",
  firstName: "Samuel",
  lastName: "Micheal Pelumi",
  shortName: "Micheal",
  initials: "favicon.svg",
  role: "Data Scientist & ML Engineer · Full-Stack Software Engineer",
  roles: ["Data Scientist & ML Engineer", "Full-Stack Software Engineer"],
  location: "Lagos, Nigeria",
  email: "mykelsamuel512@gmail.com",
  phone: "07012697238",
  github: "https://github.com/Mykelsown",
  githubHandle: "github.com/Mykelsown",
  // One resume per track, so each visitor gets the one for the section they are viewing.
  resumes: {
    ml: { href: "/resume/Samuel_Micheal_Pelumi_ML_Engineer_Resume.pdf", label: "ML engineer resume" },
    fullstack: { href: "/resume/Samuel_Micheal_Pelumi_FullStack_Resume.pdf", label: "Full-stack resume" },
  },
  tagline:
    "I build models that answer business questions, and the software that puts them in front of people.",
  linkedin: "https://www.linkedin.com/in/samuelmichealpelumi/",
  mantraJa: "未だだ",
  mantraRomaji: "mada da",
  mantraMeaning: "not yet",
};

export const aboutText = {
  greeting: "Hi!",
  intro: [
    { text: "I'm " },
    { text: "Samuel Micheal Pelumi", highlight: true },
    { text: ", a " },
    { text: "data scientist and ML engineer", highlight: true },
    { text: " with a " },
    { text: "full-stack engineering", highlight: true },
    {
      text: " background, based in Lagos, Nigeria. I'm training in data science with the Matsuo-Iwasawa Lab at the University of Tokyo (GCI World 2026), and I've shipped production Go, React and PostgreSQL systems.",
    },
  ],
  objectiveLabel: "Why both:",
  objective:
    "A model only creates value once it's in a product. I take the work from exploratory notebook to a validated, tested model, and my backend experience is the foundation for serving models behind an API.",
  mantraNote:
    "My working philosophy is mada da, not yet. Every project on this page is a checkpoint, not a finish line.",
};

// The two tracks the site is split into.
export const tracks = {
  ml: {
    key: "ml",
    label: "Data Science & ML",
    short: "Data & ML",
    blurb: "Predictive modelling, evaluation and business impact: a University of Tokyo GCI World competition and final assignment.",
    stats: [
      { value: "0.760", label: "ROC-AUC, credit default" },
      { value: "2.7×", label: "break-even offer vs random" },
    ],
  },
  fullstack: {
    key: "fullstack",
    label: "Full-Stack Engineering",
    short: "Full-Stack",
    blurb: "Production web systems in Go, React and PostgreSQL: multi-bank payments, e-commerce and real-time industrial data.",
    stats: [
      { value: "Go", label: "services, tests, migrations" },
      { value: "3", label: "live products featured" },
    ],
  },
};

// Full-stack capabilities, shown in the "What I Do" section.
export const services = [
  {
    key: "frontend",
    title: "Frontend Engineering",
    summary:
      "Responsive, accessible interfaces with considered UI states, design systems and real-time data views.",
    items: ["React & TypeScript", "Tailwind CSS & design tokens", "Live dashboards (SSE, charts)", "Wallet & OAuth flows"],
  },
  {
    key: "backend",
    title: "Backend Engineering",
    summary:
      "Layered services with clear handler, service and store boundaries, built to hold up under real traffic.",
    items: ["Go (Chi, net/http)", "Node.js & TypeScript", "REST APIs & auth", "Concurrency & worker pools"],
  },
  {
    key: "data",
    title: "Data & Integrations",
    summary:
      "Relational schemas, versioned migrations and third-party integrations wired in safely.",
    items: ["PostgreSQL & SQL migrations", "Rust (SQLx) pooling", "Payments (Paystack)", "LLM APIs (Anthropic)"],
  },
  {
    key: "devops",
    title: "Deployment & Pipelines",
    summary:
      "Organising build, release and production pipelines so shipping is repeatable rather than heroic.",
    items: ["Docker & docker-compose", "CI/CD & release workflows", "Vercel, Railway, Render, Netlify", "Env config & monitoring logs"],
  },
];

// ------------------------------------------------------------------ Data Science & ML track

export const mlIntro = {
  eyebrow: "Data Science & ML",
  heading: "From raw tables to decisions",
  body:
    "I work on tabular machine learning end to end: cleaning and exploring the data, engineering features with domain sense, validating models properly, and translating the output into a business case someone can act on. My engineering background means the code is packaged, tested and reproducible, not just a notebook.",
  highlights: [
    { value: "0.7595", label: "Out-of-fold ROC-AUC on 171k loan applications" },
    { value: "+0.063", label: "AUC gain over a logistic baseline on churn" },
    { value: "2.7×", label: "higher break-even offer cost vs random targeting" },
    { value: "19", label: "automated tests across the two packaged ML projects" },
  ],
};

export const program = {
  name: "GCI World 2026",
  org: "Matsuo-Iwasawa Lab, The University of Tokyo",
  cohort: "September 2026 cohort",
  status: "In progress",
  summary:
    "A global data science program run by the Matsuo-Iwasawa Laboratory at the University of Tokyo, covering the full workflow from Python and statistics to machine learning, evaluation, marketing analytics and SQL, assessed through homework, an in-class Kaggle-style competition and a client-style final assignment.",
  modules: [
    { title: "Python, NumPy & statistics", detail: "Prep course: Python basics, NumPy, descriptive statistics, what machine learning is" },
    { title: "Data cleaning with pandas", detail: "Structured data, missing values, joins and reshaping" },
    { title: "Visualisation", detail: "Matplotlib and Seaborn for exploratory analysis" },
    { title: "Supervised learning", detail: "Regression and classification, overfitting, regularisation, hyperparameter tuning" },
    { title: "Model evaluation", detail: "Hold-out, k-fold and leave-one-out CV, confusion matrix, precision, recall, F1, ROC-AUC" },
    { title: "Feature engineering & ensembles", detail: "Scaling, encoding, domain features, bagging, boosting, bias-variance trade-off" },
    { title: "Consumer analytics & CRM", detail: "Decile analysis, RFM segmentation and churn analysis for marketing" },
    { title: "SQL & databases", detail: "Querying, aggregation and views" },
  ],
  milestones: [
    { date: "Oct 2 to Nov 20", title: "In-class competition", detail: "Home Credit Default Risk, scored on ROC-AUC", state: "Completed" },
    { date: "Nov 28", title: "Final assignment", detail: "Telecom churn model and retention business case for a client", state: "Completed" },
    { date: "Dec 17", title: "Competition ranking", detail: "Final leaderboard announced at Session 14", state: "Upcoming" },
  ],
};

export const mlProjects = [
  {
    key: "churn",
    title: "Telecom Churn & Retention ROI",
    tag: "Final assignment · Client project",
    summary:
      "Company A, a telecom provider, asked who will churn in the next 31 to 60 days and whether contacting them pays. I joined two files on 100,000 customers, engineered usage-trend and handset-age features, beat a logistic baseline with LightGBM, then reweighted to real-world churn to price a retention campaign.",
    metrics: [
      { value: "0.698", label: "Hold-out ROC-AUC (baseline 0.635)" },
      { value: "$1.50", label: "Break-even cost per contact vs $0.55 random" },
      { value: "28.6%", label: "of monthly leavers reached by contacting 10%" },
    ],
    chart: {
      title: "Leavers reached per monthly campaign",
      caption: "Contacting 10% of 100,000 customers, reweighted to 0.93% monthly churn",
      unit: "leavers",
      bars: [
        { label: "Riskiest 10% by model", value: 266, emphasis: true },
        { label: "Random 10%", value: 93 },
      ],
    },
    points: [
      "No leakage: tree count tuned on a slice of training data, the 20% hold-out used once",
      "Ethnicity column removed so targeting never depends on it",
      "Every business assumption sourced (carrier churn, margin, save rate) with a sensitivity grid",
    ],
    stack: ["Python", "pandas", "LightGBM", "scikit-learn", "Matplotlib"],
    codeHref: "https://github.com/Mykelsown/telecom-churn-retention",
  },
  {
    key: "homecredit",
    title: "Home Credit Default Risk",
    tag: "In-class competition · Kaggle-style",
    summary:
      "Predict the probability that a loan applicant defaults, scored on ROC-AUC with only 8% positives. I built ratio features lenders actually reason with, combined the external credit scores, fixed a placeholder value hiding as data, and validated with stratified 5-fold CV before averaging the fold models.",
    metrics: [
      { value: "0.7595", label: "Out-of-fold ROC-AUC" },
      { value: "171k", label: "training applications, 8.07% default" },
      { value: "44", label: "features, 12 engineered" },
    ],
    chart: {
      title: "ROC-AUC by cross-validation fold",
      caption: "Stratified 5-fold CV; all folds within 0.01 of each other",
      unit: "AUC",
      domain: [0.75, 0.77],
      dots: [
        { label: "Fold 1", value: 0.7563 },
        { label: "Fold 2", value: 0.7601 },
        { label: "Fold 3", value: 0.7651 },
        { label: "Fold 4", value: 0.7559 },
        { label: "Fold 5", value: 0.7603 },
      ],
      reference: { label: "OOF", value: 0.7595 },
    },
    points: [
      "Metric-first: probabilities, not labels, because AUC scores the ranking",
      "Packaged pipeline reproduces the notebook's fold scores exactly",
      "CI runs tests and a synthetic-data smoke run on every push",
    ],
    stack: ["Python", "pandas", "LightGBM", "scikit-learn", "pytest"],
    codeHref: "https://github.com/Mykelsown/home-credit-default-risk",
  },
];

export const appliedAI = [
  {
    title: "LLM tip-pricing agent",
    icon: "sparkles",
    context: "Smart Transaction Stack · Solana",
    body: "An agent on the Anthropic SDK decides each Solana bundle tip from live tip percentiles, slots until the Jito leader, recent landed/failed outcomes and network load. The model must end with one parseable TIP line; the reply is validated, and if parsing fails the agent falls back to the p50 tip, flags it as a fallback and logs a warning.",
    href: "https://github.com/Mykelsown/smart_transaction_stack-solana-",
  },
  {
    title: "Autonomous odds-analysis agent",
    icon: "pulse",
    context: "TxLINE Sharp · Hackathon",
    body: "A Go agent flags sharp World Cup 2026 odds moves and sends each signal to Claude, system-prompted as an analyst, for a short market read. Every signal is anchored to a Solana block hash and later scored against the final result, while two strategy agents (momentum vs contrarian) track simulated P&L. If the model call fails, the signal is marked and the agent keeps running.",
    href: "https://github.com/Mykelsown/txline-sharp",
    liveHref: "https://txline-sharp.vercel.app",
  },
];

export const mlToolkit = [
  { group: "Languages", items: ["Python", "SQL"] },
  { group: "Data", items: ["pandas", "NumPy", "Matplotlib", "Seaborn"] },
  { group: "Modelling", items: ["scikit-learn", "LightGBM", "Logistic regression", "Gradient boosting"] },
  { group: "Evaluation", items: ["Stratified k-fold CV", "ROC-AUC & PR-AUC", "Decile / lift analysis", "Business case modelling"] },
  { group: "Engineering", items: ["Jupyter & Colab", "pytest", "GitHub Actions", "Anthropic SDK"] },
];

// ------------------------------------------------------------------ Full-stack track

// The three featured full-stack builds.
export const topProjects = [
  {
    title: "Apapo",
    tag: "Fintech · Multi-bank payments",
    context: "Access Youth Tech Forge 2026 · Payments & Financial Infrastructure",
    description:
      "One app for all your bank accounts. Split-Pay pays one amount from several accounts and rolls every leg back if any part fails; Split-Receive divides incoming money by your rules and records it in a settlement ledger; Safe Send checks the recipient before money moves. I designed and built the Go backend; my teammate built the React frontend.",
    highlights: [
      "Atomic multi-leg rollback with a retry worker for failed reversals",
      "Idempotent transfers and integer-kobo accounting, no float drift",
      "Encrypted bank links, PIN auth, audit log, 9 PostgreSQL migrations",
    ],
    stack: ["Go", "chi", "PostgreSQL", "Docker", "React 19", "TypeScript", "Tailwind v4"],
    image: "apapo.webp",
    imageAlt: "Apapo Split-Pay screen: transfer amount, recipient method and bank, with a live clearing status",
    href: "http://102.223.38.110:8080",
    codeHref: null,
    codeNote: "Private repository",
  },
  {
    title: "SkinByWura",
    tag: "Full-stack e-commerce",
    context: "React storefront + Go API",
    description:
      "A Gen-Z skincare store. The React and Vite storefront covers browsing with filter, sort and search, cart, wishlist, auth, a checkout drawer and order history. Behind it, a Go API with handler, service and store layers, session auth and versioned PostgreSQL migrations for products, users, carts, wishlists and orders.",
    highlights: [
      "Layered Go backend: handlers, services and stores per domain",
      "5 versioned migrations plus seed data",
      "Cart bound to the authenticated session, order history in profile",
    ],
    stack: ["React", "Vite", "Go", "PostgreSQL", "Vercel"],
    image: "skinbywura.webp",
    imageAlt: "SkinByWura home page: hero headline, shop buttons and a portrait product image",
    href: "https://skinbywura.vercel.app/",
    codeHref: "https://github.com/Mykelsown/skinbywura_backend",
    secondaryCode: { label: "Frontend", href: "https://github.com/Mykelsown/skinbywura_frontend" },
  },
  {
    title: "RSV: Refinery Supply Verification",
    tag: "Real-time industrial data",
    context: "Go API + React dashboards",
    description:
      "A tamper-evident system that records crude intake, production throughput and truck-loading events, reconciles them daily and shows the results on role-specific dashboards and a regulatory portal. Go and Chi on PostgreSQL 15, live updates over Server-Sent Events, role-based access and a simulation engine with pause and resume.",
    highlights: [
      "Tamper-evident ledger with daily reconciliation",
      "SSE live feed with role-based access control",
      "Diagnosed and fixed a cumulative-reading bug that inflated daily totals",
    ],
    stack: ["Go", "Chi", "PostgreSQL", "Docker", "React", "TypeScript", "SSE"],
    image: "rsv.webp",
    imageAlt: "RSV landing page: headline about verified refinery records over a refinery photo",
    href: "https://rsv-project-fawn.vercel.app/",
    codeHref: "https://github.com/Mykelsown/RSV-project",
  },
];

export const projects = [
  {
    title: "Spiik",
    tag: "Hackathon · Speech AI",
    description:
      "My entry for the Sarvam Year-End Hackathon: a speaking coach that starts in the language you think in. Say an idea in Hindi, get a short English talk made from it, say it aloud, then see your filler words, pace, long pauses and clarity, with one tip to work on. Plain code does the counting; Sarvam's models handle speech, writing and the clarity score. 128 automated tests.",
    stack: ["TypeScript", "React", "Express", "Sarvam AI", "Tailwind CSS"],
    image: "spiik.webp",
    href: "https://spiik-coach.onrender.com",
    codeHref: "https://github.com/Mykelsown/spiik-coach",
  },
  {
    title: "LeakTrace",
    tag: "Hackathon · Onchain data licensing",
    description:
      "Built at the Hackmamba Lagos Hackathon. Data owners license datasets to partners and ML vendors as NFTs; every download is a copy with hidden canary rows unique to that wallet, so a leaked file names its source. Licenses, downloads and leak reports are recorded on Avalanche Fuji, with a Django indexer and gateway behind it. 19 Foundry and 14 pytest tests.",
    stack: ["Solidity", "Foundry", "Django", "PostgreSQL", "React", "wagmi"],
    image: "leaktrace.webp",
    href: "https://leaktrace-ledger.netlify.app",
    codeHref: "https://github.com/Mykelsown/leaktrace",
  },
  {
    title: "DevMatch",
    tag: "Web3 · Zero-knowledge",
    description:
      "Privacy-first developer team matching on the Midnight network: a zero-knowledge circuit proves a developer fits a team's requirements without revealing their profile. Contract deployed to Midnight Preview, serverless GitHub OAuth.",
    stack: ["Compact", "React", "TypeScript", "Vercel"],
    image: null,
    href: "https://devmatch.vercel.app",
    codeHref: "https://github.com/Mykelsown/devmatch",
  },
  {
    title: "Go Practice Projects",
    tag: "Backend · Concurrency",
    description:
      "Eight self-contained Go systems built to master types, interfaces and concurrency, including an N-worker job pool with graceful shutdown, a concurrent log processor and a payment processing system.",
    stack: ["Go", "Goroutines", "Channels"],
    image: null,
    href: null,
    codeHref: "https://github.com/Mykelsown/GO-practice-projects",
  },
  {
    title: "KSI Gadgets Store",
    tag: "Client Work · Payments",
    description:
      "The storefront for a gadgets retailer, wired to a Node.js backend on Render. Paystack payment flow with callback and status pages, saved addresses, coupon support and guest checkout.",
    stack: ["React", "Vite", "Paystack", "Node.js"],
    image: null,
    href: null,
    codeHref: "https://github.com/Mykelsown/ksi-store-frontend",
  },
  {
    title: "TxLINE Sharp",
    tag: "Hackathon · AI Agent",
    description:
      "An autonomous odds-intelligence agent for World Cup 2026. A Go agent on Railway detects sharp market movement, anchors each signal to a Solana block hash and has Claude write the market analysis.",
    stack: ["Go", "Docker", "Railway", "Anthropic API"],
    image: null,
    href: "https://txline-sharp.vercel.app",
    codeHref: "https://github.com/Mykelsown/txline-sharp",
  },
  {
    title: "Smart Transaction Stack",
    tag: "Infrastructure · Solana",
    description:
      "Real-time Solana transaction infrastructure: Yellowstone gRPC slot streaming, Jito leader-window detection, an LLM tip-pricing agent, and full bundle lifecycle tracking with failure classification.",
    stack: ["TypeScript", "gRPC", "Jito", "Anthropic SDK"],
    image: null,
    href: null,
    codeHref: "https://github.com/Mykelsown/smart_transaction_stack-solana-",
  },
  {
    title: "ClimateGuard",
    tag: "Hackathon Build",
    description:
      "A decentralised climate-action platform pairing AI weather predictions with Hedera blockchain verification. I led the frontend: React components, responsive layouts and Web3 wallet integration in 48 hours.",
    stack: ["React", "Tailwind CSS", "ethers.js"],
    image: "climate-guard.png",
    href: "https://climateeguard.netlify.app/",
    codeHref: "https://github.com/Mykelsown/ClimateGuard",
  },
  {
    title: "Forex Risk-Reward Calculator",
    tag: "Personal Tool",
    description:
      "A focused trading utility that works out risk, reward, position size and risk-to-reward ratio before a trade is placed, prioritising accurate maths over feature bloat.",
    stack: ["JavaScript", "Tailwind CSS"],
    image: "forex-calculator.png",
    href: "https://mykelsown.github.io/forex-risk-reward-calculator/",
    codeHref: "https://github.com/Mykelsown/forex-risk-reward-calculator",
  },
];

export const experience = [
  {
    role: "Backend Developer (Contract)",
    org: "KSI Gadgets",
    period: "Ongoing",
    points: [
      "Build and maintain Node.js and TypeScript backend services, including transactional email via Resend.",
      "Integrated the Paystack payment flow end to end: checkout, callback and payment status pages, coupons and guest checkout.",
      "Diagnosed and resolved PostgreSQL authentication issues affecting service reliability.",
    ],
  },
  {
    role: "Open Source Contributor",
    org: "InheritX (Fracverse)",
    period: "Ongoing",
    points: [
      "Implemented SQLx-based PostgreSQL connection pooling in Rust.",
      "Kept contributions lint-clean and warning-free under cargo clippy to meet maintainer review standards.",
    ],
  },
  {
    role: "Solana Infrastructure Engineer",
    org: "Superteam Nigeria: Advanced Infrastructure Challenge",
    period: "2026",
    points: [
      "Engineered a Solana transaction stack in TypeScript: Yellowstone gRPC streaming, Jito bundle construction and lifecycle tracking from submitted to finalized.",
      "Built an LLM agent on the Anthropic SDK that prices Jito tips from live percentiles and recent outcomes, with no hard-coded values.",
      "Documented a systematic root-cause investigation of mainnet bundle landing across leader timing, tip size and RPC paths.",
    ],
  },
  {
    role: "Hackathon Builder",
    org: "Superteam × TxODDS · Midnight · Hedera",
    period: "2025 to 2026",
    points: [
      "Shipped TxLINE Sharp (Go agent on Railway with a Vercel frontend), DevMatch (ZK contract on Midnight) and ClimateGuard (Hedera).",
      "Took each from first commit to a live deployment within the hackathon window.",
    ],
  },
  {
    role: "Frontend Developer",
    org: "Freelance & Open Source",
    period: "2023 to Present",
    points: [
      "Delivered responsive React and Tailwind CSS applications for freelance clients, from first mockup to deployment.",
      "Contributed to frontend issues across multiple public GitHub repositories.",
    ],
  },
];

export const education = [
  {
    title: "GCI World 2026: Global Data Science Program",
    org: "Matsuo-Iwasawa Lab, The University of Tokyo",
    period: "Sep 2026 to present",
    description:
      "Python, statistics, pandas, visualisation, supervised learning, model evaluation, feature engineering, ensembles, CRM analytics and SQL, with an in-class competition and a client final assignment.",
  },
  {
    title: "National Diploma, Mechatronics Engineering",
    org: "Lagos State Polytechnic (LASPOTECH)",
    period: "2021 to 2024",
    description:
      "Capstone: an automated sun-tracking solar system using Arduino and control logic. Systems thinking that carries straight into backend engineering.",
  },
  {
    title: "Learn2Earn NG Software Engineering Fellowship",
    org: "Fellowship programme (not a salaried role)",
    period: "2025 to present",
    description:
      "Learned Go for backend engineering (piscine, timed checkpoints, GO-Reloaded and the ASCII-Art series, alongside Learning Go and Let's Go) and Python, which I now use for data science in GCI World 2026.",
  },
];

// Tile grid, after the software-icon tiles in the reference design.
// `logo` is the file name (without extension) in src/assets/stack.
export const toolkit = [
  { logo: "go", name: "Go" },
  { logo: "typescript", name: "TypeScript" },
  { logo: "react", name: "React" },
  { logo: "postgresql", name: "PostgreSQL" },
  { logo: "docker", name: "Docker" },
  { logo: "nodejs", name: "Node.js" },
  { logo: "rust", name: "Rust" },
  { logo: "python", name: "Python" },
];

export const softSkills = ["Systems thinking", "Business framing", "Clear documentation", "Ownership"];
export const skillSet = ["Machine learning", "Feature engineering", "Model evaluation", "API design", "Database modelling", "CI/CD & deploys"];
export const interests = ["AI & ML", "Distributed systems", "Web3 infrastructure", "Trading tools"];
export const languages = ["Python", "SQL", "Go", "TypeScript", "JavaScript", "Rust"];

export const contact = {
  heading: "Let's work together",
  sub: "Open to data scientist, ML engineer and full-stack roles, as well as freelance builds and open-source collaboration.",
};
