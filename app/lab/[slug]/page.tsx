import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { labProjects } from "@/lib/lab-projects";
import { siteConfig } from "@/lib/site";
import { CopyButton } from "@/components/copy-button";

export function generateStaticParams() { return labProjects.map(project => ({ slug: project.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = labProjects.find(item => item.slug === params.slug);
  if (!project) return { title: "Build not found" };
  return { title: project.title, description: project.summary, openGraph: { title: `${project.title} | Build Lab`, description: project.summary, type: "article", url: `${siteConfig.url}/lab/${project.slug}`, images: [`${siteConfig.url}/lab/${project.slug}/opengraph-image.png`] }, twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [`${siteConfig.url}/lab/${project.slug}/opengraph-image.png`] } };
}

export default function LabProjectPage({ params }: { params: { slug: string } }) {
  const project = labProjects.find(item => item.slug === params.slug);
  if (!project) notFound();
  const pageUrl = `${siteConfig.url}/lab/${project.slug}`;
  const linkedinShare = project.linkedinUrl || `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
  return <article className="shell lab-detail page-top">
    <Link className="back-link" href="/lab"><ArrowLeft size={15}/> Back to Build Lab</Link>
    <header className="lab-detail-head"><p className="eyebrow"><span className="eyebrow-line"/> {project.category.toUpperCase()}</p><div className="lab-meta"><span className="lab-status">{project.status}</span><span>{project.buildType} build</span></div><h1>{project.title}</h1><p className="lead">{project.summary}</p></header>
    <div className={`lab-detail-visual lab-visual ${project.visual}`}><span>{project.visualLabel}</span><b>{project.title}</b></div>
    <div className="lab-detail-layout"><div className="lab-detail-main">
      <section className="lab-story-section"><span className="section-index">01 / THE SPARK</span><h2>What gap does this test?</h2><p>{project.spark}</p><div className="insight-box"><span>HYPOTHESIS TESTED</span><p>{project.hypothesis}</p></div></section>
      <section className="lab-story-section"><span className="section-index">02 / INTERACTIVE PREVIEW</span><h2>Try the build.</h2><p>{project.previewNote}</p>{project.demoUrl ? <a className="button button-dark" href={project.demoUrl} target="_blank" rel="noreferrer">Open live prototype <ExternalLink size={15}/></a> : <div className="demo-panel"><div className="demo-panel-body"><h3>Prototype link not published yet</h3><p>When the build is deployed, add its URL to the project entry in <code>lib/lab-projects.ts</code>. The live prototype button will appear automatically.</p></div></div>}</section>
      <section className="lab-story-section"><span className="section-index">03 / PRODUCT DECISIONS & TRADE-OFFS</span><h2>What shaped the experience.</h2><ul className="feature-list">{project.decisions.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="lab-story-section"><span className="section-index">04 / WHAT I’D TEST NEXT</span><h2>Where I’d take it from here.</h2><ul className="feature-list">{project.nextTests.map(item => <li key={item}>{item}</li>)}</ul></section>
    </div><aside className="lab-detail-sidebar"><div className="sidebar-card"><span className="section-index">BUILD NOTES</span><p><strong>Tools / stack</strong>{project.tools.join(" · ")}</p><p><strong>Build type</strong>{project.buildType}</p><p><strong>Category</strong>{project.category}</p><div className="sidebar-divider"/><span className="section-index">SHARE THIS BUILD</span><div className="share-actions"><CopyButton value={pageUrl} label="Copy project link"/><a className="sidebar-link" href={linkedinShare} target="_blank" rel="noreferrer">Discuss on LinkedIn <ArrowUpRight size={14}/></a></div></div></aside></div>
    <div className="lab-engagement"><span>Have a perspective or a use case?</span><div><CopyButton value={pageUrl} label="Copy project link"/><a className="button button-dark" href={linkedinShare} target="_blank" rel="noreferrer">Discuss on LinkedIn <ArrowUpRight size={14}/></a></div></div>
  </article>;
}
