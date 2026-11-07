// lib/data.ts
// All site content lives here so the sections stay presentational.

export const profile = {
  name: "Sanjay Kumar S",
  role: "AI Agent Engineer",
  location: "Chennai, India",
  email: "contact@sanjaybuilds.com",
  calendly: "https://calendly.com/0508sanjaykumar/30min",
  summary:
    "I build AI agents that take real actions in real systems: browser-testing agents, voice agents that book appointments, and streaming detection systems. Final-year CSE at VIT Chennai.",
};

export type SocialKey = "github" | "linkedin" | "leetcode" | "x";

export const socials: {
  key: SocialKey;
  name: string;
  handle: string;
  url: string;
  blurb: string;
}[] = [
  {
    key: "github",
    name: "GitHub",
    handle: "@05sanjaykumar",
    url: "https://github.com/05sanjaykumar",
    blurb: "Source for every project on this page",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    handle: "Sanjay Kumar",
    url: "https://www.linkedin.com/in/sanjay-kumar-6382a1372/",
    blurb: "Experience and updates",
  },
  {
    key: "leetcode",
    name: "LeetCode",
    handle: "05SanjayKumarS",
    url: "https://leetcode.com/u/05SanjayKumarS/",
    blurb: "Data structures and algorithms practice",
  },
  {
    key: "x",
    name: "X",
    handle: "@sky_bolt20907",
    url: "https://x.com/sky_bolt20907",
    blurb: "Build notes and links",
  },
];

export const experience = [
  {
    company: "TestAutomate",
    companyUrl: "https://testautomate.ai",
    role: "AI Agent Developer",
    type: "Part-time · Remote",
    period: "Jul 2026 – Present",
    // Founder-approved wording. Do not add product internals here without approval.
    points: [
      "AI Agent Developer at TestAutomate (testautomate.ai), an AI-powered QA platform that helps teams automate software testing. I work on the product's AI features, backend and web app, from building features to debugging and deployment.",
    ],
  },
  {
    company: "Hard n Soft Technologies",
    companyUrl: "https://hnsonline.com",
    role: "Software Engineering Intern",
    type: "Internship",
    period: "May 2026 – Jul 2026",
    points: [
      "Built browser automation workflows, Chrome extension features, AI-agent integrations and voice AI features for an AI-powered software testing product.",
    ],
  },
];

export type Project = {
  title: string;
  label: string;
  period: string;
  description: string;
  metrics: string[];
  stack: string[];
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    title: "MediConnect AI",
    label: "Capstone",
    period: "Aug – Oct 2026",
    description:
      "A voice agent that finds doctors, reads out real free times and books appointments, by browser microphone or by phone call. Voice and web bookings run through the same service layer, and a doctor's live status change updates every open dashboard.",
    metrics: [
      "7 agent tools",
      "30 concurrent bookings → exactly 1 succeeds",
      "67 tests",
      "Phone calls via Twilio",
    ],
    stack: ["Pipecat", "Groq", "NVIDIA ASR", "Kokoro TTS", "FastAPI", "Supabase", "Next.js"],
    repo: "https://github.com/05sanjaykumar/MediConnect-AI",
  },
  {
    title: "FraudSim",
    label: "Research · team of 2",
    period: "Aug 2026 – Present",
    description:
      "Streaming fraud-ring detection on transaction graphs. An incremental engine re-checks only the part of the graph each micro-batch touches, and hub-aware weighting recovers rings hiding behind busy shared devices. Live dashboard explains every alert.",
    metrics: [
      "36 ms per batch at 100k users",
      "vs 22.5 s full recompute",
      "Ring F1 0.73 vs 0.21 baseline",
      "Synthetic data, p < 0.001",
    ],
    stack: ["Python", "Neo4j", "Redis Streams", "React", "Docker"],
    repo: "https://github.com/05sanjaykumar/NO-SQL-Project",
  },
  {
    title: "Skyler Inbox",
    label: "Solo SaaS",
    period: "Jul 2025 – Oct 2026",
    description:
      "A Gmail organizer with custom filtered inboxes, on-device email classification and one-click summaries and replies. Ran live for several months until Google's CASA audit rule capped it at 100 users.",
    metrics: ["MVP in 42 days", "297 commits, solo", "On-device models"],
    stack: ["Next.js", "Express", "Prisma", "Transformers.js", "Groq", "LangChain", "Supabase"],
    repo: "https://github.com/05sanjaykumar/Skyler-AI",
  },
  {
    title: "GitSlice CLI",
    label: "Open source",
    period: "Jul 2025",
    description:
      "A Go command-line tool that downloads a single folder or file from any GitHub repository using git sparse-checkout, instead of cloning the whole repo.",
    metrics: ["21 GitHub stars", "go install"],
    stack: ["Go", "Git"],
    repo: "https://github.com/05sanjaykumar/gitslice",
  },
];

