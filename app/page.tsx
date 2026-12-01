import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Layers3, Lightbulb, PlayCircle } from "lucide-react";
import { projects } from "@/lib/projects";
import { labProjects } from "@/lib/lab-projects";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";

const highlights = [
  { value: "12+", label: "years building digital products" },
  { value: "8x", label: "digital loan book growth at Axis Bank" },
  { value: "75%", label: "reduction in MSME loan approval TAT" },
  { value: "1.5L", label: "fraud cases per month supported" }
];

export default function HomePage() {
  return <>
    <section className="hero shell">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line"/> PRODUCT LEADERSHIP · BFSI · INNOVATION</p>
        <h1>Turning complex business problems into <em>products that move businesses forward.</em></h1>
        <p className="hero-intro">I’m Ketan Patkar — a product and transformation leader working across digital lending, risk, fraud and financial services. This portfolio captures how I identify opportunities, shape solutions and bring ideas to life through prototypes.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/work">Explore selected work <ArrowUpRight size={16}/></Link><Link className="text-link" href="/lab">Visit Build Lab <ArrowRight size={15}/></Link></div>
        <div className="hero-note"><span className="status-dot"/> Strategy-led. Customer-focused. Technology-enabled.</div>
      </div>
      <aside className="hero-aside"><div className="aside-topline"><span>PROFILE SNAPSHOT</span><span>KP / INDIA</span></div><div className="monogram">KP<span>.</span></div><p className="aside-role">Product strategy<br/>Digital lending<br/>Risk & fraud transformation</p><div className="aside-bottom"><span>DOMAIN / BUILDER</span><span>BFSI PRODUCT · PROTOTYPING</span></div></aside>
    </section>
    <section className="metrics-band"><div className="shell metrics-grid">{highlights.map(item => <div className="metric" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div><p className="metric-footnote shell">Selected career outcomes from prior roles. Figures are presented as career highlights, not as results attributable to the independent concepts shown below.</p></section>

    <section className="section shell" id="selected-work"><SectionHeading number="01" eyebrow="SELECTED PRODUCT WORK" title="Ideas grounded in real business opportunities." description="Strategic case studies across lending, credit decisioning and fraud operations — connecting the problem, product response and potential value." action={<Link className="text-link" href="/work">View all work <ArrowUpRight size={15}/></Link>}/><div className="project-grid">{projects.slice(0,3).map(project => <ProjectCard key={project.slug} project={project}/>)}</div></section>

    <section className="lab-feature-section"><div className="shell"><SectionHeading number="02" eyebrow="BUILD LAB · EXPERIMENTS & PROTOTYPES" title="Ideas you can explore, not just read about." description="A working notebook of independent builds, AI-assisted experiments and product concepts. Each one starts with a question worth testing." action={<Link className="text-link" href="/lab">Explore the Build Lab <ArrowUpRight size={15}/></Link>}/><div className="lab-feature-grid">{labProjects.slice(0,3).map((project,index) => <article className="lab-feature-card" key={project.slug}><Link href={`/lab/${project.slug}`} className={`lab-visual ${project.visual}`}><span>0{index+1} / {project.category.toUpperCase()}</span><b>{project.title}</b></Link><div className="lab-feature-copy"><span className="lab-status">{project.status}</span><h3><Link href={`/lab/${project.slug}`}>{project.title}</Link></h3><p>{project.summary}</p><Link className="text-link" href={`/lab/${project.slug}`}>Read breakdown <ArrowUpRight size={14}/></Link></div></article>)}</div></div></section>

    <section className="approach-section"><div className="shell approach-layout"><div><p className="eyebrow"><span className="eyebrow-line"/> HOW I APPROACH PRODUCTS</p><h2>From an overlooked gap to a testable proposition.</h2><p className="muted">The portfolio is not a gallery of screens. It is a record of product judgement: what matters, what to change, how to validate it and how value might be measured.</p></div><div className="approach-steps"><div className="approach-step"><span>01</span><div><Lightbulb size={19}/><strong>Identify the gap</strong><p>Understand friction, unmet needs and business constraints.</p></div></div><div className="approach-step"><span>02</span><div><Layers3 size={19}/><strong>Shape the solution</strong><p>Define journeys, priorities, architecture and trade-offs.</p></div></div><div className="approach-step"><span>03</span><div><PlayCircle size={19}/><strong>Make it tangible</strong><p>Prototype, communicate assumptions and invite feedback.</p></div></div><div className="approach-step"><span>04</span><div><BriefcaseBusiness size={19}/><strong>Quantify the value</strong><p>Model acquisition, conversion, operational and revenue outcomes.</p></div></div></div></div></section>

    <section className="section shell about-preview"><div className="about-preview-mark">KP<span>.</span></div><div><p className="eyebrow">WHO IS KETAN</p><h2>Product leadership shaped by the realities of financial services.</h2><p className="muted">Across banking, credit bureaus and consulting, my work has focused on connecting customer journeys, business outcomes, risk controls and technology delivery.</p><Link className="text-link" href="/who-is-ketan">Explore my background <ArrowUpRight size={15}/></Link></div></section>
  </>;
}
