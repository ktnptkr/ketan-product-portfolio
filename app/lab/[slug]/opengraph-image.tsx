export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import { labProjects } from "@/lib/lab-projects";
export const runtime = "edge";
export const alt = "Build Lab project preview by Ketan Patkar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image({ params }: { params: { slug: string } }) {
  const project = labProjects.find(item => item.slug === params.slug);
  const title = project?.title ?? "Build Lab";
  const description = project?.summary ?? "Independent product experiments by Ketan Patkar";
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#f5f4ef", color: "#182a3d", fontFamily: "Arial" }}><div style={{ display: "flex", fontSize: 26, letterSpacing: 5, color: "#477e70" }}>KETAN PATKAR <span style={{ color: "#9aa39b", marginLeft: 18 }}>/ BUILD LAB</span></div><div style={{ display: "flex", flexDirection: "column", gap: 24 }}><div style={{ fontSize: 24, color: "#658277" }}>{project?.category.toUpperCase()}</div><div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, maxWidth: 1000 }}>{title}</div><div style={{ fontSize: 30, lineHeight: 1.35, color: "#65716d", maxWidth: 950 }}>{description}</div></div><div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#75827b" }}><span>PRODUCT THINKING · PROTOTYPING · EXPERIMENTS</span><span>ketan-product-portfolio.vercel.app</span></div></div>, size);
}
export function generateStaticParams() {
  return labProjects.map((project) => ({
    slug: project.slug
  }));
}
