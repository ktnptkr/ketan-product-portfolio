import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Ketan Patkar — BFSI Product Leadership and Build Lab";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#f5f4ef", color: "#182a3d", fontFamily: "Arial" }}><div style={{ display: "flex", fontSize: 27, letterSpacing: 5, color: "#477e70" }}>KETAN PATKAR <span style={{ color: "#9aa39b", marginLeft: 18 }}>/ PRODUCT INNOVATION LAB</span></div><div style={{ display: "flex", flexDirection: "column", gap: 22 }}><div style={{ fontSize: 25, color: "#658277" }}>PRODUCT LEADERSHIP · BFSI · PROTOTYPING</div><div style={{ fontSize: 74, lineHeight: 1.08, fontWeight: 700, maxWidth: 1020 }}>Turning complex business problems into products that move businesses forward.</div><div style={{ fontSize: 27, color: "#65716d" }}>Digital lending · Risk & fraud · Product experiments</div></div><div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#75827b" }}><span>STRATEGY · CUSTOMER VALUE · EXECUTION</span><span>ketan-product-portfolio.vercel.app</span></div></div>, size);
}
