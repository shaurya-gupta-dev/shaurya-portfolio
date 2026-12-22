export type ProjectTier = "flagship" | "supporting" | "roadmap";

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

export type PlaygroundType =
  | "truthbuy"
  | "llm-router"
  | "atlas"
  | "semantic-memory"
  | "eon";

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
    title: "TruthBuy — AI Product Research Assistant",
    subtitle: "AI Consumer Intelligence & Spec Verification",
    tier: "flagship",
    status: "Flagship",
    priority: "Top Priority",
    description:
      "AI-powered consumer research assistant that cuts through marketing noise to extract real product tradeoffs, verify specs, and synthesize clear buy-or-skip verdicts.",
    longDescription: `TruthBuy is built around a straightforward frustration: researching a product online means wading through SEO filler, sponsored roundups, and contradictory spec sheets. TruthBuy turns an ambiguous product link or query into a structured, verifiable research brief.

## Problem & Goal
Most AI shopping wrappers simply summarize a single product page and repeat vendor marketing claims. TruthBuy separates factual hardware/spec attributes from subjective review signals so buyers see clear pros, hidden compromises, and practical alternatives.

## System Architecture
- **Ingestion & Normalization:** Parses product queries and metadata into clean attribute schemas before any model call happens.
- **Structured LLM Reasoning:** Uses constrained prompting to cross-check specs against common failure modes, durability notes, and price-tier expectations.
- **Verdict Synthesis:** Produces a concise signal breakdown (strengths, caveats, ideal buyer profile, and verdict) ready for an interactive React/Next.js UI.

## Key Takeaways
- Prompt structure matters more than model size when extracting reliable comparison matrices.
- Separating raw signal extraction from final verdict generation keeps outputs auditable and consistent.`,
    tech: [
      "Python",
      "Next.js",
      "React",
      "LLM APIs",
      "Prompt Engineering",
      "REST APIs",
    ],
    showcases: [
      "LLM Product Reasoning",
      "Structured Claim Verification",
      "Full-Stack AI Delivery",
      "Interactive Verdict UI",
    ],
    year: "2026",
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    playgroundType: "truthbuy",
    architecture: {
      nodes: [
        {
          id: "tb-input",
          label: "Product Query / URL",
          sublabel: "User Input & Context",
          layer: "input",
        },
        {
          id: "tb-data",
          label: "Spec & Signal Extractor",
          sublabel: "Normalized Attributes",
          layer: "data",
        },
        {
          id: "tb-core",
          label: "Reasoning & Audit Core",
          sublabel: "LLM Tradeoff Synthesis",
          layer: "core",
        },
        {
          id: "tb-output",
          label: "TruthBuy Verdict",
          sublabel: "Signal Score & Caveats",
          layer: "output",
        },
      ],
      edges: [
        { from: "tb-input", to: "tb-data", label: "Parse" },
        { from: "tb-data", to: "tb-core", label: "Structured Signals" },
        { from: "tb-core", to: "tb-output", label: "Verdict JSON" },
      ],
    },
  },
  {
    id: "02",
    slug: "llm-router-proxy",
    title: "LLM Router & Proxy Dashboard",
    subtitle: "Unified Multi-Provider Inference Gateway",
    tier: "flagship",
    status: "Flagship",
    description:
      "Multi-provider LLM gateway and telemetry dashboard that routes prompts across cloud and open-weight models based on latency, reasoning depth, and cost policy.",
    longDescription: `Building AI products quickly exposes a practical problem: every provider has different SDK quirks, rate limits, failure modes, and cost-to-quality tradeoffs. The LLM Router & Proxy Dashboard puts one clean control plane in front of them all.

## Architecture Overview
- **Unified Proxy Endpoint:** Accepts standardized completion requests and translates payloads for downstream providers (including DeepSeek-R1, Hugging Face endpoints, and hosted LLM APIs).
- **Policy-Driven Routing:** Dispatches requests by intent — prioritizing fast turnaround for UI helpers, deeper reasoning models for complex synthesis, or cost-efficient routes for batch tasks.
- **Fallback & Observability:** Handles provider errors gracefully with fallback routes and surfaces live request logs inside a clean React dashboard.

## Engineering Focus
- Clean separation between client applications and upstream model credentials.
- Predictable response normalization so switching models never breaks frontend parsing.`,
    tech: [
      "Python",
      "Flask",
      "REST APIs",
      "LLM API Integration",
      "Hugging Face",
      "React",
    ],
    showcases: [
      "Multi-Provider Routing",
      "Fallback & Retry Policies",
      "Live Proxy Telemetry",
      "Backend-Frontend Integration",
    ],
    year: "2026",
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    playgroundType: "llm-router",
    architecture: {
      nodes: [
        {
          id: "lr-input",
          label: "Unified Client Request",
          sublabel: "Prompt + Routing Policy",
          layer: "input",
        },
        {
          id: "lr-core",
          label: "Policy Router Engine",
          sublabel: "Latency · Cost · Reasoning",
          layer: "core",
        },
        {
          id: "lr-data",
          label: "Provider Adapters",
          sublabel: "DeepSeek-R1 · HF · Cloud",
          layer: "data",
        },
        {
          id: "lr-output",
          label: "Normalized Stream & Logs",
          sublabel: "Dashboard Telemetry",
          layer: "output",
        },
      ],
      edges: [
        { from: "lr-input", to: "lr-core", label: "Classify" },
        { from: "lr-core", to: "lr-data", label: "Dispatch" },
        { from: "lr-data", to: "lr-output", label: "Normalize" },
      ],
    },
  },
  {
    id: "03",
    slug: "atlas-gis-disaster",
    title: "ATLAS — GIS Disaster Management Platform",
    subtitle: "Smart India Hackathon 2026 Geospatial Command System",
    tier: "flagship",
    status: "Flagship",
    description:
      "Geospatial disaster intelligence and response platform built for Smart India Hackathon 2026, unifying NDEM, Bhuvan satellite overlays, and NDMA shelter/alert feeds.",
    longDescription: `ATLAS is our Smart India Hackathon 2026 platform designed to give disaster response teams a unified geospatial picture instead of fragmented spreadsheets and disconnected agency portals.

## Geospatial & Agency Integration
- **NDEM & NDMA Feeds:** Surfaces structured hazard advisories, vulnerability zones, and emergency shelter locations from national disaster management workflows.
- **Bhuvan Satellite Overlays:** Combines regional terrain and base-map layers so responders can toggle hazard perimeters against real infrastructure.
- **Command & Triage Interface:** Built with React and Next.js for rapid layer switching, alert inspection, and coordination clarity under pressure.

## Role & Ownership
- Led team coordination, system architecture framing, and full-stack integration between geospatial data streams and the interactive frontend command map.`,
    tech: [
      "Next.js",
      "React",
      "Python",
      "GIS Mapping",
      "NDEM / Bhuvan / NDMA",
      "REST APIs",
    ],
    showcases: [
      "SIH 2026 Team Leadership",
      "Multi-Layer GIS Overlay",
      "NDEM · Bhuvan · NDMA Context",
      "Operational Command UI",
    ],
    year: "2026",
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    playgroundType: "atlas",
    architecture: {
      nodes: [
        {
          id: "at-input",
          label: "Hazard & Alert Signals",
          sublabel: "NDEM & NDMA Advisories",
          layer: "input",
        },
        {
          id: "at-data",
          label: "Geospatial Layer Store",
          sublabel: "Bhuvan Tiles & Shelters",
          layer: "data",
        },
        {
          id: "at-core",
          label: "ATLAS Spatial Core",
          sublabel: "Layer Fusion & Triage",
          layer: "core",
        },
        {
          id: "at-output",
          label: "GIS Command Viewport",
          sublabel: "Interactive Tactical Map",
          layer: "output",
        },
      ],
      edges: [
        { from: "at-input", to: "at-core", label: "Ingest" },
        { from: "at-data", to: "at-core", label: "Join Layers" },
        { from: "at-core", to: "at-output", label: "Render" },
      ],
    },
  },
  {
    id: "04",
    slug: "semantic-memory-engine",
    title: "Semantic Memory Engine",
    subtitle: "FAISS Vector Indexing & Contextual Recall",
    tier: "flagship",
    status: "Flagship",
    description:
      "High-speed semantic retrieval engine powered by dense embeddings and FAISS vector search to store, rank, and recall contextual memory beyond keyword matching.",
    longDescription: `Keyword search breaks the moment a user phrases a question differently than the stored note. The Semantic Memory Engine solves that by embedding unstructured snippets into vector space and indexing them with FAISS for fast similarity recall.

## How It Works
- **Chunking & Embedding:** Normalizes incoming text snippets and encodes them into dense vector representations using pretrained transformer embeddings from Hugging Face.
- **FAISS Vector Index:** Stores normalized vectors for fast nearest-neighbor similarity scoring so related concepts surface even without exact word overlap.
- **Recall API:** Exposes clean search endpoints that downstream tools and AI agents can query to ground their answers in real prior context.

## What It Proves
- Practical mastery of embeddings, vector similarity metrics, index persistence, and retrieval-first AI design.`,
    tech: [
      "Python",
      "FAISS",
      "Embeddings",
      "Vector Search",
      "Hugging Face",
      "Flask",
    ],
    showcases: [
      "FAISS Similarity Indexing",
      "Dense Semantic Retrieval",
      "Cosine Ranking Pipeline",
      "Agent-Ready Memory API",
    ],
    year: "2026",
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    playgroundType: "semantic-memory",
    architecture: {
      nodes: [
        {
          id: "sm-input",
          label: "Query / Memory Note",
          sublabel: "Unstructured Text",
          layer: "input",
        },
        {
          id: "sm-core",
          label: "Embedding Encoder",
          sublabel: "Dense Vector Projection",
          layer: "core",
        },
        {
          id: "sm-data",
          label: "FAISS Vector Index",
          sublabel: "Similarity Search Store",
          layer: "data",
        },
        {
          id: "sm-output",
          label: "Ranked Context Recall",
          sublabel: "Top-K Scored Chunks",
          layer: "output",
        },
      ],
      edges: [
        { from: "sm-input", to: "sm-core", label: "Encode" },
        { from: "sm-core", to: "sm-data", label: "k-NN Lookup" },
        { from: "sm-data", to: "sm-output", label: "Score & Return" },
      ],
    },
  },
  {
    id: "05",
    slug: "eon-personal-ai",
    title: "EON — Personal AI Assistant",
    subtitle: "Orchestrated Agent Architecture with Persistent Memory",
    tier: "flagship",
    status: "Active Architecture",
    description:
      "Orchestrated personal AI assistant currently in active architecture and implementation — combining semantic memory, tool-calling, multi-step planning, and a consistent personality.",
    longDescription: `EON is my ongoing personal AI system currently in active architecture and implementation. Rather than building another stateless chat wrapper, EON is designed as an orchestrated agent loop that remembers context across sessions, chooses tools deliberately, and keeps a consistent voice.

## Active Architecture Pillars
- **Perception & Intent Parsing:** Interprets natural requests and determines whether the task needs direct reasoning, memory recall, or an external tool action.
- **Planner & Tool Loop:** Breaks multi-step requests into structured tool invocations with clear state transitions instead of brittle single-shot prompts.
- **Memory & Persona Layer:** Connects to FAISS-backed semantic recall so preferences, ongoing tasks, and past decisions carry forward without bloating the prompt window.

## Current Stage
- Actively under architectural refinement and modular implementation — bridging lessons from the Semantic Memory Engine, LLM Router, and Voice Assistant prototypes into one cohesive system.`,
    tech: [
      "Python",
      "Agent Orchestration",
      "FAISS",
      "LLM APIs",
      "Tool Calling",
      "Prompt Engineering",
    ],
    showcases: [
      "Active Architecture & Build",
      "Memory-Backed Agent Loop",
      "Multi-Step Tool Planning",
      "Consistent Persona Design",
    ],
    year: "2026",
    github: "https://github.com/shaurya-gupta-dev",
    featured: true,
    playgroundType: "eon",
    architecture: {
      nodes: [
        {
          id: "eo-input",
          label: "User Intent",
          sublabel: "Command & Session Context",
          layer: "input",
        },
        {
          id: "eo-core",
          label: "EON Agent Planner",
          sublabel: "Perceive · Plan · Persona",
          layer: "core",
        },
        {
          id: "eo-data",
          label: "Memory & Tool Bus",
          sublabel: "FAISS Recall + Tool Calls",
          layer: "data",
        },
        {
          id: "eo-output",
          label: "Grounded Action",
          sublabel: "Verified Response & Commit",
          layer: "output",
        },
      ],
      edges: [
        { from: "eo-input", to: "eo-core", label: "Perceive" },
        { from: "eo-core", to: "eo-data", label: "Recall & Invoke" },
        { from: "eo-data", to: "eo-core", label: "Observe" },
        { from: "eo-core", to: "eo-output", label: "Commit" },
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
      "Python conversational build integrating DeepSeek-R1 via Hugging Face to inspect reasoning traces, manage context windows, and test open-weight model behavior.",
    longDescription: `A focused Python build exploring how open-weight reasoning models like DeepSeek-R1 behave in real conversational workflows via Hugging Face.

## Implementation Highlights
- **Model Integration:** Connects cleanly to Hugging Face inference endpoints for DeepSeek-R1.
- **Reasoning Trace Handling:** Separates internal chain-of-thought reasoning blocks from final user-facing answers for cleaner display.
- **Prompt Iteration:** Tested structured system instructions for coding help, debugging, and technical summarization.`,
    tech: ["Python", "Hugging Face", "DeepSeek-R1", "Prompt Engineering"],
    showcases: [
      "Open-Weight Model Integration",
      "Reasoning Output Parsing",
      "Python CLI / API Workflow",
    ],
    year: "2025",
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
  },
  {
    id: "07",
    slug: "voice-assistant-prototype",
    title: "Voice Assistant Prototype",
    subtitle: "Wake-Word, Speech-to-Text & Spoken Response Loop",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "End-to-end speech AI prototype pairing Porcupine wake-word detection, Whisper transcription, LLM response generation, and Text-to-Speech playback.",
    longDescription: `A hands-free speech pipeline built in Python to test real-time audio capture, transcription accuracy, and spoken feedback loops.

## Pipeline Stages
- **Wake-Word Trigger:** Uses Porcupine to stay idle until an explicit activation phrase is heard.
- **Speech Recognition:** Streams captured audio into Whisper for reliable transcription across accents and background noise.
- **Spoken Reply:** Passes parsed intent to an LLM/command handler and synthesizes spoken output via Text-to-Speech.`,
    tech: ["Python", "Whisper", "Text-to-Speech", "Porcupine", "Speech AI"],
    showcases: [
      "Porcupine Wake-Word Loop",
      "Whisper Transcription",
      "TTS Voice Synthesis",
    ],
    year: "2025",
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
  },
  {
    id: "08",
    slug: "ai-content-toolkit",
    title: "AI Content Toolkit",
    subtitle: "Unified Caption, Hashtag & Script Rewriting Suite",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Unified creator workflow suite combining tone-aware caption generation, targeted hashtag extraction, and structured script rewriting in a single interface.",
    longDescription: `Instead of juggling disconnected prompt templates for short-form content tasks, the AI Content Toolkit unifies three everyday creator workflows into one structured pipeline.

## Core Modules
- **Caption Generator:** Adapts copy length, hook style, and tone for different formats without generic AI clichés.
- **Hashtag Generator:** Derives relevant topic tags from core subject matter rather than spammy filler lists.
- **Script Rewriter:** Refines rough drafts into tighter spoken pacing while preserving the author's original intent.`,
    tech: ["Python", "LLM APIs", "Prompt Engineering", "React", "REST APIs"],
    showcases: [
      "Unified Multi-Tool Suite",
      "Prompt Template Architecture",
      "Creator Workflow Automation",
    ],
    year: "2025",
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
  },
  {
    id: "09",
    slug: "aws-debugging-automation",
    title: "AWS Debugging & Verification Automation",
    subtitle: "Cloud Diagnostics & Automated Verification Workflows",
    tier: "supporting",
    status: "Supporting Build",
    description:
      "Practical cloud automation and diagnostics scripts built to inspect environment state, catch configuration drift, and verify deployment health faster.",
    longDescription: `Cloud setups fail silently when permissions, environment variables, or service bindings drift. This project packages repeatable verification checks and debugging workflows so issues get isolated quickly.

## What It Covers
- **Environment Verification:** Validates runtime dependencies, endpoint reachability, and configuration readiness before deployment.
- **Diagnostic Logging:** Surfaces actionable failure context rather than opaque cloud error traces.
- **Repeatable Scripts:** Reduces manual console clicking during iterative testing and troubleshooting.`,
    tech: ["Python", "AWS", "Cloud Automation", "Debugging", "CLI"],
    showcases: [
      "Automated Health Checks",
      "Cloud Troubleshooting",
      "Verification Workflows",
    ],
    year: "2025",
    github: "https://github.com/shaurya-gupta-dev",
    featured: false,
  },
  {
    id: "10",
    slug: "document-intelligence-system",
    title: "Document Intelligence System",
    subtitle: "PDF Q&A with Chunking, Vector DBs & Retrieval Evaluation",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "Upcoming RAG system focused on layout-aware PDF Q&A, semantic chunking experiments, vector database indexing, and quantitative retrieval evaluation.",
    longDescription: `Planned next-stage RAG build moving beyond naive fixed-size text splitting into measurable document intelligence.

## R&D Objectives
- **Layout-Aware PDF Ingestion:** Preserve headings, tables, and section boundaries during chunking.
- **Vector DB & Hybrid Retrieval:** Combine dense embeddings with lexical filtering for higher precision on technical documents.
- **Retrieval Evaluation:** Track recall, citation faithfulness, and failure cases systematically before trusting answers.`,
    tech: ["Python", "RAG", "Embeddings", "Vector DBs", "PDF Q&A", "Evaluation"],
    showcases: [
      "Chunking Strategy Benchmarks",
      "Grounded PDF Citations",
      "Retrieval Quality Metrics",
    ],
    year: "Next",
    featured: false,
  },
  {
    id: "11",
    slug: "multi-agent-research-system",
    title: "Multi-Agent Research System",
    subtitle: "LangGraph State Machines, Tool Calling & Structured Outputs",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "Upcoming LangGraph research pipeline coordinating specialized planner, retriever, and verifier agents with deterministic state transitions and typed outputs.",
    longDescription: `An R&D exploration into reliable multi-agent coordination using explicit state graphs rather than unconstrained agent chatter.

## Planned Architecture
- **LangGraph State Machine:** Explicit nodes for query decomposition, source gathering, contradiction checking, and final synthesis.
- **Typed Tool Calling:** Strict input/output schemas so agents pass clean structured artifacts between steps.
- **Verification Loop:** Dedicated critique step before returning a final research dossier.`,
    tech: [
      "Python",
      "LangGraph",
      "Agent Orchestration",
      "Tool Calling",
      "Structured Outputs",
    ],
    showcases: [
      "Graph-Based Agent Flow",
      "Schema-Validated Handoffs",
      "Automated Critique Loops",
    ],
    year: "Next",
    featured: false,
  },
  {
    id: "12",
    slug: "ml-model-training-evaluation",
    title: "ML Model Training & Evaluation",
    subtitle: "PyTorch, NumPy & Rigorous Mathematical Documentation",
    tier: "roadmap",
    status: "R&D Next",
    description:
      "Upcoming deep-dive building core ML algorithms in NumPy and training neural architectures in PyTorch, paired with clear mathematical notes and evaluation benchmarks.",
    longDescription: `Deepening from API-level AI engineering into first-principles machine learning implementation and evaluation.

## Focus Areas
- **From-Scratch Foundations:** Implementing gradient descent, loss functions, and core layers in NumPy to solidify the underlying math.
- **PyTorch Training Pipelines:** Clean dataset loaders, reproducible training loops, validation tracking, and ablation comparisons.
- **Math Documentation:** Clear written breakdowns connecting equations directly to code behavior.`,
    tech: [
      "Python",
      "PyTorch",
      "NumPy",
      "Machine Learning",
      "Model Evaluation",
    ],
    showcases: [
      "NumPy Math Implementations",
      "PyTorch Training Loops",
      "Reproducible Evaluation",
    ],
    year: "Next",
    featured: false,
  },
];

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);

export const getFlagshipProjects = (): Project[] =>
  projects.filter((p) => p.tier === "flagship");

export const getSupportingProjects = (): Project[] =>
  projects.filter((p) => p.tier === "supporting");

export const getRoadmapProjects = (): Project[] =>
  projects.filter((p) => p.tier === "roadmap");

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
