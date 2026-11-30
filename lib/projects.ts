export type Project = {
  slug: string; number: string; title: string; subtitle: string; category: string; status: string;
  tags: string[]; artClass: string; symbol: string; artCaption: string; cardDescription: string;
  problemTitle: string; problem: string; gap: string; solutionTitle: string; solution: string;
  features: string[]; benefitIntro: string; benefits: { value: string; metric: string; basis: string }[];
  impactDisclaimer: string; videoDescription: string; videoUrl: string; demoDescription: string;
  demoTitle: string; demoNote: string; demoUrl: string; implementationNote: string;
  focus: string; audience: string; myLens: string; repoUrl: string;
};

export const projects: Project[] = [
  {
    slug: "financing-intelligence",
    number: "01",
    title: "Financing Intelligence Layer",
    subtitle: "Make the path to home ownership easier to understand — before a customer applies for a loan.",
    category: "Embedded finance · Digital lending",
    status: "Concept / prototype",
    tags: ["Digital lending", "Embedded finance", "Customer acquisition", "Affordability"],
    artClass: "art-blue", symbol: "⌂", artCaption: "DISCOVER · ASSESS · FINANCE",
    cardDescription: "A proposed financing layer connecting property discovery with affordability, loan feasibility and financing readiness.",
    problemTitle: "Property discovery and financing discovery happen in silos.",
    problem: "A homebuyer may browse properties based on headline price, only to discover later that the location, documentation, income profile or project characteristics affect financing feasibility and the time needed to complete the loan journey. This creates uncertainty and can cause avoidable drop-offs for both customers and lenders.",
    gap: "Bring an early, indicative financing view into the property discovery moment — with transparent assumptions and a clear route to a formal lender assessment.",
    solutionTitle: "A context-aware financing layer for property discovery.",
    solution: "The envisaged platform would use customer-provided affordability inputs and property/project attributes to surface indicative monthly affordability, potential loan fit, documentation readiness and an estimated path to fulfilment. It could be exposed through property portals or builder journeys using a partner integration.",
    features: [
      "Affordability-led discovery: help customers explore properties using a monthly budget, not only the ticket price.",
      "Indicative eligibility: use declared income and obligations to provide an explainable preliminary view.",
      "Project readiness: present project-level documentation and partner-readiness indicators where verified data exists.",
      "Next-best action: explain what information or documents may be needed to move toward a formal application."
    ],
    benefitIntro: "The value case should be tested through controlled experiments with property partners and lending teams. The figures below are placeholders for a model, not measured results.",
    benefits: [
      { value: "↑ X%", metric: "Qualified lead conversion", basis: "Hypothesis — validate against a control journey" },
      { value: "↓ X%", metric: "Early-stage drop-off", basis: "Hypothesis — measure by journey step" },
      { value: "₹ X", metric: "Acquisition cost per funded loan", basis: "Model using partner fees and funded volume" },
      { value: "↑ X%", metric: "Application-to-disbursal rate", basis: "Hypothesis — cohort-based measurement" }
    ],
    impactDisclaimer: "All benefits are illustrative targets to be quantified with baseline funnel data, partner economics and pilot results. No uplift or revenue impact is claimed as achieved.",
    videoDescription: "Add a short 2–4 minute walkthrough: the customer problem, the core journey, one or two product decisions and what is simulated versus connected.",
    videoUrl: "",
    demoDescription: "The interactive experience should demonstrate the customer journey using clearly labelled sample data. Replace this placeholder with the published prototype URL when ready.",
    demoTitle: "Financing Intelligence prototype",
    demoNote: "A prototype link has not been configured yet. Add your deployed demo URL in lib/projects.ts.",
    demoUrl: "",
    implementationNote: "This case study is a product concept. Do not imply lender, bureau, property portal, builder or KYC integrations are live unless you have independently implemented and verified them. Mark sample data and simulated API responses in the demo.",
    focus: "Embedded lending and homebuyer journey",
    audience: "Homebuyers, property platforms, builders and lending partners",
    myLens: "Product proposition, customer journey, business case and solution architecture",
    repoUrl: ""
  },
  {
    slug: "credit-intelligence",
    number: "02",
    title: "Credit Decision Intelligence",
    subtitle: "Make credit assessment more explainable, coordinated and operationally efficient.",
    category: "Credit risk · Decisioning",
    status: "Exploration",
    tags: ["Credit risk", "Decision engines", "AI", "Underwriting"],
    artClass: "art-sand", symbol: "◎", artCaption: "ASSESS · EXPLAIN · DECIDE",
    cardDescription: "An exploration of how decision orchestration and explainability could improve the credit assessment experience.",
    problemTitle: "Decision workflows can become fragmented across data, rules and teams.",
    problem: "In complex lending journeys, customer information, policy rules, verification outcomes and manual reviews may be distributed across systems. This can create repeated work, inconsistent hand-offs and limited visibility into why a case is waiting or why a decision was reached.",
    gap: "Provide a coherent decision view that makes inputs, policy checks, exceptions and next actions easier for operations and risk teams to understand.",
    solutionTitle: "An explainable decision-workbench concept.",
    solution: "The envisaged solution brings application context, policy checks, data quality signals, exceptions and recommended next actions into one structured view. Any AI-assisted recommendation should remain traceable to source inputs and subject to approved policy and human oversight.",
    features: [
      "Consolidated application and verification view.",
      "Rule and policy outcomes with reason codes.",
      "Exception queues and human review checkpoints.",
      "Decision trace and audit-friendly event history."
    ],
    benefitIntro: "Potential benefits should be validated using existing case volumes, handling time, rework rates and decision-quality measures.",
    benefits: [
      { value: "↓ X%", metric: "Manual handling time", basis: "Hypothesis — time-and-motion baseline required" },
      { value: "↓ X%", metric: "Rework / repeat checks", basis: "Hypothesis — compare case cohorts" },
      { value: "↑ X%", metric: "Decision transparency", basis: "Measure reason-code completeness and auditability" },
      { value: "↓ X hrs", metric: "Queue ageing", basis: "Hypothesis — measure median and P90 ageing" }
    ],
    impactDisclaimer: "Illustrative metrics only. No production deployment, model performance or risk outcome is claimed.",
    videoDescription: "Use the walkthrough to explain one representative case from application intake through checks, exception handling and final human decision.",
    videoUrl: "",
    demoDescription: "A future demo can use synthetic applicant records and deterministic sample policy rules.",
    demoTitle: "Credit Decision Intelligence demo",
    demoNote: "Add the published prototype URL in lib/projects.ts when available.",
    demoUrl: "",
    implementationNote: "Use synthetic data only. Do not upload real borrower records, bureau reports, customer identifiers or confidential policy documents.",
    focus: "Decision workflow and explainability",
    audience: "Credit risk, underwriting, operations and product teams",
    myLens: "Decision orchestration, operating model, controls and measurable efficiency",
    repoUrl: ""
  },
  {
    slug: "fraud-operations",
    number: "03",
    title: "Fraud Operations Intelligence",
    subtitle: "Help fraud teams move from fragmented alerts to prioritised, actionable investigations.",
    category: "Fraud risk · Operations",
    status: "Exploration",
    tags: ["Fraud management", "Case management", "Analytics", "Operations"],
    artClass: "art-green", symbol: "⌁", artCaption: "DETECT · PRIORITISE · INVESTIGATE",
    cardDescription: "A product exploration focused on investigation prioritisation, case context and operational visibility.",
    problemTitle: "High alert volumes do not automatically translate into better investigations.",
    problem: "Fraud teams may handle alerts from multiple channels, rule sets and monitoring systems. Without a unified view of risk signals, customer context, linked entities and case history, investigators can spend valuable time assembling information before they can act.",
    gap: "Make the investigation workflow more context-rich and prioritised, while preserving investigator judgement and auditability.",
    solutionTitle: "A unified fraud investigation workspace.",
    solution: "The proposed workspace consolidates alert context, related entities, historical activity, risk indicators and investigator actions. Prioritisation can be supported by configurable rules and explainable signals, with clear human review and escalation.",
    features: [
      "Consolidated alert and case timeline.",
      "Configurable prioritisation and service-level queues.",
      "Related-entity and repeat-pattern context.",
      "Investigation notes, disposition and audit history."
    ],
    benefitIntro: "The business case should be sized against alert volumes, investigator capacity, false-positive rates, case ageing and loss outcomes.",
    benefits: [
      { value: "↓ X%", metric: "Time to assemble case context", basis: "Hypothesis — investigator workflow study" },
      { value: "↑ X%", metric: "Cases reviewed per analyst", basis: "Hypothesis — capacity measurement" },
      { value: "↓ X%", metric: "False-positive handling effort", basis: "Hypothesis — disposition analysis" },
      { value: "↓ X hrs", metric: "Priority-case ageing", basis: "Hypothesis — queue performance" }
    ],
    impactDisclaimer: "Illustrative targets only. Do not represent these as fraud-loss reduction or production performance without validated evidence.",
    videoDescription: "Walk through an example alert, show how context is assembled, explain prioritisation and demonstrate the investigator's actions.",
    videoUrl: "",
    demoDescription: "Use synthetic alerts and fictional customer entities to demonstrate the investigation workflow.",
    demoTitle: "Fraud Operations demo",
    demoNote: "Add the published prototype URL in lib/projects.ts when available.",
    demoUrl: "",
    implementationNote: "Use synthetic data and clearly disclose simulated detection signals. This is not a live fraud monitoring or transaction decisioning service.",
    focus: "Fraud case operations and investigator productivity",
    audience: "Fraud operations, risk leaders and financial institutions",
    myLens: "Case lifecycle, prioritisation, operating efficiency and controls",
    repoUrl: ""
  }
];
