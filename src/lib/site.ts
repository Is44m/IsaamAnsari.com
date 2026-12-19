/**
 * Single source of truth for every fact on the site.
 * Page sections, JSON-LD, OG image and llms.txt all read from here.
 * Visible copy is first person; machine-readable copy (schema, llms.txt) is third person.
 */

export const site = {
  url: "https://isaamansari.com",
  name: "Isaam Ansari",
  givenName: "Isaam",
  familyName: "Ansari",
  alternateNames: ["Isaam", "Isaam A.", "Is44m"],
  jobTitle: "Head of Engineering",
  title: "Isaam Ansari | Engineering leader building AI products, Abu Dhabi",
  description:
    "Isaam Ansari is an engineering leader in Abu Dhabi who builds AI products and the teams that ship them. Head of Engineering at Trillet AI, with roots at VECTOR AI.",
  bio:
    "Isaam Ansari is an engineering leader based in Abu Dhabi, UAE, who builds AI products and the teams that ship them. Isaam is Head of Engineering at Trillet AI, an agentic voice AI platform used by enterprises in healthcare, finance, banking and government, and Engineering Lead at VECTOR AI in Islamabad, where Isaam joined as a product researcher in 2023.",
  email: "hi@isaamansari.com",
  cal: "https://cal.com/isaama",
  linkedin: "https://www.linkedin.com/in/isaam",
  github: "https://github.com/Is44m",
  city: "Abu Dhabi",
  country: "United Arab Emirates",
  countryCode: "AE",
  timeZone: "Asia/Dubai",
  education: "FAST National University of Computer and Emerging Sciences",
  updated: "2026-12-19",
  knowsAbout: [
    "Engineering leadership",
    "AI product development",
    "Voice AI",
    "Agentic AI",
    "Conversational AI",
    "Large language models",
    "Real-time voice and telephony",
    "Software architecture",
    "Team building and hiring",
  ],
} as const;

export const hero = {
  statement: "I build AI products, and the teams that ship them.",
  sub: "These days I run engineering at Trillet AI. I learned the craft building AI products at VECTOR in Islamabad.",
};

export const about =
  "I started on the product side, asking people what they actually needed. Then I started building the answers myself. Three years on, I lead engineering teams and own what we ship end to end, from the first sketch to the 3am fix. The method hasn't changed: get close enough to the problem to know what matters, then build it properly.";

export type Job = {
  id: string;
  company: string;
  companyUrl: string;
  period: string;
  start: string;
  location: string;
  title: string;
  previously: string;
  blurb: string;
  body: string;
  tags: string[];
  link?: { label: string; href: string };
};

export const jobs: Job[] = [
  {
    id: "trillet",
    company: "Trillet AI",
    companyUrl: "https://trillet.ai",
    period: "Nov 2024 – Present",
    start: "2024-11",
    location: "Abu Dhabi",
    title: "Head of Engineering",
    previously: "Lead Software Engineer",
    blurb: "Agentic voice AI platform. Its agents answer live calls for enterprises.",
    body:
      "I joined to help architect an agentic communication platform with voice at its core, and now lead the engineering team behind it: technical direction, hiring, and the production systems our clients in healthcare, finance, banking and government rely on every day.",
    tags: ["Voice AI", "Agentic systems", "Team leadership", "Enterprise"],
    link: { label: "Google Cloud customer story", href: "https://cloud.google.com/customers/trilletai" },
  },
  {
    id: "vector",
    company: "VECTOR AI",
    companyUrl: "https://vector-ai.co",
    period: "Sep 2023 – Present",
    start: "2025-01",
    location: "Islamabad",
    title: "Engineering Lead",
    previously: "Product Researcher",
    blurb: "AI engineering firm that makes businesses AI-native.",
    body:
      "Where I learned to build. I started out researching products and shipping AI MVPs from scratch, close to the clients using them. Over time that grew into running sprints, owning architecture and keeping quality high across several products at once.",
    tags: ["AI MVPs", "Architecture", "Client delivery", "Sprints"],
  },
];

export const stats = [
  { value: "3+", label: "Years building AI products" },
  { value: "10+", label: "Engineers led" },
  { value: "9", label: "Talks, workshops & panels" },
];

export type Capability = { key: string; headline: string; points: string[]; proof: string };

/** The pitch: what I can do for you, not my job description. */
export const capabilities: Capability[] = [
  {
    key: "Product",
    headline: "Take an AI idea from napkin to production.",
    points: ["Zero-to-one MVPs", "Discovery with real users", "Scoping what matters, cutting what doesn't"],
    proof: "Shipped AI MVPs from scratch for VECTOR's clients, from first call to launch.",
  },
  {
    key: "Engineering",
    headline: "Build AI systems that hold up in the real world.",
    points: ["Agentic and voice AI architecture", "Real-time audio, telephony and LLM orchestration", "Reliability, observability and security"],
    proof: "Trillet's platform takes live calls for enterprises in healthcare, finance, banking and government.",
  },
  {
    key: "Teams",
    headline: "Build the team, then make it faster.",
    points: ["Hiring and growing engineers", "Planning, reviews and delivery that ship", "AI-native ways of working, agents in the loop"],
    proof: "10+ engineers led across two companies.",
  },
];

