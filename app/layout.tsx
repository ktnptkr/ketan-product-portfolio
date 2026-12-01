import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Ketan Patkar | BFSI Product Leadership & Build Lab", template: "%s | Ketan Patkar" },
  description: "BFSI product leadership across digital lending, risk and fraud — alongside independent prototypes and product experiments.",
  openGraph: { title: "Ketan Patkar | Product Leadership & Build Lab", description: "Strategic BFSI product work, product thinking and interactive experiments.", type: "website", url: siteConfig.url, siteName: "Ketan Patkar", images: [`${siteConfig.url}/opengraph-image.png`] },
  twitter: { card: "summary_large_image", title: "Ketan Patkar | Product Leadership & Build Lab", description: "Strategic BFSI product work and interactive experiments.", images: [`${siteConfig.url}/opengraph-image.png`] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
