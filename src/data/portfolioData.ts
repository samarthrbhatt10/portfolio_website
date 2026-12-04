export interface ProfileData {
  name: string;
  fullName: string;
  roleTitle: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  bio: string;
  heroSubline: string;
  heroProof: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  cropDesktopChrome?: boolean;
}

export interface CaseStudyProject {
  slug: string;
  index: number;
  name: string;
  subtitle: string;
  year: string;
  context: string;
  categories: Array<'ai-systems' | 'full-stack' | 'operations'>;
  outcomeHeadline: string;
  cardSummary: string;
  proofMetric: string;
  stack: string[];
  heroImage: string | null;
  heroAlt: string;
  cropDesktopChrome?: boolean;
  liveUrl?: string;
  liveLabel: string;
  repoUrl: string;
  screenshots: ProjectScreenshot[];
  caseStudy: {
    tldr: string;
    openingStory: string;
    problemContext: string[];
    decisions: Array<{
      title: string;
      reasoning: string;
      tradeoff: string;
    }>;
    architectureIntro: string;
    architectureSteps: Array<{
      layer: string;
      detail: string;
    }>;
    whatBrokeOrChanged: string;
    outcomes: string[];
    reflection: string;
  };
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  summary: string;
}

export interface AdditionalBuild {
  id: string;
  category: string;
  name: string;
  tagline: string;
  stack: string[];
  story: string;
  keyTakeaway: string;
  statusNote: string;
  repoUrl?: string;
}

export const PROFILE: ProfileData = {
  name: 'Samarth Bhatt',
  fullName: 'Samarth Bhatt',
  roleTitle: 'Full-Stack & AI Systems Engineer',
  location: 'Ahmedabad, India',
  email: 'samarthrbhatt10@gmail.com',
  github: 'https://github.com/samarthrbhatt10',
  linkedin: 'https://www.linkedin.com/in/samarth-bhatt-3085a12a8',
  bio: 'I am a final-year Integrated MCA student and full-stack/AI engineer based in Ahmedabad, building products at the intersection of AI agents, cloud architecture, and clean UX. Alongside my degree, I run Dream Design, an independent branding and packaging studio. My current focus is Gemini-powered agent systems, React, Next.js, and shipping software that works under real constraints.',
  heroSubline: 'I build AI agents and full-stack products that ship — from Gemini function-calling systems to production React and Next.js apps.',
  heroProof: 'Built a stadium-operations AI demonstrator and a supply-chain risk platform, and run Dream Design, an independent branding and packaging studio.',
};