// Systems built for other companies, kept apart from personal projects.
// Unpaid, so never call these "clients" or "contracts".
export const startupWork = [
  {
    company: "Pebble",
    about: "UK fintech startup",
    title: "Voice intake agent for business funding",
    period: "Mar – Apr 2026",
    duration: "Several weeks",
    description:
      "A voice agent that interviews a business about its funding needs, extracts structured details like company and revenue from the conversation, and generates the matching document checklist.",
    highlights: ["Structured data extraction", "Auto-generated checklists", "Live demo"],
    stack: ["Whisper", "Groq", "Cartesia", "FastAPI", "Next.js"],
    repo: "https://github.com/05sanjaykumar/Pebble-Test",
    live: "https://pebble-test.vercel.app",
  },
  {
    company: "Gensail",
    about: "US startup",
    title: "Real-time voice agent",
    period: "May 2026",
    duration: "5 days",
    description:
      "A real-time voice agent deployed on the company's own server so their team could use it. Streams audio over WebSockets through a full speech pipeline, with voice activity detection for natural turn-taking and interruptions.",
    highlights: ["Deployed on the company's server", "Real-time STT → LLM → TTS", "Interruption handling"],
    stack: ["Pipecat", "Silero VAD", "NVIDIA Nemotron STT", "Groq Llama 3.1", "Kokoro TTS", "FastAPI", "Next.js"],
    repo: "https://github.com/05sanjaykumar/Gensail-Voice-AI",
    live: undefined as string | undefined,
  },
];

export const takeHomes = [
  {
    title: "Freya",
    context: "Take-home · YC company",
    description: "LiveKit voice-agent console with versioned prompts and session metrics.",
    repo: "https://github.com/05sanjaykumar/Freya-Voice-YC25",
  },
  {
    title: "VectorShift",
    context: "Take-home · YC S23",
    description: "OAuth 2.0 integrations for HubSpot, Airtable and Notion with a FastAPI backend, built in a day.",
    repo: "https://github.com/05sanjaykumar/Vectorshift-YC-S23",
  },
  {
    title: "PeerDrop",
    context: "Side project",
    description: "Browser-to-browser file sharing over WebRTC with a Go signaling server and AES-GCM encryption.",
    repo: "https://github.com/05sanjaykumar/Peer-Drop",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript (Node.js)", "Go", "Java", "C++"] },
  { group: "AI & Agents", items: ["LLM orchestration", "Tool calling", "MCP", "Multi-provider LLMs", "Transformers.js", "LangChain"] },
  { group: "Voice AI", items: ["Pipecat", "LiveKit", "WebRTC", "WebSockets", "Twilio", "STT / TTS / VAD"] },
  { group: "Backend & Data", items: ["FastAPI", "Express", "PostgreSQL", "Supabase", "Neo4j", "Redis Streams"] },
  { group: "Frontend & Infra", items: ["React", "Next.js", "Playwright", "Chrome extensions", "Docker", "GitHub Actions", "AWS", "Vercel"] },
];

export const highlights = [
  { value: "EF", label: "Shortlisted, Entrepreneurs First Bangalore (Fall 2026)" },
  { value: "21★", label: "GitSlice, open-source Go CLI" },
  { value: "297", label: "Commits on a solo SaaS, shipped live" },
];
