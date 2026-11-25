// All copy comes from the club's "website content bsac" document,
// the Linktree, and the organisers' event announcements.

export const club = {
  name: "Business Strategy and Analytics Club",
  short: "BSAC",
  institute: "MNNIT Allahabad",
  school: "School of Management Studies",
  tagline: ["Think Strategically.", "Analyze Deeply.", "Build Practically."],
  socials: {
    instagram: "https://www.instagram.com/bsac.mnnit/",
    linkedin: "https://www.linkedin.com/company/bsac-mnnit/",
    linktree: "https://linktr.ee/bsaclub.mnnit",
  },
};

// Absolute paths so the same nav works from the roadmap pages too.
export const nav = [
  { href: "/#about", label: "About" },
  { href: "/#pillars", label: "Pillars" },
  { href: "/#what-we-do", label: "What we do" },
  { href: "/#events", label: "Events" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/#team", label: "Team" },
];

export const focus = [
  "Consulting",
  "Business Strategy",
  "Analytics",
  "AI/ML",
  "Case Studies",
  "Industry Projects",
  "Innovation",
];

export const rooms = [
  "Case rooms",
  "Competitions",
  "Hackathons",
  "Industry projects",
  "Consulting challenges",
  "Collaborative problem-solving",
];

export const pillars = [
  { id: "strategy", name: "Strategy", title: "Think Before You Decide.", line: "Structure the ambiguity. Weigh the trade-offs. Decide with clarity." },
  { id: "analytics", name: "Analytics", title: "Turn Data Into Decisions.", line: "Find the pattern. Challenge the assumption. Tell the story." },
  { id: "industry", name: "Industry", title: "Take Learning Beyond the Classroom.", line: "Alumni, professionals and live business challenges." },
  { id: "technology", name: "Technology", title: "Build What You Imagine.", line: "AI/ML, hackathons and tech that solves real problems." },
];

export const disciplines = [
  "Engineering",
  "Technology",
  "Analytics",
  "Business",
  "Management",
];

export const goals = [
  { id: "bridge", title: "Bridge Disciplines", line: "Engineering meets management." },
  { id: "decide", title: "Develop Decision-Makers", line: "Decide under uncertainty." },
  { id: "expose", title: "Create Industry Exposure", line: "Learn from those who do it." },
  { id: "ready", title: "Build Future-Ready Professionals", line: "Consulting to product to founder." },
];

export const formats = [
  { id: "case", name: "Case Study Competitions", line: "Solve. Structure. Strategize." },
  { id: "strategy", name: "Strategy Competitions", line: "Make Decisions. Navigate Trade-offs. Lead." },
  { id: "ai", name: "AI/ML Hackathons", line: "Build Technology With Purpose." },
  { id: "workshop", name: "Consultancy & Industry Workshops", line: "Learn From Those Who Have Done It." },
  { id: "plan", name: "Business Plan Competitions", line: "Turn Ideas Into Possibilities." },
  { id: "live", name: "Live Industry Projects", line: "Work on Problems That Matter." },
];

export const values = [
  "Analytical thinking",
  "Strategic insight",
  "Intellectual curiosity",
  "Professional integrity",
  "A bias toward action",
];

export const manifesto = [
  "Question deeply.",
  "Think independently.",
  "Learn relentlessly.",
  "Build boldly.",
];

export const team = [
  { name: "Ayush Tiwari", linkedin: "https://www.linkedin.com/in/ayushtiwarimnnit/" },
  { name: "Atul Pathak", linkedin: "https://www.linkedin.com/in/atul-pathak03/" },
  { name: "Vivek Singh", linkedin: "https://www.linkedin.com/in/vivek-singh-kashinwar/" },
  { name: "Yagesh Kumar Jha", linkedin: "https://www.linkedin.com/in/yagesh-jha-mnnit/" },
  { name: "Rachit Saini", linkedin: "https://www.linkedin.com/in/rachit2108/" },
  { name: "Abhay Tiwari", linkedin: "https://www.linkedin.com/in/thekushak/" },
  { name: "Shikhar Yadav", linkedin: "https://www.linkedin.com/in/shikharyadavmnnit2027/" },
];

// The people who design, build and run this website.
export const webTeam = [
  { name: "Ayush Tiwari", linkedin: "https://www.linkedin.com/in/ayushtiwarimnnit/" },
];

const form = (id) => ({
  view: `https://docs.google.com/forms/d/e/${id}/viewform`,
  embed: `https://docs.google.com/forms/d/e/${id}/viewform?embedded=true`,
});

export const nexaura = {
  name: "NEXAURA",
  edition: "Genesis Edition",
  year: 2026,
  // Event day in IST; used for the countdown and to retire "live" copy afterwards.
  date: "2026-10-31",
  dateLabel: "Saturday, 31 October 2026",
  venue: "NLHC-1/2, MNNIT Allahabad",
};

export const events = [
  {
    id: "crack-the-case",
    name: "Crack-The-Case",
    kind: "Case Study Challenge",
    hook: "Think strategically. Solve creatively. Present confidently.",
    summary:
      "Crack a real business problem. Pitch your strategy to the judges.",
    detail:
      "The flagship NEXAURA competition tests marketing, brand positioning, customer understanding, business analysis, and creative problem-solving. Teams analyze a real business situation, propose recommendations, and present them to the judges.",
    facts: [
      { label: "Team", value: "Teams of 1–4" },
      { label: "Mode", value: "Offline" },
    ],
    timeline: [
      { date: "2026-10-08", label: "Registration opens" },
      { date: "2026-10-24", label: "Registration closes" },
      { date: "2026-10-29", label: "Deck submission" },
      { date: "2026-10-31", label: "Final presentation" },
    ],
    note: "Submit your deck by 29 Oct to reach the final.",
    signoff: "Bring your ideas, challenge conventional thinking, and make your strategy count.",
    chant: "Be ready to crack the case at NEXAURA!",
    poster: { src: "/events/crack-the-case.png", width: 1122, height: 1402 },
    tone: "paper",
    form: form("1FAIpQLSd5xb-5WuDw-KK4m8blsqwkUa9Vd0t-8A5wQfFcmB1Q_ENmzw"),
    short: "https://forms.gle/CCdrjUcqKQNTvu5r5",
  },
  {
    id: "quant-active",
    name: "QuantActive",
    kind: "Code Conflux",
    hook: "Code. Quantify. Conquer.",
    summary:
      "Order matching, risk, smart routing, P&L. Build a mini trading exchange.",
    detail:
      "Take on real-world trading infrastructure challenges involving order matching, risk management, smart order routing, portfolio and P&L systems, and exchange development. Test your algorithmic thinking, system design, concurrency, and low-latency engineering skills through hands-on coding challenges.",
    facts: [
      { label: "Team", value: "Teams of 2–4" },
      { label: "Track", value: "Quant + backend" },
    ],
    chant: "See you at NEXAURA!",
    poster: { src: "/events/quant-active.png", width: 1024, height: 1024 },
    tone: "ink",
    form: form("1FAIpQLSd9-f4W6BYSW8W8jTi71Jyvj0cWPzMCaw1lH1WdwQLnVuM6dQ"),
    short: "https://forms.gle/cjF7q4YbxCHCKWS76",
  },
  {
    id: "prompt-battle",
    name: "Prompt Battle",
    kind: "Development Challenge",
    hook: "Prompt. Build. Innovate.",
    summary:
      "One problem. Six hours. GenAI tools. And a surprise hurdle mid-way.",
    detail:
      "A fast-paced, AI-powered development and prompt-engineering competition. Participants receive a problem statement and build a functional solution using Generative AI and AI-assisted development tools. During the challenge, organizers may introduce a surprise hurdle such as a new requirement, feature, or constraint.",
    facts: [
      { label: "Team", value: "Teams of 2–4" },
      { label: "Duration", value: "6 hours" },
    ],
    signoff: "Challenge yourself to craft effective prompts, solve development problems, and show how AI can transform the way we build.",
    chant: "See you at NEXAURA!",
    poster: { src: "/events/prompt-battle.png", width: 712, height: 522 },
    tone: "ink",
    form: form("1FAIpQLSeSLz2APC2-5rStGWsxZV2HoIpsf-UASG9mBz6RzfRB_ocZJg"),
    short: "https://forms.gle/PZ4cEHHSoXgmHdri7",
  },
];