export const FLAGSHIP_PROJECTS: CaseStudyProject[] = [
  {
    slug: 'pulse',
    index: 1,
    name: 'PULSE',
    subtitle: 'Predictive Unified Live Stadium Experience',
    year: '2026',
    context: 'Stadium operations · World Cup 2026 concept',
    categories: ['ai-systems', 'operations'],
    outcomeHeadline: 'A stadium-operations demonstrator that connects venue signals to practical operator and fan workflows.',
    cardSummary: 'Combines modeled crowd conditions, Gemini-assisted decision support, indoor guidance, and multilingual broadcast tools in one operations experience.',
    proofMetric: 'Fruin Level-of-Service modeling · multi-agent workflows',
    stack: ['Next.js', 'TypeScript', 'Google Gemini', 'Fruin Level of Service', 'Vitest'],
    heroImage: '/assets/aistudio/Screenshot_2026-07-19_220332_3a8a8085.png',
    heroAlt: 'PULSE OPS 3D Digital Twin Command Center displaying stadium crowd density rings, Ops Tactical AI Advisor, and live incident queue',
    liveUrl: 'https://pulse-five-jet.vercel.app',
    liveLabel: 'Open PULSE demo',
    repoUrl: 'https://github.com/samarthrbhatt10/Pulse',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-07-19_220332_3a8a8085.png',
        title: '3D Digital Twin Command Center',
        caption: 'Interactive 3D stadium digital twin paired with the Ops Tactical AI Advisor monitoring 8 zones, 1,204 IoT nodes, and real-time incident dispatch.',
      },
      {
        src: '/assets/aistudio/pulse-five-jet.vercel.app__38d6c94c.png',
        title: 'Unified stadium experience',
        caption: 'A single entry point for operations, event information, and the fan experience.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/pulse-five-jet.vercel.app_control-room_broadcast__1__7b634666.png',
        title: 'Multilingual broadcast composer',
        caption: 'Operators can prepare and review translated public-address messages for a modeled event scenario.',
      },
      {
        src: '/assets/aistudio/pulse-five-jet.vercel.app_fan__1__35abe596.png',
        title: 'Fan event view',
        caption: 'The fan-facing view brings event, seat, and venue guidance into the same product concept.',
      },
    ],
    caseStudy: {
      tldr: 'PULSE explores how deterministic venue state and Gemini-assisted agents can support crowd safety, operations, and fan guidance at a stadium.',
      openingStory: 'At a large venue, operators need to interpret crowd conditions quickly while keeping nearby zones and fan routes in view. PULSE turns that coordination problem into a shared operations demonstrator: the venue state is modeled explicitly, while AI helps translate that state into explanations and next-step guidance.',
      problemContext: [
        'A raw attendance count does not explain how movement and density differ between individual concourses or gates.',
        'Safety guidance should be grounded in venue conditions rather than invented by a language model.',
        'Control-room decisions and fan-facing directions need to reflect the same operational picture.',
      ],
      decisions: [
        {
          title: 'Keep crowd scoring deterministic',
          reasoning: 'Use Fruin Level-of-Service concepts to grade modeled crowd density, leaving the underlying venue state and thresholds inspectable.',
          tradeoff: 'A deterministic model depends on the quality of its inputs and assumptions; it is a demonstrator, not a substitute for real venue sensors or steward judgment.',
        },
        {
          title: 'Use agents for bounded assistance',
          reasoning: 'Separate prediction, decision support, navigation, and multilingual communication into focused agent roles instead of one unconstrained assistant.',
          tradeoff: 'More explicit roles and validation create additional orchestration work, but make the system easier to reason about and test.',
        },
        {
          title: 'Share one modeled state across experiences',
          reasoning: 'Connect the control-room and fan portals to common venue scenarios so operational actions and visitor guidance remain related.',
          tradeoff: 'A shared model simplifies the demonstration, while a production venue would require integrations with validated telemetry and identity systems.',
        },
      ],
      architectureIntro: 'The application separates the venue model from agent interpretation. Scenario data and Fruin-based scoring describe the state; Gemini-backed workflows help operators and fans act on that state through role-specific interfaces.',
      architectureSteps: [
        {
          layer: 'Scenario and venue state',
          detail: 'A deterministic in-app model represents venue zones and scenario conditions for the demonstrator.',
        },
        {
          layer: 'Crowd prediction',
          detail: 'A focused agent reasons over modeled zone conditions and identifies areas that need attention.',
        },
        {
          layer: 'Decision support',
          detail: 'A separate workflow turns risk signals into prioritized, reviewable operator guidance.',
        },
        {
          layer: 'Role-specific portals',
          detail: 'Control-room and fan experiences present operational guidance, navigation, and multilingual communication in context.',
        },
      ],
      whatBrokeOrChanged: 'The central design constraint was avoiding free-form safety advice. The project keeps crowd grading tied to an explicit domain model and treats the agent as an assistant around that model, rather than the source of truth.',
      outcomes: [
        'Connected modeled crowd conditions with operator decision support and fan-facing guidance.',
        'Used Fruin Level-of-Service concepts as a visible basis for density reasoning.',
        'Produced a live demonstrator and public codebase for a stadium-operations concept.',
      ],
      reflection: 'For AI in physical spaces, grounding and clear boundaries matter more than asking a model to sound confident.',
    },
  },
  {
    slug: 'chainguard-ai',
    index: 2,
    name: 'ChainGuard AI',
    subtitle: 'Supply Chain Disruption & Route Risk Simulator',
    year: '2026',
    context: 'Supply-chain intelligence · Hackathon build',
    categories: ['ai-systems', 'operations'],
    outcomeHeadline: 'Turn forecasting and news signals into an early-warning view for supply-chain decisions.',
    cardSummary: 'Combines time-series forecasts, news sentiment, regional risk signals, and an executive dashboard for logistics and procurement teams.',
    proofMetric: 'Forecasting · news analysis · regional risk mapping',
    stack: ['React', 'FastAPI', 'Python', 'Prophet', 'NLP', 'scikit-learn'],
    heroImage: 'https://raw.githubusercontent.com/samarthrbhatt10/supply-chain-predictor/main/dashboard.png',
    heroAlt: 'ChainGuard AI executive dashboard for supply-chain risk signals',
    cropDesktopChrome: true,
    liveUrl: 'https://supply-chain-predictor-silk.vercel.app',
    liveLabel: 'Open ChainGuard AI',
    repoUrl: 'https://github.com/samarthrbhatt10/supply-chain-predictor',
    screenshots: [
      {
        src: 'https://raw.githubusercontent.com/samarthrbhatt10/supply-chain-predictor/main/dashboard.png',
        title: 'Executive risk dashboard',
        caption: 'A summary view for monitoring supply-chain risk signals and forecasts.',
        cropDesktopChrome: true,
      },
      {
        src: 'https://raw.githubusercontent.com/samarthrbhatt10/supply-chain-predictor/main/analytics.png',
        title: 'Risk analytics',
        caption: 'Trend and regional analysis make the underlying signals easier to inspect.',
        cropDesktopChrome: true,
      },
      {
        src: 'https://raw.githubusercontent.com/samarthrbhatt10/supply-chain-predictor/main/alerts.png',
        title: 'Proactive alerts',
        caption: 'The product surfaces risk alerts before a disruption becomes an operational surprise.',
        cropDesktopChrome: true,
      },
    ],
    caseStudy: {
      tldr: 'ChainGuard AI combines forecasts, news analysis, and regional signals to help teams investigate potential supply-chain disruptions.',
      openingStory: 'Supply-chain risk rarely arrives as one clean data point. A forecast may signal a trend, a regional event may change its meaning, and news coverage can provide context. ChainGuard brings those signals into one risk-intelligence workflow so a user can inspect the picture before acting.',
      problemContext: [
        'Operational teams need to watch both structured indicators and unstructured news for emerging disruptions.',
        'A forecast is easier to evaluate when its regional context and recent signals are visible alongside it.',
        'Risk scores need to lead to an inspectable dashboard rather than an opaque one-line prediction.',
      ],
      decisions: [
        {
          title: 'Combine complementary signals',
          reasoning: 'Pair time-series forecasting with NLP sentiment analysis and regional risk visualization to provide more context than a single model output.',
          tradeoff: 'Combining signals creates a richer view, but each input still has uncertainty and needs human interpretation.',
        },
        {
          title: 'Separate API and dashboard responsibilities',
          reasoning: 'Use a FastAPI backend for service and model workflows and a React frontend for the operational dashboard.',
          tradeoff: 'A separate frontend and backend require clear API boundaries and independent deployment configuration.',
        },
        {
          title: 'Make risk inspectable',
          reasoning: 'Present alerts, forecasts, regional signals, and historical trends together so users can examine why an area needs attention.',
          tradeoff: 'More context can increase dashboard density, so the interface needs to prioritize the most actionable information.',
        },
      ],
      architectureIntro: 'The project is organized as a React dashboard backed by a FastAPI service. Forecasting and NLP components produce complementary risk signals that the interface presents through summary views, alerts, and regional analysis.',
      architectureSteps: [
        {
          layer: 'React dashboard',
          detail: 'Presents executive summaries, regional risk views, alerts, and trend analysis.',
        },
        {
          layer: 'FastAPI service',
          detail: 'Exposes the application API and coordinates the backend risk-intelligence workflows.',
        },
        {
          layer: 'Forecasting',
          detail: 'Uses Prophet-based time-series modeling to surface potential disruption patterns.',
        },
        {
          layer: 'News and risk signals',
          detail: 'Analyzes supply-chain news sentiment and combines the result with regional risk context.',
        },
      ],
      whatBrokeOrChanged: 'The useful output was not simply a prediction. The project evolved toward an early-warning workflow where a forecast can be inspected alongside news context, alerts, and regional views.',
      outcomes: [
        'Built a full-stack risk-intelligence dashboard with a separate FastAPI backend.',
        'Connected forecasting, NLP-based news analysis, and regional visualization in one workflow.',
        'Published a live frontend demo and a public repository for review.',
      ],
      reflection: 'Forecasts become more useful when the product makes their context and uncertainty visible to the person who has to decide what to do next.',
    },
  },
  {
    slug: 'carbonzero',
    index: 3,
    name: 'CarbonZero',
    subtitle: 'An Agent That Remembers Your Climate Commitments',
    year: '2026',
    context: 'Climate action · Kaggle Agents for Good capstone',
    categories: ['ai-systems', 'full-stack'],
    outcomeHeadline: 'Move beyond a one-time footprint score with an agent that can commit, remember, and follow up.',
    cardSummary: 'Pairs an IPCC-grounded carbon tracker with Gemini function calling, a verified action library, and Firestore-backed follow-through.',
    proofMetric: 'Verified actions · persistent commitments · follow-ups',
    stack: ['React 19', 'Firebase', 'Firestore', 'Gemini function calling'],
    heroImage: '/assets/aistudio/Screenshot__370__eaa4a93b.png',
    heroAlt: 'CarbonZero carbon footprint calculator with transport, energy, diet, and shopping categories',
    cropDesktopChrome: true,
    liveUrl: 'https://carbon-zero-azure.vercel.app',
    liveLabel: 'Open CarbonZero',
    repoUrl: 'https://github.com/samarthrbhatt10/carbon-zero',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot__370__eaa4a93b.png',
        title: 'Footprint calculator',
        caption: 'A multi-step footprint tracker organized around everyday emissions categories.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__376__75cf7c6a.png',
        title: 'Educational hub',
        caption: 'Short explainers add context about climate science, India, policy, technology, energy, and diet.',
        cropDesktopChrome: true,
      },
    ],
    caseStudy: {
      tldr: 'CarbonZero turns a static carbon calculation into a personalized coaching loop that can ground advice in a user’s footprint and remember agreed actions.',
      openingStory: 'A calculator can return a useful number and still fail to help someone change a habit. CarbonZero pairs footprint tracking with EcoCoach, a function-calling agent that can consult a verified action library, record a commitment, and return to it in a later session.',
      problemContext: [
        'A one-time emissions estimate often ends with generic recommendations and no continuity.',
        'Advice should reflect the user’s actual footprint and avoid inventing actions or carbon savings.',
        'A commitment only matters if the product can remember it and follow up later.',
      ],
      decisions: [
        {
          title: 'Ground recommendations in a verified action library',
          reasoning: 'EcoCoach searches a curated, IPCC-sourced action library rather than generating unsupported actions or CO₂ figures.',
          tradeoff: 'A bounded library is less open-ended than free-form generation, but its recommendations are more auditable.',
        },
        {
          title: 'Give the model tools instead of only a prompt',
          reasoning: 'A Gemini function-calling loop can check footprint history, search actions, and record a user’s chosen commitment.',
          tradeoff: 'Tool orchestration requires validation and clear failure handling, but it makes the agent’s actions explicit.',
        },
        {
          title: 'Persist follow-through across sessions',
          reasoning: 'Store user commitments in Firestore and check for pending actions when the next session begins.',
          tradeoff: 'Cross-session memory requires an account and adds identity and data-handling responsibilities.',
        },
      ],
      architectureIntro: 'The application combines a React interface, Firebase-backed user data, and a Gemini function-calling loop. Each tool has a defined purpose: retrieve footprint history, find verified actions, create commitments, and check for follow-ups.',
      architectureSteps: [
        {
          layer: 'Footprint tracker',
          detail: 'Collects activity across transport, energy, diet, and shopping and presents an IPCC-grounded estimate.',
        },
        {
          layer: 'EcoCoach agent loop',
          detail: 'Uses Gemini function calling to decide when to inspect history, search actions, or create a commitment.',
        },
        {
          layer: 'Verified action library',
          detail: 'Provides a curated source for suggested actions instead of asking the model to invent impact figures.',
        },
        {
          layer: 'Firestore persistence',
          detail: 'Keeps user history and active commitments available for a future follow-up.',
        },
      ],
      whatBrokeOrChanged: 'The key product change was shifting from a calculator that ends at the result screen to an agent workflow with explicit, persisted commitments. The tool-call status and commitment card make that behavior visible.',
      outcomes: [
        'Connected footprint-aware advice to a curated action library.',
        'Made commitments persistent and available for follow-up in a later session.',
        'Built for the Kaggle “AI Agents: Intensive Vibe Coding” Agents for Good capstone.',
      ],
      reflection: 'A useful agent is not just a chat response; it needs bounded tools, a real user outcome, and a reliable way to remember what happened.',
    },
  },
  {
    slug: 'transitops-fleet',
    index: 4,
    name: 'TransitOps Fleet',
    subtitle: 'Concurrency-Safe Fleet Dispatch & Atomic Trip Lifecycle',
    year: '2026',
    context: 'Fleet operations · Firestore workflows',
    categories: ['full-stack', 'operations'],
    outcomeHeadline: 'Make vehicle and driver dispatch a single atomic operation instead of a race-prone sequence of updates.',
    cardSummary: 'A fleet-management system for trip state, maintenance, unit economics, and compliance workflows, backed by Firestore rules and transactions.',
    proofMetric: 'Atomic dispatch · role controls · audit trails',
    stack: ['React 19', 'Vite', 'Firebase Auth', 'Firestore'],
    heroImage: '/assets/aistudio/Screenshot__446__d55ce929.png',
    heroAlt: 'TransitOps Fleet Operations Dashboard displaying license expiration blocks, maintenance locks, vehicle availability, and active trip metrics',
    cropDesktopChrome: true,
    liveLabel: 'Request a walkthrough',
    repoUrl: 'https://github.com/samarthrbhatt10/transitops-fleet',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot__446__d55ce929.png',
        title: 'Fleet Operations Dashboard',
        caption: 'Live operational overview surfacing active driver license expiration blocks, maintenance locks, vehicle availability, and active trips.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__448__933bb99f.png',
        title: 'Vehicle Registry & Availability Matrix',
        caption: 'Centralized fleet asset directory tracking capacity, odometer readings, acquisition cost, and real-time dispatch eligibility.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__447__7589d87d.png',
        title: 'Vehicle Status Distribution & Recent Trips',
        caption: 'Status breakdown charts paired with recent trip execution logs and quick operational navigation.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__449__26168fc7.png',
        title: 'Add Vehicle & Acquisition Onboarding',
        caption: 'Validated asset onboarding modal capturing registration details, load capacity, odometer baseline, and capital cost.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__456__ec6497f7.png',
        title: 'Enterprise Financial & Fleet Intelligence',
        caption: 'Unit economics scorecard summarizing fleet revenue, fuel and maintenance spend, net ROI, and cost per kilometer.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__457__3df72dd1.png',
        title: 'Revenue vs. Operational Cost Analytics',
        caption: 'Comparative per-vehicle financial breakdown tracking revenue against fuel and maintenance expenses over time.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__458__033ce256.png',
        title: 'Dispatch Rule & Validation Block Telemetry',
        caption: 'Operational insights highlighting prevented dispatch violations, capacity overflows, and maintenance lock triggers.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__459__577d3b99.png',
        title: 'Security & Compliance Audit Trail',
        caption: 'Immutable, filterable log of critical fleet mutations recording actor identity, severity, target entity, and server timestamps.',
        cropDesktopChrome: true,
      },
      {
        src: '/assets/aistudio/Screenshot__460__b54126ab.png',
        title: 'User Identity & RBAC Capabilities Matrix',
        caption: 'Role-based access control modal detailing active permissions enforced across Firestore security rules and UI routes.',
        cropDesktopChrome: true,
      },
    ],
    caseStudy: {
      tldr: 'TransitOps Fleet manages vehicles, drivers, trips, maintenance, expenses, and compliance with transaction-safe dispatch workflows.',
      openingStory: 'Fleet systems hold several related pieces of state at once: a trip, its assigned vehicle, its driver, and the operational status of each. Updating these independently creates a risk of conflicting assignments. TransitOps treats dispatch as a state transition that must preserve those relationships.',
      problemContext: [
        'Two concurrent dispatch attempts must not assign the same vehicle or driver to separate trips.',
        'Trip status and related operational fields should remain valid through dispatch, completion, and cancellation.',
        'Fleet managers need an audit trail and financial summaries in addition to day-to-day trip screens.',
      ],
      decisions: [
        {
          title: 'Lock dispatch state in a Firestore transaction',
          reasoning: 'Dispatch updates the trip, vehicle, and driver together so concurrent requests cannot leave the fleet in a partially assigned state.',
          tradeoff: 'Transactions add coordination and retry considerations, but preserve the invariant that a vehicle and driver are not double-booked.',
        },
        {
          title: 'Enforce critical invariants in security rules',
          reasoning: 'Validate trip transitions, numeric constraints, and role boundaries at the data layer instead of relying only on UI behavior.',
          tradeoff: 'Security rules need deliberate testing and mirror some application logic, but protect writes from alternate clients too.',
        },
        {
          title: 'Treat audit history as part of operations',
          reasoning: 'Record critical lifecycle events with actor, entity, severity, and server timestamps for later compliance review.',
          tradeoff: 'An immutable audit trail requires careful event design and filtering so it remains useful as records grow.',
        },
      ],
      architectureIntro: 'TransitOps uses a React application with Firebase Authentication and Firestore. Firestore transactions coordinate dispatch, while security rules enforce role and state invariants at the persistence boundary.',
      architectureSteps: [
        {
          layer: 'React operations interface',
          detail: 'Provides fleet, driver, trip, maintenance, report, and audit-log workflows.',
        },
        {
          layer: 'Firebase Authentication',
          detail: 'Supplies the identity context used by role-aware fleet and driver experiences.',
        },
        {
          layer: 'Firestore transactions and rules',
          detail: 'Coordinate dispatch writes and validate allowed state transitions and data constraints.',
        },
        {
          layer: 'Reports and audit logs',
          detail: 'Expose fleet unit economics and searchable records of critical operational changes.',
        },
      ],
      whatBrokeOrChanged: 'A naive read-then-write dispatch flow can pass a stale availability check when two users act at once. Moving the state transition into a transaction makes the key assignment invariant part of the write itself.',
      outcomes: [
        'Implemented transaction-based trip dispatch that updates related fleet records together.',
        'Added security-rule enforcement for roles, trip lifecycle, and numeric invariants.',
        'Included audit-log and unit-economics views for compliance and operations.',
      ],
      reflection: 'Concurrency belongs in the domain model: the safest dispatch button is the one whose transaction preserves the rules even when two people click at once.',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Full-Stack & AI Systems',
    subtitle: 'Products, APIs, and tool-using agents',
    items: [
      'React, Next.js, TypeScript, and Node.js',
      'Gemini function-calling agents',
      'FastAPI and Python application services',
      'Firebase Authentication and Firestore',
    ],
  },
  {
    title: 'Cloud & Data',
    subtitle: 'Deployment, modeling, and operational data',
    items: [
      'Vercel, Google Cloud, and Render',
      'Prophet forecasting and NLP sentiment analysis',
      'MongoDB, Redis, Kafka, and PySpark',
      'Transaction-aware Firestore workflows',
    ],
  },
  {
    title: 'Tools & Certifications',
    subtitle: 'Builder tools and verified learning',
    items: [
      'Google Cloud ADK Skill Badge',
      'GEAR and n8n automation credentials',
      'Vercel and Antigravity IDE',
      'Vitest and full-stack application testing',
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: 'Expected April 2027',
    title: 'Integrated MCA · Semester IX',
    organization: 'GLS University',
    summary: 'Final-year integrated Master of Computer Applications student focused on full-stack engineering and applied AI systems.',
  },
  {
    period: 'Ongoing',
    title: 'Founder',
    organization: 'Dream Design',
    summary: 'Run an independent branding and packaging studio alongside software engineering work.',
  },
  {
    period: '2026',
    title: 'Builder challenges',
    organization: 'PromptWars · Gen AI Academy APAC · Kaggle · PSB Hackathon',
    summary: 'Built and submitted AI and full-stack projects for PromptWars Virtual, Gen AI Academy APAC, the Kaggle Agents for Good capstone, and the PSB Hackathon at IIT Gandhinagar with Bank of Baroda.',
  },
];

