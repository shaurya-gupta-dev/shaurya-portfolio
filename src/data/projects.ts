import truthbuyImg from "@/assets/project-truthbuy.webp";
import llmRouterImg from "@/assets/project-llm-router.webp";
import atlasGisImg from "@/assets/project-atlas-gis.webp";
import aegisLlmImg from "@/assets/project-aegis-llm.webp";
import eonAgentImg from "@/assets/project-eon-agent.webp";
import slopBlockerImg from "@/assets/project-slop-blocker.webp";
import folioImg from "@/assets/project-folio.webp";

export type ProjectTier = "flagship" | "supporting" | "roadmap";
export type PlaygroundType =
  | "buywise"
  | "llm-router"
  | "aegis-llm"
  | "ira"
  | "atlas"
  | "semantic-memory";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: "input" | "core" | "data" | "output";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  status: "Flagship" | "Active Architecture" | "Supporting Build" | "R&D Next";
  priority?: string;
  description: string;
  longDescription: string;
  tech: string[];
  showcases: string[];
  year: string;
  image?: string;
  github?: string;
  demo?: string;
  featured: boolean;
  playgroundType?: PlaygroundType;
  architecture?: {
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "buywise",
    title: "BuyWise",
    subtitle: "Full-Stack Consumer AI Product · Amazon & Flipkart",
    tier: "flagship",
    status: "Flagship",
    priority: "Top Priority",
    image: truthbuyImg,
    description:
      "End-to-end shipped SaaS across Amazon & Flipkart pairing a 4-tier proxy cascade, Groq LPU forensic review analysis, fake-review detection, dual price history charts, buyer photo gallery, and grounded Q&A.",
    longDescription: `BuyWise turns noisy e-commerce listings across Amazon and Flipkart into clear pre-purchase decisions. Drop in a product URL to trigger a 4-tier proxy cascade, forensic DOM parsing, fake-review auditing, dual price-history telemetry, and Groq LPU synthesis with zero data retention.

## Shipped SaaS Capabilities
- **4-Tier Proxy Cascade & Forensic Extractor**: Resilient multi-tier extraction engine paired with Cheerio parsing across Amazon & Flipkart product pages
- **Composite Trust Score (0–100) & Fake-Review Detection**: Weights sentiment consistency (60%), fake-review flag penalties (25%), and rating distribution integrity (15%)
- **Groq LPU Inference (\`openai/gpt-oss-120b\`)**: Rapid pros/cons verdicts, buyer photo gallery curation, live offer aggregation, and grounded buyer Q&A
- **Dual Price History & Cross-Platform Compare**: Interactive historical price charts (\`1M / 3M / 6M / 1Y\`), side-by-side comparison, and cross-platform arbitrage lookup

## Architecture & Privacy
- React 19 + Vite frontend paired with a rate-limited Express 5 REST backend
- Zero Data Retention design: analyzed URLs and ephemeral chat sessions are never saved to user profiles`,
    tech: ["React 19", "Express 5", "Groq LPU", "4-Tier Proxy", "REST APIs"],
    showcases: [
      "Full-Stack Shipped SaaS",
      "Groq LPU Forensics",
      "Fake-Review Detection",
      "Dual Price Charts",
      "Zero Data Retention",
    ],
    github: "https://github.com/shaurya-gupta-dev/Buywise",
    demo: "https://buywise-production.vercel.app",
    featured: true,
    year: "2026",
    playgroundType: "buywise",
    architecture: {
      nodes: [
        { id: "url", label: "Product URL", sublabel: "Amazon · Flipkart", layer: "input" },
        { id: "proxy", label: "4-Tier Proxy Cascade", sublabel: "Direct → Fallbacks + Cheerio", layer: "core" },
        { id: "forensics", label: "Groq LPU & Audit", sublabel: "Trust Score · Price History", layer: "data" },
        { id: "verdict", label: "Buyer Intelligence", sublabel: "Gallery · Verdict · Q&A", layer: "output" },
      ],
      edges: [
        { from: "url", to: "proxy", label: "/api/analyze" },
        { from: "proxy", to: "forensics", label: "Forensic Extract" },
        { from: "forensics", to: "verdict", label: "Zero-Retention JSON" },
      ],
    },
  },
  {
    id: "02",
    slug: "llm-router",
    title: "LLM Router",
    subtitle: "AI Infrastructure & Dual-Protocol Failover Gateway",
    tier: "flagship",
    status: "Flagship",
    image: llmRouterImg,
    description:
      "FastAPI gateway unifying 40+ AI providers behind Anthropic (/v1/messages) and OpenAI (/v1/chat/completions) schemas with multi-key round-robin pooling, HTTP 429/5xx circuit breakers, and a 128k → 1M Smart Context Guard.",
    longDescription: `LLM Router is production backend infrastructure engineered beyond basic API wrappers—serving as a unified FastAPI proxy that translates and load-balances requests across 40+ hosted AI providers and local runtimes.

## Dual-Protocol Failover Engine
- **Anthropic & OpenAI Compatibility**: Serves both Anthropic Messages (\`/v1/messages\`, SSE streaming + tool calls) and OpenAI Chat Completions (\`/v1/chat/completions\`) from a single endpoint
- **128k → 1M Smart Context Guard**: Dynamically inspects incoming token budgets and protects upstream contexts by routing oversized prompts to long-context targets automatically
- **Multi-Key Round-Robin Pooling**: Rotates across pooled keys to multiply free-tier throughput by \`Nx\` while placing dead \`403\` keys into automatic 24-hour quarantine
- **HTTP 429 / 5xx Circuit Breakers**: Intercepts rate limits and upstream errors in flight, enforces adaptive cooldown windows (\`config/config.yaml\`), and fails over seamlessly across providers

## Engineering Focus
- High-throughput async Python 3.10+ & FastAPI proxy core
- Declarative YAML routing topology decoupling client IDEs/agents from upstream provider volatility`,
    tech: ["Python 3.10+", "FastAPI", "Circuit Breakers", "1M Context Guard", "SSE"],
    showcases: [
      "Dual-Protocol Gateway",
      "40+ Unified Providers",
      "Nx Round-Robin Key Pool",
      "429/5xx Circuit Breakers",
      "128k → 1M Context Guard",
    ],
    github: "https://github.com/shaurya-gupta-dev/LLM-Router-Main",
    featured: true,
    year: "2026",
    playgroundType: "llm-router",
    architecture: {
      nodes: [
        { id: "client", label: "Clients & Agents", sublabel: "/v1/messages · /v1/chat", layer: "input" },
        { id: "guard", label: "FastAPI Gateway", sublabel: "Smart Context Guard (128k→1M)", layer: "core" },
        { id: "breaker", label: "Pool & Circuit Breaker", sublabel: "Round-Robin · 429/5xx Cooldown", layer: "data" },
        { id: "providers", label: "40+ Providers / Ollama", sublabel: "Cascading Stream Output", layer: "output" },
      ],
      edges: [
        { from: "client", to: "guard", label: "Dual Schema" },
        { from: "guard", to: "breaker", label: "Context Fit" },
        { from: "breaker", to: "providers", label: "Failover Route" },
      ],
    },
  },
  {
    id: "03",
    slug: "atlas-ai",
    title: "Atlas AI — SIH 2026",
    subtitle: "Geospatial DSS & OR-Tools Optimization Platform",
    tier: "flagship",
    status: "Flagship",
    image: atlasGisImg,
    description:
      "Applied-math geospatial disaster decision support system built with FastAPI, Google OR-Tools min-cost flow relocation optimizer, carrying-capacity bottleneck modeling, and ISRO Bhuvan / DDMA hazard mapping.",
    longDescription: `Atlas AI bridges applied combinatorial optimization and institutional geospatial telemetry for Smart India Hackathon (SIH) 2026—transforming static flood and hazard maps into live evacuation and relocation routing.

## Optimization & Geospatial Stack
- **Google OR-Tools Min-Cost Flow Solver**: Computes optimal population relocation schedules and shelter assignments in Python/FastAPI under real corridor cost and capacity constraints
- **Carrying-Capacity Bottleneck Modeling**: Identifies choked transit edges and overloaded relief hubs before dispatching response convoys
- **ISRO Bhuvan & DDMA / NDEM / NDMA Mapping**: Unifies satellite earth-observation overlays, district disaster hazard zones, and emergency shelter nodes into a responsive GIS canvas
- **Actionable Crisis Interface**: Built to give field coordinators instant clarity across vulnerability layers and solver-backed dispatch plans`,
    tech: ["FastAPI", "Google OR-Tools", "GIS", "ISRO Bhuvan / DDMA", "Linear Optimization"],
    showcases: [
      "OR-Tools Min-Cost Flow",
      "Bottleneck Modeling",
      "ISRO Bhuvan / DDMA GIS",
      "SIH 2026 Leadership",
    ],
    github: "https://github.com/shaurya-gupta-dev/SIH-2026-Project",
    demo: "https://atlas--ai.vercel.app",
    featured: true,
    year: "2026",
    playgroundType: "atlas",
    architecture: {
      nodes: [
        { id: "layers", label: "Bhuvan & DDMA Feeds", sublabel: "Hazard Zones & Capacity", layer: "input" },
        { id: "solver", label: "FastAPI + OR-Tools", sublabel: "Min-Cost Flow Solver", layer: "core" },
        { id: "model", label: "Bottleneck Graph", sublabel: "Carrying-Capacity Constraints", layer: "data" },
        { id: "dss", label: "Atlas Relocation DSS", sublabel: "Routes & Shelter Dispatch", layer: "output" },
      ],
      edges: [
        { from: "layers", to: "solver", label: "GeoJSON + Graph" },
        { from: "solver", to: "model", label: "Solve Flow" },
        { from: "model", to: "dss", label: "Relocation Plan" },
      ],
    },
  },
  {
    id: "04",
    slug: "aegis-llm",
    title: "AegisLLM",
    subtitle: "AI Security & In-Browser Wire Firewall",
    tier: "flagship",
    status: "Flagship",
    image: aegisLlmImg,
    description:
      "Manifest V3 Chrome/Brave privacy firewall for Claude & Gemini with 150ms regex + Luhn + entropy scanning, isolated Shadow DOM spatial UI, MAIN-world fetch/XHR interception, 168 tests, and AWS governance.",
    longDescription: `Developers routinely paste credentials, payment strings, and internal keys straight into AI chat inputs. AegisLLM intercepts secrets inside Chrome/Brave before a single byte crosses the network.

## Zero-Trust Architecture
- **150ms Deterministic Scanner**: Combines Regex signatures, Luhn checksum verification, and Shannon Entropy scoring across Google Gemini (\`Quill .ql-editor\`) and Anthropic Claude (\`ProseMirror\`)
- **Isolated Shadow DOM Spatial UI**: Renders an encapsulated \`#aegis-privacy-root\` frosted-glass control bar outside host page CSS with \`[Redact]\`, \`[Leave as is]\`, and \`[Redact All]\` actions
- **MAIN-World Wire Interception**: Hooks \`fetch\`, \`XMLHttpRequest\`, and Gemini \`batchexecute\` RPC bodies—guaranteeing zero chosen secrets appear on the wire
- **In-Memory Vault & AWS Cloud Governance**: Stores session placeholders locally in memory paired with AWS S3 signed rule distribution, opt-in Lambda/DynamoDB telemetry, and Amazon Comprehend evaluation benchmarks

## Verification
- Built in TypeScript 5.7.2 as a Manifest V3 extension backed by \`168\` passing automated tests`,
    tech: ["TypeScript 5.7", "Manifest V3", "Shadow DOM", "Wire Hook", "AWS S3/Lambda"],
    showcases: [
      "Regex + Luhn + Entropy",
      "Shadow DOM Isolation",
      "MAIN-World Wire Intercept",
      "168 Passing Tests",
      "AWS Comprehend Benchmark",
    ],
    github: "https://github.com/shaurya-gupta-dev/AegisLLM",
    featured: true,
    year: "2026",
    playgroundType: "aegis-llm",
    architecture: {
      nodes: [
        { id: "editor", label: "Gemini / Claude DOM", sublabel: "Quill · ProseMirror (150ms)", layer: "input" },
        { id: "scanner", label: "Deterministic Engine", sublabel: "Regex · Luhn · Entropy", layer: "core" },
        { id: "vault", label: "Shadow DOM & Vault", sublabel: "#aegis-privacy-root + AWS Rules", layer: "data" },
        { id: "wire", label: "MAIN-World Hook", sublabel: "fetch / XHR / batchexecute", layer: "output" },
      ],
      edges: [
        { from: "editor", to: "scanner", label: "Local Scan" },
        { from: "scanner", to: "vault", label: "Redact Token" },
        { from: "vault", to: "wire", label: "Clean Payload" },
      ],
    },
  },
  {
    id: "05",
    slug: "ira",
    title: "Ira v2",
    subtitle: "9-Node LangGraph & Multi-Agent PC Automation",
    tier: "flagship",
    status: "Active Architecture",
    image: eonAgentImg,
    description:
      "Stateful 9-node LangGraph orchestration system (Supervisor, Research, System, Personal, Vision via mss + Gemini, UI via pyautogui, Browser via Playwright, and a Reflection loop with 3-tier memory).",
    longDescription: `Ira v2 moves beyond single-turn chat assistants into stateful multi-agent desktop and browser orchestration—built around a 9-node LangGraph graph that plans, perceives the screen, operates OS/browser tools, and self-critiques via reflection.

## 9-Node LangGraph Topology
- **Supervisor Node**: Decomposes user goals and routes execution across specialized worker sub-agents
- **Research, System & Personal Nodes**: Handle deep web synthesis, local OS/file automation, and personal workflow orchestration
- **Vision (\`mss\` + Gemini) & UI (\`pyautogui\`)**: Captures live screen context and dispatches deterministic desktop UI actions when APIs don't exist
- **Browser Automation (Playwright)**: Executes multi-step DOM navigation, extraction, and form workflows reliably
- **Reflection Loop & 3-Tier Memory**: Verifies action outcomes against intent before closing turns, backed by short-term state, episodic recall, and persistent memory`,
    tech: ["LangGraph", "Python", "Playwright", "mss + Gemini", "PyAutoGUI"],
    showcases: [
      "9-Node LangGraph Graph",
      "Vision + Desktop UI Control",
      "Playwright Browser Agent",
      "Reflection Loop",
      "3-Tier Memory System",
    ],
    github: "https://github.com/crx-shaurya/EDITH",
    featured: true,
    year: "2026",
    playgroundType: "ira",
    architecture: {
      nodes: [
        { id: "sup", label: "Supervisor Node", sublabel: "Intent & Graph Router", layer: "input" },
        { id: "workers", label: "Research · System · Personal", sublabel: "LangGraph Worker Pool", layer: "core" },
        { id: "actuators", label: "Vision · UI · Browser", sublabel: "mss · PyAutoGUI · Playwright", layer: "data" },
        { id: "reflect", label: "Reflection & 3-Tier Mem", sublabel: "Verify · Store · Respond", layer: "output" },
      ],
      edges: [
        { from: "sup", to: "workers", label: "Delegate" },
        { from: "workers", to: "actuators", label: "Execute" },
        { from: "actuators", to: "reflect", label: "Self-Critique" },
      ],
    },
  },
  {
    id: "06",
    slug: "ai-slop-blocker",
    title: "AI Slop Blocker",
    subtitle: "Sub-15ms Heuristic Filtering MV3 Extension",
    tier: "flagship",
    status: "Flagship",
    image: slopBlockerImg,
    description:
      "Manifest V3 YouTube signal filter pairing a <15ms zero-flicker pre-render veil, a 24,626-channel in-memory Set (0.42µs lookup), synthetic badge + trope scoring, and Ghost/Shield modes.",
    longDescription: `AI Slop Blocker strips mass-produced synthetic YouTube filler before it ever paints to screen—combining tight DOM timing discipline with sub-microsecond channel lookups.

## Performance & Detection Discipline
- **<15ms Zero-Flicker Pre-Render Veil**: Evaluates feed shelves and video cards prior to layout paint so filtered recommendations never flash in and vanish abruptly
- **24,626-Channel In-Memory Set (\`0.42µs\` Lookup)**: Queries a compact hash set of flagged AI-content-farm channels in constant \`O(1)\` sub-microsecond time without blocking the main thread
- **Synthetic Badge & Trope Scoring**: Inspects metadata cues, repetitive thumbnail/title tropes, and synthetic upload markers locally inside Manifest V3
- **Ghost & Shield Modes**: Lets viewers either invisibly purge matching cards (\`Ghost\`) or surface transparent block badges with one-click overrides (\`Shield\`)`,
    tech: ["TypeScript", "Manifest V3", "DOM Pre-Render", "O(1) Hash Set", "Heuristics"],
    showcases: [
      "<15ms Pre-Render Veil",
      "24,626-Channel O(1) Set",
      "0.42µs Lookup Latency",
      "Trope & Badge Scoring",
      "Ghost / Shield Modes",
    ],
    github: "https://github.com/shaurya-gupta-dev/AI-Slop-Blocker",
    featured: true,
    year: "2026",
    architecture: {
      nodes: [
        { id: "veil", label: "Pre-Render Veil", sublabel: "<15ms Paint Gate", layer: "input" },
        { id: "set", label: "24,626-Channel Set", sublabel: "0.42µs O(1) Lookup", layer: "core" },
        { id: "score", label: "Trope & Badge Engine", sublabel: "Synthetic Signal Rules", layer: "data" },
        { id: "mode", label: "Ghost / Shield UI", sublabel: "Purge or Flag Feed", layer: "output" },
      ],
      edges: [
        { from: "veil", to: "set", label: "Channel ID" },
        { from: "set", to: "score", label: "Metadata Check" },
        { from: "score", to: "mode", label: "Filter Action" },
      ],
    },
  },
  {
    id: "07",
    slug: "folio",
    title: "Folio",
    subtitle: "Local-First Web & Capacitor Android Finance App",
    tier: "flagship",
    status: "Flagship",
    image: folioImg,
    description:
      "Local-first personal finance product shipped as a React 19 + TypeScript web app and Capacitor 6 Android APK—featuring IndexedDB (folio-finance-db), custom FolioGoogleAuthPlugin, Drive sync, 5 glassmorphism themes, and Vitest tests.",
    longDescription: `Folio (\`finances-app\`) balances AI-heavy systems work with pure product craft, offline-first persistence, and mobile native packaging—running fast on desktop web and as an installable Capacitor 6 Android APK.

## Product & Local-First Engineering
- **IndexedDB Local Persistence (\`folio-finance-db\`)**: Instant zero-latency ledger writes, budgeting, and category analytics even completely offline
- **Capacitor 6 Android APK & Custom Native Bridge**: Ships a native Android build wired with a bespoke \`FolioGoogleAuthPlugin\` for seamless OAuth inside mobile WebViews
- **Encrypted-Feel Google Drive Backup & Sync**: Keeps multi-device snapshots synchronized through the user's own Google Drive without holding data hostage on third-party servers
- **5 Glassmorphism Themes & Vitest Suite**: Crafted with five curated glassmorphic visual themes and backed by automated Vitest regression coverage`,
    tech: ["React 19", "TypeScript", "IndexedDB", "Capacitor 6 APK", "Vitest"],
    showcases: [
      "Offline-First IndexedDB",
      "Capacitor 6 Android APK",
      "FolioGoogleAuthPlugin",
      "Google Drive Sync",
      "5 Glassmorphism Themes",
    ],
    github: "https://github.com/shaurya-gupta-dev/finances-app",
    featured: true,
    year: "2026",
    architecture: {
      nodes: [
        { id: "ui", label: "React 19 Ledger UI", sublabel: "5 Glassmorphism Themes", layer: "input" },
        { id: "idb", label: "IndexedDB Core", sublabel: "folio-finance-db (Local-First)", layer: "core" },
        { id: "plugin", label: "FolioGoogleAuthPlugin", sublabel: "Capacitor 6 Native Bridge", layer: "data" },
        { id: "sync", label: "Drive Sync & APK", sublabel: "Cross-Device + Vitest", layer: "output" },
      ],
      edges: [
        { from: "ui", to: "idb", label: "Instant Write" },
        { from: "idb", to: "plugin", label: "Snapshot" },
        { from: "plugin", to: "sync", label: "Google Drive" },
      ],
    },
  },
  {
    id: "08",
    slug: "masha-technologies",
    title: "MaSha Technologies (MASA)",
    subtitle: "Full-Stack Studio Platform · Supabase RLS & CLI Overlay",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Full-stack studio showcase engineered with Supabase Row-Level Security (RLS), live discussion boards, upvoting, a Ctrl+K command palette, and an interactive CLI terminal overlay.",
    longDescription: `Built as a full-stack interactive product studio platform combining crisp web UI with real backend community workflows.

## Engineering Highlights
- **Supabase RLS & Live Community State**: Enforced Row-Level Security policies governing live discussion boards, comments, and optimistic upvoting
- **Power-User Navigation**: Built-in \`Ctrl+K\` command palette paired with an interactive CLI terminal overlay
- **Production Deployed**: Live studio showcase on Vercel with responsive desktop and mobile UX`,
    tech: ["React", "TypeScript", "Supabase RLS", "Ctrl+K Palette", "CLI Overlay"],
    showcases: ["Supabase RLS", "Live Discussion & Upvotes", "Ctrl+K Command UX"],
    github: "https://github.com/shaurya-gupta-dev/MASA",
    demo: "https://mashatechnologies.vercel.app",
    featured: false,
    year: "2026",
  },
  {
    id: "09",
    slug: "wardrobe-ai",
    title: "Wardrobe AI (Fashion AI)",
    subtitle: "Native Kotlin · Jetpack Compose · ML Kit & Glance Widget",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Native Android application written in Kotlin & Jetpack Compose pairing on-device ML Kit Subject Segmentation, Room offline storage, a Glance home-screen widget, and Supabase Edge Functions.",
    longDescription: `Native Android exploration bringing computer-vision garment isolation and daily outfit intelligence directly onto mobile devices.

## Native Mobile Stack
- **On-Device Vision**: Uses Google ML Kit Subject Segmentation to isolate clothing items cleanly from photos
- **Kotlin + Jetpack Compose + Room**: Reactive Material UI backed by structured offline Room persistence and a live Jetpack Glance home widget
- **Supabase Edge Functions**: Handles cloud outfit recommendations and synchronized wardrobe workflows`,
    tech: ["Kotlin", "Jetpack Compose", "ML Kit Vision", "Room DB", "Glance Widget"],
    showcases: ["Native Android", "ML Kit Segmentation", "Room + Glance", "Supabase Edge"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
  },
  {
    id: "10",
    slug: "3-in-1-creator-tool",
    title: "3-in-1 Creator Tool",
    subtitle: "Open-Source React 19 + FastAPI + DeepSeek v3 Suite",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Open-source creative workflow platform uniting caption generation, hashtag targeting, and script rewriting on a React 19 frontend powered by FastAPI and DeepSeek v3.",
    longDescription: `Consolidated three standalone creator utilities into a single open-source web application with dedicated prompting tuned around DeepSeek v3.

## Included Modules
- **Caption Generator**: Produces tone-matched social hooks and structured copy
- **Hashtag Targeting**: Generates layered reach and niche discovery tags
- **Script Rewriter**: Tightens pacing, clarity, and hook retention for short-form video`,
    tech: ["React 19", "FastAPI", "DeepSeek v3", "Python", "REST APIs"],
    showcases: ["DeepSeek v3", "FastAPI + React 19", "Shipped Open Source"],
    github: "https://github.com/shaurya-gupta-dev/3_in_1_tool_open",
    demo: "https://3-in-1-tool.vercel.app",
    featured: false,
    year: "2025",
  },
  {
    id: "11",
    slug: "semantic-memory-engine",
    title: "Semantic Memory Engine",
    subtitle: "Standalone FAISS Vector Retrieval & Recall Module",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Clean standalone FAISS vector memory module encoding dense text embeddings and retrieving semantically relevant context in milliseconds for downstream LLM grounding.",
    longDescription: `Built to give AI applications persistent semantic recall rather than brittle keyword matching.

## Pipeline Architecture
- Encodes text memories into dense normalized vectors with pretrained encoders
- Indexes high-dimensional embeddings inside FAISS (\`IndexFlatIP\`) for sub-millisecond similarity search
- Returns ranked top-k contextual slices ready for agent and RAG prompts`,
    tech: ["Python", "FAISS", "Embeddings", "Vector Search", "RAG"],
    showcases: ["FAISS Vector Search", "Embeddings", "Semantic Recall"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
    playgroundType: "semantic-memory",
  },
  {
    id: "12",
    slug: "friday-voice-reasoning",
    title: "F.R.I.D.A.Y. / Voice & Reasoning R&D",
    subtitle: "Early Reasoning & Speech Pipeline Lineage Behind Ira v2",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Consolidated speech and open-weights reasoning prototypes combining DeepSeek-R1 Python inference, Porcupine wake-word triggers, Whisper speech-to-text, and TTS synthesis.",
    longDescription: `The foundational Python experiments that paved the way directly into Ira v2's multi-agent desktop orchestration.

## Consolidated Lineage
- **DeepSeek-R1 Inference**: Clean Python interface handling \`<think>\` reasoning traces via Hugging Face
- **Hands-Free Voice Loop**: Porcupine local wake-word trigger feeding Whisper transcription and spoken TTS output
- **Modular Prototyping**: Tested latency budgets and turn-taking patterns later elevated inside LangGraph`,
    tech: ["Python", "DeepSeek-R1", "Whisper", "Porcupine", "Text-to-Speech"],
    showcases: ["Speech AI Pipeline", "Hugging Face R1", "Ira v2 Lineage"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "13",
    slug: "gamified-learning",
    title: "Gamified Learning Platform",
    subtitle: "Interactive Streak, Quest & Progress Web App",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Live deployed interactive learning platform turning technical study paths into bite-sized challenges, progression streaks, and responsive feedback loops.",
    longDescription: `Built to explore how game-inspired progression mechanics keep daily technical learning consistent.

## Platform Highlights
- Interactive module flow with progress tracking and micro-interactions
- Deployed and accessible on the live web via Vercel`,
    tech: ["React", "TypeScript", "Interactive UI", "Tailwind CSS"],
    showcases: ["Product UI", "Engagement Loops", "Live Web Deployment"],
    github: "https://github.com/shaurya-gupta-dev/gamified-learning",
    demo: "https://gamified-learning-nine.vercel.app",
    featured: false,
    year: "2025",
  },
  {
    id: "14",
    slug: "ml-foundations-lab",
    title: "ML Foundations & Neural Nets Lab",
    subtitle: "Year-2-AI-Learning · micrograd, makemore, MNIST, WaveNet",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Hands-on neural network implementations built from first principles—covering scalar autograd (micrograd), bigram/MLP language models (makemore), MNIST digit classifiers, and WaveNet architectures.",
    longDescription: `Replaces theoretical summaries with actual written code—implementing backpropagation, tensor operations, character-level generative models, and deep convolutional sequence architectures from scratch.

## Implemented Workbooks & Code
- **micrograd**: Scalar-value reverse-mode autodiff engine and neural net layers built from zero
- **makemore & WaveNet**: Character-level language modeling progressing from bigrams to dilated hierarchical WaveNet blocks
- **MNIST Classification**: PyTorch/NumPy training loops, loss curvature diagnostics, and evaluation experiments`,
    tech: ["Python", "PyTorch", "NumPy", "Autograd", "WaveNet"],
    showcases: ["micrograd from Scratch", "makemore & WaveNet", "MNIST Training"],
    github: "https://github.com/shaurya-gupta-dev/Year-2-AI-Learning",
    featured: false,
    year: "2026",
  },
  {
    id: "15",
    slug: "document-intelligence-system",
    title: "Document Intelligence System",
    subtitle: "RAG PDF Q&A with Grounded Page Citations",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "Upcoming RAG engineering build for uploading technical PDFs, querying across hybrid dense/metadata indexes, and verifying grounded answers with inline page citations.",
    longDescription: `Next-phase RAG system focused on semantic chunking fidelity and quantitative retrieval evaluation rather than naive vector dumps.

## Planned Architecture
- Structure-aware PDF parsing and semantic chunk boundary detection
- Hybrid dense + metadata retrieval with re-ranking
- Strict grounded generation enforcing verifiable inline page citations`,
    tech: ["RAG", "Embeddings", "Hybrid Search", "Chunking", "Eval"],
    showcases: ["Grounded RAG", "Page Citations", "Retrieval Evaluation"],
    featured: false,
    year: "Next",
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getFlagshipProjects = () =>
  projects.filter((p) => p.tier === "flagship");
export const getSupportingProjects = () =>
  projects.filter((p) => p.tier === "supporting");
export const getRoadmapProjects = () =>
  projects.filter((p) => p.tier === "roadmap");
export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