export type ToolGroup = { name: string; note?: string; items: string[] };

export const toolkit: ToolGroup[] = [
  { name: "AI & voice", items: ["Anthropic", "OpenAI", "LangChain", "LiveKit", "Twilio", "Telnyx"] },
  { name: "Infrastructure", items: ["AWS", "Google Cloud", "Northflank", "Docker", "Redis", "Inngest", "Datadog"] },
  { name: "Product engineering", items: ["TypeScript", "Node.js", "Fastify", "Python", "Next.js", "React", "MongoDB", "Stripe", "Auth0", "Vercel"] },
  {
    name: "Vibe-code stack",
    note: "How the work actually gets done",
    items: [
      "Claude Code, on custom harnesses",
      "Agent workflows and loops",
      "Grok bot for engineering management",
      "Grok bot for DevOps and security",
      "Proactive alerts, before anyone asks",
    ],
  },
];

/** Names in the strip under the hero. */
export const marquee = [
  { name: "Trillet AI", href: "https://trillet.ai" },
  { name: "VECTOR AI", href: "https://vector-ai.co" },
  { name: "Featured by Google Cloud", href: "https://cloud.google.com/customers/trilletai" },
  { name: "Huawei Seeds for the Future" },
  { name: "GDG DevFest" },
  { name: "NUST" },
  { name: "NaSCon '25" },
  { name: "GDGoC GIKI" },
  { name: "FAST NUCES" },
];

export type Role = "Speaker" | "Workshop" | "Judge" | "Moderator" | "Delegate";

export type Appearance = {
  name: string;
  detail: string;
  location: string;
  year: string;
  role: Role;
  /** Photo for the card, e.g. "/stage/devfest.jpg" (16:10 works best). Empty slot until set. */
  image?: string;
};

export const appearances: Appearance[] = [
  { name: "GDG DevFest AI", detail: "First public look at VECTOR AI's V-Fit", location: "Islamabad, Pakistan", year: "2023", role: "Speaker" },
  { name: "NUST", detail: "Represented VECTOR AI on the national stage", location: "Islamabad, Pakistan", year: "2023", role: "Speaker" },
  { name: "Future Fest", detail: "Represented VECTOR AI", location: "Islamabad, Pakistan", year: "2024", role: "Speaker" },
  { name: "Huawei Seeds for the Future", detail: "Represented Pakistan in the Tech4Good competition", location: "Tashkent, Uzbekistan", year: "2024", role: "Delegate" },
  { name: "NASTP Alpha", detail: "Hands-on workshop on voice automation", location: "Pakistan", year: "2024", role: "Workshop" },
  { name: "GDGoC GIKI", detail: "Voice AI workshop, by invitation of GDGoC GIKI", location: "GIKI, Pakistan", year: "2025", role: "Workshop" },
  { name: "GDGoC Bahria University", detail: "Voice AI workshop, by invitation of GDGoC Bahria", location: "Islamabad, Pakistan", year: "2025", role: "Workshop" },
  { name: "Trillet Voice AI Hackathon", detail: "Judged the first Trillet-sponsored voice AI hackathon", location: "FAST Peshawar, Pakistan", year: "2025", role: "Judge" },
  { name: "NaSCon '25", detail: "Moderated the AI track panel at the National Solutions Convention", location: "FAST NUCES Islamabad, Pakistan", year: "2025", role: "Moderator" },
];

export const testimonial = {
  quote:
    "Isaam is an all rounder, having a fine attention to detail and a fine focus on professionalism. Be it technology, or public relations, I've trusted him for it all, and he sure does deliver the best. Long way to go for him, but a solid young professional already.",
  name: "Maaz Ali Nadeem",
  title: "Founder, VECTOR AI",
  date: "June 2024",
  photo: "/MaazAli.png",
};

/** Visible on the page, in first person. Mirrored in FAQPage schema. */
export const faqs = [
  {
    q: "What do you do?",
    a: "I lead engineering at Trillet AI, where we build voice AI agents for enterprises. Day to day that means setting technical direction, hiring, and staying close enough to the code to know what's really going on.",
  },
  {
    q: "Where are you based?",
    a: "Abu Dhabi, UAE. Happy to meet in person if you're around, or anywhere over a call.",
  },
  {
    q: "What do you like working on?",
    a: "Products where AI does real work: agents that listen, reason and act. And the teams that build them.",
  },
  {
    q: "Can we work together?",
    a: "Let's find out. Whether it's a role, an investment, advice or something you're building, email hi@isaamansari.com or book 30 minutes at cal.com/isaama.",
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "capabilities", label: "What I can do" },
  { id: "work", label: "Companies" },
  { id: "toolkit", label: "Toolkit" },
  { id: "stage", label: "On stage" },
  { id: "faq", label: "Short answers" },
  { id: "contact", label: "Contact" },
] as const;