export const ADDITIONAL_BUILDS: AdditionalBuild[] = [
  {
    id: 'debug-dungeon',
    category: 'Security review · Full-stack',
    name: 'Debug Dungeon',
    tagline: 'A social debugging platform with a competitive progression loop.',
    stack: ['MERN', 'React 19', 'Socket.io', 'JWT'],
    story: 'Built a gamified platform for practicing debugging with real-time competition, progression, and rewards. A later self-audit found weaknesses in password-update handling, CORS policy, reward logic, and concurrent stat updates; the project notes the subsequent fixes.',
    keyTakeaway: 'Shipping includes revisiting assumptions: a structured security review can improve an application after the feature work is done.',
    statusNote: 'Walkthrough and repository details available on request.',
  },
  {
    id: 'smartstock',
    category: 'Big Data Analytics · PySpark Pipeline',
    name: 'SmartStock — Inventory Control Tower',
    tagline: 'A PySpark and simulated-HDFS operations console quantifying $235K in trapped capital and stockout margin loss across 60 SKUs, with explicit detection of censored demand.',
    stack: ['Apache Spark / PySpark', 'Hadoop HDFS', 'Python', 'Streamlit', 'StructType schemas'],
    story: 'Built an inventory analytics pipeline that parses product, stock, and sales event streams through explicit StructType schemas in FAILFAST mode. It answers three questions in order of cost: where capital is leaking, what needs replenishment today, and which safety buffers are misconfigured. Because an out-of-stock SKU records no demand rather than zero demand, the engine flags demand-censored SKUs, sets their buffer gap to NULL, and excludes them from buffer charts rather than publishing a misleading precise-looking number. A drag-and-drop uploader matches custom CSV columns across twelve timestamp formats and validates every row before Spark runs.',
    keyTakeaway: 'Refusing to publish a biased forecast on censored stockout data builds far more operational trust than forcing a clean-looking number out.',
    statusNote: 'Open-source PySpark pipeline and Streamlit console.',
    repoUrl: 'https://github.com/samarthrbhatt10/ims_bigdata_analytics',
  },
];
