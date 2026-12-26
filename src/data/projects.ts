import truthbuyImg from "@/assets/project-truthbuy.webp";
import llmRouterImg from "@/assets/project-llm-router.webp";
import atlasGisImg from "@/assets/project-atlas-gis.webp";
import semanticMemoryImg from "@/assets/project-semantic-memory.webp";
import eonAgentImg from "@/assets/project-eon-agent.webp";

export type ProjectTier = "flagship" | "supporting" | "roadmap";
export type PlaygroundType =
  | "truthbuy"
  | "llm-router"
  | "atlas"
  | "semantic-memory"
  | "eon";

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
    slug: "truthbuy",
    title: "TruthBuy",
    subtitle: "AI Product Research Assistant",
    tier: "flagship",
    status: "Flagship",
    priority: "Top Priority",
    image: truthbuyImg,
    description:
      "An AI-powered product research tool that ingests product URLs, extracts verified specs & sentiment signals, and delivers structured pre-purchase verdicts.",
    longDescription: `TruthBuy eliminates tab fatigue and marketing noise when evaluating products online. Drop in a product URL and TruthBuy runs an automated extraction and LLM synthesis pipeline to surface trade-offs, red flags, and clarity before you buy.

## Core Pipeline
- Accepts raw product links and normalizes metadata, pricing signals, and feature claims
- Runs structured information extraction to isolate real specifications from promotional fluff
- Prompts an LLM reasoning workflow to synthesize balanced pros, caveats, and buyer fit
- Presents an interactive web summary built for rapid pre-purchase decisions

## Engineering Focus
- Python backend orchestration paired with REST API integration
- Resilient parsing and extraction workflows across varied product page structures
- Deterministic structured prompting so model outputs remain comparable and scannable`,
    tech: ["Python", "LLM APIs", "Info Extraction", "Web App", "REST APIs"],
    showcases: [
      "Python",
      "APIs",
      "LLM integration",
      "Web development",
      "Information extraction",
      "AI workflows",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    year: "2026",
    playgroundType: "truthbuy",
    architecture: {
      nodes: [
        { id: "url", label: "Product URL", sublabel: "Link Ingestion", layer: "input" },
        { id: "extract", label: "Extractor Engine", sublabel: "Python Parser", layer: "core" },
        { id: "llm", label: "LLM Synthesis", sublabel: "Structured Prompting", layer: "data" },
        { id: "verdict", label: "Buyer Verdict", sublabel: "Trade-offs & Score", layer: "output" },
      ],
      edges: [
        { from: "url", to: "extract", label: "Fetch" },
        { from: "extract", to: "llm", label: "Clean Specs" },
        { from: "llm", to: "verdict", label: "Structured JSON" },
      ],
    },
  },
  {
    id: "02",
    slug: "llm-router-proxy",
    title: "LLM Router & Proxy",
    subtitle: "Centralized Gateway & Mobile Dashboard",
    tier: "flagship",
    status: "Flagship",
    image: llmRouterImg,
    description:
      "A unified LLM proxy routing requests across multiple model providers with a responsive dashboard accessible from desktop or phone.",
    longDescription: `Managing API keys, provider quirks, and model switching across projects gets messy fast. The LLM Router & Proxy Dashboard centralizes multi-provider inference behind a single consistent API gateway.

## System Capabilities
- Single unified endpoint dispatching prompts to configured model providers
- Centralized routing rules to balance latency, capability, and cost
- Mobile-accessible dashboard for monitoring routes and testing endpoints on the go
- Clean separation between client applications and upstream provider credentials

## Engineering Focus
- Backend API gateway engineering in Python
- Provider abstraction layer normalizing request and response payloads
- System design geared toward reliability and multi-device control`,
    tech: ["Python", "API Gateway", "LLM Routing", "System Design", "Dashboard"],
    showcases: [
      "API development",
      "Python",
      "Backend engineering",
      "LLM integration",
      "System design",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    year: "2026",
    playgroundType: "llm-router",
    architecture: {
      nodes: [
        { id: "client", label: "Client / Phone", sublabel: "Unified Request", layer: "input" },
        { id: "proxy", label: "Python Router", sublabel: "Policy & Auth", layer: "core" },
        { id: "providers", label: "Model Providers", sublabel: "Multi-LLM Pool", layer: "data" },
        { id: "dash", label: "Control Dashboard", sublabel: "Health & Telemetry", layer: "output" },
      ],
      edges: [
        { from: "client", to: "proxy", label: "REST API" },
        { from: "proxy", to: "providers", label: "Dispatch" },
        { from: "proxy", to: "dash", label: "Metrics" },
      ],
    },
  },
  {
    id: "03",
    slug: "atlas-gis-disaster",
    title: "ATLAS GIS",
    subtitle: "SIH 2026 Disaster Management Platform",
    tier: "flagship",
    status: "Flagship",
    image: atlasGisImg,
    description:
      "Smart India Hackathon 2026 team platform unifying geospatial hazard layers and disaster telemetry from NDEM, Bhuvan, and NDMA.",
    longDescription: `ATLAS was built for Smart India Hackathon (SIH) 2026 to bridge fragmented emergency geospatial datasets into an actionable situational platform for disaster response teams.

## Geospatial & Data Integration
- Aggregates hazard and earth-observation feeds referencing NDEM, ISRO Bhuvan, and NDMA sources
- Layers risk zones, satellite overlays, and response coordinates into a coherent GIS view
- Designed around rapid crisis triage and clear visual hierarchy under pressure

## Leadership & Teamwork
- Coordinated data integration across team members and backend/frontend boundaries
- Translated complex institutional geospatial formats into usable application workflows`,
    tech: ["GIS", "Geospatial Data", "NDEM / Bhuvan", "NDMA", "Team Lead"],
    showcases: [
      "GIS",
      "Data integration",
      "Problem-solving",
      "Teamwork",
      "Technical leadership",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    year: "2026",
    playgroundType: "atlas",
    architecture: {
      nodes: [
        { id: "sources", label: "NDEM · Bhuvan · NDMA", sublabel: "Geo & Hazard Feeds", layer: "input" },
        { id: "ingest", label: "Geo Normalizer", sublabel: "Layer Alignment", layer: "core" },
        { id: "spatial", label: "Spatial Index", sublabel: "Risk & Relief Zones", layer: "data" },
        { id: "ops", label: "ATLAS Command Map", sublabel: "Live Situational UI", layer: "output" },
      ],
      edges: [
        { from: "sources", to: "ingest", label: "Geo Feeds" },
        { from: "ingest", to: "spatial", label: "Layers" },
        { from: "spatial", to: "ops", label: "Render" },
      ],
    },
  },
  {
    id: "04",
    slug: "semantic-memory-engine",
    title: "Semantic Memory Engine",
    subtitle: "FAISS Vector Storage & Retrieval",
    tier: "flagship",
    status: "Flagship",
    image: semanticMemoryImg,
    description:
      "A standalone FAISS-powered memory engine demonstrating how AI applications embed, index, and retrieve semantically relevant context.",
    longDescription: `Stateless prompts forget everything between turns. The Semantic Memory Engine turns raw notes, facts, and conversation traces into dense vector representations indexed by FAISS for fast similarity lookup.

## How It Works
- Encodes text memories into dense embedding vectors
- Builds and queries a FAISS similarity index for nearest-neighbor semantic recall
- Returns ranked contextual memories with distance/similarity scores ready for prompt injection

## Why Standalone?
- Isolates vector memory mechanics from larger agent wrappers so retrieval behavior can be inspected, benchmarked, and reused cleanly across AI apps.`,
    tech: ["Python", "FAISS", "Embeddings", "Vector Search", "Retrieval"],
    showcases: [
      "Python",
      "Embeddings",
      "FAISS",
      "Vector search",
      "Semantic retrieval",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    year: "2026",
    playgroundType: "semantic-memory",
    architecture: {
      nodes: [
        { id: "text", label: "Raw Memories & Query", sublabel: "Text Input", layer: "input" },
        { id: "embed", label: "Embedding Encoder", sublabel: "Dense Vectors", layer: "core" },
        { id: "faiss", label: "FAISS Index", sublabel: "Similarity Search", layer: "data" },
        { id: "recall", label: "Top-K Context", sublabel: "Ranked Recall", layer: "output" },
      ],
      edges: [
        { from: "text", to: "embed", label: "Encode" },
        { from: "embed", to: "faiss", label: "Index / Query" },
        { from: "faiss", to: "recall", label: "Top-K" },
      ],
    },
  },
  {
    id: "05",
    slug: "eon-personal-ai",
    title: "EON Assistant",
    subtitle: "Orchestrated Personal AI Agent",
    tier: "flagship",
    status: "Active Architecture",
    image: eonAgentImg,
    description:
      "A personal AI assistant architecture combining planning loops, tool execution, persistent semantic memory, and a consistent persona.",
    longDescription: `EON explores what happens when an assistant moves beyond single-turn Q&A into an orchestrated system with persistent memory, tools, and deliberate planning.

## Current Stage
- Actively being implemented from architecture into working agent modules (highlighted transparently as an active build while full execution modules mature).

## Architectural Pillars
- **Planning Loop**: Decomposes user intent into verifiable action steps
- **Tool Calling**: Dispatches Python utilities, search, and system actions
- **Memory Integration**: Reads and writes long-term user context via vector recall
- **Consistent Personality**: Maintains a grounded, direct interaction style across sessions`,
    tech: ["Agentic AI", "LLMs", "Tool Calling", "Memory Systems", "Python"],
    showcases: [
      "Agentic AI",
      "LLMs",
      "Tool calling",
      "Memory systems",
      "Orchestration",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    year: "2026",
    playgroundType: "eon",
    architecture: {
      nodes: [
        { id: "intent", label: "User Intent", sublabel: "Voice / Text", layer: "input" },
        { id: "planner", label: "EON Orchestrator", sublabel: "Reasoning & Persona", layer: "core" },
        { id: "tools", label: "Tools & Memory", sublabel: "Actions + Vector Recall", layer: "data" },
        { id: "result", label: "Grounded Action", sublabel: "Verified Response", layer: "output" },
      ],
      edges: [
        { from: "intent", to: "planner", label: "Parse" },
        { from: "planner", to: "tools", label: "Invoke" },
        { from: "tools", to: "result", label: "Synthesize" },
      ],
    },
  },
  {
    id: "06",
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
    id: "07",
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
    id: "08",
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
    id: "09",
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
    id: "10",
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
    id: "11",
    slug: "flask-jwt-auth",
    title: "Flask JWT Auth Microservice",
    subtitle: "Stateless Token & Role API Boilerplate",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Modular Flask REST authentication service implementing access/refresh JWT rotation, route guards, and rate-limited endpoints.",
    longDescription: `A clean backend foundation demonstrating stateless authentication and secure API boundary design in Python and Flask.

## Pipeline Highlights
- Issues signed short-lived access tokens paired with rotating refresh tokens
- Decorator-driven route protection and role claim verification
- Structured JSON error responses for clean frontend integration`,
    tech: ["Python", "Flask", "JWT", "REST APIs", "Auth"],
    showcases: [
      "Flask",
      "JWT",
      "Authentication fundamentals",
      "REST API development",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2025",
  },
  {
    id: "12",
    slug: "vector-chunking-visualizer",
    title: "Vector Chunking Visualizer",
    subtitle: "Embedding Overlap & FAISS Recall Sandbox",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Interactive demo contrasting fixed-window vs. semantic text splitting against FAISS cosine similarity top-k retrieval.",
    longDescription: `Companion experiment to the Semantic Memory Engine showing how chunk boundaries directly impact vector search recall.

## Core Experiments
- Side-by-side inspection of token overlap, sentence splitting, and chunk sizes
- Real-time FAISS nearest-neighbor scoring across query variations
- Helps tune retrieval precision before wiring full RAG pipelines`,
    tech: ["Python", "FAISS", "Embeddings", "React.js", "Vector Search"],
    showcases: [
      "Embeddings",
      "Vector search",
      "FAISS",
      "Technical prototyping",
    ],
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
    year: "2026",
  },
  {
    id: "13",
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
    id: "14",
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
    id: "15",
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
    id: "16",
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
    id: "17",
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
