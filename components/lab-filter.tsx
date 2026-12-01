"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { LabProject } from "@/lib/lab-projects";
import { labCategories } from "@/lib/lab-projects";

export function LabFilter({ projects }: { projects: LabProject[] }) {
  const [active, setActive] = useState<string>("All");
  const filtered = useMemo(() => active === "All" ? projects : projects.filter(p => p.category === active), [active, projects]);
  return <>
    <div className="filter-chips" role="group" aria-label="Filter Build Lab projects">
      {labCategories.map(category => <button key={category} type="button" className={`filter-chip ${active === category ? "is-active" : ""}`} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
    </div>
    <div className="lab-grid">
      {filtered.map(project => <article className="lab-card" key={project.slug}>
        <Link href={`/lab/${project.slug}`} className={`lab-visual ${project.visual}`} aria-label={`Read about ${project.title}`}><span>{project.visualLabel}</span><b>{project.title}</b></Link>
        <div className="lab-card-content">
          <div className="lab-meta"><span className="lab-status">{project.status}</span><span>{project.category}</span></div>
          <h2><Link href={`/lab/${project.slug}`}>{project.title}</Link></h2>
          <p>{project.summary}</p>
          <div className="lab-facts"><span><small>HYPOTHESIS</small>{project.hypothesis}</span><span><small>TOOLS / STACK</small>{project.tools.join(" · ")}</span><span><small>BUILD TYPE</small>{project.buildType}</span></div>
          <div className="lab-card-actions">
            {project.demoUrl ? <a className="button button-dark" href={project.demoUrl} target="_blank" rel="noreferrer">Try prototype <ExternalLink size={14}/></a> : <span className="button button-disabled" aria-disabled="true">Prototype coming soon</span>}
            <Link className="text-link" href={`/lab/${project.slug}`}>Read breakdown <ArrowUpRight size={15}/></Link>
          </div>
        </div>
      </article>)}
    </div>
    {filtered.length === 0 && <p className="muted">No builds in this category yet.</p>}
  </>;
}
