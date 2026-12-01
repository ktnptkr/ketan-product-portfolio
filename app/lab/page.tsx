import type { Metadata } from "next";
import { LabFilter } from "@/components/lab-filter";
import { labProjects } from "@/lib/lab-projects";

export const metadata: Metadata = { title: "Build Lab", description: "Interactive prototypes, AI experiments and independent product explorations by Ketan Patkar.", openGraph: { title: "Build Lab | Ketan Patkar", description: "A working notebook of prototypes, AI experiments and product concepts." } };

export default function LabPage() {
  return <section className="shell page-top lab-page"><div className="lab-page-intro"><p className="eyebrow"><span className="eyebrow-line"/> BUILD LAB / INDEPENDENT EXPLORATIONS</p><h1>Small builds. <em>Useful questions.</em></h1><p className="lead">A curated space for hobby projects, interactive prototypes and experiments. Each build makes a product hypothesis tangible — with assumptions and limitations kept visible.</p></div><LabFilter projects={labProjects}/><p className="disclaimer">These are independent explorations, not representations of production systems or employer-sponsored work. Live status is shown only where a public demo link is configured.</p></section>;
}
