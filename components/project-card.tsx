import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/work/${project.slug}`} className="project-card-link" aria-label={`Read ${project.title} case study`}>
        <div className={`project-art ${project.artClass}`}>
          <span className="art-index">{project.number}</span>
          <span className="art-symbol">{project.symbol}</span>
          <span className="art-caption">{project.artCaption}</span>
        </div>
        <div className="project-card-body">
          <div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
          <h3>{project.title}<ArrowUpRight size={17}/></h3>
          <p>{project.cardDescription}</p>
          <div className="card-bottom"><span>{project.tags.slice(0, 2).join(" · ")}</span><span className="card-read"><PlayCircle size={14}/> Case study</span></div>
        </div>
      </Link>
    </article>
  );
}
