import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { CopyButton } from "@/components/copy-button";

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <div><Link className="brand footer-brand" href="/">KP<span>.</span></Link><p>Product thinking. Business outcomes. Digital innovation.</p></div>
    <nav className="footer-links" aria-label="Footer navigation"><Link href="/work">Selected Work</Link><Link href="/lab">Build Lab</Link><Link href="/who-is-ketan">Who is Ketan</Link><Link href="/contact">Let’s Connect</Link></nav>
    <div className="footer-social"><a className="icon-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a className="icon-link" href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail size={17}/></a><CopyButton value={siteConfig.email} label="Copy email"/></div>
    <small>© {new Date().getFullYear()} Ketan Patkar. All rights reserved.</small>
  </div></footer>;
}
