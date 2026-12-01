import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, PlayCircle } from "lucide-react";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find(item => item.slug === params.slug);
  if (!project) return { title: "Case study not found" };
  return { title: project.title, description: project.cardDescription, openGraph: { title: `${project.title} | Selected Work`, description: project.cardDescription, type: "article", url: `${siteConfig.url}/work/${project.slug}`, images: [`${siteConfig.url}/work/${project.slug}/opengraph-image.png`] }, twitter: { card: "summary_large_image", title: project.title, description: project.cardDescription, images: [`${siteConfig.url}/work/${project.slug}/opengraph-image.png`] } };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <article className="shell case-study">
      <Link className="back-link" href="/work"><ArrowLeft size={15}/> All projects</Link>
      <header className="case-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> {project.category.toUpperCase()}</p>
        <div className="case-title-row">
          <div><h1>{project.title}</h1><p className="case-subtitle">{project.subtitle}</p></div>
          <span className="project-status">{project.status}</span>
        </div>
        <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      </header>

      <div className="case-layout">
        <div className="case-main">
          <section className="case-section">
            <span className="section-index">01 / THE PROBLEM</span>
            <h2>{project.problemTitle}</h2>
            <p>{project.problem}</p>
            <div className="insight-box"><span>THE PRODUCT GAP</span><p>{project.gap}</p></div>
          </section>

          <section className="case-section">
            <span className="section-index">02 / THE ENVISAGED SOLUTION</span>
            <h2>{project.solutionTitle}</h2>
            <p>{project.solution}</p>
            <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>

          <section className="case-section">
            <span className="section-index">03 / ENVISAGED BENEFITS</span>
            <h2>What could change — and how it would be measured.</h2>
            <p>{project.benefitIntro}</p>
            <div className="benefit-grid">
              {project.benefits.map((benefit) => (
                <div className="benefit-card" key={benefit.metric}>
                  <strong>{benefit.value}</strong><span>{benefit.metric}</span><small>{benefit.basis}</small>
                </div>
              ))}
            </div>
            <p className="fine-print">{project.impactDisclaimer}</p>
          </section>

          <section className="case-section">
            <span className="section-index">04 / WALKTHROUGH</span>
            <h2>See the thinking in action.</h2>
            <p>{project.videoDescription}</p>
            <a className="media-placeholder" href={project.videoUrl || "#contact"} target={project.videoUrl ? "_blank" : undefined} rel="noreferrer">
              <span className="play-button"><PlayCircle size={28}/></span>
              <span><strong>{project.videoUrl ? "Watch the walkthrough" : "Video walkthrough coming soon"}</strong><small>{project.videoUrl ? "Opens video in a new tab" : "Add a Loom, YouTube or similar link in the project data."}</small></span>
              <ArrowUpRight size={18}/>
            </a>
          </section>

          <section className="case-section">
            <span className="section-index">05 / EXPERIENCE THE PROTOTYPE</span>
            <h2>Explore the concept.</h2>
            <p>{project.demoDescription}</p>
            <div className="demo-panel">
              <div className="demo-panel-top"><span className="window-dots"><i/><i/><i/></span><span>PRODUCT DEMONSTRATION</span></div>
              <div className="demo-panel-body">
                <div className="demo-icon">↗</div>
                <h3>{project.demoTitle}</h3>
                <p>{project.demoNote}</p>
                {project.demoUrl ? <a className="button button-dark" href={project.demoUrl} target="_blank" rel="noreferrer">Open prototype <ExternalLink size={15}/></a> : <span className="button button-disabled">Prototype link to be added</span>}
              </div>
            </div>
            <div className="status-note"><strong>Transparency note</strong><p>{project.implementationNote}</p></div>
          </section>
        </div>

        <aside className="case-sidebar">
          <div className="sidebar-card">
            <span className="section-index">PROJECT SNAPSHOT</span>
            <p><strong>Focus</strong>{project.focus}</p>
            <p><strong>Audience</strong>{project.audience}</p>
            <p><strong>My lens</strong>{project.myLens}</p>
            <div className="sidebar-divider"/>
            <span className="section-index">RELATED MATERIAL</span>
            {project.repoUrl ? <a className="sidebar-link" href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={16}/> Source repository <ArrowUpRight size={14}/></a> : <p className="muted small">Source code is not published for this project.</p>}
            <Link className="sidebar-link" href="/who-is-ketan">About Ketan <ArrowUpRight size={14}/></Link>
            <Link className="sidebar-link" href="/contact">Get in touch <ArrowUpRight size={14}/></Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
