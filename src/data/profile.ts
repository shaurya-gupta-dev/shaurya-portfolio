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
  tags?: string[];
  current?: boolean;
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
  headline: "Intelligent systems that ship.",
  subheadline:
    "I design and engineer practical LLM applications, semantic vector search engines, modern web products in Python, React, Next.js and much more.",
  bioParagraphs: [
    "I build end-to-end AI software where language models, embeddings, and clean product interfaces meet—from product research agents and multi-provider LLM routers to FAISS-backed semantic memory.",
    "Alongside Python, Flask, React, and Next.js delivery, I lead team engineering such as ATLAS for SIH 2026 while deepening my foundations in RAG systems, LangGraph, PyTorch, and cloud architecture.",
  ],
  quickFacts: [
    { label: "Focus", value: "AI & LLM Engineering" },
    { label: "Core Stack", value: "Python · Next.js · React" },
    { label: "Availability", value: "Open to Work" },
  ],
};

export const practicalEvidence: string[] = [
  "Python",
  "Next.js",
  "React",
  "Flask",
  "FAISS",
  "Hugging Face",
  "DeepSeek-R1",
  "Whisper",
  "LangGraph",
  "PyTorch",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-llm",
    label: "AI & LLM",
    badge: "Primary Specialization",
    description:
      "Practical systems built around hosted & local language models, embeddings, vector retrieval, voice pipelines, and tool-using agents.",
    items: [
      { name: "LLM Application Development", note: "End-to-end AI products" },
      { name: "LLM API Integration", note: "Multi-provider routing" },
      { name: "Hugging Face", note: "Pretrained models & ecosystem" },
      { name: "Prompt Engineering", note: "Structured reasoning & instructions" },
      { name: "Embeddings & Vector Search", note: "Semantic similarity retrieval" },
      { name: "FAISS", note: "Fast local vector indexing" },
      { name: "AI Agent Prototyping", note: "Tool calling & task orchestration" },
      { name: "Speech AI Integration", note: "Whisper, TTS & Porcupine" },
    ],
  },
  {
    id: "core",
    label: "Core Web",
    badge: "Foundation",
    description:
      "Full-stack web and backend fundamentals powering fast, maintainable interfaces and APIs.",
    items: [
      { name: "Python", note: "Primary programming language" },
      { name: "JavaScript", note: "Frontend & application logic" },
      { name: "React.js", note: "Component UI architecture" },
      { name: "Next.js", note: "Modern web applications" },
      { name: "Flask", note: "Python backend services" },
      { name: "HTML5 & CSS3", note: "Semantic web fundamentals" },
      { name: "REST API Development", note: "Frontend, backend & external services" },
    ],
  },
  {
    id: "supporting",
    label: "Systems",
    badge: "Full-Stack Delivery",
    description:
      "Connecting models, databases, auth, and third-party APIs into reliable, debuggable products.",
    items: [
      { name: "Frontend–Backend Integration" },
      { name: "Backend & Database Integration" },
      { name: "API Handling & Third-Party Services" },
      { name: "Authentication & JWT" },
      { name: "Debugging & Troubleshooting" },
      { name: "Technical Prototyping" },
    ],
  },
  {
    id: "craft",
    label: "Leadership",
    badge: "Execution",
    description:
      "How complex builds get researched, scoped, and shipped collaboratively.",
    items: [
      { name: "Technical Problem Solving" },
      { name: "Independent Technical Research" },
      { name: "End-to-End Project Development" },
      { name: "Team Leadership" },
      { name: "Collaborative Development" },
    ],
  },
  {
    id: "expanding",
    label: "Frontier",
    badge: "Next & Roadmap",
    description:
      "Active areas of deep engineering across ML mathematics, multi-agent orchestration, and cloud infrastructure.",
    items: [
      { name: "RAG System Engineering" },
      { name: "LangGraph & Advanced Agentic AI" },
      { name: "PyTorch & Machine Learning" },
      { name: "LLM Fine-tuning" },
      { name: "Docker & CI/CD" },
      { name: "Cloud Architecture" },
      { name: "C++ & Data Structures" },
    ],
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: "Now",
    title: "AI Systems & SIH 2026 (ATLAS)",
    description:
      "Building TruthBuy, LLM Router & Proxy, FAISS Semantic Memory, EON agent orchestration, and leading geospatial integration on ATLAS.",
    tags: ["LLMs", "FAISS", "GIS", "Leadership"],
    current: true,
  },
  {
    year: "2025",
    title: "CSE & Systems Foundations",
    description:
      "Strengthening C++, data structures, algorithms, and full-stack Python + React/Next.js product architecture.",
    tags: ["C++", "DSA", "React", "Next.js"],
  },
  {
    year: "2024",
    title: "APIs, Speech AI & Practical Tools",
    description:
      "Shipped Whisper/TTS voice prototypes, Hugging Face model pipelines, and developer utilities while writing in public.",
    tags: ["Python", "Flask", "Whisper"],
  },
  {
    year: "2022–23",
    title: "Web Foundations & First Builds",
    description:
      "Learned HTML5, CSS3, JavaScript, and shipped early interactive web apps.",
    tags: ["JavaScript", "HTML5", "CSS3"],
  },
  {
    year: "2021",
    title: "Started with Python",
    description:
      "Wrote automation scripts and built the core programming foundation.",
    tags: ["Python", "Automation"],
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
