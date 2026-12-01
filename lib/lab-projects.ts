export type LabCategory = "Live Prototype" | "AI & Automation" | "FinTech Concept" | "Personal Utility";
export type LabStatus = "Live Prototype" | "Interactive Demo" | "Experiment";

export type LabProject = {
  slug: string;
  title: string;
  category: LabCategory;
  status: LabStatus;
  summary: string;
  spark: string;
  hypothesis: string;
  tools: string[];
  buildType: "Hobby" | "Exploration";
  visual: string;
  visualLabel: string;
  demoUrl: string;
  linkedinUrl: string;
  decisions: string[];
  nextTests: string[];
  previewNote: string;
};

// Add new builds here. No page or component edits are needed.
export const labProjects: LabProject[] = [
  {
    slug: "gff-agenda-companion",
    title: "GFF Agenda Companion",
    category: "Live Prototype",
    status: "Live Prototype",
    summary: "Make a large event agenda easier to search, navigate and personalise.",
    spark: "Conference agendas are dense and difficult to navigate when attendees need to find relevant sessions quickly. This companion explores a more useful, searchable layer over the event programme.",
    hypothesis: "A conversational and filterable agenda can reduce the effort required to discover relevant sessions.",
    tools: ["AI-assisted build", "Next.js", "Vercel"],
    buildType: "Hobby",
    visual: "lab-art-agenda",
    visualLabel: "EVENT DISCOVERY / SESSION INTELLIGENCE",
    demoUrl: "https://gff-agenda.vercel.app/",
    linkedinUrl: "",
    decisions: ["Prioritise search and discovery over a long static agenda.", "Use clear session metadata and topic tags to support scanning.", "Keep the experience lightweight and usable on mobile."],
    nextTests: ["Measure time-to-find for common attendee tasks.", "Test whether personalised recommendations improve session discovery.", "Validate usability inside LinkedIn's in-app browser."],
    previewNote: "Opens the published companion app. Confirm the deployment is current before sharing."
  },
  {
    slug: "ipl-local-analytics",
    title: "IPL Local Analytics Explorer",
    category: "AI & Automation",
    status: "Experiment",
    summary: "Explore cricket data through natural-language questions and structured analytics.",
    spark: "Large sports datasets can be difficult to interrogate without writing queries. This experiment explores a local analytics workflow that turns questions into useful, data-grounded answers.",
    hypothesis: "A natural-language interface backed by a structured dataset can make exploratory analysis more accessible without hiding the underlying data logic.",
    tools: ["Python", "DuckDB", "Local LLM"],
    buildType: "Hobby",
    visual: "lab-art-cricket",
    visualLabel: "ASK · QUERY · EXPLORE",
    demoUrl: "",
    linkedinUrl: "",
    decisions: ["Keep data processing local for a self-contained experiment.", "Use a queryable analytical store rather than relying on free-form model recall.", "Separate the generated explanation from the underlying query and result."],
    nextTests: ["Benchmark answer accuracy against known queries.", "Add transparent query inspection.", "Test how the experience handles ambiguous cricket questions."],
    previewNote: "A public demo URL has not been configured yet."
  },
  {
    slug: "arthshastra-sim",
    title: "ArthShastra — Personal Finance Simulator",
    category: "Personal Utility",
    status: "Experiment",
    summary: "Make everyday financial trade-offs easier to understand through interactive scenarios.",
    spark: "Financial decisions are often explained through isolated numbers. This concept explores a scenario-led way to understand how choices can affect a household's longer-term financial position.",
    hypothesis: "Interactive scenarios can help people compare trade-offs more intuitively than static financial content.",
    tools: ["AI-assisted prototyping", "Web UI"],
    buildType: "Hobby",
    visual: "lab-art-finance",
    visualLabel: "MODEL · COMPARE · LEARN",
    demoUrl: "",
    linkedinUrl: "",
    decisions: ["Make assumptions visible and editable.", "Show scenario comparisons rather than a single prescriptive answer.", "Distinguish illustrative projections from guaranteed outcomes."],
    nextTests: ["Test whether users understand the assumptions.", "Compare scenario comprehension with a static explanation.", "Add exportable summaries for household discussions."],
    previewNote: "A public demo URL has not been configured yet."
  }
];

export const labCategories = ["All", "Live Prototype", "AI & Automation", "FinTech Concept", "Personal Utility"] as const;
