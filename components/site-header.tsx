import Link from "next/link";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return <header className="site-header"><div className="shell nav-inner">
    <Link className="brand" href="/" aria-label="Ketan Patkar home">KP<span>.</span></Link>
    <nav className="main-nav" aria-label="Main navigation">
      <Link href="/work">Selected Work</Link><Link href="/lab">Build Lab</Link><Link href="/who-is-ketan">Who is Ketan</Link>
      <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">LinkedIn <Linkedin size={13}/></a>
    </nav>
    <Link className="nav-cta" href="/contact">Let’s Connect <ArrowUpRight size={14}/></Link>
  </div></header>;
}
