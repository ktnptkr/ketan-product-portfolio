import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Building2, Landmark, ShieldCheck } from "lucide-react";

export const metadata = { title: "Who Is Ketan Patkar?" };

const experience = [
  { company: "PwC India", role: "Manager · Product Strategy & Digital Transformation", detail: "Working on enterprise lending and fraud-risk transformation, including an MSME lending platform that reduced approval turnaround time by 75%, to under 6 hours." },
  { company: "TransUnion CIBIL", role: "AVP · Fraud & Risk Management", detail: "Worked on modernising fraud and risk capabilities, including the consolidation of 300+ legacy algorithms into a unified analytics approach." },
  { company: "Axis Bank", role: "Digital Lending Product Leadership", detail: "Owned retail lending journey roadmap. Contributed to 8x digital loan-book growth in 12 months and scaled channel disbursements from below ₹1 crore annually to approximately ₹1 crore per month." },
  { company: "Earlier experience", role: "Banking, consulting & financial services", detail: "Experience across digital banking, lending journeys, business analysis, product ownership, integrations and transformation delivery." }
];

export default function AboutPage() {
  return (
    <section className="shell page-top about-page">
      <div className="about-hero">
        <p className="eyebrow"><span className="eyebrow-line"/> WHO IS KETAN PATKAR</p>
        <h1>A product leader at the intersection of <em>business, customers and technology.</em></h1>
        <p className="lead">I work on making financial products simpler for customers, more effective for businesses and more scalable through technology.</p>
      </div>

      <div className="about-columns">
        <div className="about-story">
          <h2>My professional story</h2>
          <p>Over the last 12 years, my work has centered on building and transforming digital lending, risk and financial-services platforms across banks, fintech ecosystems and consulting.</p>
          <p>I enjoy working where a business problem is complex, customer journeys are fragmented and technology can create a measurable difference. My role has often involved translating business priorities into product roadmaps, aligning business and technology teams, and taking solutions through design, delivery and adoption.</p>
          <p>This portfolio extends that approach into independent product explorations: identifying gaps in existing experiences, articulating a proposition, mapping the architecture and building prototypes to make the idea tangible.</p>
          <div className="principles">
            <div><LightbulbIcon/><strong>Start with the problem</strong><span>Understand the customer and business context before jumping to features.</span></div>
            <div><ShieldCheck size={20}/><strong>Respect the realities</strong><span>Balance experience, risk, compliance, operations and technology.</span></div>
            <div><Building2 size={20}/><strong>Connect to outcomes</strong><span>Define what success means in customer and business terms.</span></div>
          </div>
        </div>
        <aside className="profile-card">
          <div className="profile-monogram">KP<span>.</span></div>
          <h3>Ketan Patkar</h3>
          <p>Product & Digital Transformation Leader</p>
          <div className="profile-divider"/>
          <span className="section-index">AREAS OF FOCUS</span>
          <div className="focus-list"><span><Landmark size={15}/> Digital lending</span><span><ShieldCheck size={15}/> Credit risk & fraud</span><span><BriefcaseBusiness size={15}/> Product strategy</span><span><Building2 size={15}/> BFSI transformation</span></div>
          <p className="profile-availability">Open to relevant product leadership conversations and selected advisory collaborations.</p><Link className="text-link" href="/contact">Connect with me <ArrowUpRight size={15}/></Link>
        </aside>
      </div>

      <div className="experience-section">
        <p className="eyebrow"><span className="eyebrow-line"/> EXPERIENCE</p>
        <h2>Building across the financial services ecosystem.</h2>
        <div className="timeline">
          {experience.map((item, index) => <div className="timeline-item" key={item.company}><span className="timeline-number">0{index + 1}</span><div><h3>{item.company}</h3><strong>{item.role}</strong><p>{item.detail}</p></div></div>)}
        </div>
      </div>
      <p className="disclaimer">Career details and metrics are a concise portfolio summary. Please refer to the current resume for the complete employment history and context.</p>
    </section>
  );
}

function LightbulbIcon() {
  return <span className="principle-icon">✳</span>;
}
