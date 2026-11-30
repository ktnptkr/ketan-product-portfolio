import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Ketan Patkar | Product Leadership & Innovation",
  description:
    "Product leadership portfolio of Ketan Patkar — digital lending, BFSI transformation, risk platforms and AI-enabled product innovation.",
  metadataBase: new URL("https://example.vercel.app"),
  openGraph: {
    title: "Ketan Patkar | Product Leadership & Innovation",
    description: "Business problems, product thinking and working prototypes across BFSI.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
