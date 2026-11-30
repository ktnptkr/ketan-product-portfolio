import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link className="brand" href="/" aria-label="Ketan Patkar home">KP<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/work">Selected work</Link>
          <Link href="/who-is-ketan">Who is Ketan</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="nav-cta" href="/contact">Let’s connect <ArrowUpRight size={14}/></Link>
      </div>
    </header>
  );
}
