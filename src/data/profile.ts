export interface QuickFact {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  handle: string;
  brandMark: string;
  availability: string;
  location: string;
  roleTitle: string;
  headline: string;
  subheadline: string;
  bioParagraphs: string[];
  quickFacts: QuickFact[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  badge: string;
  description: string;
  items: SkillItem[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  current?: boolean;
  tags?: string[];
}

export interface ContactLinks {
  email: string;
  linkedin: string;
  github: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  instagram: string;
}

export const profile: Profile = {
  name: "Shaurya Gupta",
  handle: "shaurya gupta",
  brandMark: "~/dev",
  availability: "Open to work",
  location: "India",
  roleTitle: "AI & LLM Engineer · Full-Stack Builder",
  headline: "Engineering intelligence that actually ships.",
  subheadline:
    "Building practical LLM systems, semantic retrieval engines, and full-stack web products — blending Python, Next.js/React, and spatial interactive craft.",
  bioParagraphs: [
    "I focus on turning language models, vector retrieval, and agent workflows into practical software that holds up outside a notebook — from TruthBuy's AI product research pipeline and multi-provider LLM routers to FAISS-backed semantic memory engines and EON's orchestrated agent architecture.",
    "Across the stack, I pair Python, Flask, and structured API integrations with React and Next.js interfaces so backend intelligence translates cleanly into fast, legible products.",
    "Right now I am leading geospatial integration on ATLAS for Smart India Hackathon 2026, sharpening my CS fundamentals in C++ and DSA, and expanding deeper into PyTorch, RAG evaluation, LangGraph, and cloud architecture.",
  ],
  quickFacts: [
    { label: "Specialization", value: "AI & LLM Systems" },
    { label: "Primary Stack", value: "Python · React · Next.js" },
    { label: "Status", value: "Open to Work" },
  ],
};

export const practicalEvidence: string[] = [
  "FAISS",
  "Hugging Face",
  "DeepSeek-R1",
  "Whisper",
  "Text-to-Speech",
  "Porcupine",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-llm",
    label: "AI & LLM Engineering",
    badge: "Primary Specialization",
    description:
      "Practical applications built around language models, semantic vector retrieval, speech pipelines, and tool-using agents.",
    items: [
      { name: "LLM Application Development", note: "End-to-end AI products" },
      { name: "LLM API Integration", note: "Multi-provider routing" },
      { name: "Hugging Face", note: "Pretrained model ecosystem" },
      { name: "Prompt Engineering", note: "Structured instructions" },
      { name: "Embeddings", note: "Semantic vector representation" },
      { name: "Vector Search", note: "Similarity retrieval" },
      { name: "FAISS", note: "High-speed vector index" },
      { name: "AI Agent Prototyping", note: "Tool-using task loops" },
      { name: "Speech AI Integration", note: "Whisper, TTS & Porcupine" },
    ],
  },
  {
    id: "core",
    label: "Core Engineering",
    badge: "Foundation",
    description:
      "Full-stack web and backend fundamentals powering reliable interfaces and APIs.",
    items: [
      { name: "Python", note: "Primary programming language" },
      { name: "JavaScript", note: "Frontend & app logic" },
      { name: "HTML5 & CSS3", note: "Web fundamentals" },
      { name: "React.js", note: "Component UI architecture" },
      { name: "Next.js", note: "Modern web applications" },
      { name: "Flask", note: "Python backend services" },
      {
        name: "REST API Development & Integration",
        note: "Frontend-backend & external APIs",
      },
    ],
  },
  {
    id: "supporting",
    label: "Product & Systems",
    badge: "Full-Stack Delivery",
    description:
      "Everything needed to turn isolated AI prototypes into complete, debuggable products.",
    items: [
      { name: "Frontend–Backend Integration" },
      { name: "API Handling" },
      { name: "Backend Development" },
      { name: "Database Integration" },
      { name: "Authentication Fundamentals" },
      { name: "JWT" },
      { name: "Third-Party Service Integration" },
      { name: "Debugging & Troubleshooting" },
      { name: "Technical Prototyping" },
    ],
  },
  {
    id: "craft",
    label: "Engineering Craft",
    badge: "Execution",
    description:
      "How problems get decomposed, researched, and shipped in teams.",
    items: [
      { name: "Technical Problem Solving" },
      { name: "Independent Technical Research" },
      { name: "Project Development" },
      { name: "Team Leadership" },
      { name: "Collaborative Development" },
    ],
  },
  {
    id: "expanding",
    label: "Next Frontier",
    badge: "Deepening & Roadmap",
    description:
      "Active systems, ML math, orchestration, and infrastructure focus areas.",
    items: [
      { name: "RAG System Engineering" },
      { name: "LangGraph" },
      { name: "Advanced Agentic AI" },
      { name: "LLM Fine-tuning" },
      { name: "PyTorch" },
      { name: "Machine Learning & Deep Learning" },
      { name: "Docker & Containerization" },
      { name: "CI/CD" },
      { name: "Cloud Architecture" },
      { name: "C++ & DSA" },
    ],
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: "2026 / Now",
    title: "AI Systems & SIH 2026 (ATLAS)",
    description:
      "Building TruthBuy, LLM Router & Proxy Dashboard, Semantic Memory Engine (FAISS), EON agent orchestration, and leading geospatial integration on ATLAS for Smart India Hackathon 2026.",
    current: true,
    tags: ["TruthBuy", "LLM Router", "FAISS", "EON", "ATLAS · SIH 2026"],
  },
  {
    year: "2025",
    title: "CSE & Systems Foundations",
    description:
      "Formalizing CS fundamentals, C++, data structures, algorithms, and full-stack Python + React/Next.js workflows.",
    current: false,
    tags: ["C++ & DSA", "Python", "React & Next.js", "Flask"],
  },
  {
    year: "2024",
    title: "APIs, Tools & Practical Builds",
    description:
      "Shipping CLI and web utilities, speech AI prototypes with Whisper, Text-to-Speech, and Porcupine, and writing in public.",
    current: false,
    tags: ["REST APIs", "Whisper & TTS", "DeepSeek-R1", "Writing"],
  },
  {
    year: "2022–2023",
    title: "Web Foundations & First Projects",
    description:
      "HTML5, CSS3, JavaScript, interactive web tools, and learning that shipping beats perfecting.",
    current: false,
    tags: ["HTML5 & CSS3", "JavaScript", "Web Craft"],
  },
  {
    year: "2021",
    title: "Started Coding with Python",
    description:
      "Automation scripts and building the programming foundation.",
    current: false,
    tags: ["Python", "Automation", "Problem Solving"],
  },
];

export const contactLinks: ContactLinks = {
  email: "shauryagupta9411@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaurya-gupta-dev/",
  github: "https://github.com/shaurya-gupta-dev",
  whatsappDisplay: "+91 94110 62269",
  whatsappUrl: "https://wa.me/919411062269",
  instagram: "https://www.instagram.com/shauryagupta.py/",
};
