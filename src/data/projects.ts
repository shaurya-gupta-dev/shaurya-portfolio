import truthbuyImg from "@/assets/project-truthbuy.webp";
import llmRouterImg from "@/assets/project-llm-router.webp";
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
    subtitle: "AI Product Forensic & Trust Engine",
    tier: "flagship",
    status: "Flagship",
    priority: "Top Priority",
    image: truthbuyImg,
    description:
      "AI shopping intelligence platform pairing a Multi-Tier Proxy Engine, Cheerio forensic extractor, Composite Trust Scoring (0–100), cross-platform arbitrage, and Groq LPU synthesis with zero data retention.",
    longDescription: `BuyWise turns noisy e-commerce listings into structured buyer clarity. Paste any product URL and the engine runs forensic extraction, statistical fake-review auditing, dual price-history telemetry, and grounded LLM synthesis powered by Groq LPU.

## Core Architecture
- **Multi-Tier Proxy Engine**: Resilient Direct → ZenRows → ScraperAPI fallback chain with Cheerio HTML parsing for resilient extraction across e-commerce listings
- **Composite Trust Score (0–100)**: Deterministic scoring weighted across 60% sentiment consistency, 25% fake-review flag penalties, and 15% star-distribution integrity
- **Groq LPU Inference (\`openai/gpt-oss-120b\`)**: Rapid pros/cons synthesis, buyer photo surfacing, live offer extraction, and a grounded Q&A assistant (\`/api/analyze\`, \`/api/chat\`)
- **Price & Arbitrage Intelligence**: Interactive Dual Price History (\`1M / 3M / 6M / 1Y\`), side-by-side comparison (\`/api/compare\`), and Amazon ⇄ Flipkart cross-platform price lookup

## Engineering & Privacy
- React 19 + Vite frontend communicating with an Express 5 REST backend protected by rate-limiting middleware
- Zero Data Retention design: analyzed URLs and ephemeral chat sessions are never stored in persistent user profiles`,
    tech: ["React 19", "Express 5", "Groq LPU", "Cheerio", "REST APIs"],
    showcases: [
      "Groq LPU Inference",
      "Composite Trust Scoring",
      "Multi-Tier Scraping",
      "Full-Stack React 19",
      "Zero Data Retention",
    ],
    github: "https://github.com/shaurya-gupta-dev/Buywise",
    demo: "https://buywise-production.vercel.app",
    featured: true,
    year: "2026",
    playgroundType: "buywise",
    architecture: {
      nodes: [
        { id: "url", label: "Product URL", sublabel: "Amazon / Flipkart", layer: "input" },
        { id: "proxy", label: "Multi-Tier Proxy", sublabel: "Direct · ZenRows · ScraperAPI", layer: "core" },
        { id: "forensics", label: "Trust & Price Engine", sublabel: "60/25/15 Audit + Groq LPU", layer: "data" },
        { id: "verdict", label: "Buyer Verdict", sublabel: "Trust Score & Grounded Chat", layer: "output" },
      ],
      edges: [
        { from: "url", to: "proxy", label: "/api/analyze" },
        { from: "proxy", to: "forensics", label: "Cheerio DOM" },
        { from: "forensics", to: "verdict", label: "Zero-Retention JSON" },
      ],
    },
  },
  {
    id: "02",
    slug: "llm-router",
    title: "LLM Router",
    subtitle: "High-Throughput Multi-Provider AI Gateway",
    tier: "flagship",
    status: "Flagship",
    image: llmRouterImg,
    description:
      "Local Python 3.10+ & FastAPI proxy unifying 40+ AI providers and Ollama runtimes behind OpenAI & Anthropic schemas with cascading failover and Nx round-robin key pooling.",
    longDescription: `Managing fragmented provider SDKs, rate-limit spikes, and API keys slows down every AI build. LLM Router acts as a single local high-throughput control plane translating seamlessly across 40+ hosted providers and local runtimes.

## Gateway Capabilities
- **Dual Protocol Endpoints**: Exposes Anthropic Messages (\`/v1/messages\` with SSE streaming and tool calling) alongside OpenAI Chat Completions (\`/v1/chat/completions\`)
- **Cascading Failover Circuit Breaker**: Automatically catches HTTP \`429\` rate limits and \`5xx\` upstream outages, tripping adaptive cooldowns defined in \`config/config.yaml\` and rerouting mid-flight
- **Multi-Key Round-Robin Pooling**: Rotates across pooled API keys to scale free-tier throughput by \`Nx\`, while placing dead \`403\` keys into automatic 24-hour quarantine
- **40+ Providers & Local Runtimes**: Unified model routing across cloud endpoints and local Ollama/Custom inference servers

## Engineering Focus
- Async Python 3.10+ and FastAPI gateway architecture engineered for low-overhead streaming
- Decoupled YAML routing policies separating client tooling from upstream provider churn`,
    tech: ["Python 3.10+", "FastAPI", "Anthropic/OpenAI API", "SSE", "Ollama"],
    showcases: [
      "40+ Provider Gateway",
      "Cascading Failover",
      "Nx Key Pooling",
      "SSE & Tool Calling",
      "FastAPI Architecture",
    ],
    github: "https://github.com/shaurya-gupta-dev/LLM-Router-Main",
    featured: true,
    year: "2026",
    playgroundType: "llm-router",
    architecture: {
      nodes: [
        { id: "client", label: "AI Client / IDE", sublabel: "/v1/messages · /chat", layer: "input" },
        { id: "gateway", label: "FastAPI Router", sublabel: "Circuit Breaker & Cooldowns", layer: "core" },
        { id: "keys", label: "Key Pool & YAML", sublabel: "Round-Robin · 24h Quarantine", layer: "data" },
        { id: "providers", label: "40+ Providers / Ollama", sublabel: "Cascading Fallback Stream", layer: "output" },
      ],
      edges: [
        { from: "client", to: "gateway", label: "OpenAI / Anthropic" },
        { from: "gateway", to: "keys", label: "Policy Check" },
        { from: "keys", to: "providers", label: "Failover Route" },
      ],
    },
  },
  {
    id: "03",
    slug: "aegis-llm",
    title: "AegisLLM",
    subtitle: "In-Browser Zero-Trust AI Firewall",
    tier: "flagship",
    status: "Flagship",
    image: aegisLlmImg,
    description:
      "TypeScript Manifest V3 browser firewall scanning Gemini & Claude prompts in 150ms with Regex + Luhn + Entropy checks, isolated Shadow DOM redaction, and wire-level interception.",
    longDescription: `Developers routinely paste API tokens, database strings, and PII straight into AI chat windows before thinking twice. AegisLLM intercepts sensitive data inside Chrome/Brave before a single byte leaves the tab.

## Zero-Trust Detection & Interception
- **150ms Deterministic Scanner**: Combines Regex pattern matching, Luhn checksum verification, and Shannon Entropy analysis locally on debounced editor input across Google Gemini (\`Quill .ql-editor\`) and Anthropic Claude (\`ProseMirror\`)
- **Isolated Shadow DOM Spatial UI**: Renders an encapsulated \`#aegis-privacy-root\` frosted-glass pill outside host CSS cascade with instant \`[Redact]\`, \`[Leave as is]\`, and \`[Redact All]\` actions
- **MAIN-World Wire Interceptor**: Hooks \`fetch\` and \`XMLHttpRequest\`—including Gemini's \`batchexecute\` RPC payload—guaranteeing that no secret chosen for replacement ever appears on the outgoing network wire
- **In-Memory Session Vault & Cloud Governance**: Substitutes deterministic placeholder tokens locally without disk persistence, paired with AWS S3 signed rule distribution, opt-in Lambda/DynamoDB telemetry, and an Amazon Comprehend evaluation benchmark

## Verification
- Built in strict TypeScript 5.7.2 as a Manifest V3 extension backed by \`168\` passing tests`,
    tech: ["TypeScript 5.7", "Manifest V3", "Shadow DOM", "Wire Hook", "AWS"],
    showcases: [
      "Regex + Luhn + Entropy",
      "Shadow DOM Isolation",
      "MAIN-World Wire Intercept",
      "168 Automated Tests",
      "AI Security & Governance",
    ],
    github: "https://github.com/shaurya-gupta-dev/AegisLLM",
    featured: true,
    year: "2026",
    playgroundType: "aegis-llm",
    architecture: {
      nodes: [
        { id: "editor", label: "Gemini / Claude DOM", sublabel: "Quill · ProseMirror (150ms)", layer: "input" },
        { id: "scanner", label: "Deterministic Engine", sublabel: "Regex · Luhn · Entropy", layer: "core" },
        { id: "vault", label: "Shadow DOM & Vault", sublabel: "#aegis-privacy-root", layer: "data" },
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
    id: "04",
    slug: "ira",
    title: "IRA",
    subtitle: "Intelligent Reasoning & Personal Assistant",
    tier: "flagship",
    status: "Active Architecture",
    image: eonAgentImg,
    description:
      "Personal AI assistant architecture unifying task planning, tool execution, persistent contextual memory, and adaptive conversational orchestration.",
    longDescription: `IRA (built under the active \`EDITH\` repository) explores moving personal AI beyond stateless single-turn chat into an orchestrated assistant capable of structured planning, tool use, and coherent long-horizon context.

## Core Pillars
- **Task Decomposition & Planning**: Breaks multi-step user requests into sequential tool invocations and verification passes
- **Memory-Backed Context**: Maintains continuity across ongoing sessions so preferences, context, and recurring workflows stay grounded
- **Modular Tool Layer**: Connects reasoning flows with local automation scripts, external APIs, and structured responses
- **Private Active Build**: Actively iterated in a private repository as foundational agent, retrieval, and execution modules evolve`,
    tech: ["Python", "Agentic AI", "Tool Calling", "Memory Systems", "Orchestration"],
    showcases: [
      "Autonomous Planning",
      "Tool Dispatch",
      "Contextual Memory",
      "Agent Orchestration",
    ],
    github: "https://github.com/crx-shaurya/EDITH",
    featured: true,
    year: "2026",
    playgroundType: "ira",
    architecture: {
      nodes: [
        { id: "intent", label: "User Intent", sublabel: "Command / Context", layer: "input" },
        { id: "planner", label: "IRA Orchestrator", sublabel: "Plan & Persona Loop", layer: "core" },
        { id: "memory", label: "Tools & Memory", sublabel: "Actions + Context Store", layer: "data" },
        { id: "output", label: "Grounded Execution", sublabel: "Verified Response", layer: "output" },
      ],
      edges: [
        { from: "intent", to: "planner", label: "Interpret" },
        { from: "planner", to: "memory", label: "Dispatch" },
        { from: "memory", to: "output", label: "Synthesize" },
      ],
    },
  },
  {
    id: "05",
    slug: "ai-slop-blocker",
    title: "AI Slop Blocker",
    subtitle: "Feed Hygiene & Synthetic Content Filter",
    tier: "flagship",
    status: "Flagship",
    image: slopBlockerImg,
    description:
      "Browser-level signal filter designed to detect, quarantine, and mute repetitive low-effort AI-generated slop across social feeds and reading surfaces.",
    longDescription: `Modern feeds are increasingly flooded with templated, engagement-bait synthetic threads and shallow AI-generated filler. AI Slop Blocker restores signal-to-noise by inspecting feed items right inside the browser.

## Core Design Goals
- **Real-Time DOM Filtering**: Observes dynamic feed mutations and evaluates candidate posts before they clutter the viewport
- **Pattern & Heuristic Scoring**: Flags telltale repetitive structures, engagement templates, and synthetic noise cues locally
- **Clean Intervention Modes**: Gives readers configurable mute/blur controls without breaking native scrolling or feed performance
- **Lightweight Execution**: Built for fast client-side execution so feed browsing stays responsive`,
    tech: ["JavaScript", "TypeScript", "Browser Extension", "DOM Observer", "Heuristics"],
    showcases: [
      "Client-Side Filtering",
      "Feed Signal Hygiene",
      "DOM Mutation Pipeline",
      "Zero-Lag Browser UX",
    ],
    github: "https://github.com/shaurya-gupta-dev/AI-Slop-Blocker",
    featured: true,
    year: "2026",
    architecture: {
      nodes: [
        { id: "feed", label: "Live Social DOM", sublabel: "Mutation Observer", layer: "input" },
        { id: "heuristics", label: "Signal Classifier", sublabel: "Pattern & Cadence Rules", layer: "core" },
        { id: "policy", label: "Filter Gate", sublabel: "Mute · Collapse · Allow", layer: "data" },
        { id: "viewport", label: "Clean Feed", sublabel: "Human Signal First", layer: "output" },
      ],
      edges: [
        { from: "feed", to: "heuristics", label: "Scan Node" },
        { from: "heuristics", to: "policy", label: "Confidence" },
        { from: "policy", to: "viewport", label: "Render Clean" },
      ],
    },
  },
  {
    id: "06",
    slug: "folio",
    title: "Folio",
    subtitle: "Personal Finance & Cashflow Workspace",
    tier: "flagship",
    status: "Flagship",
    image: folioImg,
    description:
      "Minimalist personal finance application built for fast expense tracking, category clarity, budget discipline, and responsive visual cashflow analytics.",
    longDescription: `Most finance trackers bury simple daily awareness underneath cluttered spreadsheets and noisy upsells. Folio (\`finances-app\`) focuses on fast entry, crisp category breakdowns, and immediate cashflow visibility.

## Application Focus
- **Clean Ledger & Categories**: Organized income and expense tracking designed around effortless everyday logging
- **Visual Budget Clarity**: Surfaces monthly burn rates, category allocations, and net balance trends in a calm editorial layout
- **Full-Stack Architecture**: Modular frontend components paired with structured API persistence and validation
- **Responsive Experience**: Designed to stay fast and scannable across desktop and mobile viewports`,
    tech: ["React", "TypeScript", "REST APIs", "Finance UI", "Full-Stack"],
    showcases: [
      "Full-Stack Product",
      "Ledger Modeling",
      "Cashflow Visualization",
      "Responsive UI Craft",
    ],
    github: "https://github.com/shaurya-gupta-dev/finances-app",
    featured: true,
    year: "2026",
    architecture: {
      nodes: [
        { id: "entry", label: "Ledger Input", sublabel: "Income · Expense · Tags", layer: "input" },
        { id: "engine", label: "Budget Engine", sublabel: "Aggregation & Rules", layer: "core" },
        { id: "store", label: "Account Store", sublabel: "Structured Persistence", layer: "data" },
        { id: "ui", label: "Folio Dashboard", sublabel: "Cashflow & Trends", layer: "output" },
      ],
      edges: [
        { from: "entry", to: "engine", label: "Validate" },
        { from: "engine", to: "store", label: "Persist" },
        { from: "store", to: "ui", label: "Visualize" },
      ],
    },
  },
  {
    id: "07",
    slug: "deepseek-r1-chatbot",
    title: "DeepSeek-R1 Python Chatbot",
    subtitle: "Hugging Face Reasoning Model Integration",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "A lightweight Python conversational interface integrated with DeepSeek-R1 via the Hugging Face ecosystem.",
    longDescription: `Built to test and interact directly with open-weights reasoning models from Python without heavy framework boilerplate.

## What It Demonstrates
- Integrating Hugging Face inference and model endpoints in clean Python
- Handling reasoning traces and multi-turn conversation history
- Rapid prototyping around modern open-weight LLMs`,
    tech: ["Python", "Hugging Face", "DeepSeek-R1", "LLM Integration"],
    showcases: ["Hugging Face", "Model integration", "Python"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "08",
    slug: "voice-assistant-prototype",
    title: "Voice Assistant Prototype",
    subtitle: "Wake-Word, Whisper STT & Text-to-Speech",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Hands-free voice pipeline combining Porcupine wake-word detection, Whisper speech recognition, and text-to-speech synthesis.",
    longDescription: `An end-to-end speech AI prototype exploring low-friction spoken interaction on local machines.

## Pipeline Stages
- **Wake-Word**: Porcupine triggers listening on a custom keyword
- **Speech-to-Text**: Whisper transcribes spoken audio into clean text
- **Response Synthesis**: Text-to-Speech delivers spoken answers back to the user`,
    tech: ["Python", "Whisper", "Porcupine", "Text-to-Speech", "Speech AI"],
    showcases: [
      "Whisper",
      "Speech recognition",
      "Text-to-speech",
      "Porcupine",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "09",
    slug: "ai-content-toolkit",
    title: "AI Content Toolkit",
    subtitle: "Unified Caption, Hashtag & Script Suite",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Three creator utilities consolidated into a single practical toolkit: caption generation, hashtag generation, and script rewriting.",
    longDescription: `Consolidated three standalone creator AI tools into one cohesive workflow designed for fast content iteration.

## Included Modules
- **Caption Generator**: Produces tone-matched hooks and post copy
- **Hashtag Generator**: Generates structured reach and niche tags
- **Script Rewriter**: Refines pacing, clarity, and delivery for short-form video`,
    tech: ["Python", "Prompt Engineering", "LLM APIs", "Web UI"],
    showcases: [
      "Caption generation",
      "Hashtag generation",
      "Script rewriting",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "10",
    slug: "aws-debugging-automation",
    title: "AWS Debugging & Verification",
    subtitle: "Cloud Diagnostic & Health Workflows",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Automated cloud diagnostics and verification scripts built to catch configuration drift and verify deployment health quickly.",
    longDescription: `Built to replace repetitive manual AWS checks with repeatable debugging and verification scripts.

## What It Demonstrates
- Automated verification of cloud endpoints, permissions, and service state
- Structured error diagnostics for faster troubleshooting
- Practical cloud workflow automation`,
    tech: ["AWS", "Python", "Cloud Automation", "Debugging"],
    showcases: [
      "Cloud automation",
      "Debugging",
      "Verification workflows",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "11",
    slug: "prompt-eval-bench",
    title: "Prompt Eval & JSON Bench",
    subtitle: "Deterministic Prompt & Schema Harness",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Lightweight Python evaluation harness comparing prompt templates across structured JSON validity, latency, and schema adherence.",
    longDescription: `Built to replace guesswork in prompt iteration with repeatable, schema-checked test suites across LLM endpoints.

## What It Demonstrates
- Automated prompt regression runs against fixed evaluation test cases
- Strict JSON schema validation and fallback diagnostics
- Side-by-side latency and accuracy comparison across prompt variants`,
    tech: ["Python", "Prompt Engineering", "JSON Schema", "LLM APIs"],
    showcases: [
      "Prompt engineering",
      "LLM evaluation",
      "Structured outputs",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "12",
    slug: "atlas-gis-disaster",
    title: "ATLAS GIS",
    subtitle: "SIH 2026 Disaster Management Platform",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Smart India Hackathon 2026 team platform unifying geospatial hazard layers and disaster telemetry from NDEM, Bhuvan, and NDMA.",
    longDescription: `ATLAS was built for Smart India Hackathon (SIH) 2026 to bridge fragmented emergency geospatial datasets into an actionable situational platform for disaster response teams.

## Geospatial & Data Integration
- Aggregates hazard and earth-observation feeds referencing NDEM, ISRO Bhuvan, and NDMA sources
- Layers risk zones, satellite overlays, and response coordinates into a coherent GIS view
- Designed around rapid crisis triage and clear visual hierarchy under pressure`,
    tech: ["GIS", "Geospatial Data", "NDEM / Bhuvan", "NDMA", "Team Lead"],
    showcases: ["GIS", "Data integration", "Problem-solving", "Team leadership"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
    playgroundType: "atlas",
  },
  {
    id: "13",
    slug: "semantic-memory-engine",
    title: "Semantic Memory Engine",
    subtitle: "FAISS Vector Retrieval & Contextual Recall",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Standalone FAISS vector memory system enabling AI applications to encode, index, and retrieve semantically relevant context in milliseconds.",
    longDescription: `Built to explore how AI systems retain and recall meaning rather than relying on fragile keyword matching.

## Pipeline Architecture
- Encodes text memories into dense embeddings using pretrained transformer encoders
- Indexes high-dimensional vectors inside FAISS for sub-millisecond similarity search
- Returns ranked top-k contextual slices ready for downstream LLM grounding`,
    tech: ["Python", "FAISS", "Embeddings", "Vector Search", "RAG"],
    showcases: ["Python", "Embeddings", "FAISS", "Vector search"],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
    playgroundType: "semantic-memory",
  },
  {
    id: "14",
    slug: "streaming-sse-chat",
    title: "Streaming SSE Chat UI",
    subtitle: "Token-by-Token Next.js & Flask Bridge",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Minimalist full-stack streaming chat demo connecting a Python Server-Sent Events generator to a smooth React interface.",
    longDescription: `Focused prototype isolating low-latency token streaming between a Python LLM proxy backend and a modern React/Next.js frontend.

## Engineering Focus
- Non-blocking Flask SSE event stream with clean abort/cancel handling
- Buffered React state updates preventing layout thrash on mobile devices
- Resilient reconnect and stream-error recovery UX`,
    tech: ["Next.js", "React.js", "Flask", "JavaScript", "SSE"],
    showcases: [
      "Next.js",
      "React.js",
      "Frontend–backend integration",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
  },
  {
    id: "15",
    slug: "codebase-context-packer",
    title: "Codebase Context Packer",
    subtitle: "Token-Budgeted Repo Prompt Compiler",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Python CLI utility scanning repositories, filtering build noise, and packing high-signal source files within model context limits.",
    longDescription: `Built for faster AI-assisted debugging by turning messy project directories into clean, token-budgeted context bundles.

## Capabilities
- Respects ignore rules and prioritizes core application modules
- Estimates token counts per directory before assembling the final prompt
- Outputs deterministic markdown snapshots ready for LLM reasoning`,
    tech: ["Python", "CLI", "Tokenizer", "LLM Workflows"],
    showcases: [
      "Python",
      "Technical problem solving",
      "LLM application development",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
  },
  {
    id: "16",
    slug: "document-intelligence-system",
    title: "Document Intelligence System",
    subtitle: "RAG PDF Q&A with Grounded Citations",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "Upload PDFs and technical documents, ask natural-language questions, and receive context-grounded answers with page citations.",
    longDescription: `Next-phase RAG engineering project designed to go beyond naive chunking and measure retrieval quality rigorously.

## Planned Architecture
- Document ingestion and semantic-aware chunking for PDFs
- Vector indexing with metadata filtering and hybrid retrieval
- Context-grounded generation enforcing inline source citations
- Retrieval evaluation harness measuring recall and faithfulness`,
    tech: ["RAG", "Embeddings", "Chunking", "Vector DB", "Eval"],
    showcases: [
      "RAG",
      "Embeddings",
      "Chunking",
      "Vector databases",
      "Retrieval evaluation",
    ],
    featured: false,
    year: "Next",
  },
  {
    id: "17",
    slug: "multi-agent-research-system",
    title: "Multi-Agent Research System",
    subtitle: "LangGraph Orchestrated Research & Reports",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "An orchestrated multi-agent graph that plans research, delegates subtasks, evaluates source quality, and compiles structured reports.",
    longDescription: `Exploring stateful multi-agent coordination with explicit control flow, typed tool schemas, and verification passes.

## Planned Architecture
- LangGraph state machine for planner, researcher, and critic nodes
- Parallel subtask delegation with structured tool calling
- Schema-validated final report synthesis`,
    tech: ["LangGraph", "Agentic AI", "Tool Calling", "Structured Output"],
    showcases: [
      "LangGraph",
      "Agent orchestration",
      "Tool calling",
      "Structured outputs",
    ],
    featured: false,
    year: "Next",
  },
  {
    id: "18",
    slug: "ml-model-training-evaluation",
    title: "ML Training & Evaluation Lab",
    subtitle: "PyTorch Experiments & Mathematical Breakdown",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "End-to-end model training, systematic evaluation, ablation experiments, and full documentation of the underlying mathematics.",
    longDescription: `A foundational machine learning project connecting raw NumPy/PyTorch implementations with rigorous evaluation and mathematical clarity.

## Planned Scope
- Clean training loop implementation in PyTorch and NumPy
- Quantitative loss/accuracy tracking and error analysis
- Iterative architecture and hyperparameter experiments
- Written derivation of gradients, optimization, and evaluation metrics`,
    tech: ["NumPy", "PyTorch", "Machine Learning", "Model Eval"],
    showcases: [
      "NumPy",
      "PyTorch",
      "Machine learning",
      "Model evaluation",
    ],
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
