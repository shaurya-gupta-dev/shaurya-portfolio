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
  phaseLabel?: string;
  title: string;
  description: string;
  bullets?: string[];
  quote?: string;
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
  availability: "Freelancer · Open to work",
  location: "India",
  roleTitle: "AI & LLM Engineer · Full-Stack Builder",
  headline: "Intelligent systems that ship.",
  subheadline:
    "I design and engineer practical LLM applications, semantic vector search engines, modern web products in Python, React, Next.js and much more.",
  bioParagraphs: [
    "I build end-to-end AI systems where language models, optimization solvers, browser security, and clean interfaces meet—from BuyWise, LLM Router, and Atlas AI (SIH 2026) to AegisLLM, Ira v2, AI Slop Blocker, and Folio.",
    "Across Python, FastAPI, TypeScript, React, and Next.js, my focus is moving beyond surface API wrappers toward reliable, autonomous, and privacy-respecting AI infrastructure.",
  ],
  quickFacts: [
    { label: "Focus", value: "AI & LLM Engineering" },
    { label: "Core Stack", value: "Python · Next.js · React" },
    { label: "Availability", value: "Freelancer · Open to Work" },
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
    year: "2027",
    phaseLabel: "Current chapter",
    title: "Engineering Autonomous Systems",
    description:
      "Focusing on building more capable and reliable intelligent systems.",
    bullets: [
      "Agentic AI and orchestration.",
      "Advanced retrieval architectures.",
      "LLM infrastructure and optimization.",
      "AI security and governance.",
      "Production-grade AI applications.",
    ],
    quote: "The goal is to engineer systems, not just integrate APIs.",
    tags: ["Agentic AI", "RAG", "LLM Infra", "AI Security"],
    current: true,
  },
  {
    year: "2026",
    phaseLabel: "Deep technical exploration",
    title: "The AI Engineering Era",
    description:
      "Started studying the engineering behind modern AI systems alongside flagship builds including BuyWise, LLM Router, Atlas AI (SIH 2026 OR-Tools), AegisLLM, Ira v2 (9-node LangGraph), AI Slop Blocker, and Folio.",
    bullets: [
      "NumPy, PyTorch and neural networks.",
      "Transformers and attention mechanisms.",
      "Embeddings, semantic search and RAG.",
      "Vector databases and FAISS.",
      "LangGraph and agentic AI.",
      "React, Next.js and full-stack development.",
      "AI agents and LLM infrastructure.",
    ],
    quote: "From building AI applications to understanding AI architecture.",
    tags: ["PyTorch", "FAISS", "LangGraph", "Next.js"],
  },
  {
    year: "2025",
    phaseLabel: "The shift towards AI",
    title: "Exploring Artificial Intelligence",
    description:
      "Started moving beyond conventional software development.",
    bullets: [
      "Python-based AI experiments.",
      "LLM APIs and integrations.",
      "Caption, hashtag and script-generation tools.",
      "Speech recognition and voice synthesis.",
      "Backend development with Flask.",
    ],
    quote: "Began exploring how software could become intelligent.",
    tags: ["Python", "LLM APIs", "Flask", "Speech AI"],
  },
  {
    year: "2024",
    phaseLabel: "Developer foundations",
    title: "Learning to Build",
    description: "Started developing practical programming skills.",
    bullets: [
      "Python programming.",
      "HTML, CSS and JavaScript.",
      "First web development experiments.",
      "Small utility projects and automation.",
    ],
    tags: ["Python", "HTML", "CSS", "JavaScript"],
  },
  {
    year: "2023",
    phaseLabel: "Curiosity awakens",
    title: "The Beginning",
    description:
      "The beginning of my journey into technology. Started exploring programming and discovered the possibilities of building things with code.",
    quote: "First steps into the world of software.",
    tags: ["Code", "Foundations"],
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
