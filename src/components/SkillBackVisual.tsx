import React from "react";

interface SkillBackMeta {
  tag: string;
  caption: string;
  diagram: React.ReactNode;
}

const iconProps = {
  viewBox: "0 0 48 32",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  className: "h-8 w-12 shrink-0 text-white",
  "aria-hidden": true as const,
};

const skillBackMap: Record<string, SkillBackMeta> = {
  // 1. AI & LLM
  "LLM Application Development": {
    tag: "APP FLOW",
    caption: "Prompt → Model → Product",
    diagram: (
      <svg {...iconProps}>
        <rect x="2" y="10" width="10" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="19" y="8" width="10" height="16" rx="2.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
        <rect x="36" y="10" width="10" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 16H19M29 16H36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="24" cy="16" r="2" fill="currentColor" />
      </svg>
    ),
  },
  "LLM API Integration": {
    tag: "ROUTER",
    caption: "OpenAI · DeepSeek · HF",
    diagram: (
      <svg {...iconProps}>
        <circle cx="9" cy="16" r="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 16C20 16 21 6 33 6M13 16H33M13 16C20 16 21 26 33 26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="34" y="3" width="11" height="6" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="34" y="13" width="11" height="6" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <rect x="34" y="23" width="11" height="6" rx="2" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "Hugging Face": {
    tag: "HF HUB",
    caption: "Transformers · Weights",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="16" r="11" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="13.5" r="1.4" fill="currentColor" />
        <circle cx="28" cy="13.5" r="1.4" fill="currentColor" />
        <path d="M19.5 18.5C21 21 27 21 28.5 18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 21C11.5 18.5 13 18.5 14 21.5M38 21C36.5 18.5 35 18.5 34 21.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  "Prompt Engineering": {
    tag: "SYS / COT",
    caption: "{sys} → [reason] → json",
    diagram: (
      <svg {...iconProps}>
        <path d="M11 6C8 6 7 8 7 11V14C7 15.2 5.5 16 4 16C5.5 16 7 16.8 7 18V21C7 24 8 26 11 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M37 6C40 6 41 8 41 11V14C41 15.2 42.5 16 44 16C42.5 16 41 16.8 41 18V21C41 24 40 26 37 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 12H27M15 16H33M15 20H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  "Embeddings & Vector Search": {
    tag: "COS θ",
    caption: "ℝⁿ Dense Vector Space",
    diagram: (
      <svg {...iconProps}>
        <path d="M8 26V5M8 26H43" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M8 26L34 8M8 26L39 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 17C22.8 18.8 23.8 20.6 24.1 22" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" />
        <circle cx="34" cy="8" r="2.2" fill="currentColor" />
        <circle cx="39" cy="18" r="2.2" fill="currentColor" />
        <circle cx="23" cy="10" r="1.4" fill="currentColor" fillOpacity="0.5" />
      </svg>
    ),
  },
  FAISS: {
    tag: "IVF · L2",
    caption: "Sub-ms Voronoi Index",
    diagram: (
      <svg {...iconProps}>
        <polygon points="24,4 40,12 40,22 24,28 8,22 8,12" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.08" />
        <path d="M24 4V16M24 16L40 22M24 16L8 22M16 8L24 16L32 8" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <circle cx="24" cy="16" r="2.3" fill="currentColor" />
        <circle cx="15" cy="15" r="1.5" fill="currentColor" />
        <circle cx="32" cy="15" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  "AI Agent Prototyping": {
    tag: "REACT LOOP",
    caption: "Plan ↻ Tool ↻ Observe",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="16" r="9.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="16 5" />
        <circle cx="24" cy="6.5" r="2.2" fill="currentColor" />
        <circle cx="32" cy="21" r="2.2" fill="currentColor" />
        <circle cx="16" cy="21" r="2.2" fill="currentColor" />
        <circle cx="24" cy="16" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "Speech AI Integration": {
    tag: "ASR · TTS",
    caption: "Whisper · Porcupine Wave",
    diagram: (
      <svg {...iconProps}>
        <path d="M6 16V16M11 11V21M16 7V25M21 12V20M26 5V27M31 10V22M36 13V19M41 15V17" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },

  // 2. Core Web
  Python: {
    tag: "PY 3.12",
    caption: "Async · AI · Scripting",
    diagram: (
      <svg {...iconProps}>
        <path d="M24 5C17.5 5 18 8 18 11H25V13H14C11 13 9 15 9 19C9 23 11 25 14 25H17V21.5C17 19 19 17.5 22 17.5H28C30 17.5 31 16 31 14V9C31 6.5 29 5 24 5Z" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.14" />
        <path d="M24 27C30.5 27 30 24 30 21H23V19H34C37 19 39 17 39 13C39 9 37 7 34 7H31V10.5C31 13 29 14.5 26 14.5H20C18 14.5 17 16 17 18V23C17 25.5 19 27 24 27Z" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="21" cy="8.2" r="1" fill="currentColor" />
        <circle cx="27" cy="23.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  JavaScript: {
    tag: "ES2024",
    caption: "Async DOM · Runtime",
    diagram: (
      <svg {...iconProps}>
        <rect x="10" y="4" width="28" height="24" rx="4" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M21 13V20.5C21 22 20 23 18.2 23C17 23 16.2 22.4 15.8 21.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M31.5 14.5C30.8 13.4 29.6 13 28.4 13C26.8 13 25.8 13.8 25.8 15C25.8 16.3 26.8 16.8 28.8 17.4C30.8 18 32 18.7 32 20.3C32 21.9 30.6 23 28.6 23C27 23 25.8 22.2 25.2 21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  "React.js": {
    tag: "REACT",
    caption: "Hooks · Concurrent UI",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="16" r="2.3" fill="currentColor" />
        <ellipse cx="24" cy="16" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="24" cy="16" rx="14" ry="5.5" transform="rotate(60 24 16)" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="24" cy="16" rx="14" ry="5.5" transform="rotate(120 24 16)" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "Next.js": {
    tag: "NEXT.JS",
    caption: "App Router · SSR",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="16" r="11.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18.5 22V10.5L31.5 25.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M29.5 10.5V18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  Flask: {
    tag: "WSGI",
    caption: "REST Blueprints · API",
    diagram: (
      <svg {...iconProps}>
        <path d="M20 5H28M21.5 5V11L13.5 24.5C12.8 25.7 13.7 27 15 27H33C34.3 27 35.2 25.7 34.5 24.5L26.5 11V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.5 20H31.5L33.5 24.5C34 25.4 33.4 26.2 32.5 26.2H15.5C14.6 26.2 14 25.4 14.5 24.5L16.5 20Z" fill="currentColor" fillOpacity="0.22" />
      </svg>
    ),
  },
  "HTML5 & CSS3": {
    tag: "DOM · GRID",
    caption: "Semantic · Sub-pixel CSS",
    diagram: (
      <svg {...iconProps}>
        <rect x="6" y="5" width="36" height="22" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 11H42M18 11V27" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
        <rect x="22" y="15" width="16" height="8" rx="1.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  "REST API Development": {
    tag: "HTTP / JSON",
    caption: "REQ ⇄ RES · 200 OK",
    diagram: (
      <svg {...iconProps}>
        <rect x="4" y="8" width="12" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="32" y="8" width="12" height="16" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" />
        <path d="M18 12H30M27 9.5L30 12L27 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 20H18M21 17.5L18 20L21 22.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },

  // 3. Systems
  "Frontend–Backend Integration": {
    tag: "FULL BRIDGE",
    caption: "Typed Contracts · State",
    diagram: (
      <svg {...iconProps}>
        <rect x="4" y="6" width="15" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="29" y="6" width="15" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M19 13H29M19 19H29" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
        <circle cx="11.5" cy="16" r="2.2" fill="currentColor" />
        <circle cx="36.5" cy="16" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  "Backend & Database Integration": {
    tag: "STORAGE",
    caption: "Indexed Schema · Queries",
    diagram: (
      <svg {...iconProps}>
        <ellipse cx="24" cy="9" rx="12" ry="3.8" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 9V23C12 25.1 17.4 26.8 24 26.8C30.6 26.8 36 25.1 36 23V9" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 16C12 18.1 17.4 19.8 24 19.8C30.6 19.8 36 18.1 36 16" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" />
      </svg>
    ),
  },
  "API Handling & Third-Party Services": {
    tag: "WEBHOOKS",
    caption: "Retries · Rate Limits",
    diagram: (
      <svg {...iconProps}>
        <circle cx="11" cy="16" r="4" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36" cy="8" r="3.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36" cy="24" r="3.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
        <path d="M15 14.5L32.5 8.5M15 17.5L32.5 23.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "Authentication & JWT": {
    tag: "HDR.PAY.SIG",
    caption: "Stateless Token Auth",
    diagram: (
      <svg {...iconProps}>
        <rect x="13" y="14" width="22" height="13" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 14V10.5C18 7.5 20.5 5 24 5C27.5 5 30 7.5 30 10.5V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="24" cy="20.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  "Debugging & Troubleshooting": {
    tag: "TRACE",
    caption: "Root-Cause Telemetry",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="16" r="9.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="24" cy="16" r="2.2" fill="currentColor" />
        <path d="M24 3V8M24 24V29M11 16H16M32 16H37" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  "Technical Prototyping": {
    tag: "RAPID 0→1",
    caption: "Spec → Working Build",
    diagram: (
      <svg {...iconProps}>
        <polygon points="10,24 24,5 38,24" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="24" cy="17" r="2.5" fill="currentColor" />
        <path d="M6 27H42" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" strokeLinecap="round" />
      </svg>
    ),
  },

  // 4. Leadership
  "Technical Problem Solving": {
    tag: "DECOMPOSE",
    caption: "Constraints → Architecture",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="7" r="3" fill="currentColor" />
        <circle cx="12" cy="25" r="2.8" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="24" cy="25" r="2.8" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36" cy="25" r="2.8" stroke="currentColor" strokeWidth="1.4" />
        <path d="M24 10V15M12 22V15H36V22M24 15V22" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "Independent Technical Research": {
    tag: "R&D",
    caption: "Benchmarks · Papers",
    diagram: (
      <svg {...iconProps}>
        <circle cx="21" cy="14" r="7.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M26.5 19.5L34 27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 14H24M21 11V17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  "End-to-End Project Development": {
    tag: "SHIP LOOP",
    caption: "Design → Build → Deploy",
    diagram: (
      <svg {...iconProps}>
        <circle cx="10" cy="16" r="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="24" cy="16" r="3" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="38" cy="16" r="3.5" fill="currentColor" />
        <path d="M13 16H21M27 16H34.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  "Team Leadership": {
    tag: "SIH '26",
    caption: "ATLAS GIS Team Lead",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="8" r="3.2" fill="currentColor" />
        <circle cx="12" cy="24" r="2.8" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36" cy="24" r="2.8" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 10.5L13.5 21.5M26 10.5L34.5 21.5M15 24H33" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  "Collaborative Development": {
    tag: "GIT FLOW",
    caption: "PRs · Reviews · Merge",
    diagram: (
      <svg {...iconProps}>
        <circle cx="14" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="14" cy="25" r="2.5" fill="currentColor" />
        <circle cx="34" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 9.5V22.5M16.5 24C25 24 34 21 34 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },

  // 5. Frontier
  "RAG System Engineering": {
    tag: "RAG PIPELINE",
    caption: "Chunk → Index → Cite",
    diagram: (
      <svg {...iconProps}>
        <rect x="3" y="9" width="9" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="19" y="9" width="10" height="14" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <rect x="36" y="9" width="9" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 16H19M29 16H36" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  "LangGraph & Advanced Agentic AI": {
    tag: "STATE GRAPH",
    caption: "Cyclic Multi-Agent Nodes",
    diagram: (
      <svg {...iconProps}>
        <rect x="6" y="11" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="32" y="11" width="10" height="10" rx="2.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
        <path d="M16 13C20 7 28 7 32 13M32 19C28 25 20 25 16 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  "PyTorch & Machine Learning": {
    tag: "PYTORCH",
    caption: "Autograd · Tensors",
    diagram: (
      <svg {...iconProps}>
        <path d="M29.5 8.5L26.5 5.5C21.5 10.5 16 14 16 19.5C16 23.9 19.6 27.5 24 27.5C28.4 27.5 32 23.9 32 19.5C32 16.5 30.3 13.8 27.8 12.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="29" cy="10.5" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  "LLM Fine-tuning": {
    tag: "LORA A×B",
    caption: "Low-Rank Adapters",
    diagram: (
      <svg {...iconProps}>
        <rect x="6" y="6" width="12" height="20" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M21 16H26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="28" y="6" width="4.5" height="20" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
        <rect x="35" y="13.5" width="9" height="5" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  "Docker & Containerization": {
    tag: "CONTAINERS",
    caption: "OCI · Reproducible Builds",
    diagram: (
      <svg {...iconProps}>
        <rect x="9" y="15" width="8" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="20" y="15" width="8" height="7" rx="1.2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <rect x="31" y="15" width="8" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="15" y="6" width="8" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="26" y="6" width="8" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 25.5H41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  "Cloud Architecture": {
    tag: "CLOUD MESH",
    caption: "Edge · Serverless · Scale",
    diagram: (
      <svg {...iconProps}>
        <path d="M15 22H34C37.3 22 40 19.5 40 16.5C40 13.7 37.9 11.4 35.1 11.1C33.8 7.5 30.3 5 26.2 5C21.1 5 17 8.8 16.7 13.7C16.2 13.6 15.6 13.5 15 13.5C11.7 13.5 9 16 9 19C9 20.8 10.6 22 15 22Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19 22V27M29 22V27" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  "C++ & Data Structures": {
    tag: "O(LOG N)",
    caption: "Trees · Graphs · Memory",
    diagram: (
      <svg {...iconProps}>
        <circle cx="24" cy="7" r="2.8" fill="currentColor" />
        <circle cx="15" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="33" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="26" r="2" fill="currentColor" fillOpacity="0.6" />
        <circle cx="20" cy="26" r="2" fill="currentColor" fillOpacity="0.6" />
        <path d="M22 9L16.8 14.8M26 9L31.2 14.8M13.8 19.2L11 24M16.2 19.2L19 24" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
};

export function getSkillBackMeta(skillName: string): SkillBackMeta {
  return (
    skillBackMap[skillName] ?? {
      tag: "MODULE",
      caption: skillName,
      diagram: (
        <svg {...iconProps}>
          <rect x="10" y="6" width="28" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="16" r="4" fill="currentColor" fillOpacity="0.3" />
        </svg>
      ),
    }
  );
}
