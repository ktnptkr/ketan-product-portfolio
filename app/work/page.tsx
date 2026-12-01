import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";

export const metadata = { title: "Selected Work | Ketan Patkar", description: "Strategic BFSI product case studies across digital lending, credit decisioning and fraud operations." };

export default function WorkPage() {
  return (
    <section className="section shell page-top">
      <SectionHeading
        number="01"
        eyebrow="PRODUCT PORTFOLIO"
        title="Selected work & product explorations."
        description="A collection of business-led product concepts and prototypes. Quantified benefits are clearly identified as historical outcomes, researched benchmarks or illustrative hypotheses."
      />
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      <p className="disclaimer">Prototype links and video walkthroughs are intentionally configurable. Replace the sample project content and placeholder links before publishing.</p>
    </section>
  );
}
