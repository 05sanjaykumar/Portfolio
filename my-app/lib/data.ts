export const profile = {
  name: "Sanjay Kumar S",
  role: "Full-stack & Voice AI Engineer",
  location: "Chennai, India",
  email: "contact@sanjaybuilds.com",
  calendly: "https://calendly.com/0508sanjaykumar/30min",
  summary:
    "Full-stack engineer building AI agents for software testing at TestAutomate. My voice AI work for Apisono covers LLM evaluation, response latency and bilingual calling.",
};

export type SocialKey = "github" | "linkedin" | "leetcode" | "x";

export const socials: { key: SocialKey; name: string; url: string }[] = [
  { key: "github", name: "GitHub", url: "https://github.com/05sanjaykumar" },
  { key: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/sanjay-kumar-6382a1372/" },
  { key: "leetcode", name: "LeetCode", url: "https://leetcode.com/u/05SanjayKumarS/" },
  { key: "x", name: "X", url: "https://x.com/sky_bolt20907" },
];

const apisonoUrl = "https://agents.apisono.com/";

export const experience = [
  {
    id: "testautomate",
    company: "TestAutomate",
    companyUrl: "https://testautomate.ai",
    role: "AI Agent Developer",
    type: "Full-time · Remote",
    period: "Jul 2026 – Present",
    current: true,
    // Keep to the founder-approved scope. Do not publish product internals.
    highlights: [
      "Build AI features that help QA teams automate software tests.",
      "Develop, debug and deploy features across the backend and web app.",
    ],
  },
  {
    id: "apisono-role",
    company: "Apisono",
    companyUrl: apisonoUrl,
    role: "Full-stack & Voice AI Engineer",
    type: "Freelance · European startup · Vienna, Austria",
    period: "Dec 2026",
    detail: "#apisono",
    highlights: [
      "Reduced LLM response latency for English and Hindi calls by testing multiple models and selecting the best balance of speed and answer quality.",
      "Tuned background noise suppression and shortened the end-of-speech timeout from 600 ms to 400 ms.",
      "Rolled out the selected model across customer accounts and the AI agent builder.",
      "Built prepaid wallets, per-second billing, GST invoicing and automated lead follow-ups.",
    ],
  },
  {
    id: "hard-n-soft",
    company: "Hard n Soft Technologies",
    companyUrl: "https://hnsonline.com",
    role: "Software Engineering Intern",
    type: "Internship",
    period: "May 2026 – Jul 2026",
    highlights: [
      "Built browser automation workflows and Chrome extension features for a software testing product.",
      "Integrated AI agents and added voice features to the testing workflow.",
    ],
  },
];

export type CaseStudy = {
  id: "apisono" | "pebble" | "mediconnect" | "skyler";
  title: string;
  label: string;
  period: string;
  description: string;
  stack: string[];
  sections: { heading: string; body: string }[];
  liveUrl?: string;
  repo?: string;
  video?: string;
};

export const selectedWork: CaseStudy[] = [
  {
    id: "apisono",
    title: "Apisono",
    liveUrl: apisonoUrl,
    label: "Client work",
    period: "Dec 2026",
    description:
      "I built and deployed a voice AI app on Dograh for a European startup in Vienna, Austria. I reduced response latency, added lead tracking and prepaid billing, and wrote 50 backend tests.",
    stack: ["Pipecat", "FastAPI", "Next.js", "Razorpay", "PostgreSQL", "Redis", "Docker", "Resend"],
    sections: [
      {
        heading: "Choosing an LLM for live calls",
        body: "I compared several language models on response time and how well they handled the conversation in English and Hindi. I recommended the one that gave callers a quick, useful answer and configured it as the default.",
      },
      {
        heading: "Reducing the pause between turns",
        body: "Part of the delay came before the model received a request. I made the end-of-speech timeout configurable and shortened it from 600 ms to 400 ms. The trade-off was giving callers enough time to pause mid-sentence without the agent interrupting.",
      },
      {
        heading: "Deploying a platform the team could update",
        body: "I self-hosted and rebranded Dograh, an open-source voice platform. I packaged Apisono’s backend changes in a Docker image based on Dograh’s official release so the team could keep taking upstream updates.",
      },
      {
        heading: "Keeping a bilingual call on track",
        body: "I built a real estate agent that asks about location, apartment size and budget, then offers an advisor callback. I configured English and Hindi speech recognition, integrated Hush and RNNoise for noisy calls, and fixed a timeout that could end calls early after the greeting.",
      },
      {
        heading: "Setting up customer accounts",
        body: "I built a way to assign default models to new accounts and sync changes to existing ones. Customers can choose a voice and language. The agent builder uses Apisono’s configured model and checks the account balance before it runs.",
      },
      {
        heading: "Billing once, even when a payment retries",
        body: "I built prepaid wallets, Razorpay top-ups and GST invoices. Each account has its own rate, charged by the second. If the agent never speaks, the wallet stays untouched. The ledger uses unique call and payment IDs to prevent duplicate charges or credits on retries.",
      },
      {
        heading: "Getting qualified calls to the sales team",
        body: "I built a Resend workflow step that checks any combination of answers against the team’s rules. It can send a lead immediately or include it in a daily digest. The dashboard shows call details, email outcomes and reasons for skipped messages, with CSV export for follow-up.",
      },
      {
        heading: "Testing the edge cases",
        body: "I wrote tests for cases like a call where the agent never spoke, a model update that should preserve the customer’s voice choice, and a lead waiting for the next digest. I also added configurable alerts for rejected provider keys and usage limits.",
      },
    ],
  },
  {
    id: "pebble",
    title: "Pebble",
    label: "Fintech project",
    period: "Mar – Apr 2026",
    description:
      "For a UK fintech startup, I built a prototype that turns a spoken funding application into a six-field business profile and a tailored document checklist.",
    stack: ["Whisper", "FastAPI", "Cartesia", "Next.js", "Llama 3.1", "TypeScript"],
    repo: "https://github.com/05sanjaykumar/Pebble-Test",
    sections: [
      {
        heading: "A funding interview in the browser",
        body: "In this trial project, the browser listens for a pause, then sends the recorded answer to FastAPI. Whisper transcribes it and Cartesia reads the next question aloud.",
      },
      {
        heading: "Asking only for missing details",
        body: "One answer can cover several questions. I used Llama to extract company name, industry, revenue, profitability, funding amount and purpose. The backend updates an in-memory profile and chooses the next unanswered question.",
      },
      {
        heading: "Turning answers into a checklist",
        body: "The interface shows the conversation alongside the business profile. As answers arrive, a set of rules updates the required documents. For example, a SaaS company sees a cap table alongside the request for bank statements.",
      },
    ],
  },
  {
    id: "mediconnect",
    title: "MediConnect AI",
    label: "Voice AI",
    period: "Aug – Oct 2026",
    description:
      "A voice agent for booking doctor visits by phone or web. I cut the wait for speech to start from 1.67s to 0.46s in local tests.",
    stack: ["Pipecat", "FastAPI", "Twilio", "Supabase", "Next.js"],
    repo: "https://github.com/05sanjaykumar/MediConnect-AI",
    sections: [
      {
        heading: "One calendar for every channel",
        body: "I gave the agent tools to search by department, check a doctor’s availability and reserve a slot. When a doctor marks themselves unavailable, the same change reaches callers and the web dashboard.",
      },
      {
        heading: "Keeping the conversation moving",
        body: "I split long responses at clause boundaries so speech synthesis could start earlier. In my local tests, time to first audio fell from 1.67 seconds to 0.46 seconds. Batching database reads cut a slot search from 27 seconds to 2.7 seconds.",
      },
      {
        heading: "Testing the booking race",
        body: "One of the 67 backend tests sends 30 simultaneous requests for a single slot and checks that exactly one booking succeeds.",
      },
    ],
  },
  {
    id: "skyler",
    title: "Skyler Inbox",
    label: "Solo SaaS",
    period: "Jul 2025 – Oct 2026",
    description:
      "I shipped the first version of this Gmail organizer in 42 days. It sorts mail on the user’s device and drafts replies for each custom inbox.",
    stack: ["Next.js", "Express", "Prisma", "Transformers.js", "Supabase"],
    repo: "https://github.com/05sanjaykumar/Skyler-AI",
    video: "https://youtu.be/ATNYoNt6oBE",
    sections: [
      {
        heading: "Giving each inbox its own rules",
        body: "I designed and shipped the first version in 42 days. Users can collect related threads in separate inboxes, search by meaning and specify how a reply should sound for each inbox.",
      },
      {
        heading: "Choosing where the model runs",
        body: "I used Transformers.js for classification in the browser and cloud models for summaries and replies. A user can review a draft and transfer it directly to Gmail.",
      },
    ],
  },
];

// Keep unpaid prototypes and interview assignments distinct from client engagements.
export const projects = [
  {
    title: "GitSlice CLI",
    category: "Tools",
    context: "Open source",
    description: "A Go CLI that uses Git sparse checkout to fetch just one folder or file from a repository.",
    repo: "https://github.com/05sanjaykumar/gitslice",
  },
  {
    title: "Fraud ring detection",
    category: "Backend",
    context: "Research collaboration",
    description: "A streaming Neo4j project that scores transaction networks while accounting for shared devices and busy Wi-Fi hubs.",
    repo: "https://github.com/05sanjaykumar/NO-SQL-Project",
  },
  {
    title: "Zoft",
    category: "Voice AI",
    context: "Take-home",
    description: "I measured each stage of a Twilio voice agent. Across 37 turns, median LLM time to first token was 450 ms.",
    repo: "https://github.com/05sanjaykumar/Zoft-AI",
  },
  {
    title: "PeerDrop",
    category: "Backend",
    context: "Side project",
    description: "Browser-to-browser file sharing and chat over WebRTC with a Go signaling server.",
    repo: "https://github.com/05sanjaykumar/Peer-Drop",
  },
  {
    title: "Whistle to MIDI",
    category: "Tools",
    context: "Audio experiment",
    description: "A Python tool that tracks pitch in a whistled melody and converts the notes into an editable MIDI file.",
    repo: "https://github.com/05sanjaykumar/Midi-converter",
  },
  {
    title: "Reverse proxy",
    category: "Backend",
    context: "Systems project",
    description: "A C implementation of a reverse proxy with round-robin load balancing and threaded and process-based variants.",
    repo: "https://github.com/05sanjaykumar/Reverse-Proxy-Server",
  },
  {
    title: "Gensail",
    category: "Voice AI",
    context: "US startup take-home",
    description: "A Pipecat agent that streams speech over FastAPI WebSockets with Silero voice activity detection.",
    repo: "https://github.com/05sanjaykumar/Gensail-Voice-AI",
  },
  {
    title: "Freya",
    category: "Voice AI",
    context: "YC take-home",
    description: "A LiveKit voice agent console for versioning prompts and reviewing session metrics.",
    repo: "https://github.com/05sanjaykumar/Freya-Voice-YC25",
  },
  {
    title: "VectorShift",
    category: "Tools",
    context: "YC S23 take-home",
    description: "OAuth integrations for HubSpot, Airtable and Notion with a FastAPI backend.",
    repo: "https://github.com/05sanjaykumar/Vectorshift-YC-S23",
  },
];

export const skills = [
  { group: "Voice & telephony", items: ["Pipecat", "LiveKit", "Twilio", "WebRTC", "WebSockets", "STT / TTS / VAD"] },
  { group: "AI agents", items: ["LLM evaluation", "Latency profiling", "Tool calling", "LLM orchestration", "MCP", "Transformers.js", "LangChain"] },
  { group: "Backend & data", items: ["FastAPI", "Node.js", "Express", "PostgreSQL", "Redis", "Neo4j", "Supabase"] },
  { group: "Web & infrastructure", items: ["React", "Next.js", "Playwright", "Docker", "GitHub Actions", "AWS", "Vercel"] },
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Go", "Java", "C++"] },
];
